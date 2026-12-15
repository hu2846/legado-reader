import type { CatalogLink, ExtractedChapter, PurifyPrefs } from './types'
import { cleanText } from './readerMath'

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

function removeNoise(root: Element, prefs: PurifyPrefs): void {
  for (const sel of STRUCTURAL_REMOVE_SELECTORS) {
    safeQueryAll(root, sel).forEach((el) => el.remove())
  }
  if (prefs.enabled) {
    for (const sel of parseRemoveSelectors(prefs)) {
      safeQueryAll(root, sel).forEach((el) => el.remove())
    }
  }
  safeQueryAll(root, '*').forEach((el) => {
    const style = (el.getAttribute('style') || '').toLowerCase()
    if (/display\s*:\s*none|visibility\s*:\s*hidden/.test(style)) el.remove()
  })
}

function cloneCleaned(root: Element, prefs: PurifyPrefs): Element {
  const clone = root.cloneNode(true) as Element
  removeNoise(clone, prefs)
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

function pickContentRoot(doc: Document, prefs: PurifyPrefs): Element | null {
  const body = doc.body || doc.documentElement
  if (!body) return null
  const seen = new Set<Element>()
  const candidates: Element[] = []
  for (const sel of CONTENT_CANDIDATE_SELECTORS) {
    for (const el of safeQueryAll(doc, sel)) {
      if (el === body || el === doc.documentElement || seen.has(el)) continue
      seen.add(el)
      candidates.push(el)
    }
  }
  const bodyCleaned = cloneCleaned(body, prefs)
  const bodyScore = scoreElement(bodyCleaned)
  let best: { cleaned: Element; score: number } | null = null
  for (const el of candidates) {
    const cleaned = cloneCleaned(el, prefs)
    const score = scoreElement(cleaned)
    if (score > 80 && (!best || score > best.score)) best = { cleaned, score }
  }
  if (best && best.score >= bodyScore * 0.55) return best.cleaned
  return bodyCleaned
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

function findNavigation(
  doc: Document,
  baseUrl: string,
): { prevUrl: string; nextUrl: string; catalogUrl: string } {
  const anchors = collectAnchors(doc, baseUrl)
  let prevUrl = ''
  let prevScore = 0
  let nextUrl = ''
  let nextScore = 0
  let catalogUrl = ''
  for (const a of anchors) {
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
    if (!prevUrl && a.rel.includes('prev')) prevUrl = a.url
    if (!nextUrl && a.rel.includes('next')) nextUrl = a.url
  }
  return { prevUrl, nextUrl, catalogUrl }
}

function isChapterLikeText(text: string): boolean {
  if (!text || text.length > 80) return false
  return CHAPTER_LINK_RE.test(text)
}

export function extractCatalogLinks(doc: Document, baseUrl: string): CatalogLink[] {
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
): ExtractedChapter {
  const pageTitle = cleanText(doc.title || '')
  const chapterTitle = findChapterTitle(doc, pageTitle)
  const contentRoot = pickContentRoot(doc, purify)
  const rawLines: string[] = contentRoot ? extractTextLines(contentRoot) : []
  const replaces = purify.enabled ? parseReplaceRules(purify.replaceRules) : []
  const cleaned: string[] = []
  let previous = ''
  for (const raw of rawLines) {
    let line = cleanText(raw)
    if (!line) continue
    if (purify.enabled) {
      line = applyReplaceRules(line, replaces)
      if (!line) continue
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
  let host = ''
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
