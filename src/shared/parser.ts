import { Readability } from '@mozilla/readability'
import type { CatalogLink, ExtractedChapter, PurifyPrefs } from './types'
import { cleanText } from './readerMath'
import { getSiteContentSelectors, getSiteReplacements, getSiteSelectors } from './rulepack'
import type { RulePack } from './rulepack'

const STRUCTURAL_REMOVE_SELECTORS = [
  'script',
  'style',
  'noscript',
  'iframe',
  'ins',
  'svg',
  'canvas',
  'template',
  'form',
  'input',
  'textarea',
  'button',
  'select',
  '[hidden]',
  '[aria-hidden="true"]',
]

/**
 * 这些选择器属于站点导航 / 章节列表重复显示 / 广告注入 / 互动按钮等阅读噪声，
 * 无论用户是否自定义移除选择器，都从正文副本中剔除（已在 houhuayuan.vip / zhaoze.net 实测）。
 */
const ALWAYS_REMOVE_SELECTORS = [
  '.seriesbox',
  '.seriesmeta',
  '#series-part-data',
  '.serieslist-ul',
  'fieldset.series-container',
  '.series-container',
  '.series-nav-left',
  '.series-nav-right',
  '.bb-likes',
  '.bb-fav',
  '.clear-me',
  '[class*="entity-placement"]',
  '[class*="before-end-of-content"]',
  '[id^="stage-"]',
  '[id^="zhaoz-"]',
  '.author-words',
  '.check-my-bookmark',
  '.pay-me-yeah',
  '.related-post',
  '.author-info',
  '.entry-footer',
  '.entry-header',
  '.post-navigation',
  '.yarpp-related',
  '.advads',
  '[class*="advads"]',
  '[id*="advads"]',
  '[class*="advanced-ads"]',
  '[id*="advanced-ads"]',
  '[class*="advanced_ads"]',
  '[id*="advanced_ads"]',
]

const CONTENT_CANDIDATE_SELECTORS = [
  '#content',
  '#chaptercontent',
  '#chapter-content',
  '#chapterContent',
  '#htmlContent',
  '#BookText',
  '#nr1',
  '#txtContent',
  '#read-content',
  '.content',
  '.chapter-content',
  '.chapter_content',
  '.read-content',
  '.article-content',
  '.entry-content',
  '.showtxt',
  '.booktext',
  '.novel-content',
  '.txtnav',
  'article',
  'main',
  '[id*="content"]',
  '[id*="chapter"]',
  '[id*="read"]',
  '[id*="txt"]',
  '[class*="content"]',
  '[class*="chapter"]',
  '[class*="article"]',
  '[class*="read"]',
  '[class*="txt"]',
]

const BLOCK_TAGS = new Set([
  'P',
  'DIV',
  'SECTION',
  'ARTICLE',
  'LI',
  'UL',
  'OL',
  'DL',
  'DD',
  'DT',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'BLOCKQUOTE',
  'PRE',
  'TR',
  'TABLE',
  'FIGURE',
  'FIGCAPTION',
])

const PREV_TEXT_RE = /(上一章|上一页|前一章|前页|上页|prev(ious)?)/i
const NEXT_TEXT_RE = /(下一章|下一页|后一章|下页|next)/i
const CATALOG_TEXT_RE = /(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i
const CHAPTER_LINK_RE =
  /(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i
const BUILTIN_NOISE_LINE =
  /请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/
const NAV_ONLY_LINE =
  /^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/

function safeQueryAll(root: Document | Element, selector: string): Element[] {
  try {
    return Array.from(root.querySelectorAll(selector))
  } catch {
    return []
  }
}

function normalizeUrl(raw: string, baseUrl: string): string {
  try {
    const u = new URL(raw, baseUrl)
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return ''
    u.hash = ''
    return u.href
  } catch {
    return ''
  }
}

export function parseRemoveSelectors(prefs: Pick<PurifyPrefs, 'removeSelectors'>): string[] {
  return (prefs.removeSelectors || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('#'))
}

export interface ReplaceRule {
  pattern: RegExp
  replacement: string
}

export function parseReplaceRules(text: string): ReplaceRule[] {
  const rules: ReplaceRule[] = []
  for (const rawLine of (text || '').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const idx = line.indexOf('=>')
    if (idx < 0) continue
    const pattern = line.slice(0, idx).trim()
    const replacement = line.slice(idx + 2).trim()
    if (!pattern) continue
    try {
      rules.push({ pattern: new RegExp(pattern, 'g'), replacement })
    } catch {
      /* 忽略非法正则 */
    }
  }
  return rules
}

export function applyReplaceRules(line: string, rules: ReplaceRule[]): string {
  let out = line
  for (const rule of rules) {
    rule.pattern.lastIndex = 0
    out = out.replace(rule.pattern, rule.replacement)
  }
  return cleanText(out)
}

const SCRIPT_CODE_STRONG_PATTERNS: RegExp[] = [
  /\b(?:window|document|globalThis)\.[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\s*=/,
  /\b(?:window|document|globalThis)\.(?:readyState|addEventListener|removeEventListener|write|writeln|getElementById|querySelector|querySelectorAll|createElement|createTextNode|currentScript|body|head|location|cookie|domain)\b/,
  /\baddEventListener\s*\(/,
  /[A-Za-z_$][\w$]*\s*=\s*function\s*\(/,
  /^\s*=\s*function\s*\(/,
  /^\(?\s*function\s*\(/,
  /\bfunction\s*\([^)]*\)\s*\{/,
  /\b(?:var|const)\s+[A-Za-z_$][\w$]*\s*=/,
  /\breadyState\b/,
  /\b(?:adsbygoogle|googletag|atOptions|advanced_ads_ready|ads_ready|googletagmanager|dataLayer|pbjs)\b/i,
  /\bnew\s+(?:Date|Image|XMLHttpRequest|MutationObserver|IntersectionObserver|Function)\s*\(/,
  /=>\s*(?:\{|\(|[A-Za-z_$])/,
  /&lt;\/?script\b|<\/?script\b/i,
]

/**
 * 某些移动浏览器 / 广告脚本会把 JavaScript 源码作为普通文本节点塞进正文，
 * 这类内容不一定还有 <script> 节点可删，因此在文本层再做一次代码特征过滤。
 * 规则只匹配明确的脚本语法，避免误伤包含少量英文或标点的小说正文。
 */
export function looksLikeScriptCode(raw: string): boolean {
  const text = cleanText(raw)
  if (!text) return false
  if (SCRIPT_CODE_STRONG_PATTERNS.some((re) => re.test(text))) return true

  const compact = text.replace(/\s+/g, '')
  if (compact.length >= 2 && /^[{}()[\];,.]+$/.test(compact)) return true
  if (/^(?:return|throw|break|continue)\b/.test(text) && text.length < 160) return true

  const codeMarks = (text.match(/[{}()[\]=<>!&|;]/g) || []).length
  const jsKeywords =
    text.match(/\b(?:var|const|function|return|typeof|instanceof|undefined|async|await|try|catch|throw|new)\b/g) ||
    []
  const stringLiterals = text.match(/(["'])(?:\\.|(?!\1).){0,200}\1/g) || []

  if (codeMarks >= 3 && (jsKeywords.length >= 1 || stringLiterals.length >= 1)) return true
  if (codeMarks >= 6 && /[=;{}]/.test(text)) return true
  if (jsKeywords.length >= 3 && codeMarks >= 2) return true
  if (stringLiterals.length >= 2 && codeMarks >= 2) return true
  return false
}

function removeNoise(
  root: Element,
  prefs: PurifyPrefs,
  rulePack: RulePack | null = null,
  host = '',
): void {
  for (const sel of ALWAYS_REMOVE_SELECTORS) {
    safeQueryAll(root, sel).forEach((el) => el.remove())
  }
  for (const sel of STRUCTURAL_REMOVE_SELECTORS) {
    safeQueryAll(root, sel).forEach((el) => el.remove())
  }
  if (prefs.enabled) {
    for (const sel of parseRemoveSelectors(prefs)) {
      safeQueryAll(root, sel).forEach((el) => el.remove())
    }
    if (prefs.siteRules !== false && rulePack && host) {
      for (const sel of getSiteSelectors(rulePack, host)) {
        safeQueryAll(root, sel).forEach((el) => el.remove())
      }
    }
  }
  safeQueryAll(root, '*').forEach((el) => {
    const style = (el.getAttribute('style') || '').toLowerCase()
    if (/display\s*:\s*none|visibility\s*:\s*hidden/.test(style)) el.remove()
  })
  // 在清理后的正文副本中剔除被浏览器当作普通文本渲染的脚本源码。
  const leafCandidates = safeQueryAll(
    root,
    'p, div, pre, code, span, section, article, blockquote, li, td, h1, h2, h3, h4, h5, h6',
  )
  for (const el of leafCandidates) {
    if (el.children.length > 0) continue
    if (looksLikeScriptCode(el.textContent || '')) el.remove()
  }
}

function cloneCleaned(
  root: Element,
  prefs: PurifyPrefs,
  rulePack: RulePack | null = null,
  host = '',
): Element {
  const clone = root.cloneNode(true) as Element
  removeNoise(clone, prefs, rulePack, host)
  return clone
}

function scoreElement(el: Element): number {
  const text = cleanText(el.textContent || '')
  if (!text) return 0
  let linkLength = 0
  const anchors = safeQueryAll(el, 'a')
  anchors.forEach((a) => {
    linkLength += cleanText(a.textContent || '').length
  })
  return text.length - linkLength * 2 - anchors.length * 12
}

function extractWithReadability(
  doc: Document,
  prefs: PurifyPrefs,
  rulePack: RulePack | null,
  host: string,
): Element | null {
  try {
    const clone = doc.cloneNode(true) as Document
    if (!clone || !clone.documentElement) return null
    const article = new Readability(clone, { charThreshold: 120 }).parse()
    if (!article?.content) return null
    const wrapper = doc.createElement('div')
    wrapper.innerHTML = article.content
    removeNoise(wrapper, prefs, rulePack, host)
    return wrapper
  } catch (err) {
    console.warn('[legado-reader] readability extract failed, fallback to heuristics', err)
    return null
  }
}

function pickContentRoot(
  doc: Document,
  prefs: PurifyPrefs,
  rulePack: RulePack | null = null,
  host = '',
): Element | null {
  const body = doc.body || doc.documentElement
  if (!body) return null
  const seen = new Set<Element>()
  const candidates: Element[] = []
  if (prefs.enabled && prefs.siteRules !== false && rulePack && host) {
    for (const sel of getSiteContentSelectors(rulePack, host)) {
      for (const el of safeQueryAll(doc, sel)) {
        if (el === body || el === doc.documentElement || seen.has(el)) continue
        seen.add(el)
        candidates.push(el)
      }
    }
  }
  for (const sel of CONTENT_CANDIDATE_SELECTORS) {
    for (const el of safeQueryAll(doc, sel)) {
      if (el === body || el === doc.documentElement || seen.has(el)) continue
      seen.add(el)
      candidates.push(el)
    }
  }
  const bodyCleaned = cloneCleaned(body, prefs, rulePack, host)
  const bodyScore = scoreElement(bodyCleaned)
  let best: { cleaned: Element; score: number } | null = null
  for (const el of candidates) {
    const cleaned = cloneCleaned(el, prefs, rulePack, host)
    const score = scoreElement(cleaned)
    if (score > 80 && (!best || score > best.score)) best = { cleaned, score }
  }
  const hadBest = !!best && best.score >= bodyScore * 0.55
  const baseline = hadBest && best ? best.cleaned : bodyCleaned
  if (prefs.enabled && prefs.autoDetect !== false) {
    const auto = extractWithReadability(doc, prefs, rulePack, host)
    const autoScore = auto ? scoreElement(auto) : 0
    if (auto && autoScore > 80) {
      // 没有可信候选时 Readability 可去掉页头页脚；已有高置信度容器时仅明显更优才替换。
      if (!hadBest || !best || autoScore > best.score * 1.1) return auto
    }
  }
  return baseline
}

function extractTextLines(root: Element): string[] {
  const doc = root.ownerDocument
  const clone = root.cloneNode(true) as Element
  safeQueryAll(clone, 'br').forEach((br) => {
    const ownerDoc = br.ownerDocument || doc
    if (ownerDoc) br.replaceWith(ownerDoc.createTextNode('\n'))
  })
  const lines: string[] = []
  let buf = ''
  const flush = () => {
    const t = buf.replace(/[ \t\u00a0]+/g, ' ').trim()
    if (t) lines.push(t)
    buf = ''
  }
  const walk = (node: Node) => {
    if (node.nodeType === 3) {
      const parts = (node.textContent || '').split(/\r?\n/)
      parts.forEach((part, i) => {
        if (i > 0) flush()
        buf += part
      })
      return
    }
    if (node.nodeType !== 1) return
    const el = node as Element
    const tag = (el.tagName || '').toUpperCase()
    if (tag === 'BR') {
      flush()
      return
    }
    const isBlock = BLOCK_TAGS.has(tag)
    if (isBlock) flush()
    Array.from(el.childNodes || []).forEach(walk)
    if (isBlock) flush()
  }
  walk(clone)
  flush()
  return lines
}

function findChapterTitle(doc: Document, pageTitle: string): string {
  const selectors = [
    'h1',
    '.chapter-title',
    '.chapter_title',
    '.read-title',
    '.title h1',
    '#chapter-title',
    '.bookname h1',
    '.bookname',
    '.title',
  ]
  for (const sel of selectors) {
    for (const el of safeQueryAll(doc, sel)) {
      const text = cleanText(el.textContent || '')
      if (text && text.length <= 80) return text
    }
  }
  const first = pageTitle.split(/[_|｜\-—–]/)[0].trim()
  if (first && first.length <= 60) return first
  return pageTitle || '正文'
}

interface AnchorInfo {
  text: string
  url: string
  rel: string
  el: Element
}

function collectAnchors(doc: Document, baseUrl: string): AnchorInfo[] {
  const out: AnchorInfo[] = []
  for (const a of safeQueryAll(doc, 'a[href]')) {
    const text = cleanText(a.textContent || '')
    if (!text) continue
    const url = normalizeUrl(a.getAttribute('href') || '', baseUrl)
    if (!url) continue
    out.push({ text, url, rel: (a.getAttribute('rel') || '').toLowerCase(), el: a })
  }
  return out
}

function navScore(text: string, kind: 'prev' | 'next'): number {
  if (text.length > 24) return 0
  const hasPrev = PREV_TEXT_RE.test(text)
  const hasNext = NEXT_TEXT_RE.test(text)
  if (kind === 'prev' && (!hasPrev || hasNext)) return 0
  if (kind === 'next' && (!hasNext || hasPrev)) return 0
  if (/章/.test(text)) return 3
  if (/页/.test(text)) return 2
  return 1
}

function getSeriesNav(doc: Document, baseUrl: string): { prevUrl: string; nextUrl: string } | null {
  const container =
    doc.querySelector('fieldset.series-container') ||
    doc.querySelector('.series-container') ||
    doc.querySelector('.series-nav-left, .series-nav-right')?.parentElement
  if (!container) return null
  const left = container.querySelector('.series-nav-left a[href]')
  const right = container.querySelector('.series-nav-right a[href]')
  const prevUrl = left ? normalizeUrl(left.getAttribute('href') || '', baseUrl) : ''
  const nextUrl = right ? normalizeUrl(right.getAttribute('href') || '', baseUrl) : ''
  return { prevUrl, nextUrl }
}

function isInsidePostNavigation(a: Element): boolean {
  try {
    if (typeof a.closest === 'function') {
      return !!a.closest('.post-navigation, nav.navigation, .nav-links')
    }
  } catch {
    /* ignore */
  }
  return false
}

function findNavigation(
  doc: Document,
  baseUrl: string,
): { prevUrl: string; nextUrl: string; catalogUrl: string } {
  // 1) WordPress 系列插件（houhuayuan.vip / zhaoze.net 使用）：系列容器内的上一章/下一章最准确
  const seriesNav = getSeriesNav(doc, baseUrl)
  if (seriesNav) {
    let catalogUrl = ''
    for (const a of collectAnchors(doc, baseUrl)) {
      if (a.text.length <= 16 && CATALOG_TEXT_RE.test(a.text)) {
        catalogUrl = a.url
        break
      }
    }
    return { ...seriesNav, catalogUrl }
  }

  // 2) 通用页面：按链接文字识别上一章/下一章，排除博客「上一篇/下一篇」文章导航
  const anchors = collectAnchors(doc, baseUrl)
  let prevUrl = ''
  let prevScore = 0
  let nextUrl = ''
  let nextScore = 0
  let catalogUrl = ''
  for (const a of anchors) {
    if (isInsidePostNavigation(a.el)) continue
    const ps = navScore(a.text, 'prev')
    if (ps > prevScore) {
      prevScore = ps
      prevUrl = a.url
    }
    const ns = navScore(a.text, 'next')
    if (ns > nextScore) {
      nextScore = ns
      nextUrl = a.url
    }
    if (!catalogUrl && a.text.length <= 16 && CATALOG_TEXT_RE.test(a.text)) {
      catalogUrl = a.url
    }
    const looksLikePostNav = /上一篇|下一篇|上篇文章|下篇文章/.test(a.text)
    if (!prevUrl && a.rel.includes('prev') && !looksLikePostNav) prevUrl = a.url
    if (!nextUrl && a.rel.includes('next') && !looksLikePostNav) nextUrl = a.url
  }
  // rel=prev/next 兜底也排除文章导航容器与「文章」字样
  if (!prevUrl) {
    for (const el of safeQueryAll(doc, 'a[rel="prev"]')) {
      if (isInsidePostNavigation(el)) continue
      if (/上一篇|上篇文章/.test(cleanText(el.textContent || ''))) continue
      const url = normalizeUrl(el.getAttribute('href') || '', baseUrl)
      if (url) {
        prevUrl = url
        break
      }
    }
  }
  if (!nextUrl) {
    for (const el of safeQueryAll(doc, 'a[rel="next"]')) {
      if (isInsidePostNavigation(el)) continue
      if (/下一篇|下篇文章/.test(cleanText(el.textContent || ''))) continue
      const url = normalizeUrl(el.getAttribute('href') || '', baseUrl)
      if (url) {
        nextUrl = url
        break
      }
    }
  }
  return { prevUrl, nextUrl, catalogUrl }
}

function isChapterLikeText(text: string): boolean {
  if (!text || text.length > 80) return false
  return CHAPTER_LINK_RE.test(text)
}

/**
 * 系列插件目录（.seriesbox / .serieslist-ul）通常只列出其他章节，不包含当前章；
 * 结合 .series-container 的上一章/下一章把当前章插回正确位置，得到完整且有序的目录。
 */
function extractSeriesCatalog(doc: Document, baseUrl: string): CatalogLink[] {
  const box = doc.querySelector('.seriesbox') || doc.querySelector('.serieslist-ul')
  if (!box) return []
  const links: CatalogLink[] = []
  const seen = new Set<string>()
  for (const a of safeQueryAll(box, 'a[href]')) {
    const url = normalizeUrl(a.getAttribute('href') || '', baseUrl)
    if (!url) continue
    const title = cleanText(a.getAttribute('title') || a.textContent || '')
    if (!title || title.length > 80) continue
    if (seen.has(url)) continue
    seen.add(url)
    links.push({ title, url })
  }
  if (links.length === 0) return []
  const nav = getSeriesNav(doc, baseUrl)
  const currentTitle = findChapterTitle(doc, cleanText(doc.title || ''))
  const current: CatalogLink = { title: currentTitle, url: baseUrl }
  if (links.some((l) => l.url === baseUrl)) return links
  let insertAt = 0
  if (nav?.prevUrl) {
    const idx = links.findIndex((l) => l.url === nav.prevUrl)
    insertAt = idx >= 0 ? idx + 1 : 0
  } else if (nav?.nextUrl) {
    const idx = links.findIndex((l) => l.url === nav.nextUrl)
    insertAt = idx >= 0 ? idx : 0
  } else {
    insertAt = links.length
  }
  const result = links.slice()
  result.splice(insertAt, 0, current)
  return result
}

export function extractCatalogLinks(doc: Document, baseUrl: string): CatalogLink[] {
  const seriesCatalog = extractSeriesCatalog(doc, baseUrl)
  if (seriesCatalog.length >= 2) return seriesCatalog
  const anchors = collectAnchors(doc, baseUrl).filter((a) => a.url !== baseUrl)
  const chapterAnchors = anchors.filter((a) => isChapterLikeText(a.text))
  const groups = new Map<Element, AnchorInfo[]>()
  for (const a of chapterAnchors) {
    const parent = a.el.parentElement
    if (!parent) continue
    const list = groups.get(parent) || []
    list.push(a)
    groups.set(parent, list)
  }
  let best: AnchorInfo[] = []
  for (const group of groups.values()) {
    if (group.length > best.length) best = group
  }
  if (best.length < 3) best = chapterAnchors
  if (best.length < 3) {
    const fallbackSelectors = [
      '#list a',
      '.chapter-list a',
      '.listmain a',
      '.catalog a',
      '.mulu a',
      '.volume a',
      'dl a',
    ]
    const found: AnchorInfo[] = []
    for (const sel of fallbackSelectors) {
      for (const el of safeQueryAll(doc, sel)) {
        const text = cleanText(el.textContent || '')
        const url = normalizeUrl(el.getAttribute('href') || '', baseUrl)
        if (text && url && text.length <= 80) found.push({ text, url, rel: '', el })
      }
      if (found.length >= 3) break
    }
    if (found.length >= 3) best = found
  }
  const result: CatalogLink[] = []
  const seen = new Set<string>()
  for (const a of best) {
    if (seen.has(a.url)) continue
    seen.add(a.url)
    result.push({ title: a.text, url: a.url })
  }
  for (const opt of safeQueryAll(doc, 'select option')) {
    const text = cleanText(opt.textContent || '')
    const rawValue = opt.getAttribute('value') || ''
    const url = normalizeUrl(rawValue, baseUrl)
    if (!url || seen.has(url) || !text || text.length > 80) continue
    if (!isChapterLikeText(text) && !/^\d+$/.test(rawValue)) continue
    seen.add(url)
    result.push({ title: text, url })
  }
  return result.slice(0, 1000)
}

export function extractChapter(
  doc: Document,
  url: string,
  purify: PurifyPrefs,
  rulePack: RulePack | null = null,
): ExtractedChapter {
  const pageTitle = cleanText(doc.title || '')
  const chapterTitle = findChapterTitle(doc, pageTitle)
  let host = ''
  try {
    host = new URL(url).hostname
  } catch {
    /* ignore */
  }
  const contentRoot = pickContentRoot(doc, purify, rulePack, host)
  const rawLines: string[] = contentRoot ? extractTextLines(contentRoot) : []
  const replaces = purify.enabled ? parseReplaceRules(purify.replaceRules) : []
  if (purify.enabled && purify.siteRules !== false && rulePack && host) {
    for (const rule of getSiteReplacements(rulePack, host)) {
      if (!rule.pattern || rule.pattern.startsWith('@js:') || rule.replacement.startsWith('@js:')) continue
      try {
        const flags = (rule.flags || 'g').includes('g') ? rule.flags || 'g' : `${rule.flags || ''}g`
        replaces.push({ pattern: new RegExp(rule.pattern, flags), replacement: rule.replacement })
      } catch {
        /* ignore invalid community regex */
      }
    }
  }
  const cleaned: string[] = []
  let previous = ''
  for (const raw of rawLines) {
    let line = cleanText(raw)
    if (!line) continue
    // 脚本源码不是小说正文：即使关闭净化，也不能把广告 JS 当作章节文字显示。
    if (looksLikeScriptCode(line)) continue
    if (purify.enabled) {
      line = applyReplaceRules(line, replaces)
      if (!line) continue
      if (looksLikeScriptCode(line)) continue
      if (line.length < 120 && BUILTIN_NOISE_LINE.test(line)) continue
      if (NAV_ONLY_LINE.test(line)) continue
    }
    if ((line === chapterTitle || line === pageTitle) && cleaned.length < 2) continue
    if (line === previous) continue
    previous = line
    cleaned.push(line)
  }
  const nav = findNavigation(doc, url)
  const catalogLinks = extractCatalogLinks(doc, url)
  host = ''
  try {
    host = new URL(url).host
  } catch {
    /* ignore */
  }
  return {
    url,
    host,
    pageTitle,
    chapterTitle,
    paragraphs: cleaned,
    prevUrl: nav.prevUrl,
    nextUrl: nav.nextUrl,
    catalogUrl: nav.catalogUrl,
    catalogLinks,
  }
}

export function extractCatalog(doc: Document, baseUrl: string): CatalogLink[] {
  return extractCatalogLinks(doc, baseUrl)
}
