import { useEffect, useRef, useState } from 'preact/hooks'
import {
  cloneSettings,
  createDefaultSettings,
} from '../../shared/defaults'
import { sendRuntimeMessage } from '../../shared/ext'
import { clearProgress } from '../../shared/progress'
import {
  BUILTIN_OFFICIAL_SOURCE_ID,
  BUILTIN_RULE_SOURCES,
  getBuiltinRulePack,
  getRulePackSummary,
  getRuleSourcePreset,
  isRulePackStale,
  loadRulePackCache,
  normalizeRuleSourceUrl,
  refreshRulePack,
} from '../../shared/rulepack'
import {
  cancelWebDavAutoSync,
  loadSettings,
  saveSettings,
  saveSettingsFromRemote,
  subscribeSettings,
  subscribeWebDavSync,
} from '../../shared/settings'
import type { Prefs, ReaderSettings, WebDavConfig } from '../../shared/types'

export function OptionsApp() {
  const [settings, setSettings] = useState<ReaderSettings>(createDefaultSettings())
  const [loaded, setLoaded] = useState(false)
  const [toast, setToast] = useState('')
  const [webdavBusy, setWebdavBusy] = useState(false)
  const [webdavStatus, setWebdavStatus] = useState('')
  const [rulePackBusy, setRulePackBusy] = useState(false)
  const [rulePackStatus, setRulePackStatus] = useState('')
  const settingsRef = useRef(settings)
  const toastTimer = useRef<number | null>(null)
  const webdavBusyRef = useRef(false)
  settingsRef.current = settings

  useEffect(() => {
    void loadSettings().then(async (s) => {
      settingsRef.current = s
      setSettings(s)
      setLoaded(true)
      const sourceUrl = normalizeRuleSourceUrl(s.prefs.purify.rulePackUrl)
      const builtin = getBuiltinRulePack(sourceUrl)
      if (builtin) setRulePackStatus(`内置：${getRulePackSummary(builtin)}`)
      const cache = await loadRulePackCache()
      if (cache?.pack && cache.sourceUrl === sourceUrl && !builtin) {
        setRulePackStatus(`已加载缓存：${getRulePackSummary(cache.pack)}`)
      }
      if (
        sourceUrl !== BUILTIN_OFFICIAL_SOURCE_ID &&
        s.prefs.purify.siteRules !== false &&
        (!cache || cache.sourceUrl !== sourceUrl || isRulePackStale(cache))
      ) {
        void refreshRules(sourceUrl, true)
      }
    })
    const unsubSettings = subscribeSettings((s) => {
      settingsRef.current = s
      setSettings(s)
    })
    const unsubSync = subscribeWebDavSync((state) => {
      if (webdavBusyRef.current || !state.message) return
      setWebdavStatus(state.message)
    })
    return () => {
      unsubSettings()
      unsubSync()
    }
  }, [])

  const showToast = (msg: string) => {
    setToast(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2200)
  }

  const persist = (next: ReaderSettings) => {
    settingsRef.current = next
    setSettings(next)
    void saveSettings(next)
  }

  const refreshRules = async (url = settingsRef.current.prefs.purify.rulePackUrl, silent = false) => {
    const target = normalizeRuleSourceUrl(url)
    setRulePackBusy(true)
    setRulePackStatus('正在更新规则源…')
    const res = await refreshRulePack(target)
    setRulePackBusy(false)
    if (res.ok && res.pack) {
      setRulePackStatus(`已更新：${getRulePackSummary(res.pack)}`)
      if (!silent) showToast('规则源已更新')
    } else {
      setRulePackStatus(`失败：${res.error || '未知错误'}`)
      if (!silent) showToast('规则源更新失败')
    }
  }

  const updatePrefs = (updater: (prefs: Prefs) => void) => {
    const next = cloneSettings(settingsRef.current)
    updater(next.prefs)
    persist(next)
  }

  const updateWebDav = (patch: Partial<WebDavConfig>) => {
    const next = cloneSettings(settingsRef.current)
    next.webdav = { ...next.webdav, ...patch }
    persist(next)
  }

  const selectRuleSource = (url: string) => {
    const next = cloneSettings(settingsRef.current)
    next.prefs.purify.rulePackUrl = url
    persist(next)
    void refreshRules(url)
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
        showToast('设置已恢复')
      } else if (action === 'test') {
        setWebdavStatus(`连接成功（HTTP ${res.status}）`)
      } else {
        setWebdavStatus(`上传成功（HTTP ${res.status}）`)
        showToast('设置已上传')
      }
    } catch (err) {
      setWebdavStatus(`失败：${err instanceof Error ? err.message : String(err)}`)
    } finally {
      webdavBusyRef.current = false
      setWebdavBusy(false)
    }
  }

  const resetSettings = async () => {
    const defaults = createDefaultSettings()
    await saveSettings(defaults)
    settingsRef.current = defaults
    setSettings(defaults)
    setWebdavStatus('')
    showToast('全部设置已恢复默认值')
  }

  const clearReadingProgress = async () => {
    await clearProgress()
    showToast('阅读进度已清除')
  }

  if (!loaded) {
    return <div class="options-page">正在加载设置…</div>
  }

  return (
    <div class="options-page">
      <header class="options-header">
        <div>
          <h1>Legado Reader · 网页小说阅读器设置</h1>
          <p class="sub">
            在任意小说章节页点击浏览器工具栏图标或页面右下角「阅」悬浮按钮，即可进入阅读模式。
          </p>
        </div>
      </header>

      <main class="options-main">
        <section class="option-card">
          <h2>快捷入口与阅读行为</h2>
          <label class="check-row">
            <span>在网页上显示悬浮阅读按钮（右下角「阅」）</span>
            <input
              type="checkbox"
              checked={settings.prefs.showFloatingButton}
              onChange={(e) => {
                const checked = (e.target as HTMLInputElement).checked
                updatePrefs((p) => {
                  p.showFloatingButton = checked
                })
              }}
            />
          </label>
          <p class="muted small">
            浏览器工具栏图标始终可用：点击一次进入阅读模式，再点一次退出。阅读主题、字体、字号、字距、行距、段距、页面宽度、亮度可在阅读器右上角「设置」里调整；改动即时生效并自动保存，下次进入自动应用。
          </p>
        </section>

        <section class="option-card">
          <h2>自动识别与社区规则源</h2>
          <label class="check-row">
            <span>自动识别正文（Readability）</span>
            <input
              type="checkbox"
              checked={settings.prefs.purify.autoDetect !== false}
              onChange={(e) => {
                const checked = (e.target as HTMLInputElement).checked
                updatePrefs((p) => {
                  p.purify.autoDetect = checked
                })
              }}
            />
          </label>
          <label class="check-row">
            <span>匹配站点规则（按域名生效，命中后净化）</span>
            <input
              type="checkbox"
              checked={settings.prefs.purify.siteRules !== false}
              onChange={(e) => {
                const checked = (e.target as HTMLInputElement).checked
                updatePrefs((p) => {
                  p.purify.siteRules = checked
                })
              }}
            />
          </label>
          <p class="muted small">
            社区规则源支持 JSON 规则包、AdGuard/EasyList CSS 规则与 Legado 安全子集；远程 @js 规则不会执行。
          </p>
          <div class="field-label">内置社区规则源</div>
          <select
            class="input"
            aria-label="内置社区规则源"
            value={getRuleSourcePreset(settings.prefs.purify.rulePackUrl)?.id || '__custom__'}
            onChange={(e) => {
              const value = (e.target as HTMLSelectElement).value
              if (value === '__custom__') return
              selectRuleSource(value)
            }}
          >
            {BUILTIN_RULE_SOURCES.map((source) => (
              <option value={source.id}>{source.name}</option>
            ))}
            <option value="__custom__">自定义 URL…</option>
          </select>
          <div class="field-label">自定义 / 当前规则源 URL</div>
          <div class="rulepack-row">
            <input
              class="input"
              type="url"
              placeholder="https://example.com/rules.json"
              value={settings.prefs.purify.rulePackUrl}
              onInput={(e) => {
                const value = (e.target as HTMLInputElement).value
                updatePrefs((p) => {
                  p.purify.rulePackUrl = value
                })
              }}
            />
            <button disabled={rulePackBusy} onClick={() => void refreshRules()}>
              {rulePackBusy ? '更新中…' : '更新规则源'}
            </button>
          </div>
          {rulePackStatus && <div class="status-line">{rulePackStatus}</div>}
        </section>

        <section class="option-card">
          <h2>正文净化</h2>
          <label class="check-row">
            <span>启用正文净化（去广告 / 站点噪声 / 推荐区块）</span>
            <input
              type="checkbox"
              checked={settings.prefs.purify.enabled}
              onChange={(e) => {
                const checked = (e.target as HTMLInputElement).checked
                updatePrefs((p) => {
                  p.purify.enabled = checked
                })
              }}
            />
          </label>
          <div class="field-label">移除选择器（每行一个 CSS 选择器）</div>
          <textarea
            class="textarea"
            rows={6}
            value={settings.prefs.purify.removeSelectors}
            onInput={(e) => {
              const value = (e.target as HTMLTextAreaElement).value
              updatePrefs((p) => {
                p.purify.removeSelectors = value
              })
            }}
          />
          <div class="field-label">自定义替换规则（每行一条：正则=&gt;替换文本）</div>
          <textarea
            class="textarea"
            rows={4}
            placeholder={'示例：\n第\\d+章.*广告=>\n请收藏本站=>'}
            value={settings.prefs.purify.replaceRules}
            onInput={(e) => {
              const value = (e.target as HTMLTextAreaElement).value
              updatePrefs((p) => {
                p.purify.replaceRules = value
              })
            }}
          />
          <p class="muted small">
            规则保存后，在阅读器顶部点击「净化」或设置面板「应用净化规则」即可对当前章节重新提取。
          </p>
        </section>

        <section class="option-card">
          <h2>WebDAV 设置备份 / 实时同步</h2>
          <p class="muted small">
            通过标准 WebDAV PUT / GET 保存和恢复全部阅读设置（不含阅读进度）。开启自动同步后，每次设置保存会实时上传到云端；从云端读取后会立即应用到当前所有页面。
          </p>
          <label class="check-row">
            <span>自动同步（设置保存后实时上传到云端）</span>
            <input
              type="checkbox"
              checked={!!settings.webdav.autoSync}
              onChange={(e) => updateWebDav({ autoSync: (e.target as HTMLInputElement).checked })}
            />
          </label>
          <div class="field-label">WebDAV 地址</div>
          <input
            class="input"
            type="url"
            placeholder="https://dav.example.com "
            value={settings.webdav.url}
            onInput={(e) => updateWebDav({ url: (e.target as HTMLInputElement).value })}
          />
          <div class="two-cols">
            <div>
              <div class="field-label">账号</div>
              <input
                class="input"
                type="text"
                value={settings.webdav.username}
                onInput={(e) => updateWebDav({ username: (e.target as HTMLInputElement).value })}
              />
            </div>
            <div>
              <div class="field-label">密码 / 应用密码</div>
              <input
                class="input"
                type="password"
                value={settings.webdav.password}
                onInput={(e) => updateWebDav({ password: (e.target as HTMLInputElement).value })}
              />
            </div>
          </div>
          <div class="field-label">远程文件路径</div>
          <input
            class="input"
            type="text"
            value={settings.webdav.remotePath}
            onInput={(e) => updateWebDav({ remotePath: (e.target as HTMLInputElement).value })}
          />
          <div class="action-row">
            <button disabled={webdavBusy} onClick={() => void runWebDav('test')}>
              测试连接
            </button>
            <button class="primary" disabled={webdavBusy} onClick={() => void runWebDav('upload')}>
              上传设置
            </button>
            <button disabled={webdavBusy} onClick={() => void runWebDav('download')}>
              从 WebDAV 恢复设置
            </button>
          </div>
          {webdavStatus && <div class="status-line">{webdavStatus}</div>}
        </section>

        <section class="option-card">
          <h2>本地数据</h2>
          <div class="action-row">
            <button onClick={() => void clearReadingProgress()}>清除阅读进度</button>
            <button onClick={() => void resetSettings()}>恢复默认设置</button>
          </div>
          <p class="muted small">
            阅读设置保存在 chrome.storage.local（legado.settings.v2），阅读进度按章节 URL 保存在 legado.progress.v1。
          </p>
        </section>

        <section class="option-card">
          <h2>安装与跨浏览器 / 手机端说明</h2>
          <ul class="install-steps">
            <li>
              <strong>Chrome / Edge（Windows、macOS、Linux）：</strong>打开 <code>chrome://extensions</code>（Edge：<code>edge://extensions</code>），开启开发者模式，点击「加载已解压的扩展程序」，选择 <code>dist/chrome</code>。
            </li>
            <li>
              <strong>Firefox（Windows、macOS、Linux）：</strong>打开 <code>about:debugging#/runtime/this-firefox</code>，点击「临时载入附加组件」，选择 <code>dist/firefox/manifest.json</code>；长期安装需使用 <code>web-ext build</code> 打包并签名。
            </li>
            <li>
              <strong>Firefox Android：</strong>通过 <code>about:debugging</code> 临时加载 <code>dist/firefox</code> 或安装签名后的 <code>.xpi</code>，阅读器为响应式触控布局。
            </li>
            <li>
              <strong>Chrome Android / Edge Android：</strong>官方移动版浏览器暂不支持加载任意第三方扩展（这是浏览器平台限制）；移动端阅读请使用 Firefox Android 加载本扩展。<code>npm run dev</code> 可用于预览设置页与响应式界面样式。
            </li>
          </ul>
        </section>
      </main>
      {toast && <div class="toast">{toast}</div>}
    </div>
  )
}
