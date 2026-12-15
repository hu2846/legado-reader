import { isHttpUrl } from './shared/readerMath'
import { webdavDownload, webdavTest, webdavUpload } from './shared/webdav'

const api: any = (globalThis as any).browser ?? (globalThis as any).chrome

async function getActiveTab(): Promise<any> {
  try {
    const tabs = await api.tabs.query({ active: true, currentWindow: true })
    return tabs?.[0]
  } catch {
    return undefined
  }
}

async function flashBadge(tabId: number, text = '!'): Promise<void> {
  try {
    await api.action.setBadgeText({ tabId, text })
    await api.action.setBadgeBackgroundColor({ tabId, color: '#ed4259' })
    setTimeout(() => {
      try {
        void api.action.setBadgeText({ tabId, text: '' })
      } catch {
        /* ignore */
      }
    }, 2200)
  } catch {
    /* ignore */
  }
}

async function toggleReaderOnTab(tab: any): Promise<void> {
  if (!tab?.id) return
  const message = { type: 'LEGADO_TOGGLE_READER' }
  try {
    await api.tabs.sendMessage(tab.id, message)
    return
  } catch {
    /* 内容脚本未注入（例如扩展安装后已打开的标签页），尝试主动注入 */
  }
  try {
    await api.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js'],
    })
    await new Promise((r) => setTimeout(r, 100))
    await api.tabs.sendMessage(tab.id, message)
  } catch (err) {
    console.warn('[legado-reader] cannot inject content script', err)
    await flashBadge(tab.id)
  }
}

interface FetchResult {
  ok: boolean
  html?: string
  finalUrl?: string
  status?: number
  error?: string
}

interface RulePackFetchResult {
  ok: boolean
  text?: string
  finalUrl?: string
  status?: number
  error?: string
}

async function fetchHtml(url: string): Promise<FetchResult> {
  if (!url || !isHttpUrl(url)) {
    return { ok: false, error: '仅支持 http/https 页面' }
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
      signal: controller.signal,
    })
    if (!res.ok) {
      return { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText}`.trim() }
    }
    const html = await res.text()
    if (!html || html.length < 50) {
      return { ok: false, status: res.status, error: '响应内容为空' }
    }
    return { ok: true, html, finalUrl: res.url || url, status: res.status }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  } finally {
    clearTimeout(timer)
  }
}

async function fetchRulePack(url: string): Promise<RulePackFetchResult> {
  if (!url || !isHttpUrl(url)) {
    return { ok: false, error: '规则源仅支持 http/https 地址' }
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json,text/plain,*/*' },
      credentials: 'omit',
      signal: controller.signal,
    })
    if (!res.ok) {
      return { ok: false, status: res.status, error: `HTTP ${res.status} ${res.statusText}`.trim() }
    }
    const buf = await res.arrayBuffer()
    if (buf.byteLength > 2 * 1024 * 1024) {
      return { ok: false, status: res.status, error: '规则文件超过 2MB 限制' }
    }
    const text = new TextDecoder().decode(buf)
    if (!text.trim()) {
      return { ok: false, status: res.status, error: '规则源内容为空' }
    }
    return { ok: true, text, finalUrl: res.url || url, status: res.status }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  } finally {
    clearTimeout(timer)
  }
}

api.runtime.onInstalled.addListener(() => {
  try {
    api.contextMenus.create({
      id: 'reader-toggle',
      title: '在 Legado 阅读模式中打开/关闭当前页',
      contexts: ['page', 'action', 'selection'],
    })
    api.contextMenus.create({
      id: 'reader-options',
      title: 'Legado 阅读器设置',
      contexts: ['action'],
    })
  } catch (err) {
    console.warn('[legado-reader] contextMenus.create skipped', err)
  }
})

api.action?.onClicked?.addListener(async (tab: any) => {
  const target = tab?.id ? tab : await getActiveTab()
  await toggleReaderOnTab(target)
})

api.contextMenus?.onClicked?.addListener((info: any, tab: any) => {
  if (info?.menuItemId === 'reader-toggle') {
    void (async () => {
      const target = tab?.id ? tab : await getActiveTab()
      await toggleReaderOnTab(target)
    })()
  } else if (info?.menuItemId === 'reader-options') {
    try {
      api.runtime.openOptionsPage()
    } catch {
      /* ignore */
    }
  }
})

api.runtime.onMessage.addListener((message: any, _sender: any, sendResponse: (res: any) => void) => {
  if (!message || typeof message !== 'object') return false
  switch (message.type) {
    case 'PING':
      sendResponse({ ok: true, version: api.runtime.getManifest().version })
      return false
    case 'FETCH_HTML':
      void fetchHtml(String(message.url || '')).then(sendResponse)
      return true
    case 'FETCH_RULEPACK':
      void fetchRulePack(String(message.url || '')).then(sendResponse)
      return true
    case 'WEBDAV_TEST':
      void webdavTest(message.config).then(sendResponse)
      return true
    case 'WEBDAV_UPLOAD':
      void webdavUpload(message.config, message.settings).then(sendResponse)
      return true
    case 'WEBDAV_DOWNLOAD':
      void webdavDownload(message.config).then(sendResponse)
      return true
    default:
      return false
  }
})
