import type {
  CustomThemeConfig,
  Prefs,
  PurifyPrefs,
  ReadConfig,
  ReaderSettings,
  WebDavConfig,
} from './types'
import { BUILTIN_OFFICIAL_SOURCE_ID } from './rulepack'

export const CUSTOM_THEME_INDEX = 7

export interface ThemePalette {
  name: string
  bg: string
  text: string
  accent: string
  barBg: string
  barText: string
  border: string
  night: boolean
  dot: string
}

/** 7 套主题，对应 ReadSettings.vue 的 7 个主题色点 + themeConfig.ts 的 7 组配色 */
export const THEMES: ThemePalette[] = [
  {
    name: '默认纸张',
    bg: '#ede7da',
    text: '#3e3d3b',
    accent: '#e53935',
    barBg: '#fffaf0',
    barText: '#3a3835',
    border: '#d8d8d8',
    night: false,
    dot: 'rgba(250,245,235,0.9)',
  },
  {
    name: '暖黄',
    bg: '#f5eacc',
    text: '#3e3d3b',
    accent: '#e53935',
    barBg: '#fbf3dd',
    barText: '#3a3835',
    border: '#ded0aa',
    night: false,
    dot: 'rgba(245,234,204,0.9)',
  },
  {
    name: '护眼绿',
    bg: '#e6f2e6',
    text: '#2f3d2f',
    accent: '#d94a43',
    barBg: '#f1f9f1',
    barText: '#2f3d2f',
    border: '#c9dfc9',
    night: false,
    dot: 'rgba(230,242,230,0.9)',
  },
  {
    name: '清新蓝',
    bg: '#e4f1f5',
    text: '#2f3a3d',
    accent: '#d94a43',
    barBg: '#f1f9fb',
    barText: '#2f3a3d',
    border: '#c7dfe6',
    night: false,
    dot: 'rgba(228,241,245,0.9)',
  },
  {
    name: '樱粉',
    bg: '#f5e4e4',
    text: '#3e3d3b',
    accent: '#e53935',
    barBg: '#fbf0ef',
    barText: '#3a3835',
    border: '#e4caca',
    night: false,
    dot: 'rgba(245,228,228,0.9)',
  },
  {
    name: '素灰',
    bg: '#e0e0e0',
    text: '#333333',
    accent: '#e53935',
    barBg: '#eeeeee',
    barText: '#333333',
    border: '#cccccc',
    night: false,
    dot: 'rgba(224,224,224,0.9)',
  },
  {
    name: '夜间',
    bg: '#000000',
    text: '#adadad',
    accent: '#fe4d55',
    barBg: '#1b1b1b',
    barText: '#adadad',
    border: '#3a3a3a',
    night: true,
    dot: 'rgba(0,0,0,0.85)',
  },
]

/** 对应 themeConfig.ts fonts 与 ReadSettings.vue 的 雅黑/宋体/楷书 */
export const FONTS: string[] = [
  '"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif',
  '"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif',
  '"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif',
]

export const DEFAULT_REMOVE_SELECTORS = [
  'script',
  'style',
  'noscript',
  'iframe',
  'ins',
  'nav',
  'header',
  'footer',
  'aside',
  'form',
  'button',
  'select',
  '[class*="ad-"]',
  '[class*="advert"]',
  '[class*="recommend"]',
  '[class*="related"]',
  '[class*="comment"]',
  '[class*="pagination"]',
  '[class*="breadcrumb"]',
  '.seriesbox',
  '.seriesmeta',
  '.serieslist-ul',
  'fieldset.series-container',
  '.series-nav-left',
  '.series-nav-right',
  '.bb-likes',
  '.bb-fav',
  '.clear-me',
  '[class*="entity-placement"]',
  '[class*="before-end-of-content"]',
  '[id^="stage-"]',
  '[id^="zhaoz-"]',
  '.author-words',
  '.check-my-bookmark',
  '.pay-me-yeah',
  '.related-post',
  '.author-info',
  '.entry-footer',
  '.post-navigation',
].join('\n')

export function createDefaultReadConfig(): ReadConfig {
  return {
    name: '默认',
    theme: 0,
    font: 0,
    customFontName: '',
    customFontUrl: '',
    fontSize: 18,
    readWidth: 800,
    spacing: { letter: 0, line: 0.8, paragraph: 1 },
    paragraphIndent: '　　',
    textFullJustify: true,
    textBottomJustify: true,
    hangingPunctuation: false,
    bgAlpha: 100,
    padding: { top: 24, bottom: 24, left: 20, right: 20, topBottomLinked: false },
    customTheme: createDefaultCustomTheme(),
  }
}

export function createDefaultCustomTheme(): CustomThemeConfig {
  return {
    bg: '#ede7da',
    text: '#3e3d3b',
    accent: '#e53935',
    barBg: '#fffaf0',
    barText: '#3a3835',
    border: '#d8d8d8',
    night: false,
  }
}

export function resolveTheme(config: ReadConfig): ThemePalette {
  if (config.theme === CUSTOM_THEME_INDEX) {
    const c = { ...createDefaultCustomTheme(), ...(config.customTheme || {}) }
    return {
      name: '自定义',
      bg: c.bg,
      text: c.text,
      accent: c.accent,
      barBg: c.barBg,
      barText: c.barText,
      border: c.border,
      night: c.night,
      dot: c.bg,
    }
  }
  return THEMES[config.theme] ?? THEMES[0]
}

export function createDefaultPurify(): PurifyPrefs {
  return {
    enabled: true,
    autoDetect: true,
    siteRules: true,
    rulePackUrl: BUILTIN_OFFICIAL_SOURCE_ID,
    removeSelectors: DEFAULT_REMOVE_SELECTORS,
    replaceRules: '',
  }
}

export function createDefaultWebDav(): WebDavConfig {
  return {
    url: '',
    username: '',
    password: '',
    remotePath: 'legado-reader/settings.json',
    autoSync: true,
  }
}

export function createDefaultPrefs(): Prefs {
  return {
    styleIndex: 0,
    readStyleIndex: 0,
    shareLayout: false,
    brightnessDay: 100,
    brightnessNight: 100,
    showFloatingButton: true,
    floatPos: null,
    purify: createDefaultPurify(),
    autoReadSpeed: 10,
    chineseConverter: 0,
  }
}

export function createDefaultSettings(): ReaderSettings {
  return {
    readConfigs: [createDefaultReadConfig()],
    prefs: createDefaultPrefs(),
    webdav: createDefaultWebDav(),
  }
}

export function getActiveConfig(settings: ReaderSettings): ReadConfig {
  const index = settings.prefs.styleIndex
  return settings.readConfigs[index] ?? settings.readConfigs[0] ?? createDefaultReadConfig()
}

export function cloneSettings(settings: ReaderSettings): ReaderSettings {
  return JSON.parse(JSON.stringify(settings)) as ReaderSettings
}
