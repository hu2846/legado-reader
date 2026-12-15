import { afterEach, describe, expect, it, vi } from 'vitest'
import { createDefaultSettings } from '../src/shared/defaults'
import { deepMerge } from '../src/shared/settings'
import {
  basicAuthHeader,
  joinWebDavUrl,
  webdavDownload,
  webdavTest,
  webdavUpload,
} from '../src/shared/webdav'
import type { WebDavConfig } from '../src/shared/types'

const config: WebDavConfig = {
  url: 'https://dav.example.com/',
  username: 'user',
  password: 'pass',
  remotePath: '/legado-reader/settings.json',
  autoSync: true,
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('WebDAV 设置备份 / 恢复接口', () => {
  it('拼接 URL 并生成 Basic Authorization', () => {
    expect(joinWebDavUrl(config)).toBe('https://dav.example.com/legado-reader/settings.json')
    expect(joinWebDavUrl({ ...config, remotePath: '' })).toBe('https://dav.example.com')
    expect(basicAuthHeader('user', 'pass')).toBe(`Basic ${btoa('user:pass')}`)
    expect(() => joinWebDavUrl({ ...config, url: '' })).toThrow()
  })

  it('上传使用 PUT + JSON + Authorization', async () => {
    const settings = createDefaultSettings()
    settings.readConfigs[0].fontSize = 24
    const fetchMock = vi.fn(async () => new Response('', { status: 201 }))
    vi.stubGlobal('fetch', fetchMock)
    const res = await webdavUpload(config, settings)
    expect(res.ok).toBe(true)
    expect(res.status).toBe(201)
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe('https://dav.example.com/legado-reader/settings.json')
    expect(init.method).toBe('PUT')
    expect((init.headers as Record<string, string>).Authorization).toBe(
      `Basic ${btoa('user:pass')}`,
    )
    expect(JSON.parse(String(init.body)).readConfigs[0].fontSize).toBe(24)
  })

  it('下载解析 JSON 设置并拒绝非法响应', async () => {
    const settings = createDefaultSettings()
    settings.readConfigs[0].fontSize = 30
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify(settings), { status: 200 })),
    )
    const res = await webdavDownload(config)
    expect(res.ok).toBe(true)
    expect(res.settings?.readConfigs[0].fontSize).toBe(30)

    vi.stubGlobal('fetch', vi.fn(async () => new Response('not json', { status: 200 })))
    const bad = await webdavDownload(config)
    expect(bad.ok).toBe(false)
  })

  it('测试连接接受 200/207，失败返回错误信息', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 207 })))
    expect((await webdavTest(config)).ok).toBe(true)

    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 401 })))
    const fail = await webdavTest(config)
    expect(fail.ok).toBe(false)
    expect(fail.status).toBe(401)
  })

  it('旧版设置没有 autoSync 字段时，合并默认配置后自动同步为开启', () => {
    const merged = deepMerge(createDefaultSettings(), {
      webdav: {
        url: 'https://dav.example.com',
        username: 'user',
        password: 'pass',
        remotePath: 'legado-reader/settings.json',
      },
    })
    expect(merged.webdav.autoSync).toBe(true)
  })
})
