export interface Spacing {
  letter: number
  line: number
  paragraph: number
}

export interface PaddingConfig {
  top: number
  bottom: number
  left: number
  right: number
  topBottomLinked: boolean
}

export interface ReadConfig {
  name: string
  theme: number
  font: number
  customFontName: string
  customFontUrl: string
  fontSize: number
  readWidth: number
  spacing: Spacing
  paragraphIndent: string
  textFullJustify: boolean
  textBottomJustify: boolean
  hangingPunctuation: boolean
  bgAlpha: number
  padding: PaddingConfig
  /** 自定义主题（theme === CUSTOM_THEME_INDEX 时生效） */
  customTheme: CustomThemeConfig
}

export interface CustomThemeConfig {
  bg: string
  text: string
  accent: string
  barBg: string
  barText: string
  border: string
  night: boolean
}

export interface PurifyPrefs {
  /** 是否启用正文净化 */
  enabled: boolean
  /** 是否启用 Readability 等自动正文识别 */
  autoDetect: boolean
  /** 是否启用社区规则包按域名匹配 */
  siteRules: boolean
  /** 社区规则源 URL（JSON / AdGuard 过滤列表 / Legado 规则） */
  rulePackUrl: string
  /** 需要从正文容器移除的 CSS 选择器，每行一个 */
  removeSelectors: string
  /** 自定义正则替换规则，每行一条：pattern=>replacement */
  replaceRules: string
}

export interface WebDavConfig {
  url: string
  username: string
  password: string
  remotePath: string
  /** 保存设置后是否自动上传到 WebDAV 云端 */
  autoSync: boolean
}

export interface Prefs {
  styleIndex: number
  readStyleIndex: number
  shareLayout: boolean
  brightnessDay: number
  brightnessNight: number
  showFloatingButton: boolean
  /** 网页悬浮按钮拖动后的位置（视口像素坐标）；null 表示默认右下角位置 */
  floatPos: FloatPosition | null
  purify: PurifyPrefs
  autoReadSpeed: number
  chineseConverter: 0 | 1 | 2
}

export interface FloatPosition {
  x: number
  y: number
}

export interface ReaderSettings {
  readConfigs: ReadConfig[]
  prefs: Prefs
  webdav: WebDavConfig
}

export interface CatalogLink {
  title: string
  url: string
}

export interface ExtractedChapter {
  url: string
  host: string
  pageTitle: string
  chapterTitle: string
  paragraphs: string[]
  prevUrl: string
  nextUrl: string
  catalogUrl: string
  catalogLinks: CatalogLink[]
}

export interface ReadingProgress {
  scrollTop: number
  scrollRatio: number
  updatedAt: number
  chapterTitle?: string
}
