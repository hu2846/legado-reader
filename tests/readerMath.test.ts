import { describe, expect, it } from 'vitest'
import { clamp, cleanText, isHttpUrl } from '../src/shared/readerMath'
import {
  createDefaultReadConfig,
  CUSTOM_THEME_INDEX,
  resolveTheme,
} from '../src/shared/defaults'

describe('readerMath 基础函数', () => {
  it('clamp 限制数字范围', () => {
    expect(clamp(5, 10, 20)).toBe(10)
    expect(clamp(25, 10, 20)).toBe(20)
    expect(clamp(15, 10, 20)).toBe(15)
  })

  it('cleanText 折叠空白并去首尾空格', () => {
    expect(cleanText('  你好\n\t世界  ')).toBe('你好 世界')
  })

  it('isHttpUrl 只接受 http/https', () => {
    expect(isHttpUrl('https://example.com/a')).toBe(true)
    expect(isHttpUrl('http://example.com')).toBe(true)
    expect(isHttpUrl('javascript:void(0)')).toBe(false)
    expect(isHttpUrl('file:///C:/a.html')).toBe(false)
  })

  it('resolveTheme 支持自定义主题颜色', () => {
    const config = createDefaultReadConfig()
    config.theme = CUSTOM_THEME_INDEX
    config.customTheme = {
      ...config.customTheme,
      bg: '#123456',
      text: '#abcdef',
      accent: '#ff8800',
      barBg: '#101010',
      barText: '#eeeeee',
      border: '#333333',
      night: true,
    }
    const theme = resolveTheme(config)
    expect(theme.bg).toBe('#123456')
    expect(theme.text).toBe('#abcdef')
    expect(theme.accent).toBe('#ff8800')
    expect(theme.barBg).toBe('#101010')
    expect(theme.night).toBe(true)
  })
})
