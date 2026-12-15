import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseHTML } from 'linkedom'
import { createDefaultPurify } from '../src/shared/defaults'
import {
  applyReplaceRules,
  extractCatalog,
  extractChapter,
  looksLikeScriptCode,
  parseReplaceRules,
} from '../src/shared/parser'

function loadDoc(name: string): Document {
  const html = readFileSync(resolve(process.cwd(), 'tests/fixtures', name), 'utf8')
  return parseHTML(html).document as unknown as Document
}

const CHAPTER1_URL = 'https://novel.example.com/book/1/1.html'
const CHAPTER2_URL = 'https://novel.example.com/book/1/2.html'

describe('网页小说章节识别与净化', () => {
  it('提取标题、正文、上下章与目录链接', () => {
    const doc = loadDoc('chapter1.html')
    const ch = extractChapter(doc, CHAPTER1_URL, createDefaultPurify())
    expect(ch.chapterTitle).toBe('第1章 初入青石巷')
    expect(ch.paragraphs.length).toBe(7)
    expect(ch.paragraphs.join('')).toContain('暮色落在青石巷口')
    expect(ch.paragraphs.join('')).toContain('这一行应被自定义净化选择器移除')
    expect(ch.paragraphs.join('')).not.toContain('请收藏本站')
    expect(ch.paragraphs.join('')).not.toContain('广告位')
    expect(ch.nextUrl).toBe('https://novel.example.com/book/1/chapter2.html')
    expect(ch.catalogUrl).toBe('https://novel.example.com/book/1/catalog.html')
    expect(ch.prevUrl).toBe('')
    expect(ch.host).toBe('novel.example.com')
  })

  it('关闭净化时保留站点噪声文字，但仍移除 script 与广告节点', () => {
    const doc = loadDoc('chapter1.html')
    const purify = { ...createDefaultPurify(), enabled: false }
    const ch = extractChapter(doc, CHAPTER1_URL, purify)
    expect(ch.paragraphs.length).toBe(8)
    expect(ch.paragraphs.join('')).toContain('请收藏本站')
    expect(ch.paragraphs.join('')).not.toContain('广告位')
    expect(ch.paragraphs.join('')).not.toContain('ad script')
  })

  it('识别上一章/下一章并优先选择“章”链接', () => {
    const doc = loadDoc('chapter2.html')
    const ch = extractChapter(doc, CHAPTER2_URL, createDefaultPurify())
    expect(ch.prevUrl).toBe('https://novel.example.com/book/1/chapter1.html')
    expect(ch.nextUrl).toBe('https://novel.example.com/book/1/chapter3.html')
    expect(ch.catalogUrl).toBe('https://novel.example.com/book/1/catalog.html')
  })

  it('支持自定义移除选择器与正则替换规则', () => {
    const purify = {
      ...createDefaultPurify(),
      removeSelectors: '.custom-remove',
      replaceRules: '青石巷=>长街',
    }
    const doc = loadDoc('chapter1.html')
    const ch = extractChapter(doc, CHAPTER1_URL, purify)
    expect(ch.paragraphs.join('')).toContain('长街')
    expect(ch.paragraphs.join('')).not.toContain('青石巷')
    expect(ch.paragraphs.join('')).not.toContain('自定义净化选择器移除')
    expect(ch.paragraphs.length).toBe(6)
    expect(ch.nextUrl).toBe('https://novel.example.com/book/1/chapter2.html')
  })

  it('正则规则解析：忽略非法行与非法正则', () => {
    const rules = parseReplaceRules('广告=>\n[非法=>(x)\nfoo=>bar')
    expect(rules.length).toBe(2)
    expect(applyReplaceRules('foo广告', rules)).toBe('bar')
  })

  it('从目录页提取章节列表', () => {
    const doc = loadDoc('catalog.html')
    const links = extractCatalog(doc, 'https://novel.example.com/book/1/catalog.html')
    expect(links.length).toBe(4)
    expect(links[0].title).toBe('第1章 初入青石巷')
    expect(links[0].url).toBe('https://novel.example.com/book/1/chapter1.html')
    expect(links[3].title).toBe('第4章 雨落青瓦')
  })

  it('识别被渲染成正文文本的广告 JavaScript 源码，且不误伤普通中文段落', () => {
    expect(looksLikeScriptCode('window.advanced_ads_ready=function(e,a)')).toBe(true)
    expect(looksLikeScriptCode('{a=all"complete";var')).toBe(true)
    expect(looksLikeScriptCode('d=function(e)')).toBe(true)
    expect(looksLikeScriptCode('{return"interactive"===a?"loading"!==e:"complete"===e};d(')).toBe(true)
    expect(looksLikeScriptCode('document.readyState)?')).toBe(true)
    expect(looksLikeScriptCode('e():document.addEventListener("readystatechange",(function(a)')).toBe(true)
    expect(looksLikeScriptCode('{d(a.target.readyState)&&e()')).toBe(true)
    expect(looksLikeScriptCode('})')).toBe(true)
    expect(looksLikeScriptCode('他说：window 是窗户，document 是文件，这些词在故事里只是普通文字。')).toBe(false)
    expect(looksLikeScriptCode('暮色落在青石巷口，风从屋檐下穿过，带着潮湿的桂花香。')).toBe(false)
  })

  it('剔除正文内被当作普通段落渲染的广告脚本，关闭净化时也生效', () => {
    const html = `<!doctype html><html><head><title>第 37 章 起步 – 示例站</title></head><body>
      <article class="post">
        <h1 class="entry-title">第 37 章 起步</h1>
        <div class="entry-content">
          <p class="wp-block-paragraph">这是正常的第一段正文。</p>
          <p>window.advanced_ads_ready=function(e,a)</p>
          <p>{a=all"complete";var</p>
          <p>d=function(e)</p>
          <p>{return"interactive"===a?"loading"!==e:"complete"===e};d(</p>
          <p>document.readyState)?</p>
          <p>e():document.addEventListener("readystatechange",(function(a)</p>
          <p>{d(a.target.readyState)&&e()}</p>
          <p>})</p>
          <p>这是正常的第二段正文。</p>
          <div class="advads"><p>广告容器内的内容不应出现</p></div>
        </div>
      </article>
    </body></html>`
    const url = 'https://zhaoze.net/chapter-37'
    const enabled = extractChapter(parseHTML(html).document as unknown as Document, url, createDefaultPurify())
    expect(enabled.paragraphs).toEqual(['这是正常的第一段正文。', '这是正常的第二段正文。'])
    const disabled = extractChapter(
      parseHTML(html).document as unknown as Document,
      url,
      { ...createDefaultPurify(), enabled: false },
    )
    expect(disabled.paragraphs).toEqual(['这是正常的第一段正文。', '这是正常的第二段正文。'])
  })
})

describe('WordPress 系列章节页（houhuayuan.vip / zhaoze.net 结构）', () => {
  function makeSeriesDoc(opts: {
    currentUrl: string
    h1: string
    series: [string, string][]
    left?: [string, string]
    right?: [string, string]
    postPrev?: string
    postNext?: string
  }): Document {
    const seriesHtml = opts.series
      .map(([href, title]) => `<li class="serieslist-li"><a href="${href}" title="${title}">${title}</a></li>`)
      .join('')
    const leftHtml = opts.left
      ? `<span class="series-nav-left"><a href="${opts.left[0]}">${opts.left[1]}</a></span>`
      : '<span class="series-nav-left"></span>'
    const rightHtml = opts.right
      ? `<span class="series-nav-right"><a href="${opts.right[0]}">${opts.right[1]}</a></span>`
      : '<span class="series-nav-right"></span>'
    const postNav = `${
      opts.postPrev
        ? `<div class="nav-previous"><a href="${opts.postPrev}" rel="prev">上一篇 上篇文章： 第 11 章 别的书</a></div>`
        : ''
    }${
      opts.postNext
        ? `<div class="nav-next"><a href="${opts.postNext}" rel="next">下一篇 下篇文章： 第 1 章 另一本书</a></div>`
        : ''
    }`
    const html = `<!doctype html><html><head><title>${opts.h1} – 示例站</title></head><body>
      <article class="post">
        <header class="entry-header"><h1 class="entry-title">${opts.h1}</h1></header>
        <div class="entry-content">
          <div id="series-part-data" class="seriesmeta"></div>
          <div class="seriesbox"><div class="center"><p>目录</p></div><ul class="serieslist-ul">${seriesHtml}</ul></div>
          <p class="wp-block-paragraph">这是正文第一段，用于验证净化后不会混入章节列表与广告注入内容。</p>
          <p class="wp-block-paragraph">这是正文第二段，仍然属于当前章节的正文内容。</p>
          <div id="zhaoz-123456" class="zhaoz-before-end-of-content zhaoz-entity-placement"><p class="link">推广文字不应出现在正文中</p><script>var noise = "should be removed"</script></div>
          <fieldset class="series-container">${leftHtml}${rightHtml}</fieldset>
          <div class="clear-me"></div><span class="bb-likes">赞</span><div class="bb-fav">收藏</div>
        </div>
        <div class="entry-content author-words">作者的话不应进入正文</div>
        <nav class="navigation post-navigation" aria-label="文章"><div class="nav-links">${postNav}</div></nav>
      </article>
    </body></html>`
    return parseHTML(html).document as unknown as Document
  }

  const BASE = 'https://zhaoze.net'

  it('中间章节：正确识别上下章与完整目录，且正文不含重复章节列表/注入块/互动按钮', () => {
    const doc = makeSeriesDoc({
      currentUrl: `${BASE}/ch2`,
      h1: '第 2 章 中间章',
      series: [
        ['/ch1', '第 1 章'],
        ['/ch3', '第 3 章'],
        ['/ch4', '第 4 章'],
      ],
      left: ['/ch1', '<< 第 1 章'],
      right: ['/ch3', '第 3 章 >>'],
      postPrev: '/other-prev',
      postNext: '/other-next',
    })
    const ch = extractChapter(doc, `${BASE}/ch2`, createDefaultPurify())
    expect(ch.chapterTitle).toBe('第 2 章 中间章')
    expect(ch.paragraphs.length).toBe(2)
    expect(ch.paragraphs.join('')).not.toContain('目录')
    expect(ch.paragraphs.join('')).not.toContain('推广文字')
    expect(ch.paragraphs.join('')).not.toContain('作者的话')
    expect(ch.paragraphs.join('')).not.toContain('收藏')
    expect(ch.prevUrl).toBe(`${BASE}/ch1`)
    expect(ch.nextUrl).toBe(`${BASE}/ch3`)
    expect(ch.catalogLinks.map((l) => l.url)).toEqual([
      `${BASE}/ch1`,
      `${BASE}/ch2`,
      `${BASE}/ch3`,
      `${BASE}/ch4`,
    ])
    expect(ch.catalogLinks[1].title).toBe('第 2 章 中间章')
  })

  it('最后一章：上一章准确、下一章为空，不回退到博客“下一篇”文章导航', () => {
    const doc = makeSeriesDoc({
      currentUrl: `${BASE}/ch9`,
      h1: '第 9 章 终章',
      series: [
        ['/ch1', '第 1 章'],
        ['/ch8', '第 8 章'],
      ],
      left: ['/ch8', '<< 第 8 章'],
      right: undefined,
      postPrev: '/other-prev',
      postNext: '/other-next',
    })
    const ch = extractChapter(doc, `${BASE}/ch9`, createDefaultPurify())
    expect(ch.prevUrl).toBe(`${BASE}/ch8`)
    expect(ch.nextUrl).toBe('')
    expect(ch.catalogLinks.map((l) => l.url)).toEqual([
      `${BASE}/ch1`,
      `${BASE}/ch8`,
      `${BASE}/ch9`,
    ])
  })

  it('第一章：上一章为空，不回退到博客“上一篇”文章导航；目录当前章插入到最前', () => {
    const doc = makeSeriesDoc({
      currentUrl: `${BASE}/ch1`,
      h1: '第 1 章 开篇',
      series: [
        ['/ch2', '第 2 章'],
        ['/ch3', '第 3 章'],
      ],
      left: undefined,
      right: ['/ch2', '第 2 章 >>'],
      postPrev: '/other-prev',
      postNext: '/other-next',
    })
    const ch = extractChapter(doc, `${BASE}/ch1`, createDefaultPurify())
    expect(ch.prevUrl).toBe('')
    expect(ch.nextUrl).toBe(`${BASE}/ch2`)
    expect(ch.catalogLinks.map((l) => l.url)).toEqual([
      `${BASE}/ch1`,
      `${BASE}/ch2`,
      `${BASE}/ch3`,
    ])
  })
})
