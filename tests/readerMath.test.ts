import { describe, expect, it } from 'vitest'
import { clamp, cleanText, isHttpUrl } from '../src/shared/readerMath'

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
})
