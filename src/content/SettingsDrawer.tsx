import { createDefaultReadConfig } from '../shared/defaults'
import { clamp } from '../shared/readerMath'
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
              {[0, 1, 2, 3, 4, 5, 6].map((index) => (
                <button
                  key={index}
                  class={`lr-theme-dot ${config.theme === index ? 'selected' : ''}`}
                  style={{
                    background:
                      index === 6
                        ? '#111'
                        : ['#faf5eb', '#f5eacc', '#e6f2e6', '#e4f1f5', '#f5e4e4', '#e0e0e0'][index],
                  }}
                  title={['默认纸张', '暖黄', '护眼绿', '清新蓝', '樱粉', '素灰', '夜间'][index]}
                  onClick={() => onConfig({ theme: index })}
                />
              ))}
            </div>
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
              <Toggle
                label="显示网页悬浮入口"
                checked={prefs.showFloatingButton}
                onChange={(v) =>
                  onPrefs((p) => {
                    p.showFloatingButton = v
                  })
                }
              />
            </div>
          </section>

          <section class="lr-setting-group">
            <div class="lr-group-title">WebDAV 设置备份 / 恢复</div>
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
            所有设置修改后立即生效并自动保存到 chrome.storage.local，下次进入阅读模式时自动应用。
          </p>
        </div>
      </aside>
    </div>
  )
}
