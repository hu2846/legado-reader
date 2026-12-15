import { extApi } from './ext'
import type { ReadingProgress } from './types'

export const PROGRESS_KEY = 'legado.progress.v1'

type ProgressMap = Record<string, ReadingProgress>

export async function loadProgressMap(): Promise<ProgressMap> {
  try {
    if (extApi?.storage?.local) {
      const res = await extApi.storage.local.get(PROGRESS_KEY)
      return (res?.[PROGRESS_KEY] as ProgressMap) || {}
    }
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(PROGRESS_KEY)
      if (raw) return JSON.parse(raw) as ProgressMap
    }
  } catch (err) {
    console.warn('[progress] load failed', err)
  }
  return {}
}

export async function getProgress(url: string): Promise<ReadingProgress | undefined> {
  const map = await loadProgressMap()
  return map[url]
}

export async function saveProgress(url: string, progress: ReadingProgress): Promise<void> {
  try {
    const map = await loadProgressMap()
    map[url] = progress
    const entries = Object.entries(map)
    if (entries.length > 300) {
      entries.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
      await writeMap(Object.fromEntries(entries.slice(0, 300)))
    } else {
      await writeMap(map)
    }
  } catch (err) {
    console.warn('[progress] save failed', err)
  }
}

async function writeMap(map: ProgressMap): Promise<void> {
  if (extApi?.storage?.local) {
    await extApi.storage.local.set({ [PROGRESS_KEY]: map })
  } else if (typeof localStorage !== 'undefined') {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map))
  }
}

export async function clearProgress(): Promise<void> {
  if (extApi?.storage?.local) {
    await extApi.storage.local.remove(PROGRESS_KEY)
  } else if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(PROGRESS_KEY)
  }
}
