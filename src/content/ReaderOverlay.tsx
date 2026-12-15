import type { JSX } from 'preact'
import { useCallback, useEffect, useMemo, useRef, useState } from 'preact/hooks'
import {
  cloneSettings,
  createDefaultSettings,
  FONTS,
  getActiveConfig,
  resolveTheme,
} from '../shared/defaults'
import { hasExtensionRuntime, sendRuntimeMessage } from '../shared/ext'
import { extractCatalog, extractChapter } from '../shared/parser'
import { getProgress, saveProgress } from '../shared/progress'
import { clamp, clampFloatPosition } from '../shared/readerMath'
import {
  BUILTIN_OFFICIAL_SOURCE_ID,
  getBuiltinRulePack,
  getRulePackSummary,
  isRulePackStale,
  loadRulePackCache,
  normalizeRuleSourceUrl,
  refreshRulePack,
} from '../shared/rulepack'
import type { RulePack } from '../shared/rulepack'
import {
  cancelWebDavAutoSync,
  loadSettings,
  saveSettings,
  saveSettingsFromRemote,
  subscribeSettings,
  subscribeWebDavSync,
} from '../shared/settings'
import type {
  CatalogLink,
  ExtractedChapter,
  FloatPosition,
  Prefs,
  ReadConfig,
  ReaderSettings,
  WebDavConfig,
} from '../shared/types'
import { CatalogDrawer } from './CatalogDrawer'
import { SettingsDrawer } from './SettingsDrawer'

const AUTO_OPEN_KEY = 'legadoReader.autoOpen'
const MENU_AUTO_HIDE_MS = 3000

interface FetchResult {
  ok: boolean
  html?: string
  finalUrl?: string
  status?: number
  error?: string
}

async function fetchHtml(url: string): Promise<FetchResult> {
  if (hasExtensionRuntime()) {
    try {
      const res = await sendRuntimeMessage<FetchResult>({ type: 'FETCH_HTML', url })
      if (res?.ok && res.html) return res
      if (res && !res.ok) return res
    } catch (err) {
      console.warn('[legado-reader] background fetch failed, trying direct fetch', err)
    }
  }
  try {
    const res = await fetch(url, { credentials: 'include' })
    if (!res.ok) return { ok: false, status: res.status, error: `HTTP ${res.status}` }
    return { ok: true, html: await res.text(), finalUrl: res.url, status: res.status }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export function ReaderOverlay() {
  const [settings, setSettings] = useState<ReaderSettings>(createDefaultSettings())
  const [settingsLoaded, setSettingsLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [chapter, setChapter] = useState<ExtractedChapter | null>(null)
  const [loading, setLoading] = useState(false)
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [catalogLinks, setCatalogLinks] = useState<CatalogLink[]>([])
  const [catalogLoading, setCatalogLoading] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [hasPageText, setHasPageText] = useState(false)
  const [floatPos, setFloatPos] = useState<FloatPosition | null>(null)
  const [webdavBusy, setWebdavBusy] = useState(false)
  const [webdavStatus, setWebdavStatus] = useState('')
  const [rulePack, setRulePack] = useState<RulePack | null>(null)
  const [rulePackBusy, setRulePackBusy] = useState(false)
  const [rulePackStatus, setRulePackStatus] = useState('')

  const scrollRef = useRef<HTMLElement>(null)
  const settingsRef = useRef(settings)
  const chapterRef = useRef<ExtractedChapter | null>(null)
  const openRef = useRef(false)
  const progressTimerRef = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const menuTimerRef = useRef<number | null>(null)
  const lastScrollTopRef = useRef(0)
  const scrollPctRef = useRef(0)
  const menuOpenRef = useRef(false)
  const webdavBusyRef = useRef(false)
  const rulePackRef = useRef<RulePack | null>(null)
  const floatDragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origX: number
    origY: number
    moved: boolean
  } | null>(null)
  const suppressFloatClickRef = useRef(false)
  settingsRef.current = settings
  rulePackRef.current = rulePack
  chapterRef.current = chapter
  openRef.current = open
  menuOpenRef.current = menuOpen

  const config = getActiveConfig(settings)
  const theme = resolveTheme(config)
  const brightness = theme.night ? settings.prefs.brightnessNight : settings.prefs.brightnessDay
  const overlayOpacity = ((100 - brightness) / 100) * 0.72

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2400)
  }, [])

  const clearMenuTimer = useCallback(() => {
    if (menuTimerRef.current !== null) {
      window.clearTimeout(menuTimerRef.current)
      menuTimerRef.current = null
    }
  }, [])

  const hideMenu = useCallback(() => {
    clearMenuTimer()
    setMenuOpen(false)
  }, [clearMenuTimer])

  const showMenuTemporarily = useCallback(
    (duration = MENU_AUTO_HIDE_MS) => {
      setMenuOpen(true)
      clearMenuTimer()
      menuTimerRef.current = window.setTimeout(() => {
        menuTimerRef.current = null
        setMenuOpen(false)
      }, duration)
    },
    [clearMenuTimer],
  )

  const commitChapter = useCallback((next: ExtractedChapter) => {
    chapterRef.current = next
    setChapter(next)
    setCatalogLinks(next.catalogLinks)
  }, [])

  const persistProgressNow = useCallback(() => {
    const ch = chapterRef.current
    const el = scrollRef.current
    if (!ch || !el) return
    const max = Math.max(1, el.scrollHeight - el.clientHeight)
    void saveProgress(ch.url, {
      scrollTop: el.scrollTop,
      scrollRatio: clamp(el.scrollTop / max, 0, 1),
      updatedAt: Date.now(),
      chapterTitle: ch.chapterTitle,
    })
  }, [])

  const restoreProgress = useCallback(async (url: string) => {
    try {
      const p = await getProgress(url)
      requestAnimationFrame(() => {
        const el = scrollRef.current
        if (!el || !chapterRef.current || chapterRef.current.url !== url) return
        if (p) {
          el.scrollTop =
            p.scrollRatio > 0
              ? Math.round(p.scrollRatio * Math.max(0, el.scrollHeight - el.clientHeight))
              : p.scrollTop
        }
        lastScrollTopRef.current = el.scrollTop
      })
    } catch {
      /* ignore */
    }
  }, [])

  const openCurrentPage = useCallback(() => {
    const ex = extractChapter(document, location.href, settingsRef.current.prefs.purify, rulePackRef.current)
    commitChapter(ex)
    lastScrollTopRef.current = 0
    setOpen(true)
    showMenuTemporarily()
    setCatalogOpen(false)
    setSettingsOpen(false)
    void restoreProgress(ex.url)
  }, [commitChapter, restoreProgress, showMenuTemporarily])

  const closeReader = useCallback(() => {
    persistProgressNow()
    setOpen(false)
    hideMenu()
    setCatalogOpen(false)
    setSettingsOpen(false)
  }, [hideMenu, persistProgressNow])

  const refreshChapterWithPurify = useCallback(
    async (purify = settingsRef.current.prefs.purify) => {
      const ch = chapterRef.current
      if (!ch) return
      if (ch.url === location.href) {
        const ex = extractChapter(document, location.href, purify, rulePackRef.current)
        commitChapter(ex)
        showToast('已重新净化当前页')
        return
      }
      const res = await fetchHtml(ch.url)
      if (res.ok && res.html) {
        const doc = new DOMParser().parseFromString(res.html, 'text/html')
        const ex = extractChapter(doc, res.finalUrl || ch.url, purify, rulePackRef.current)
        if (ex.paragraphs.length > 0) {
          commitChapter(ex)
          showToast('已重新净化当前章')
          return
        }
      }
      showToast('重新净化失败，请稍后重试')
    },
    [commitChapter, showToast],
  )

  const loadChapterUrl = useCallback(
    async (url: string) => {
      if (!url) return
      const current = chapterRef.current
      if (current && current.url === url) return
      persistProgressNow()
      setLoading(true)
      setCatalogOpen(false)
      const res = await fetchHtml(url)
      if (res.ok && res.html) {
        const doc = new DOMParser().parseFromString(res.html, 'text/html')
        const ex = extractChapter(doc, res.finalUrl || url, settingsRef.current.prefs.purify, rulePackRef.current)
        if (ex.paragraphs.length > 0) {
          commitChapter(ex)
          lastScrollTopRef.current = 0
          showMenuTemporarily()
          setLoading(false)
          void restoreProgress(ex.url)
          return
        }
      }
      // 拉取失败或站点依赖 JS 渲染：直接导航到章节 URL，加载后自动进入阅读模式
      setLoading(false)
      try {
        sessionStorage.setItem(AUTO_OPEN_KEY, '1')
      } catch {
        /* ignore */
      }
      location.href = url
    },
    [commitChapter, persistProgressNow, restoreProgress, showMenuTemporarily],
  )

  const toggleReader = useCallback(() => {
    if (openRef.current) closeReader()
    else openCurrentPage()
  }, [closeReader, openCurrentPage])

  const refreshRuleSource = useCallback(
    async (url = settingsRef.current.prefs.purify.rulePackUrl, silent = false) => {
      const target = normalizeRuleSourceUrl(url)
      setRulePackBusy(true)
      setRulePackStatus('正在更新规则源…')
      const res = await refreshRulePack(target)
      setRulePackBusy(false)
      if (res.ok && res.pack) {
        rulePackRef.current = res.pack
        setRulePack(res.pack)
        setRulePackStatus(`已更新：${getRulePackSummary(res.pack)}`)
        if (!silent) showToast('规则源已更新')
        if (openRef.current) void refreshChapterWithPurify(settingsRef.current.prefs.purify)
      } else {
        setRulePackStatus(`失败：${res.error || '未知错误'}`)
        if (!silent) showToast('规则源更新失败')
      }
    },
    [refreshChapterWithPurify, showToast],
  )

  const selectRuleSource = (url: string) => {
    const next = cloneSettings(settingsRef.current)
    next.prefs.purify.rulePackUrl = url
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
    void refreshRuleSource(url)
  }

  useEffect(() => {
    let cancelled = false
    void loadSettings().then(async (s) => {
      if (cancelled) return
      settingsRef.current = s
      setSettings(s)
      setSettingsLoaded(true)
      setFloatPos(
        s.prefs.floatPos
          ? clampFloatPosition(s.prefs.floatPos.x, s.prefs.floatPos.y, window.innerWidth, window.innerHeight)
          : null,
      )
      setHasPageText((document.body?.innerText || '').trim().length > 150)
      let autoOpen = false
      try {
        autoOpen = sessionStorage.getItem(AUTO_OPEN_KEY) === '1'
        if (autoOpen) sessionStorage.removeItem(AUTO_OPEN_KEY)
      } catch {
        /* ignore */
      }
      const sourceUrl = normalizeRuleSourceUrl(s.prefs.purify.rulePackUrl)
      const builtin = getBuiltinRulePack(sourceUrl)
      if (builtin) {
        rulePackRef.current = builtin
        setRulePack(builtin)
        setRulePackStatus(`内置：${getRulePackSummary(builtin)}`)
      }
      const cache = await loadRulePackCache()
      if (cancelled) return
      if (cache?.pack && cache.sourceUrl === sourceUrl && !builtin) {
        rulePackRef.current = cache.pack
        setRulePack(cache.pack)
        setRulePackStatus(`已加载缓存：${getRulePackSummary(cache.pack)}`)
      }
      if (
        sourceUrl !== BUILTIN_OFFICIAL_SOURCE_ID &&
        s.prefs.purify.siteRules !== false &&
        (!cache || cache.sourceUrl !== sourceUrl || isRulePackStale(cache))
      ) {
        void refreshRuleSource(sourceUrl, true)
      }
      if (autoOpen) openCurrentPage()
    })
    const unsub = subscribeSettings((s) => {
      if (cancelled) return
      settingsRef.current = s
      setSettings(s)
      if (!floatDragRef.current) {
        setFloatPos(
          s.prefs.floatPos
            ? clampFloatPosition(s.prefs.floatPos.x, s.prefs.floatPos.y, window.innerWidth, window.innerHeight)
            : null,
        )
      }
    })
    return () => {
      cancelled = true
      unsub()
    }
  }, [openCurrentPage, refreshRuleSource])

  useEffect(() => {
    const onResize = () => {
      setFloatPos((prev) =>
        prev ? clampFloatPosition(prev.x, prev.y, window.innerWidth, window.innerHeight) : prev,
      )
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onToggle = () => toggleReader()
    window.addEventListener('legado-reader-toggle', onToggle)
    return () => window.removeEventListener('legado-reader-toggle', onToggle)
  }, [toggleReader])

  useEffect(() => {
    return subscribeWebDavSync((state) => {
      if (webdavBusyRef.current || !state.message) return
      setWebdavStatus(state.message)
    })
  }, [])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') persistProgressNow()
    }
    const onPageHide = () => persistProgressNow()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
      if (progressTimerRef.current) window.clearTimeout(progressTimerRef.current)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      if (menuTimerRef.current !== null) window.clearTimeout(menuTimerRef.current)
    }
  }, [persistProgressNow])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open || !chapter) return
    const raf = requestAnimationFrame(() => void restoreProgress(chapter.url))
    return () => cancelAnimationFrame(raf)
  }, [open, chapter?.url, restoreProgress])

  useEffect(() => {
    if (config.font !== -1 || !config.customFontUrl) return
    if (typeof FontFace !== 'function') return
    const name = config.customFontName || 'LegadoCustom'
    try {
      const face = new FontFace(name, `url("${config.customFontUrl}")`)
      document.fonts.add(face)
      face.load().catch((err) => console.warn('[legado-reader] custom font load failed', err))
    } catch (err) {
      console.warn('[legado-reader] custom font error', err)
    }
  }, [config.font, config.customFontName, config.customFontUrl])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!openRef.current) return
      const target = e.target as HTMLElement | null
      if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return
      if (e.key === 'Escape') {
        if (settingsOpen) setSettingsOpen(false)
        else if (catalogOpen) setCatalogOpen(false)
        else closeReader()
      } else if (e.key === 'ArrowLeft') {
        const ch = chapterRef.current
        if (ch?.prevUrl) {
          e.preventDefault()
          void loadChapterUrl(ch.prevUrl)
        }
      } else if (e.key === 'ArrowRight') {
        const ch = chapterRef.current
        if (ch?.nextUrl) {
          e.preventDefault()
          void loadChapterUrl(ch.nextUrl)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [catalogOpen, closeReader, loadChapterUrl, settingsOpen])

  const scheduleProgressSave = () => {
    if (progressTimerRef.current) window.clearTimeout(progressTimerRef.current)
    progressTimerRef.current = window.setTimeout(() => {
      progressTimerRef.current = null
      persistProgressNow()
    }, 420)
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (el) {
      const top = el.scrollTop
      const delta = top - lastScrollTopRef.current
      lastScrollTopRef.current = top
      if (Math.abs(delta) > 0.5) {
        // 向下滚动（内容上移）隐藏菜单；向上滚动（回看上文/上滑）显示菜单并重新计时
        if (delta > 0.5) hideMenu()
        else showMenuTemporarily()
      }
      const max = Math.max(1, el.scrollHeight - el.clientHeight)
      scrollPctRef.current = Math.round((top / max) * 100)
    }
    scheduleProgressSave()
  }

  const handleMainClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.closest('button, a, input, textarea, select, label')) return
    // 仅保留上下滑动/滚轮滚动阅读；点击正文任意非交互区域仅切换菜单，不再点击翻页
    if (menuOpenRef.current) hideMenu()
    else showMenuTemporarily()
  }

  const openCatalog = async () => {
    setCatalogOpen(true)
    setCatalogLoading(true)
    let links = chapterRef.current?.catalogLinks?.length ? chapterRef.current.catalogLinks : []
    const catalogUrl = chapterRef.current?.catalogUrl
    if (links.length < 3 && catalogUrl) {
      const res = await fetchHtml(catalogUrl)
      if (res.ok && res.html) {
        const doc = new DOMParser().parseFromString(res.html, 'text/html')
        const extracted = extractCatalog(doc, res.finalUrl || catalogUrl)
        if (extracted.length > 0) links = extracted
      }
    }
    setCatalogLinks(links)
    setCatalogLoading(false)
  }

  const updateConfig = (patch: Partial<ReadConfig>) => {
    const next = cloneSettings(settingsRef.current)
    const idx = next.prefs.styleIndex
    next.readConfigs[idx] = { ...next.readConfigs[idx], ...patch }
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
  }

  const updatePrefs = (updater: (prefs: Prefs) => void) => {
    const next = cloneSettings(settingsRef.current)
    updater(next.prefs)
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
  }

  const updateWebDav = (patch: Partial<WebDavConfig>) => {
    const next = cloneSettings(settingsRef.current)
    next.webdav = { ...next.webdav, ...patch }
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
  }

  const toggleFloatingButton = () => {
    const next = cloneSettings(settingsRef.current)
    next.prefs.showFloatingButton = !next.prefs.showFloatingButton
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
    showToast(next.prefs.showFloatingButton ? '悬浮球已显示（退出阅读模式后可见）' : '悬浮球已隐藏')
  }

  const onFloatPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const el = e.currentTarget as HTMLButtonElement
    const rect = el.getBoundingClientRect()
    floatDragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
    }
    try {
      el.setPointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
    e.preventDefault()
    e.stopPropagation()
  }

  const onFloatPointerMove = (e: PointerEvent) => {
    const drag = floatDragRef.current
    if (!drag || drag.pointerId !== e.pointerId) return
    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY
    if (!drag.moved && Math.hypot(dx, dy) < 4) return
    drag.moved = true
    setFloatPos(clampFloatPosition(drag.origX + dx, drag.origY + dy, window.innerWidth, window.innerHeight))
    e.preventDefault()
  }

  const finishFloatDrag = (e: PointerEvent, cancelled: boolean) => {
    const drag = floatDragRef.current
    if (!drag || drag.pointerId !== e.pointerId) return
    const el = e.currentTarget as HTMLButtonElement
    try {
      el.releasePointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
    floatDragRef.current = null
    if (!drag.moved || cancelled) return
    suppressFloatClickRef.current = true
    const pos = clampFloatPosition(
      drag.origX + (e.clientX - drag.startX),
      drag.origY + (e.clientY - drag.startY),
      window.innerWidth,
      window.innerHeight,
    )
    setFloatPos(pos)
    updatePrefs((p) => {
      p.floatPos = pos
    })
  }

  const togglePurify = () => {
    const next = cloneSettings(settingsRef.current)
    next.prefs.purify.enabled = !next.prefs.purify.enabled
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
    showToast(next.prefs.purify.enabled ? '净化已开启' : '净化已关闭')
    void refreshChapterWithPurify(next.prefs.purify)
  }

  const runWebDav = async (action: 'test' | 'upload' | 'download') => {
    if (action === 'download') cancelWebDavAutoSync()
    webdavBusyRef.current = true
    setWebdavBusy(true)
    setWebdavStatus(action === 'test' ? '正在测试连接…' : action === 'upload' ? '正在上传设置…' : '正在恢复设置…')
    try {
      const s = settingsRef.current
      let res: any
      if (action === 'upload') {
        res = await sendRuntimeMessage({ type: 'WEBDAV_UPLOAD', config: s.webdav, settings: s })
      } else if (action === 'download') {
        res = await sendRuntimeMessage({ type: 'WEBDAV_DOWNLOAD', config: s.webdav })
      } else {
        res = await sendRuntimeMessage({ type: 'WEBDAV_TEST', config: s.webdav })
      }
      if (!res?.ok) {
        setWebdavStatus(`失败：${res?.error || '未知错误'}`)
        return
      }
      if (action === 'download' && res.settings) {
        const merged = await saveSettingsFromRemote(res.settings)
        settingsRef.current = merged
        setSettings(merged)
        setWebdavStatus('已从 WebDAV 恢复设置并保存')
        showToast('已恢复 WebDAV 设置')
      } else if (action === 'test') {
        setWebdavStatus(`连接成功（HTTP ${res.status}）`)
      } else {
        setWebdavStatus(`上传成功（HTTP ${res.status}）`)
        showToast('设置已上传到 WebDAV')
      }
    } catch (err) {
      setWebdavStatus(`失败：${err instanceof Error ? err.message : String(err)}`)
    } finally {
      webdavBusyRef.current = false
      setWebdavBusy(false)
    }
  }

  const customFont =
    config.font === -1
      ? `"${config.customFontName || 'LegadoCustom'}", "Microsoft YaHei", sans-serif`
      : FONTS[config.font] || FONTS[0]

  const rootVars: JSX.CSSProperties & Record<string, string> = {
    '--lr-bg': theme.bg,
    '--lr-text': theme.text,
    '--lr-accent': theme.accent,
    '--lr-bar-bg': theme.barBg,
    '--lr-bar-text': theme.barText,
    '--lr-border': theme.border,
    '--lr-font-size': `${config.fontSize}px`,
    '--lr-font-family': customFont,
    '--lr-letter-spacing': `${config.spacing.letter}em`,
    '--lr-line-height': String(1 + config.spacing.line),
    '--lr-para-margin': `${config.spacing.paragraph}em`,
    '--lr-read-width': `${config.readWidth}px`,
    '--lr-text-align': config.textFullJustify ? 'justify' : 'left',
  }

  const showFloat =
    settingsLoaded && settings.prefs.showFloatingButton && hasPageText && !open
  const floatStyle: JSX.CSSProperties | undefined = floatPos
    ? { left: `${floatPos.x}px`, top: `${floatPos.y}px`, right: 'auto', bottom: 'auto' }
    : undefined

  return (
    <>
      {showFloat && (
        <button
          class="lr-float"
          style={floatStyle}
          title="进入 Legado 阅读模式"
          aria-label="进入 Legado 阅读模式"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={onFloatPointerDown}
          onPointerMove={onFloatPointerMove}
          onPointerUp={(e) => finishFloatDrag(e, false)}
          onPointerCancel={(e) => finishFloatDrag(e, true)}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            if (suppressFloatClickRef.current) {
              suppressFloatClickRef.current = false
              return
            }
            openCurrentPage()
          }}
        >
          <span class="lr-float-mark">阅</span>
        </button>
      )}

      {open && (
        <div
          class={`lr-overlay ${theme.night ? 'lr-night' : 'lr-day'} ${menuOpen ? 'lr-menu-open' : ''}`}
          style={rootVars}
        >
          <div class="lr-brightness" style={{ opacity: overlayOpacity }} />

          <header class={`lr-topbar ${menuOpen ? 'open' : ''}`}>
            <button class="lr-bar-btn lr-ghost" onClick={closeReader}>
              ← 退出
            </button>
            <div class="lr-bar-title">
              <strong>{chapter?.chapterTitle || '阅读模式'}</strong>
              <span>{chapter?.host || location.host}</span>
            </div>
            <div class="lr-bar-actions">
              <button
                class={`lr-bar-btn ${settings.prefs.purify.enabled ? 'lr-active' : ''}`}
                onClick={togglePurify}
                title="切换正文净化"
              >
                净化{settings.prefs.purify.enabled ? '·开' : '·关'}
              </button>
              <button
                class={`lr-bar-btn ${settings.prefs.showFloatingButton ? 'lr-active' : ''}`}
                onClick={toggleFloatingButton}
                aria-label="切换网页悬浮球显示"
                aria-pressed={settings.prefs.showFloatingButton}
                title={settings.prefs.showFloatingButton ? '隐藏网页悬浮球' : '显示网页悬浮球'}
              >
                悬浮
              </button>
              <button class="lr-bar-btn" onClick={() => void openCatalog()}>
                目录
              </button>
              <button class="lr-bar-btn" onClick={() => setSettingsOpen(true)}>
                设置
              </button>
            </div>
          </header>

          <main class="lr-main" ref={scrollRef} onScroll={handleScroll} onClick={handleMainClick}>
            {loading ? (
              <div class="lr-loading">正在加载章节…</div>
            ) : chapter ? (
              <article class="lr-article">
                <h1 class="lr-title">{chapter.chapterTitle}</h1>
                {chapter.paragraphs.length === 0 ? (
                  <div class="lr-empty">
                    未识别到正文。请确认当前页面是小说章节页，或在设置里调整净化选择器。
                  </div>
                ) : (
                  chapter.paragraphs.map((p, i) => (
                    <p key={i} class="lr-para">
                      {config.paragraphIndent ? config.paragraphIndent + p : p}
                    </p>
                  ))
                )}
                <div class="lr-end-mark">· 本章完 ·</div>
                <div class="lr-chapter-nav">
                  <button
                    class="lr-btn"
                    disabled={!chapter.prevUrl}
                    onClick={() => void loadChapterUrl(chapter.prevUrl)}
                  >
                    上一章
                  </button>
                  <button
                    class="lr-btn"
                    disabled={!chapter.nextUrl}
                    onClick={() => void loadChapterUrl(chapter.nextUrl)}
                  >
                    下一章
                  </button>
                </div>
              </article>
            ) : null}
          </main>

          <footer class={`lr-bottombar ${menuOpen ? 'open' : ''}`}>
            <button
              class="lr-bar-btn"
              disabled={!chapter?.prevUrl}
              onClick={() => chapter?.prevUrl && void loadChapterUrl(chapter.prevUrl)}
            >
              上一章
            </button>
            <div class="lr-bottom-title">{chapter?.chapterTitle || ''}</div>
            <button
              class="lr-bar-btn"
              disabled={!chapter?.nextUrl}
              onClick={() => chapter?.nextUrl && void loadChapterUrl(chapter.nextUrl)}
            >
              下一章
            </button>
            <button class="lr-bar-btn lr-bottom-extra" onClick={() => void openCatalog()}>
              目录
            </button>
            <button class="lr-bar-btn lr-bottom-extra" onClick={() => setSettingsOpen(true)}>
              设置
            </button>
          </footer>

          {catalogOpen && (
            <CatalogDrawer
              links={catalogLinks}
              currentUrl={chapter?.url || ''}
              loading={catalogLoading}
              onSelect={(url) => {
                setCatalogOpen(false)
                void loadChapterUrl(url)
              }}
              onClose={() => setCatalogOpen(false)}
            />
          )}

          {settingsOpen && (
            <SettingsDrawer
              settings={settings}
              config={config}
              onConfig={updateConfig}
              onPrefs={updatePrefs}
              onWebDav={updateWebDav}
              onApplyPurify={() => void refreshChapterWithPurify()}
              onWebDavAction={(action) => void runWebDav(action)}
              webdavBusy={webdavBusy}
              webdavStatus={webdavStatus}
              onRulePackRefresh={() => void refreshRuleSource()}
              onRulePackPresetChange={selectRuleSource}
              rulePackBusy={rulePackBusy}
              rulePackStatus={rulePackStatus}
              onClose={() => setSettingsOpen(false)}
            />
          )}

          {toast && <div class="lr-toast">{toast}</div>}
        </div>
      )}
    </>
  )
}
