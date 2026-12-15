import type { ReaderSettings, WebDavConfig } from './types'

export function joinWebDavUrl(config: WebDavConfig): string {
  const base = (config.url || '').trim().replace(/\/+$/, '')
  if (!base) throw new Error('未配置 WebDAV 地址')
  const path = (config.remotePath || '')
    .trim()
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
  if (!path) return base
  return `${base}/${path.split('/').filter(Boolean).map(encodeURIComponent).join('/')}`
}

export function basicAuthHeader(username: string, password: string): string {
  const bytes = new TextEncoder().encode(`${username}:${password}`)
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return `Basic ${btoa(binary)}`
}

export interface WebDavResult {
  ok: boolean
  status?: number
  error?: string
  settings?: ReaderSettings
}

function authHeaders(config: WebDavConfig, extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = { ...(extra || {}) }
  if (config.username || config.password) {
    headers.Authorization = basicAuthHeader(config.username, config.password)
  }
  return headers
}

async function mkcolParent(targetUrl: string, config: WebDavConfig): Promise<void> {
  const parent = targetUrl.replace(/\/[^/]*$/, '')
  if (!parent) return
  try {
    await fetch(parent, {
      method: 'MKCOL',
      headers: authHeaders(config),
    })
  } catch {
    /* 某些 WebDAV 服务不支持 MKCOL 或目录已存在，忽略 */
  }
}

export async function webdavUpload(config: WebDavConfig, settings: ReaderSettings): Promise<WebDavResult> {
  let target: string
  try {
    target = joinWebDavUrl(config)
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
  const body = JSON.stringify(settings, null, 2)
  const headers = authHeaders(config, { 'Content-Type': 'application/json;charset=utf-8' })
  try {
    let res = await fetch(target, { method: 'PUT', headers, body })
    if (!res.ok && (res.status === 404 || res.status === 409)) {
      await mkcolParent(target, config)
      res = await fetch(target, { method: 'PUT', headers, body })
    }
    if (!res.ok) {
      return { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText}`.trim() }
    }
    return { ok: true, status: res.status }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function webdavDownload(config: WebDavConfig): Promise<WebDavResult> {
  let target: string
  try {
    target = joinWebDavUrl(config)
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
  try {
    const res = await fetch(target, { method: 'GET', headers: authHeaders(config) })
    if (!res.ok) {
      return { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText}`.trim() }
    }
    const text = await res.text()
    let parsed: ReaderSettings
    try {
      parsed = JSON.parse(text) as ReaderSettings
    } catch {
      return { ok: false, status: res.status, error: '远端文件不是合法 JSON' }
    }
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.readConfigs)) {
      return { ok: false, status: res.status, error: '远端 JSON 缺少 readConfigs，无法恢复' }
    }
    return { ok: true, status: res.status, settings: parsed }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function webdavTest(config: WebDavConfig): Promise<WebDavResult> {
  let target: string
  try {
    target = joinWebDavUrl(config)
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
  try {
    const res = await fetch(target, {
      method: 'OPTIONS',
      headers: authHeaders(config),
    })
    const ok = res.ok || res.status === 207 || res.status === 204
    return ok
      ? { ok: true, status: res.status }
      : { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText}`.trim() }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
}
