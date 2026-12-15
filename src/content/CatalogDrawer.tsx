import { useEffect, useRef } from 'preact/hooks'
import type { CatalogLink } from '../shared/types'

interface Props {
  links: CatalogLink[]
  currentUrl: string
  loading: boolean
  onSelect: (url: string) => void
  onClose: () => void
}

export function CatalogDrawer({ links, currentUrl, loading, onSelect, onClose }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>('.lr-catalog-current')
    el?.scrollIntoView({ block: 'center' })
  }, [links])

  return (
    <div class="lr-mask" onClick={onClose}>
      <aside class="lr-drawer lr-catalog-drawer" onClick={(e) => e.stopPropagation()}>
        <div class="lr-drawer-head">
          <h3>目录</h3>
          <span class="lr-drawer-count">{links.length ? `${links.length} 章` : ''}</span>
          <button class="lr-icon-btn" onClick={onClose} aria-label="关闭目录">
            ×
          </button>
        </div>
        <div class="lr-catalog-list" ref={listRef}>
          {loading && <div class="lr-drawer-empty">正在获取目录…</div>}
          {!loading && links.length === 0 && (
            <div class="lr-drawer-empty">
              未识别到目录链接。可先打开网站自带的「目录」页，再点击悬浮按钮进入阅读器。
            </div>
          )}
          {links.map((link, i) => (
            <button
              key={`${link.url}-${i}`}
              class={`lr-catalog-item ${link.url === currentUrl ? 'lr-catalog-current' : ''}`}
              onClick={() => onSelect(link.url)}
              title={link.title}
            >
              <span class="lr-catalog-index">{i + 1}</span>
              <span class="lr-catalog-title">{link.title}</span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
