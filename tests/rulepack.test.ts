import { describe, expect, it } from 'vitest'
import { parseHTML } from 'linkedom'
import { createDefaultPurify } from '../src/shared/defaults'
import {
  BUILTIN_OFFICIAL_SOURCE_ID,
  BUILTIN_RULE_SOURCES,
  getBuiltinRulePack,
  getSiteContentSelectors,
  getSiteReplacements,
  getSiteSelectors,
  hostMatchesDomain,
  normalizeRuleSourceUrl,
  parseRulePack,
} from '../src/shared/rulepack'
import { extractChapter } from '../src/shared/parser'

describe('社区规则包解析与域名匹配', () => {
  it('内置规则源列表包含官方与社区预设，默认回退到官方内置规则', () => {
    expect(BUILTIN_RULE_SOURCES.length).toBeGreaterThanOrEqual(4)
    expect(BUILTIN_RULE_SOURCES.some((s) => s.id === BUILTIN_OFFICIAL_SOURCE_ID)).toBe(true)
    expect(BUILTIN_RULE_SOURCES.some((s) => s.id.includes('FiltersRegistry'))).toBe(true)
    expect(normalizeRuleSourceUrl('')).toBe(BUILTIN_OFFICIAL_SOURCE_ID)
    const builtin = getBuiltinRulePack('')
    expect(builtin?.name).toBe('Legado Reader 官方规则')
    expect(builtin?.selectors.length).toBeGreaterThan(10)
    expect(getSiteSelectors(builtin, 'www.zhaoze.net')).toContain('.seriesbox')
    expect(getSiteSelectors(builtin, 'www.houhuayuan.vip')).toContain('.seriesbox')
  })

  it('解析标准 JSON 规则包，并按域名与子域名匹配，尊重例外选择器', () => {
    const pack = parseRulePack(
      JSON.stringify({
        name: '测试规则',
        version: '1.0',
        selectors: [{ domain: 'zhaoze.net', selector: '.community-ad' }, '.global-noise'],
        exceptions: [{ domain: 'zhaoze.net', selector: '.keep-me' }],
        contentSelectors: [{ domain: 'zhaoze.net', selector: '.entry-content' }],
        replacements: [
          { domain: 'zhaoze.net', pattern: '广告词', replacement: '' },
          { pattern: '@js:evil()', replacement: '' },
          { pattern: 'x', replacement: '@js:evil()' },
        ],
      }),
    )
    expect(pack.name).toBe('测试规则')
    expect(hostMatchesDomain('www.zhaoze.net', 'zhaoze.net')).toBe(true)
    expect(hostMatchesDomain('zhaoze.net', 'zhaoze.net')).toBe(true)
    expect(hostMatchesDomain('evil-zhaoze.net', 'zhaoze.net')).toBe(false)
    expect(getSiteSelectors(pack, 'zhaoze.net')).toEqual(['.community-ad', '.global-noise'])
    expect(getSiteSelectors(pack, 'other.example')).toEqual(['.global-noise'])
    expect(getSiteContentSelectors(pack, 'www.zhaoze.net')).toEqual(['.entry-content'])
    expect(getSiteReplacements(pack, 'zhaoze.net')).toEqual([
      { pattern: '广告词', replacement: '', flags: 'g', domain: 'zhaoze.net' },
    ])
  })

  it('解析 AdGuard / EasyList CSS 规则，忽略网络规则与脚本/过程式规则', () => {
    const text = `
! comment
##.global-ad
zhaoze.net##.site-ad
zhaoze.net#@#.keep-me
zhaoze.net##.overlay:has-text(广告)
zhaoze.net#?#.procedural-ignore
||zhaoze.net/ads.js$script
sub.zhaoze.net##.sub-ad
`
    const pack = parseRulePack(text, 'EasyList 子集')
    expect(getSiteSelectors(pack, 'zhaoze.net')).toEqual(['.global-ad', '.site-ad'])
    expect(getSiteSelectors(pack, 'sub.zhaoze.net')).toEqual(['.global-ad', '.site-ad', '.sub-ad'])
    expect(getSiteSelectors(pack, 'example.com')).toEqual(['.global-ad'])
    expect(pack.exceptions).toEqual([{ selector: '.keep-me', domain: 'zhaoze.net' }])
  })

  it('Legado 替换规则只保留关闭 JS 后的安全正则/文本规则', () => {
    const pack = parseRulePack([
      { pattern: '广告', replacement: '', isRegex: false, isEnabled: true },
      { pattern: 'a.b', replacement: 'x', isRegex: true, isEnabled: true },
      { pattern: 'bad', replacement: '@js:evil()', isRegex: true, isEnabled: true },
      { pattern: 'disabled', replacement: '', isRegex: true, isEnabled: false },
    ])
    expect(pack.replacements).toEqual([
      { pattern: '广告', replacement: '', flags: 'g' },
      { pattern: 'a.b', replacement: 'x', flags: 'g' },
    ])
  })

  it('Legado 书源只提取简单 CSS 内容选择器与普通 replaceRegex', () => {
    const pack = parseRulePack([
      {
        bookSourceUrl: 'https://www.example.com',
        ruleContent: {
          content: '@css:.chapter-content',
          replaceRegex: '广告词##',
        },
      },
      {
        bookSourceUrl: 'https://js.example.com',
        ruleContent: { content: '<js>return document.body.innerText;</js>' },
      },
    ])
    expect(getSiteContentSelectors(pack, 'www.example.com')).toEqual(['.chapter-content'])
    expect(getSiteContentSelectors(pack, 'js.example.com')).toEqual([])
    expect(getSiteReplacements(pack, 'www.example.com')).toEqual([
      { pattern: '广告词', replacement: '', flags: 'g', domain: 'www.example.com' },
    ])
  })
})

describe('规则包作用于章节提取', () => {
  it('命中站点后移除对应节点并应用安全替换，关闭站点规则时不生效', () => {
    const html = `<!doctype html><html><head><title>第 37 章 起步</title></head><body>
      <article>
        <div class="entry-content">
          <h1>第 37 章 起步</h1>
          <p>第一段正文，包含广告词。</p>
          <div class="community-ad"><p>社区规则应移除的广告块</p></div>
          <p>第二段正文。</p>
        </div>
      </article>
    </body></html>`
    const pack = parseRulePack({
      selectors: [{ domain: 'zhaoze.net', selector: '.community-ad' }],
      contentSelectors: [{ domain: 'zhaoze.net', selector: '.entry-content' }],
      replacements: [{ domain: 'zhaoze.net', pattern: '广告词', replacement: '' }],
    })
    const purify = createDefaultPurify()
    const withRules = extractChapter(
      parseHTML(html).document as unknown as Document,
      'https://zhaoze.net/ch37',
      purify,
      pack,
    )
    expect(withRules.paragraphs.join('')).not.toContain('社区规则应移除')
    expect(withRules.paragraphs.join('')).not.toContain('广告词')
    expect(withRules.paragraphs.join('')).toContain('第一段正文')
    expect(withRules.paragraphs.join('')).toContain('第二段正文')

    const withoutSiteRules = extractChapter(
      parseHTML(html).document as unknown as Document,
      'https://zhaoze.net/ch37',
      { ...purify, siteRules: false },
      pack,
    )
    expect(withoutSiteRules.paragraphs.join('')).toContain('社区规则应移除的广告块')
    expect(withoutSiteRules.paragraphs.join('')).toContain('广告词')
  })
})
