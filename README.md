# Legado Reader · 网页小说阅读器扩展（v0.2.7）

## 功能范围（当前版本）

| 能力 | 状态 | 说明 |
|---|---|---|
| 网页悬浮入口 | ✅ | 页面右下角「阅」圆钮（可在设置或阅读器顶栏「悬浮」开关即时显示/隐藏并持久化）；按住可拖动到任意位置并保存，刷新后恢复；仅在文本足够的 http/https 页面显示 |
| 工具栏图标入口 | ✅ | 点击一次进入阅读模式，再点一次退出；支持右键菜单 |
| 正文识别与净化 | ✅ | 启发式定位正文容器 + `@mozilla/readability` 自动正文识别；内置多套可选规则源（官方内置规则、AdGuard 中文过滤规则、EasyList China、Legado 社区净化规则安全子集）并支持自定义 JSON/CSS 规则源，按域名匹配命中净化；针对 `zhaoze.net` 等站点优化并过滤脚本源码；内置噪声行过滤；支持自定义 CSS 选择器与 `正则=>替换` 规则 |
| 上一章 / 下一章 | ✅ | 优先读取系列导航 `.series-container .series-nav-left/right`，不再误把 WordPress「上一篇/下一篇」文章导航当成章节；通用页面按链接文字识别；优先后台 `FETCH_HTML` 无刷新加载，失败时跳转原网页并自动进入阅读模式 |
| 目录 | ✅ | 优先使用当前页章节链接；不足时拉取页面「目录」链接并解析章节列表；抽屉点击跳转 |
| 阅读设置 | ✅ | 7 套预置主题 + 自定义主题（背景/文字/强调色/工具栏/边框/夜间模式）、雅黑/宋体/楷书/自定义字体、字号、字距、行距、段距、页面宽度、两端对齐、亮度、自动正文识别开关、站点规则开关、社区规则源、悬浮按钮开关 |
| 设置持久化 | ✅ | 写入 `chrome.storage.local: legado.settings.v2`；每次进入阅读模式自动加载并应用；改动即时生效 |
| 阅读进度 | ✅ | 按章节 URL 保存滚动位置（`legado.progress.v1`），再次打开同一章自动恢复；退出/隐藏页面立即保存 |
| WebDAV 实时同步/备份恢复 | ✅ | 标准 WebDAV `PUT` / `GET` / `OPTIONS` / `MKCOL`；Basic Auth；配置 WebDAV 并开启自动同步后，设置保存后约 0.7 秒防抖上传云端；支持手动上传、从云端读取并立即应用到所有页面、测试连接；阅读器设置面板与扩展设置页均可用 |
| 响应式 / 手机端 | ✅ | 阅读器与设置面板适配 390px 手机视口；桌面与手机端菜单进入 3 秒自动隐藏、滚动隐藏、上滑显示 |
| 多浏览器 | ✅ | Chrome / Edge（MV3 `service_worker`）与 Firefox（MV3 `background.scripts` + gecko id）；内容脚本打包为 IIFE |

## 安装到浏览器

先构建：

```bash
npm install
npm run build        # 生成 dist/chrome 与 dist/firefox
npm run verify       # 校验 manifest / content.js / 资源引用
npm run package      # 生成 release/ 下的 zip / xpi 安装包与校验和
```

## 安装包（[release/](https://github.com/hu2846/legado-reader/tree/main/release)）

| 文件 | 用途 |
|---|---|
| `release/legado-reader-chrome-v0.2.7/` | 已解压好的 Chrome / Edge 目录，直接用它「加载已解压的扩展程序」 |
| `release/legado-reader-firefox-v0.2.7/` | 已解压好的 Firefox 目录（`about:debugging` 选其中的 `manifest.json`） |
| `release/legado-reader-chrome-v0.2.7.zip` | Chrome / Edge 安装包（解压后在扩展管理页「加载已解压的扩展程序」，或用于 Chrome Web Store 上传） |
| `release/legado-reader-firefox-v0.2.7.xpi` | Firefox 安装包（`about:debugging` 临时载入，或签名后分发/上架 AMO） |
| `release/legado-reader-chrome-v0.2.7.crx` | CRX3 签名安装包（适合企业策略分发，普通 Chrome/Edge 可能阻止非商店 CRX 直接安装） |
| `release/legado-reader-all-platforms-v0.2.7.zip` | 汇总包（含上面两个安装包、安装说明与 SHA256 校验和；**不要**把这个汇总包的解压目录直接加载到 Edge，里面没有 manifest.json） |
| `release/启动Edge并加载扩展.cmd` | 一键启动本机 Edge 并加载已解压扩展（使用独立调试配置目录） |
| `release/README-安装说明.txt` | 三个平台的安装步骤速查 |
| `release/SHA256SUMS.txt` | 安装包 SHA-256 校验和 |

| 平台 | 安装方式 |
|---|---|
| Chrome（Windows / macOS / Linux） | `chrome://extensions` → 开启开发者模式 → 加载已解压的扩展程序 → 选择 `dist/chrome` |
| Edge（Windows / macOS / Linux） | `edge://extensions` → 开启开发者模式 → 加载已解压的扩展程序 → 选择 `dist/chrome` |
| Firefox（Windows / macOS / Linux） | `about:debugging#/runtime/this-firefox` → 临时载入附加组件 → 选择 `dist/firefox/manifest.json`；正式安装用 `web-ext build` 打包并签名 |
| Firefox Android | 支持加载签名 `.xpi` 或通过远程调试临时加载；阅读器已做移动端响应式与触控适配 |
| Chrome Android / Edge Android | 官方移动版浏览器**不支持加载第三方扩展**（平台限制）；移动端请使用 Firefox Android |

> Firefox MV3 的 `host_permissions` 属于用户授权项：首次使用请在扩展管理页确认「访问所有网站的数据」权限，否则内容脚本与后台抓取无法在网页运行。

## 使用方式

1. 打开任意小说章节网页（例如 `https://小说站/book/1/1.html`）。
2. 点击浏览器工具栏的扩展图标 **或** 页面右下角「阅」悬浮按钮进入阅读模式。
3. 顶部栏：退出、净化开关、悬浮球开关、目录、设置；底部栏：上一章、下一章、目录、设置。
4. 翻页与菜单：仅保留上下滑动 / 滚轮滚动阅读，不再点击翻页；点击正文任意非交互区域可临时显示/隐藏菜单。进入阅读模式或切换章节后菜单显示 3 秒自动隐藏；向下滚动时自动隐藏；向上滚动（上滑回看上文）时重新显示并在停止后 3 秒隐藏。键盘 `←` / `→` 切换上一章/下一章，`Esc` 关闭或退出。
5. 设置面板内可改主题、字体、字号、间距、宽度、亮度、自动正文识别、站点规则与净化规则；全部自动保存。
6. 在设置面板或扩展设置页（`options.html`）配置 WebDAV：默认开启「自动同步」，之后每次保存设置都会实时上传云端；点击「恢复设置」读取云端数据后会立即应用到当前页面与其他已打开的扩展上下文。

## 净化规则说明

- **移除选择器**：每行一个 CSS 选择器，在正文容器副本上执行 `remove()`。
- **自定义替换规则**：每行一条 `正则=>替换文本`；例如 `请收藏本站=>`、`第\d+章.*广告=>`。
- 内置行过滤会移除常见站点噪声（如“请收藏本站”“手机用户请浏览”“本章未完请点击下一页”等，仅对短行生效）。
- 关闭「启用净化」后仍会移除 `script/style/iframe` 等结构节点，但保留站点文字。

## WebDAV 接口

实现位于 `src/shared/webdav.ts`，由后台 Service Worker 代发请求，避免页面 CORS 限制：

| 操作 | 方法 | 说明 |
|---|---|---|
| 测试连接 | `OPTIONS <url>/<remotePath>` | 接受 200 / 204 / 207 |
| 上传设置 | `PUT`，`Content-Type: application/json;charset=utf-8` | 内容为完整 `ReaderSettings` JSON；404/409 时尝试 `MKCOL` 父目录后重试 |
| 恢复设置 | `GET` | 校验包含 `readConfigs` 后合并默认值，写入本地设置并通过 storage 订阅即时更新所有页面 |

认证方式为 Basic Auth（账号 + 密码/应用密码）。兼容坚果云、Nextcloud、Alist 等常见 WebDAV 服务。`webdav.autoSync` 默认为 `true`：保存设置后约 700ms 防抖并经后台 Service Worker 自动 `PUT`；从云端读取时先取消未发出的自动上传，避免回写旧数据。

## 自动识别与社区规则源

- **内置可选规则源**：默认使用随扩展打包的「Legado Reader 官方规则」（无需联网立即可用）；下拉列表另带 AdGuard 中文过滤规则、EasyList China 与 Legado 社区净化规则，后续版本可持续把新发现的内置规则加入 `rules/official-rules.json`。
- **自动正文识别**：开启 `prefs.purify.autoDetect` 后，在现有启发式容器评分之外调用 `@mozilla/readability`；没有高置信度正文容器时自动采用其识别结果，并继续执行内置净化。
- **站点规则匹配**：设置 `prefs.purify.rulePackUrl` 后，点击「更新规则源」由后台 service worker 拉取（限 2MB），按当前域名/子域名匹配规则，缓存到 `chrome.storage.local: legado.rulepack.v1`；`rulePackUrl` 本身随设置经 WebDAV 同步。
- **支持的规则格式**：插件自有 JSON 规则包、AdGuard/EasyList CSS cosmetic 规则（`##selector`、`domain##selector`、`#@#` 例外）与 Legado 安全子集（简单 CSS 内容选择器、普通 `replaceRegex`、非 `@js:` 替换规则）。
- **安全边界**：不执行远程 JavaScript，`@js:` / `<js>` 规则直接跳过；网络拦截规则与过程式 CSS 规则不处理；所有社区规则只作用于正文克隆副本，不改原网页 DOM。
- **优先级**：内置结构规则 → 用户自定义选择器/替换规则 → 社区站点规则 → Readability 兜底。
- **失败回退**：规则源拉取或解析失败时保留已有本地缓存与内置净化，不会阻断阅读模式。

| 内置规则源 | 类型 | 说明 |
|---|---|---|
| Legado Reader 官方规则（内置） | 内置 JSON | 随扩展打包，默认启用；后续版本持续补充站点规则 |
| AdGuard 中文过滤规则（CSS 子集） | 在线订阅 | 仅取 CSS 隐藏选择器与例外规则，忽略网络规则 |
| EasyList China（CSS 子集） | 在线订阅 | 仅取 CSS 隐藏选择器与例外规则，忽略网络规则 |
| Legado 社区净化规则（安全子集） | 在线订阅 | 仅取非 `@js:` 的安全替换规则 |

## 项目结构

```text
├─ options.html / options.css         扩展设置页入口
├─ manifests/                         manifest.chrome.json / manifest.firefox.json
├─ src/
│  ├─ background.ts                   SW：工具栏切换、FETCH_HTML、WebDAV 代理、右键菜单
│  ├─ content/
│  │  ├─ index.tsx                    Shadow DOM 挂载 + runtime 消息监听
│  │  ├─ ReaderOverlay.tsx            阅读器主界面、净化、上下章、目录、设置、进度
│  │  ├─ SettingsDrawer.tsx           排版 / 净化 / 悬浮入口 / WebDAV 设置面板
│  │  ├─ CatalogDrawer.tsx            目录抽屉
│  │  └─ content.css                  阅读器样式（注入 Shadow DOM）
│  ├─ shared/
│  │  ├─ parser.ts                    正文提取、净化、上下章/目录识别
│  │  ├─ rulepack.ts                  社区规则包解析、域名匹配、缓存与安全子集
│  │  ├─ webdav.ts                    WebDAV URL 拼接、Basic Auth、PUT/GET/TEST
│  │  ├─ settings.ts                  chrome.storage.local 设置读写/订阅、WebDAV 自动同步队列
│  │  ├─ progress.ts                  按章节 URL 保存/恢复滚动进度
│  │  ├─ defaults.ts                  7 套主题、字体、默认排版/净化/WebDAV 配置
│  │  └─ ext.ts                       跨 Chrome/Firefox runtime 消息兼容
│  └─ pages/options/                  扩展设置页
├─ tests/                             Vitest 单元测试 + 本地小说测试页 fixtures
├─ rules/official-rules.json          内置官方规则包（随版本更新）
├─ scripts/                           build / verify-dist / extension-smoke / gen-icons
├─ artifacts/                         冒烟截图（运行后生成）
└─ .ref/legado/                       legado 源码参考与研究笔记
```

## 验证命令

```bash
npm run typecheck     # TypeScript 检查
npm test              # Vitest：4 个测试文件 / 27 项测试
npm run build         # Chrome + Firefox 构建（含 content.js IIFE）
npm run verify        # 校验 manifest、content.js、options.html 资源
npm run smoke         # 无头 Edge 加载 dist/chrome 跑完整端到端流程
```

`npm run smoke` 会自动：
- 启动本地小说测试页服务器（`tests/fixtures/`）与 WebDAV Mock 服务器；
- 以未打包扩展方式加载 `dist/chrome` 到无头 Edge；
- 验证悬浮入口、阅读器、顶部悬浮球开关、Readability 自动识别、社区规则源拉取与命中净化、下一章无刷新加载、目录抽屉、主题/字号即时生效、WebDAV 自动同步/测试/上传/恢复、设置持久化、再次进入自动应用、工具栏消息路径与移动端视口；
- 截图输出到 `artifacts/`。

> 若在受限沙箱内无法启动浏览器，请在具有桌面权限的终端运行 `npm run smoke`；本机未安装 Edge 时可通过 `BROWSER_PATH` 指定 Chromium 内核浏览器路径。

## 更新日志

### v0.2.7 (2026-12-16)

- 新增内置规则源列表：默认内置「Legado Reader 官方规则」，无需联网即可生效；同时提供 AdGuard 中文过滤规则、EasyList China、Legado 社区净化规则安全子集三个可选社区规则源。
- 阅读器设置面板与扩展设置页新增「内置社区规则源」下拉选择，选中预设后自动拉取并更新规则；自定义 URL 入口继续保留。
- 新增 `rules/official-rules.json` 作为可随版本持续更新的官方内置规则包，后续新站点/新噪声规则直接加入并随扩展发布。
- 新增内置规则源单元测试与设置页默认值冒烟校验，单测总数提升至 27 项。

### v0.2.6 (2026-12-16)

- 接入 `@mozilla/readability` 自动正文识别，并与现有启发式正文容器评分组合；无常见正文 class 时也能剔除导航与页脚。
- 新增社区规则源：支持 JSON 规则包、AdGuard/EasyList CSS 规则与 Legado 安全子集，按域名匹配并命中净化，支持 `#@#` 例外与本地缓存。
- 安全跳过远程 `@js:` / `<js>` 规则、网络拦截规则与过程式 CSS 规则；不执行远程代码，规则仅作用于正文克隆副本。
- 阅读器设置面板与扩展设置页新增「自动识别正文」「匹配站点规则」「社区规则源 URL」「更新规则源」控件。
- 新增 `tests/rulepack.test.ts` 与真实 Edge 冒烟覆盖，单测总数提升至 26 项。

### v0.2.5 (2026-12-15)

- 阅读界面顶栏新增「悬浮」开关，即时显示 / 隐藏网页悬浮球并持久化；阅读设置面板将悬浮球开关独立分组。
- WebDAV 新增自动同步：配置地址并开启 `webdav.autoSync` 后，保存设置约 700ms 防抖自动上传云端；云端读取后通过设置订阅即时应用到当前页面与所有已打开上下文。
- 文档与发布流程脱敏：清理 README / 安装说明中的签名私钥路径与本地用户名信息，发布脚本排除临时目录、私钥和凭据类文件。

### v0.2.4 (2026-12-15)

- 修复安卓 Quetta 等浏览器把 Advanced Ads 的 JavaScript 源码当作正文显示的问题：清理 `.advads` / `advanced-ads` / `advanced_ads` 广告容器，并在正文叶子节点与逐行提取阶段加入脚本源码特征过滤；即使关闭净化也会剔除明显的广告脚本源码。
- 新增解析器回归测试，覆盖截图中的 `window.advanced_ads_ready=function(e,a)` 片段，并验证普通中文段落不会被误删。
- 已同步构建 Chrome / Edge、Firefox、CRX3 签名包与全平台汇总包。

### v0.2.3 (2026-12-15)

- 针对 `houhuayuan.vip` 与 `zhaoze.net` 优化正文净化与上一章 / 下一章识别：剔除重复章节列表、系列导航、广告注入块、作者说与互动按钮，排除 WordPress 文章导航干扰。
- 阅读界面仅保留上下滑动 / 滚轮阅读，移除点击左右区域翻页。

### v0.2.2 (2026-12-15)

- 网页悬浮入口「阅」支持拖动，拖动后的位置保存到 `prefs.floatPos`，刷新与再次访问自动恢复。

### v0.2.1 (2026-12-15)

- 桌面与手机端菜单进入阅读模式后 3 秒自动隐藏，向下滚动隐藏，向上滚动 / 上滑显示。
- 阅读主题新增自定义配色与夜间模式设置。

### v0.2.0 (2026-12-15)

- 重新定位为网页小说阅读器扩展：新增悬浮入口、工具栏入口、正文净化、上下章、目录抽屉、阅读设置持久化、阅读进度、WebDAV 设置备份与恢复，以及 Chrome / Edge / Firefox 多浏览器构建。

## 已知限制

- 正文/目录识别采用通用启发式，不同小说站点的特殊 DOM 结构可能需要在设置的「移除选择器」中补充规则。
- 对于依赖登录态或严格防盗链的站点，后台 `FETCH_HTML` 可能失败，此时会自动回退为跳转原网址并在页面加载后自动进入阅读模式。
- 目录识别仅针对章节/目录页；若站点目录需要点击按钮动态加载，可能识别不到，需先用站点自身目录页再进入阅读模式。
- 阅读进度仅在本地保存，不随 WebDAV 同步（WebDAV 仅同步设置）；需要可另行扩展。
- Chrome Android / Edge Android 官方版不支持第三方扩展，这是浏览器限制；Firefox Android 可用。




