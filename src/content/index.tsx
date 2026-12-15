import { render } from 'preact'
import contentCss from './content.css?raw'
import { ReaderOverlay } from './ReaderOverlay'
import { extApi } from '../shared/ext'

const HOST_ID = 'legado-reader-root'

function mount(): void {
  if (document.getElementById(HOST_ID)) return
  if (window.top !== window.self) return
  if (!/^https?:$/.test(location.protocol)) return
  const host = document.createElement('div')
  host.id = HOST_ID
  host.style.cssText =
    'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;'
  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = contentCss
  shadow.appendChild(style)
  const app = document.createElement('div')
  app.className = 'lr-root'
  shadow.appendChild(app)
  document.documentElement.appendChild(host)
  render(<ReaderOverlay />, app)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount, { once: true })
} else {
  mount()
}

extApi?.runtime?.onMessage?.addListener(
  (message: any, _sender: any, sendResponse?: (res: any) => void) => {
    if (message?.type === 'LEGADO_TOGGLE_READER') {
      window.dispatchEvent(new CustomEvent('legado-reader-toggle'))
      try {
        sendResponse?.({ ok: true })
      } catch {
        /* ignore */
      }
      return false
    }
    return false
  },
)
