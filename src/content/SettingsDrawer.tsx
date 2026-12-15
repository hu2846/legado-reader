import {
  createDefaultCustomTheme,
  createDefaultReadConfig,
  CUSTOM_THEME_INDEX,
} from '../shared/defaults'
import { clamp } from '../shared/readerMath'
import { BUILTIN_RULE_SOURCES, getRuleSourcePreset } from '../shared/rulepack'
import type {
  Prefs,
  ReadConfig,
  ReaderSettings,
  WebDavConfig,
} from '../shared/types'

interface Props {
  settings: ReaderSettings
  config: ReadConfig
  onConfig: (patch: Partial<ReadConfig>) => void
  onPrefs: (updater: (prefs: Prefs) => void) => void
  onWebDav: (patch: Partial<WebDavConfig>) => void
  onApplyPurify: () => void
  onWebDavAction: (action: 'test' | 'upload' | 'download') => void
  webdavBusy: boolean
  webdavStatus: string
  onRulePackRefresh: () => void
  onRulePackPresetChange: (url: string) => void
  rulePackBusy: boolean
  rulePackStatus: string
  onClose: () => void
}

function StepRow({
  label,
  value,
  onMinus,
  onPlus,
}: {
  label: string
  value: string
  onMinus: () => void
  onPlus: () => void
}) {
  return (
    <div class="lr-setting-row">
      <span class="lr-setting-label">{label}</span>
      <div class="lr-stepper">
        <button class="lr-icon-btn lr-step-btn" onClick={onMinus} aria-label={`${label}减少`}>
          −
        </button>
        <span class="lr-step-value">{value}</span>
        <button class="lr-icon-btn lr-step-btn" onClick={onPlus} aria-label={`${label}增加`}>
          +
        </button>
      </div>
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <label class="lr-toggle-row">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange((e.target as HTMLInputElement).checked)}
      />
    </label>
  )
}

export function SettingsDrawer({
  settings,
  config,
  onConfig,
  onPrefs,
  onWebDav,
  onApplyPurify,
  onWebDavAction,
  webdavBusy,
  webdavStatus,
  onRulePackRefresh,
  onRulePackPresetChange,
  rulePackBusy,
  rulePackStatus,
  onClose,
}: Props) {
  const prefs = settings.prefs
  const isNight = config.theme === 6
  const brightness = isNight ? prefs.brightnessNight : prefs.brightnessDay
  const maxWidth = Math.max(640, Math.min(1400, window.innerWidth - 60))

  const setBrightness = (value: number) => {
    onPrefs((p) => {
      if (isNight) p.brightnessNight = value
      else p.brightnessDay = value
    })
  }

  const setPurify = (patch: Partial<Prefs['purify']>) => {
    onPrefs((p) => {
      p.purify = { ...p.purify, ...patch }
    })
  }

  const setCustomTheme = (patch: Partial<ReadConfig['customTheme']>) => {
    onConfig({
      customTheme: {
        ...createDefaultCustomTheme(),
        ...(config.customTheme || {}),
        ...patch,
      },
    })
  }

  return (
    <div class="lr-mask lr-settings-mask" onClick={onClose}>
      <aside class="lr-drawer lr-settings-drawer" onClick={(e) => e.stopPropagation()}>
        <div class="lr-drawer-head">
          <h3>阅读设置</h3>
          <button class="lr-icon-btn" onClick={onClose} aria-label="关闭设置">
            ×
          </button>
        </div>
        <div class="lr-settings-body">
          <section class="lr-setting-group">
            <div class="lr-group-title">阅读主题</div>
            <div class="lr-theme-dots">
              {[0, 1, 2, 3, 4, 5, 6, CUSTOM_THEME_INDEX].map((index) => (
                <button
                  key={index}
                  class={`lr-theme-dot ${config.theme === index ? 'selected' : ''}`}
                  style={{
                    background:
                      index === CUSTOM_THEME_INDEX
                        ? `linear-gradient(135deg, ${config.customTheme?.bg || '#ede7da'} 0 50%, ${config.customTheme?.accent || '#e53935'} 50% 100%)`
                        : index === 6
                        ? '#111'
                        : ['#faf5eb', '#f5eacc', '#e6f2e6', '#e4f1f5', '#f5e4e4', '#e0e0e0'][index],
                  }}
                  title={['默认纸张', '暖黄', '护眼绿', '清新蓝', '樱粉', '素灰', '夜间', '自定义主题'][index]}
                  onClick={() => onConfig({ theme: index })}
                />
              ))}
            </div>
            {config.theme === CUSTOM_THEME_INDEX && (
              <div class="lr-custom-theme">
                {(
                  [
                    ['背景色', 'bg'],
                    ['文字色', 'text'],
                    ['强调色', 'accent'],
                    ['工具栏背景', 'barBg'],
                    ['工具栏文字', 'barText'],
                    ['边框/分隔线', 'border'],
                  ] as [string, keyof Pick<ReadConfig['customTheme'], 'bg' | 'text' | 'accent' | 'barBg' | 'barText' | 'border'>][]
                ).map(([label, key]) => (
                  <label class="lr-color-row" key={key}>
                    <span>{label}</span>
                    <input
                      type="color"
                      aria-label={`自定义主题${label}`}
                      value={config.customTheme?.[key] || createDefaultCustomTheme()[key]}
                      onInput={(e) =>
                        setCustomTheme({ [key]: (e.target as HTMLInputElement).value })
                      }
                    />
                  </label>
                ))}
                <Toggle
                  label="夜间模式（影响亮度与深色样式）"
                  checked={!!config.customTheme?.night}
                  onChange={(v) => setCustomTheme({ night: v })}
                />
                <button
                  class="lr-btn lr-reset-custom"
                  onClick={() => onConfig({ customTheme: createDefaultCustomTheme() })}
                >
                  恢复默认自定义配色
                </button>
              </div>
            )}
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">正文字体</div>
            <div class="lr-font-chips">
              {['雅黑', '宋体', '楷书'].map((name, index) => (
                <button
                  key={name}
                  class={config.font === index ? 'selected' : ''}
                  onClick={() => onConfig({ font: index })}
                >
                  {name}
                </button>
              ))}
              <button
                class={config.font === -1 ? 'selected' : ''}
                onClick={() => onConfig({ font: -1 })}
              >
                自定义
              </button>
            </div>
            {config.font === -1 && (
              <div class="lr-custom-font">
                <input
                  type="text"
                  placeholder="字体名称，如 LXGW WenKai"
                  value={config.customFontName}
                  onInput={(e) => onConfig({ customFontName: (e.target as HTMLInputElement).value })}
                />
                <input
                  type="url"
                  placeholder="可选：字体 URL（https://…）"
                  value={config.customFontUrl}
                  onInput={(e) => onConfig({ customFontUrl: (e.target as HTMLInputElement).value })}
                />
              </div>
            )}
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">排版</div>
            <StepRow
              label="字体大小"
              value={`${config.fontSize}px`}
              onMinus={() => onConfig({ fontSize: clamp(config.fontSize - 2, 12, 48) })}
              onPlus={() => onConfig({ fontSize: clamp(config.fontSize + 2, 12, 48) })}
            />
            <StepRow
              label="字距"
              value={config.spacing.letter.toFixed(2)}
              onMinus={() =>
                onConfig({
                  spacing: { ...config.spacing, letter: Number((config.spacing.letter - 0.01).toFixed(2)) },
                })
              }
              onPlus={() =>
                onConfig({
                  spacing: { ...config.spacing, letter: Number((config.spacing.letter + 0.01).toFixed(2)) },
                })
              }
            />
            <StepRow
              label="行距"
              value={config.spacing.line.toFixed(2)}
              onMinus={() =>
                onConfig({
                  spacing: { ...config.spacing, line: Number((config.spacing.line - 0.1).toFixed(2)) },
                })
              }
              onPlus={() =>
                onConfig({
                  spacing: { ...config.spacing, line: Number((config.spacing.line + 0.1).toFixed(2)) },
                })
              }
            />
            <StepRow
              label="段距"
              value={config.spacing.paragraph.toFixed(2)}
              onMinus={() =>
                onConfig({
                  spacing: {
                    ...config.spacing,
                    paragraph: Number((config.spacing.paragraph - 0.1).toFixed(2)),
                  },
                })
              }
              onPlus={() =>
                onConfig({
                  spacing: {
                    ...config.spacing,
                    paragraph: Number((config.spacing.paragraph + 0.1).toFixed(2)),
                  },
                })
              }
            />
            <StepRow
              label="页面宽度"
              value={`${config.readWidth}px`}
              onMinus={() => onConfig({ readWidth: clamp(config.readWidth - 160, 640, maxWidth) })}
              onPlus={() => onConfig({ readWidth: clamp(config.readWidth + 160, 640, maxWidth) })}
            />
            <Toggle
              label="两端对齐"
              checked={config.textFullJustify}
              onChange={(v) => onConfig({ textFullJustify: v })}
            />
            <div class="lr-setting-row">
              <span class="lr-setting-label">亮度</span>
              <input
                type="range"
                min="20"
                max="100"
                value={brightness}
                onInput={(e) => setBrightness(Number((e.target as HTMLInputElement).value))}
              />
              <span class="lr-step-value">{brightness}%</span>
            </div>
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">页面悬浮球</div>
            <Toggle
              label="显示网页悬浮入口「阅」（退出阅读模式后生效）"
              checked={prefs.showFloatingButton}
              onChange={(v) =>
                onPrefs((p) => {
                  p.showFloatingButton = v
                })
              }
            />
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">自动识别与社区规则源</div>
            <Toggle
              label="自动识别正文（Readability）"
              checked={prefs.purify.autoDetect !== false}
              onChange={(v) =>
                onPrefs((p) => {
                  p.purify.autoDetect = v
                })
              }
            />
            <Toggle
              label="匹配站点规则（按域名生效）"
              checked={prefs.purify.siteRules !== false}
              onChange={(v) =>
                onPrefs((p) => {
                  p.purify.siteRules = v
                })
              }
            />
            <div class="lr-field-label">内置社区规则源</div>
            <select
              class="lr-input"
              aria-label="内置社区规则源"
              value={getRuleSourcePreset(prefs.purify.rulePackUrl)?.id || '__custom__'}
              onChange={(e) => {
                const value = (e.target as HTMLSelectElement).value
                if (value === '__custom__') return
                onRulePackPresetChange(value)
              }}
            >
              {BUILTIN_RULE_SOURCES.map((source) => (
                <option value={source.id}>{source.name}</option>
              ))}
              <option value="__custom__">自定义 URL…</option>
            </select>
            <div class="lr-field-label">自定义 / 当前规则源 URL</div>
            <div class="lr-rulepack-row">
              <input
                class="lr-input"
                type="url"
                aria-label="社区规则源地址"
                placeholder="https://example.com/rules.json"
                value={prefs.purify.rulePackUrl}
                onInput={(e) =>
                  onPrefs((p) => {
                    p.purify.rulePackUrl = (e.target as HTMLInputElement).value
                  })
                }
              />
              <button class="lr-btn" disabled={rulePackBusy} onClick={onRulePackRefresh}>
                {rulePackBusy ? '更新中…' : '更新规则源'}
              </button>
            </div>
            {rulePackStatus && <div class="lr-rulepack-status">{rulePackStatus}</div>}
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">正文净化</div>
            <Toggle
              label="启用净化（去广告/站点噪声）"
              checked={prefs.purify.enabled}
              onChange={(v) => setPurify({ enabled: v })}
            />
            <div class="lr-field-label">移除选择器（每行一个 CSS 选择器）</div>
            <textarea
              class="lr-textarea"
              rows={4}
              value={prefs.purify.removeSelectors}
              onInput={(e) =>
                setPurify({ removeSelectors: (e.target as HTMLTextAreaElement).value })
              }
            />
            <div class="lr-field-label">
              自定义替换规则（每行一条：正则=&gt;替换文本，例如：今天.&#123;0,4&#125;更新=&gt;）
            </div>
            <textarea
              class="lr-textarea"
              rows={3}
              placeholder={'广告词=>\n第\\d+章.*广告=>'}
              value={prefs.purify.replaceRules}
              onInput={(e) => setPurify({ replaceRules: (e.target as HTMLTextAreaElement).value })}
            />
            <div class="lr-btn-row">
              <button class="lr-btn lr-btn-primary" onClick={onApplyPurify}>
                应用净化规则
              </button>
            </div>
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">WebDAV 设置备份 / 实时同步</div>
            <Toggle
              label="自动同步（设置保存后实时上传到云端）"
              checked={!!settings.webdav.autoSync}
              onChange={(v) => onWebDav({ autoSync: v })}
            />
            <div class="lr-field-label">WebDAV 地址（如 https://dav.example.com ）</div>
            <input
              class="lr-input"
              type="url"
              aria-label="WebDAV 地址"
              placeholder="https://dav.example.com "
              value={settings.webdav.url}
              onInput={(e) => onWebDav({ url: (e.target as HTMLInputElement).value })}
            />
            <div class="lr-two-cols">
              <div>
                <div class="lr-field-label">账号</div>
                <input
                  class="lr-input"
                  type="text"
                  aria-label="WebDAV 账号"
                  value={settings.webdav.username}
                  onInput={(e) => onWebDav({ username: (e.target as HTMLInputElement).value })}
                />
              </div>
              <div>
                <div class="lr-field-label">密码 / 应用密码</div>
                <input
                  class="lr-input"
                  type="password"
                  aria-label="WebDAV 密码"
                  value={settings.webdav.password}
                  onInput={(e) => onWebDav({ password: (e.target as HTMLInputElement).value })}
                />
              </div>
            </div>
            <div class="lr-field-label">远程路径（文件）</div>
            <input
              class="lr-input"
              type="text"
              aria-label="WebDAV 远程路径"
              value={settings.webdav.remotePath}
              onInput={(e) => onWebDav({ remotePath: (e.target as HTMLInputElement).value })}
            />
            <div class="lr-btn-row">
              <button
                class="lr-btn"
                disabled={webdavBusy}
                onClick={() => onWebDavAction('test')}
              >
                测试连接
              </button>
              <button
                class="lr-btn lr-btn-primary"
                disabled={webdavBusy}
                onClick={() => onWebDavAction('upload')}
              >
                上传设置
              </button>
              <button
                class="lr-btn"
                disabled={webdavBusy}
                onClick={() => onWebDavAction('download')}
              >
                恢复设置
              </button>
            </div>
            {webdavStatus && <div class="lr-webdav-status">{webdavStatus}</div>}
          </section>

          <button class="lr-btn" onClick={() => onConfig(createDefaultReadConfig())}>
            恢复默认排版
          </button>
          <p class="lr-settings-note">
            所有设置修改后立即生效并自动保存到 chrome.storage.local；配置 WebDAV
            并开启自动同步后，保存时会实时上传到云端，从云端读取后会立即应用。
          </p>
        </div>
      </aside>
    </div>
  )
}
