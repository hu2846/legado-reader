import { extApi, hasExtensionRuntime, sendRuntimeMessage } from './ext'
import { isHttpUrl } from './readerMath'
import officialRulesJson from '../../rules/official-rules.json'

export interface RuleSourcePreset {
  id: string
  name: string
  description: string
  builtin?: boolean
}

export const BUILTIN_OFFICIAL_SOURCE_ID = 'builtin://official'

/** 内置可选规则源：后续版本可继续向此表增加或更新规则源。 */
export const BUILTIN_RULE_SOURCES: RuleSourcePreset[] = [
  {
    id: BUILTIN_OFFICIAL_SOURCE_ID,
    name: 'Legado Reader 官方规则（内置）',
    description: '内置精选站点净化规则，随扩展版本更新',
    builtin: true,
  },
  {
    id: 'https://raw.githubusercontent.com/AdguardTeam/FiltersRegistry/master/filters/filter_224_Chinese/filter.txt',
    name: 'AdGuard 中文过滤规则（CSS 子集）',
    description: 'AdGuard 官方中文规则，仅提取 CSS 隐藏选择器与例外',
  },
  {
    id: 'https://raw.githubusercontent.com/AdguardTeam/FiltersRegistry/master/filters/ThirdParty/filter_104_EasyListChina/filter.txt',
    name: 'EasyList China（CSS 子集）',
    description: 'EasyList 中文规则，仅提取 CSS 隐藏选择器与例外',
  },
  {
    id: 'https://raw.githubusercontent.com/Luoyacheng/yuedu/main/%E8%A7%84%E5%88%99/%E5%87%80%E5%8C%96%E8%A7%84%E5%88%99/jh.json',
    name: 'Legado 社区净化规则（安全子集）',
    description: '社区 Legado 替换规则中的非 JS 安全子集',
  },
]

export function normalizeRuleSourceUrl(url?: string): string {
  const value = (url || '').trim()
  return value || BUILTIN_OFFICIAL_SOURCE_ID
}

export function getRuleSourcePreset(url?: string): RuleSourcePreset | undefined {
  const id = normalizeRuleSourceUrl(url)
  return BUILTIN_RULE_SOURCES.find((source) => source.id === id)
}

export interface RuleSelector {
  selector: string
  domain?: string
}

export interface RuleReplacement {
  pattern: string
  replacement: string
  flags?: string
  domain?: string
}

export interface RulePack {
  name: string
  version: string
  selectors: RuleSelector[]
  exceptions: RuleSelector[]
  contentSelectors: RuleSelector[]
  replacements: RuleReplacement[]
}

export interface RulePackCache {
  sourceUrl: string
  fetchedAt: number
  pack: RulePack
}

export interface RulePackRefreshResult {
  ok: boolean
  pack?: RulePack
  cache?: RulePackCache
  error?: string
}

export const RULE_PACK_CACHE_KEY = 'legado.rulepack.v1'
const MAX_RULE_PACK_BYTES = 2 * 1024 * 1024
const EXTENDED_CSS_RE = /:(?:has-text|contains|matches-css|upward|nth-ancestor|xpath|remove|style)\s*\(/i

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

export function normalizeRuleDomain(raw: string): string {
  const value = (raw || '').trim().toLowerCase()
  if (!value) return ''
  try {
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//.test(value) ? value : `https://${value}`
    return new URL(withScheme).hostname.toLowerCase().replace(/^\*\./, '').replace(/^\./, '')
  } catch {
    return value
      .replace(/^https?:\/\//, '')
      .split('/')[0]
      .split(':')[0]
      .replace(/^\*\./, '')
      .replace(/^\./, '')
  }
}

export function hostMatchesDomain(host: string, domain?: string): boolean {
  if (!domain) return true
  const h = normalizeRuleDomain(host)
  const d = normalizeRuleDomain(domain)
  if (!h || !d) return false
  return h === d || h.endsWith(`.${d}`)
}

function isSafeCssSelector(selector: string): boolean {
  const s = selector.trim()
  if (!s || s.length > 500) return false
  if (s.startsWith('+js') || s.startsWith('^') || s.includes('@js:') || s.includes('<js>')) return false
  if (EXTENDED_CSS_RE.test(s)) return false
  if (s.includes('{') || s.includes('}')) return false
  return true
}

function normalizeSelectorEntry(raw: unknown, forcedDomain?: string): RuleSelector | null {
  let selector = ''
  let domain = forcedDomain
  if (typeof raw === 'string') {
    selector = raw.trim()
  } else if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>
    const action = asString(obj.action).toLowerCase()
    if (action && action !== 'remove') return null
    selector = asString(obj.selector) || asString(obj.css)
    if (!domain) domain = normalizeRuleDomain(asString(obj.domain))
  }
  if (!isSafeCssSelector(selector)) return null
  return domain ? { selector, domain } : { selector }
}

function normalizeReplacementEntry(raw: unknown, forcedDomain?: string): RuleReplacement | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  const pattern = asString(obj.pattern)
  const replacement = asString(obj.replacement)
  if (!pattern || pattern.length > 2000) return null
  if (pattern.startsWith('@js:') || replacement.startsWith('@js:') || pattern.includes('<js>')) return null
  const rawFlags = asString(obj.flags).replace(/[^gimsuy]/g, '')
  const flags = rawFlags.includes('g') ? rawFlags : `${rawFlags}g`
  const domain = forcedDomain || normalizeRuleDomain(asString(obj.domain))
  return domain ? { pattern, replacement, flags, domain } : { pattern, replacement, flags }
}

function addUniqueSelector(list: RuleSelector[], entry: RuleSelector | null): void {
  if (!entry) return
  if (list.some((x) => x.selector === entry.selector && (x.domain || '') === (entry.domain || ''))) return
  list.push(entry)
}

function addUniqueReplacement(list: RuleReplacement[], entry: RuleReplacement | null): void {
  if (!entry) return
  if (
    list.some(
      (x) =>
        x.pattern === entry.pattern &&
        x.replacement === entry.replacement &&
        (x.flags || 'g') === (entry.flags || 'g') &&
        (x.domain || '') === (entry.domain || ''),
    )
  ) {
    return
  }
  list.push(entry)
}

function parseCanonicalPack(obj: Record<string, unknown>, fallbackName: string): RulePack {
  const pack: RulePack = {
    name: asString(obj.name) || fallbackName,
    version: asString(obj.version) || '1',
    selectors: [],
    exceptions: [],
    contentSelectors: [],
    replacements: [],
  }
  for (const raw of asArray(obj.selectors)) addUniqueSelector(pack.selectors, normalizeSelectorEntry(raw))
  for (const raw of asArray(obj.exceptions)) addUniqueSelector(pack.exceptions, normalizeSelectorEntry(raw))
  for (const raw of [...asArray(obj.contentSelectors), ...asArray(obj.content)]) {
    addUniqueSelector(pack.contentSelectors, normalizeSelectorEntry(raw))
  }
  for (const raw of asArray(obj.replacements)) addUniqueReplacement(pack.replacements, normalizeReplacementEntry(raw))

  const domains = obj.domains
  if (domains && typeof domains === 'object' && !Array.isArray(domains)) {
    for (const [rawDomain, rawValue] of Object.entries(domains as Record<string, unknown>)) {
      const domain = normalizeRuleDomain(rawDomain)
      if (!domain) continue
      if (Array.isArray(rawValue)) {
        for (const raw of rawValue) addUniqueSelector(pack.selectors, normalizeSelectorEntry(raw, domain))
        continue
      }
      if (!rawValue || typeof rawValue !== 'object') continue
      const value = rawValue as Record<string, unknown>
      for (const raw of [...asArray(value.selectors), ...asArray(value.removeSelectors)]) {
        addUniqueSelector(pack.selectors, normalizeSelectorEntry(raw, domain))
      }
      for (const raw of [...asArray(value.exceptions), ...asArray(value.ignoreSelectors)]) {
        addUniqueSelector(pack.exceptions, normalizeSelectorEntry(raw, domain))
      }
      for (const raw of [...asArray(value.contentSelectors), ...asArray(value.content)]) {
        addUniqueSelector(pack.contentSelectors, normalizeSelectorEntry(raw, domain))
      }
      for (const raw of asArray(value.replacements)) {
        addUniqueReplacement(pack.replacements, normalizeReplacementEntry(raw, domain))
      }
    }
  }
  return pack
}

function parseLegadoReplacements(items: unknown[], fallbackName: string): RulePack {
  const pack: RulePack = {
    name: fallbackName,
    version: 'legado',
    selectors: [],
    exceptions: [],
    contentSelectors: [],
    replacements: [],
  }
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue
    const item = raw as Record<string, unknown>
    if (item.isEnabled === false || item.enabled === false) continue
    const pattern = asString(item.pattern)
    const replacement = asString(item.replacement)
    if (!pattern || pattern.length > 2000) continue
    if (pattern.startsWith('@js:') || replacement.startsWith('@js:') || pattern.includes('<js>')) continue
    const regexPattern = item.isRegex === false ? pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : pattern
    addUniqueReplacement(pack.replacements, { pattern: regexPattern, replacement, flags: 'g' })
  }
  return pack
}

function simpleLegadoCss(raw: unknown): string {
  if (typeof raw !== 'string') return ''
  const value = raw.trim().replace(/^@css:/i, '').trim()
  if (!value || value.length > 200) return ''
  if (/[@<>{}]|\|\||<js>|\{\{/.test(value)) return ''
  return isSafeCssSelector(value) ? value : ''
}

function parseLegadoBookSources(items: unknown[], fallbackName: string): RulePack {
  const pack: RulePack = {
    name: fallbackName,
    version: 'legado-book',
    selectors: [],
    exceptions: [],
    contentSelectors: [],
    replacements: [],
  }
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue
    const source = raw as Record<string, unknown>
    const domain = normalizeRuleDomain(asString(source.bookSourceUrl))
    if (!domain) continue
    const ruleContent = source.ruleContent
    if (!ruleContent || typeof ruleContent !== 'object') continue
    const rc = ruleContent as Record<string, unknown>
    const contentSelector = simpleLegadoCss(rc.content)
    if (contentSelector) addUniqueSelector(pack.contentSelectors, { selector: contentSelector, domain })
    const replaceRegex = asString(rc.replaceRegex)
    if (replaceRegex) {
      const idx = replaceRegex.indexOf('##')
      if (idx > 0) {
        const pattern = replaceRegex.slice(0, idx)
        const replacement = replaceRegex.slice(idx + 2).split('##')[0] || ''
        if (!pattern.startsWith('@js:') && !replacement.startsWith('@js:')) {
          addUniqueReplacement(pack.replacements, { pattern, replacement, flags: 'g', domain })
        }
      }
    }
  }
  return pack
}

function parseCosmeticFilterText(text: string, fallbackName: string): RulePack {
  const pack: RulePack = {
    name: fallbackName,
    version: 'cosmetic',
    selectors: [],
    exceptions: [],
    contentSelectors: [],
    replacements: [],
  }
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('!') || (line.startsWith('[') && line.endsWith(']'))) continue
    const exIdx = line.indexOf('#@#')
    const hideIdx = line.indexOf('##')
    let sep = ''
    let idx = -1
    if (exIdx >= 0 && (hideIdx < 0 || exIdx < hideIdx)) {
      sep = '#@#'
      idx = exIdx
    } else if (hideIdx >= 0) {
      sep = '##'
      idx = hideIdx
    } else {
      continue
    }
    const lhs = line.slice(0, idx).trim()
    const selector = line.slice(idx + sep.length).trim()
    if (!isSafeCssSelector(selector)) continue
    if (lhs && /[#|@$?]/.test(lhs)) continue
    const domains = lhs ? lhs.split(',').map((s) => s.trim()).filter(Boolean) : []
    if (domains.length === 0) {
      addUniqueSelector(sep === '##' ? pack.selectors : pack.exceptions, { selector })
      continue
    }
    for (const token of domains) {
      if (token.startsWith('~')) {
        const domain = normalizeRuleDomain(token.slice(1))
        if (domain) addUniqueSelector(pack.exceptions, { selector, domain })
      } else {
        const domain = normalizeRuleDomain(token)
        if (!domain) continue
        addUniqueSelector(sep === '##' ? pack.selectors : pack.exceptions, { selector, domain })
      }
    }
  }
  return pack
}

function packRuleCount(pack: RulePack): number {
  return (
    pack.selectors.length +
    pack.exceptions.length +
    pack.contentSelectors.length +
    pack.replacements.length
  )
}

export function parseRulePack(input: string | unknown, fallbackName = '社区规则包'): RulePack {
  let pack: RulePack
  if (typeof input === 'string') {
    const text = input.trim()
    if (!text) throw new Error('规则内容为空')
    try {
      const obj = JSON.parse(text) as unknown
      pack = parseRulePackObject(obj, fallbackName)
    } catch (err) {
      if (err instanceof SyntaxError) {
        pack = parseCosmeticFilterText(text, fallbackName)
      } else {
        throw err
      }
    }
  } else {
    pack = parseRulePackObject(input, fallbackName)
  }
  if (packRuleCount(pack) === 0) {
    throw new Error('未识别到可用规则（支持 JSON 规则包、AdGuard/EasyList CSS 规则与 Legado 安全子集）')
  }
  return pack
}

export const BUILTIN_OFFICIAL_RULE_PACK: RulePack = parseRulePack(
  officialRulesJson,
  'Legado Reader 官方规则',
)

export function getBuiltinRulePack(url?: string): RulePack | null {
  if (normalizeRuleSourceUrl(url) !== BUILTIN_OFFICIAL_SOURCE_ID) return null
  return BUILTIN_OFFICIAL_RULE_PACK
}

function parseRulePackObject(input: unknown, fallbackName: string): RulePack {
  if (Array.isArray(input)) {
    if (input.some((x) => x && typeof x === 'object' && ('bookSourceUrl' in (x as object) || 'ruleContent' in (x as object)))) {
      return parseLegadoBookSources(input, fallbackName)
    }
    return parseLegadoReplacements(input, fallbackName)
  }
  if (!input || typeof input !== 'object') throw new Error('规则包必须是 JSON 对象、数组或过滤规则文本')
  const obj = input as Record<string, unknown>
  if ('bookSourceUrl' in obj || 'ruleContent' in obj) {
    return parseLegadoBookSources([obj], fallbackName)
  }
  return parseCanonicalPack(obj, fallbackName)
}

function matchedSelectors(entries: RuleSelector[], host: string): string[] {
  const out = new Set<string>()
  for (const entry of entries) {
    if (hostMatchesDomain(host, entry.domain)) out.add(entry.selector)
  }
  return [...out]
}

export function getSiteSelectors(pack: RulePack | null | undefined, host: string): string[] {
  if (!pack) return []
  const exceptions = new Set(matchedSelectors(pack.exceptions, host))
  return matchedSelectors(pack.selectors, host).filter((selector) => !exceptions.has(selector))
}

export function getSiteContentSelectors(pack: RulePack | null | undefined, host: string): string[] {
  if (!pack) return []
  return matchedSelectors(pack.contentSelectors, host)
}

export function getSiteReplacements(pack: RulePack | null | undefined, host: string): RuleReplacement[] {
  if (!pack) return []
  return pack.replacements.filter((rule) => hostMatchesDomain(host, rule.domain))
}

export function getRulePackSummary(pack: RulePack | null | undefined): string {
  if (!pack) return '未加载规则包'
  const domains = new Set<string>()
  for (const group of [pack.selectors, pack.exceptions, pack.contentSelectors, pack.replacements]) {
    for (const item of group as Array<{ domain?: string }>) {
      if (item.domain) domains.add(item.domain)
    }
  }
  return `${pack.name} v${pack.version} · ${pack.selectors.length} 选择器 · ${domains.size} 站点 · ${pack.replacements.length} 替换`
}

const hasExtensionStorage = (): boolean => !!extApi?.storage?.local

export async function loadRulePackCache(): Promise<RulePackCache | null> {
  try {
    if (hasExtensionStorage()) {
      const res = await extApi.storage.local.get(RULE_PACK_CACHE_KEY)
      const raw = res?.[RULE_PACK_CACHE_KEY]
      if (raw && typeof raw === 'object' && raw.pack) {
        return raw as RulePackCache
      }
    } else if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(RULE_PACK_CACHE_KEY)
      if (raw) return JSON.parse(raw) as RulePackCache
    }
  } catch {
    /* ignore cache read failures */
  }
  return null
}

export async function saveRulePackCache(cache: RulePackCache): Promise<void> {
  try {
    if (hasExtensionStorage()) {
      await extApi.storage.local.set({ [RULE_PACK_CACHE_KEY]: cache })
    } else if (typeof localStorage !== 'undefined') {
      localStorage.setItem(RULE_PACK_CACHE_KEY, JSON.stringify(cache))
    }
  } catch (err) {
    console.warn('[rulepack] cache save failed', err)
  }
}

export function isRulePackStale(cache: RulePackCache | null, maxAgeMs = 24 * 60 * 60 * 1000): boolean {
  if (!cache) return true
  return Date.now() - cache.fetchedAt > maxAgeMs
}

async function fetchRulePackText(url: string): Promise<string> {
  const target = (url || '').trim()
  if (!isHttpUrl(target)) throw new Error('规则源地址必须是 http/https URL')
  if (hasExtensionRuntime()) {
    const res = await sendRuntimeMessage<{ ok: boolean; text?: string; error?: string }>({
      type: 'FETCH_RULEPACK',
      url: target,
    })
    if (!res?.ok || !res.text) throw new Error(res?.error || '拉取规则源失败')
    return res.text
  }
  const res = await fetch(target, { headers: { Accept: 'application/json,text/plain,*/*' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`.trim())
  const text = await res.text()
  if (!text.trim()) throw new Error('规则源内容为空')
  if (new TextEncoder().encode(text).length > MAX_RULE_PACK_BYTES) throw new Error('规则源超过 2MB 限制')
  return text
}

export async function refreshRulePack(url: string): Promise<RulePackRefreshResult> {
  const target = normalizeRuleSourceUrl(url)
  if (target === BUILTIN_OFFICIAL_SOURCE_ID) {
    const pack = parseRulePack(officialRulesJson, 'Legado Reader 官方规则')
    const cache: RulePackCache = { sourceUrl: target, fetchedAt: Date.now(), pack }
    await saveRulePackCache(cache)
    return { ok: true, pack, cache }
  }
  try {
    const text = await fetchRulePackText(target)
    const pack = parseRulePack(text, '社区规则包')
    const cache: RulePackCache = { sourceUrl: target, fetchedAt: Date.now(), pack }
    await saveRulePackCache(cache)
    return { ok: true, pack, cache }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
}
