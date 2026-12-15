import { cloneSettings, createDefaultSettings } from './defaults'
import { extApi, hasExtensionRuntime, sendRuntimeMessage } from './ext'
import type { ReaderSettings } from './types'

export const STORAGE_KEY = 'legado.settings.v2'
const AUTO_SYNC_DELAY_MS = 700
const hasExtensionStorage = (): boolean => !!extApi?.storage?.local

export function deepMerge<T>(base: T, patch: unknown): T {
  if (Array.isArray(base)) {
    if (!Array.isArray(patch)) return base
    if (base.length > 0 && base[0] && typeof base[0] === 'object' && !Array.isArray(base[0])) {
      return patch.map((item) => deepMerge(base[0], item)) as T
    }
    return patch as T
  }
  if (base && typeof base === 'object') {
    if (!patch || typeof patch !== 'object') return base
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
    for (const [k, v] of Object.entries(patch as Record<string, unknown>)) {
      const cur = (base as Record<string, unknown>)[k]
      out[k] =
        cur && typeof cur === 'object' && !Array.isArray(cur) ? deepMerge(cur, v) : v
    }
    return out as T
  }
  return (patch === undefined ? base : patch) as T
}

export async function loadSettings(): Promise<ReaderSettings> {
  const defaults = createDefaultSettings()
  try {
    if (hasExtensionStorage()) {
      const result = await extApi.storage.local.get(STORAGE_KEY)
      const stored = result?.[STORAGE_KEY]
      if (stored) return deepMerge(defaults, stored)
    } else if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return deepMerge(defaults, JSON.parse(raw))
    }
  } catch (err) {
    console.warn('[settings] load failed, fallback to defaults', err)
  }
  return defaults
}

type Listener = (settings: ReaderSettings) => void
const listeners = new Set<Listener>()

export function subscribeSettings(fn: Listener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function notifyLocal(settings: ReaderSettings): void {
  listeners.forEach((fn) => fn(settings))
}

export interface WebDavSyncState {
  status: 'idle' | 'syncing' | 'ok' | 'error'
  message: string
  at: number
}

type SyncListener = (state: WebDavSyncState) => void
const syncListeners = new Set<SyncListener>()
let lastSyncState: WebDavSyncState = { status: 'idle', message: '', at: 0 }

export function subscribeWebDavSync(fn: SyncListener): () => void {
  syncListeners.add(fn)
  return () => syncListeners.delete(fn)
}

export function getWebDavSyncState(): WebDavSyncState {
  return lastSyncState
}

function notifySyncStatus(status: WebDavSyncState['status'], message: string): void {
  lastSyncState = { status, message, at: Date.now() }
  syncListeners.forEach((fn) => fn(lastSyncState))
}

let autoSyncTimer: ReturnType<typeof setTimeout> | null = null
let pendingAutoSync: ReaderSettings | null = null
let autoSyncInFlight = false
let autoSyncGeneration = 0

function clearAutoSyncTimer(): void {
  if (autoSyncTimer) {
    clearTimeout(autoSyncTimer)
    autoSyncTimer = null
  }
}

export function cancelWebDavAutoSync(): void {
  autoSyncGeneration += 1
  clearAutoSyncTimer()
  pendingAutoSync = null
}

async function flushWebDavAutoSync(generation: number): Promise<void> {
  if (generation !== autoSyncGeneration || autoSyncInFlight) return
  const settings = pendingAutoSync
  pendingAutoSync = null
  if (!settings) return
  const config = settings.webdav
  if (!config?.url?.trim() || !config.autoSync) return
  autoSyncInFlight = true
  notifySyncStatus('syncing', '正在自动同步设置到云端…')
  try {
    const res = await sendRuntimeMessage<{ ok: boolean; status?: number; error?: string }>({
      type: 'WEBDAV_UPLOAD',
      config,
      settings,
    })
    if (generation !== autoSyncGeneration) return
    if (res?.ok) {
      notifySyncStatus('ok', `云端已同步（HTTP ${res.status ?? 200}）`)
    } else {
      notifySyncStatus('error', `自动同步失败：${res?.error || '未知错误'}`)
    }
  } catch (err) {
    if (generation === autoSyncGeneration) {
      notifySyncStatus('error', `自动同步失败：${err instanceof Error ? err.message : String(err)}`)
    }
  } finally {
    autoSyncInFlight = false
    if (generation === autoSyncGeneration && pendingAutoSync) {
      clearAutoSyncTimer()
      autoSyncTimer = setTimeout(() => {
        autoSyncTimer = null
        void flushWebDavAutoSync(generation)
      }, 150)
    }
  }
}

export function scheduleWebDavAutoSync(settings: ReaderSettings): void {
  const config = settings.webdav
  if (!config?.autoSync || !config.url?.trim() || !hasExtensionRuntime()) return
  pendingAutoSync = cloneSettings(settings)
  clearAutoSyncTimer()
  const generation = autoSyncGeneration
  autoSyncTimer = setTimeout(() => {
    autoSyncTimer = null
    void flushWebDavAutoSync(generation)
  }, AUTO_SYNC_DELAY_MS)
}

async function writeSettings(settings: ReaderSettings): Promise<void> {
  const clean = cloneSettings(settings)
  try {
    if (hasExtensionStorage()) {
      await extApi.storage.local.set({ [STORAGE_KEY]: clean })
    } else if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean))
    }
  } catch (err) {
    console.error('[settings] save failed', err)
  }
  notifyLocal(clean)
}

export async function saveSettings(settings: ReaderSettings): Promise<void> {
  await writeSettings(settings)
  scheduleWebDavAutoSync(settings)
}

export async function saveSettingsFromRemote(settings: ReaderSettings): Promise<ReaderSettings> {
  const merged = deepMerge(createDefaultSettings(), settings)
  // 云端恢复后不再反向上传，避免旧定时任务覆盖刚从云端读到的数据。
  cancelWebDavAutoSync()
  await writeSettings(merged)
  return merged
}

let saveTimer: number | null = null
export function saveSettingsDebounced(getSettings: () => ReaderSettings, delay = 300): void {
  if (typeof window === 'undefined') return
  if (saveTimer !== null) window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    saveTimer = null
    void saveSettings(getSettings())
  }, delay)
}

if (hasExtensionStorage()) {
  extApi.storage.onChanged.addListener((changes: any, area: string) => {
    if (area !== 'local' || !changes[STORAGE_KEY]) return
    const next = deepMerge(createDefaultSettings(), changes[STORAGE_KEY].newValue)
    listeners.forEach((fn) => fn(next))
  })
} else if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return
    try {
      const next = deepMerge(createDefaultSettings(), JSON.parse(event.newValue))
      listeners.forEach((fn) => fn(next))
    } catch {
      /* ignore malformed local storage */
    }
  })
}
