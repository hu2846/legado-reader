export const extApi: any =
  (globalThis as any).browser ?? (globalThis as any).chrome ?? undefined

export function hasExtensionRuntime(): boolean {
  return !!extApi?.runtime?.id
}

/** 同时兼容 Chrome/Edge 的 chrome.* 回调式与 Firefox 的 browser.* Promise 式 */
export function sendRuntimeMessage<T = any>(message: any): Promise<T> {
  return new Promise((resolve, reject) => {
    if (!extApi?.runtime?.sendMessage) {
      reject(new Error('extension runtime unavailable'))
      return
    }
    if (typeof (globalThis as any).browser !== 'undefined') {
      try {
        const p = extApi.runtime.sendMessage(message)
        if (p && typeof p.then === 'function') p.then(resolve).catch(reject)
        else resolve(p as T)
      } catch (err) {
        reject(err)
      }
      return
    }
    try {
      extApi.runtime.sendMessage(message, (response: T) => {
        const lastError = extApi.runtime.lastError
        if (lastError) reject(new Error(lastError.message || String(lastError)))
        else resolve(response)
      })
    } catch (err) {
      reject(err)
    }
  })
}
