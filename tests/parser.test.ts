import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseHTML } from 'linkedom'
import { createDefaultPurify } from '../src/shared/defaults'
import {
  applyReplaceRules,
  extractCatalog,
  extractChapter,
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
})
