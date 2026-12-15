# Legado Reader · 网页小说阅读器扩展（v0.2.0）

参考 `hu2846/legado` 的阅读体验实现的浏览器扩展：在任意小说章节网页点击**浏览器工具栏图标**或页面右下角「**阅**」悬浮按钮，即可进入沉浸式阅读模式。已移除书架、详情页与书源搜索，聚焦网页小说阅读。

> 仓库：<https://github.com/hu2846/legado-reader> · 安装包：`release/` · 隐私政策：[docs/PRIVACY.md](docs/PRIVACY.md) · 上架资料：[docs/STORE_LISTING.md](docs/STORE_LISTING.md)

## 功能范围（当前版本）

| 能力 | 状态 | 说明 |
|---|---|---|
| 网页悬浮入口 | ✅ | 页面右下角「阅」圆钮（可在设置关闭）；仅在文本足够的 http/https 页面显示 |
| 工具栏图标入口 | ✅ | 点击一次进入阅读模式，再点一次退出；支持右键菜单 |
| 正文识别与净化 | ✅ | 启发式定位正文容器；移除 script/style/导航/广告/推荐等噪声；内置噪声行过滤；支持自定义 CSS 选择器与 `正则=>替换` 规则 |
| 上一章 / 下一章 | ✅ | 从当前页链接识别；优先通过后台 `FETCH_HTML` 无刷新加载并重新提取，失败时自动跳转原网页并在加载后自动进入阅读模式 |
| 目录 | ✅ | 优先使用当前页章节链接；不足时拉取页面「目录」链接并解析章节列表；抽屉点击跳转 |
| 阅读设置 | ✅ | 7 套主题、雅黑/宋体/楷书/自定义字体、字号、字距、行距、段距、页面宽度、两端对齐、亮度、净化规则、悬浮按钮开关 |
| 设置持久化 | ✅ | 写入 `chrome.storage.local: legado.settings.v2`；每次进入阅读模式自动加载并应用；改动即时生效 |
| 阅读进度 | ✅ | 按章节 URL 保存滚动位置（`legado.progress.v1`），再次打开同一章自动恢复；退出/隐藏页面立即保存 |
| WebDAV 备份/恢复 | ✅ | 标准 WebDAV `PUT` / `GET` / `OPTIONS` / `MKCOL`；Basic Auth；支持上传设置 JSON、从远端恢复设置、测试连接；阅读器设置面板与扩展设置页均可用 |
| 响应式 / 手机端 | ✅ | 阅读器与设置面板适配 390px 手机视口，触控点击中部显隐工具栏 |
| 多浏览器 | ✅ | Chrome / Edge（MV3 `service_worker`）与 Firefox（MV3 `background.scripts` + gecko id）；内容脚本打包为 IIFE |

## 为什么不使用 Rust

| 维度 | 说明 |
|---|---|
| 性能瓶颈 | 阅读器瓶颈是网络请求、HTML 解析与 DOM 渲染，属于 I/O 与浏览器引擎工作，不是 CPU 密集计算 |
| 包体与兼容 | Rust/WASM 会增加二进制体积、构建复杂度与移动端内存占用；当前 Content Script 仅 ~55KB（压缩前） |
| 技术方案 | TypeScript + Preact + Vite + esbuild；纯 DOM 解析（`DOMParser`）；`chrome.storage.local` 轻量存储 |
| 何时引入 Rust | 后续如做大规模 EPUB 解析、复杂文本排版/分页引擎、图片处理等重计算模块，可单独编译 WASM 按需加载 |

## 安装到浏览器

先构建：

```bash
npm install
npm run build        # 生成 dist/chrome 与 dist/firefox
npm run verify       # 校验 manifest / content.js / 资源引用
npm run package      # 生成 release/ 下的 zip / xpi 安装包与校验和
```

## 安装包（release/）

| 文件 | 用途 |
|---|---|
| `release/legado-reader-chrome-v0.2.0/` | 已解压好的 Chrome / Edge 目录，直接用它「加载已解压的扩展程序」 |
| `release/legado-reader-firefox-v0.2.0/` | 已解压好的 Firefox 目录（`about:debugging` 选其中的 `manifest.json`） |
| `release/legado-reader-chrome-v0.2.0.zip` | Chrome / Edge 安装包（解压后在扩展管理页「加载已解压的扩展程序」，或用于 Chrome Web Store 上传） |
| `release/legado-reader-firefox-v0.2.0.xpi` | Firefox 安装包（`about:debugging` 临时载入，或签名后分发/上架 AMO） |
| `release/legado-reader-chrome-v0.2.0.crx` | CRX3 签名安装包（由本机 Edge 打包，扩展 ID `igjacipbgefokhpabdigpdadaihfcheh`；适合企业策略分发，普通 Chrome/Edge 可能阻止非商店 CRX 直接安装） |
| `release/legado-reader-all-platforms-v0.2.0.zip` | 汇总包（含上面两个安装包、安装说明与 SHA256 校验和；**不要**把这个汇总包的解压目录直接加载到 Edge，里面没有 manifest.json） |
| `release/启动Edge并加载扩展.cmd` | 一键启动本机 Edge 并加载已解压扩展（使用独立调试配置目录） |
| `release/README-安装说明.txt` | 三个平台的安装步骤速查 |
| `release/SHA256SUMS.txt` | 安装包 SHA-256 校验和 |
| `release/keys/legado-reader.pem` | CRX 签名私钥（仅本地保留，请勿公开；后续升级需用同一私钥以保持扩展 ID 不变） |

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
3. 顶部栏：退出、净化开关、目录、设置；底部栏：上一章、下一章、目录、设置。
4. 点击正文左侧 1/3 向上翻一屏、右侧 1/3 向下翻一屏、中间 1/3 显隐工具栏；键盘 `←` / `→` 切换上一章/下一章，`Esc` 关闭或退出。
5. 设置面板内可改主题、字体、字号、间距、宽度、亮度与净化规则；全部自动保存。
6. 在设置面板或扩展设置页（`options.html`）配置 WebDAV，可上传/恢复设置。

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
| 恢复设置 | `GET` | 校验包含 `readConfigs` 后合并默认值并写入本地设置 |

认证方式为 Basic Auth（账号 + 密码/应用密码）。兼容坚果云、Nextcloud、Alist 等常见 WebDAV 服务。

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
│  │  ├─ webdav.ts                    WebDAV URL 拼接、Basic Auth、PUT/GET/TEST
│  │  ├─ settings.ts                  chrome.storage.local 设置读写/订阅
│  │  ├─ progress.ts                  按章节 URL 保存/恢复滚动进度
│  │  ├─ defaults.ts                  7 套主题、字体、默认排版/净化/WebDAV 配置
│  │  └─ ext.ts                       跨 Chrome/Firefox runtime 消息兼容
│  └─ pages/options/                  扩展设置页
├─ tests/                             Vitest 单元测试 + 本地小说测试页 fixtures
├─ scripts/                           build / verify-dist / extension-smoke / gen-icons
├─ artifacts/                         冒烟截图（运行后生成）
└─ .ref/legado/                       legado 源码参考与研究笔记
```

## 验证命令

```bash
npm run typecheck     # TypeScript 检查
npm test              # Vitest：3 个测试文件 / 13 项测试
npm run build         # Chrome + Firefox 构建（含 content.js IIFE）
npm run verify        # 校验 manifest、content.js、options.html 资源
npm run smoke         # 无头 Edge 加载 dist/chrome 跑完整端到端流程
```

`npm run smoke` 会自动：
- 启动本地小说测试页服务器（`tests/fixtures/`）与 WebDAV Mock 服务器；
- 以未打包扩展方式加载 `dist/chrome` 到无头 Edge；
- 验证悬浮入口、阅读器、净化、下一章无刷新加载、目录抽屉、主题/字号即时生效、WebDAV 测试/上传/恢复、设置持久化、再次进入自动应用、工具栏消息路径与移动端视口；
- 截图输出到 `artifacts/`。

> 若在受限沙箱内无法启动浏览器，请在具有桌面权限的终端运行 `npm run smoke`；本机未安装 Edge 时可通过 `BROWSER_PATH` 指定 Chromium 内核浏览器路径。

## 已知限制

- 正文/目录识别采用通用启发式，不同小说站点的特殊 DOM 结构可能需要在设置的「移除选择器」中补充规则。
- 对于依赖登录态或严格防盗链的站点，后台 `FETCH_HTML` 可能失败，此时会自动回退为跳转原网址并在页面加载后自动进入阅读模式。
- 目录识别仅针对章节/目录页；若站点目录需要点击按钮动态加载，可能识别不到，需先用站点自身目录页再进入阅读模式。
- 阅读进度仅在本地保存，不随 WebDAV 备份（WebDAV 仅备份设置）；需要可另行扩展。
- Chrome Android / Edge Android 官方版不支持第三方扩展，这是浏览器限制；Firefox Android 可用。
