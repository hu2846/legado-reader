# 商店上架文案与资料（Chrome Web Store / Edge Add-ons / AMO）

## 基本信息

| 项目 | 内容 |
|---|---|
| 名称 | Legado Reader · 网页小说阅读器 |
| 版本 | 0.2.7 |
| 分类 | Productivity（效率）/ Reading（阅读） |
| 语言 | 简体中文（可补充 English） |
| 主页 | https://github.com/hu2846/legado-reader |
| 隐私政策 | https://github.com/hu2846/legado-reader/blob/main/docs/PRIVACY.md |
| 支持/反馈 | https://github.com/hu2846/legado-reader/issues |

## 简短描述（≤132 字符）

在任意小说章节网页一键进入阅读模式：正文净化、上下章、目录、主题排版、WebDAV 设置备份。

## 详细描述

Legado Reader 是一款网页小说阅读器扩展，在小说章节网页上提供沉浸式阅读模式。

在小说章节网页上点击浏览器工具栏图标，或页面右下角的「阅」悬浮按钮（可拖动并保存位置），即可进入沉浸式阅读模式：

- 自动识别章节正文并净化站点噪声（导航、广告位、推荐区块、无关文字）
- 支持 Readability 自动正文识别与可选社区规则源（JSON / AdGuard/EasyList CSS / Legado 安全子集），按域名匹配命中净化
- 内置多套可选规则源：官方内置规则、AdGuard 中文过滤规则、EasyList China、Legado 社区净化规则安全子集
- 上一章 / 下一章切换；优先后台无刷新加载，失败时自动跳转原页并自动进入阅读模式
- 目录抽屉：识别当前页章节或拉取网站目录页，点击即可跳转
- 7 套阅读主题 + 自定义主题配色（背景/文字/强调色/工具栏/边框/夜间模式）、雅黑/宋体/楷书/自定义字体、字号、字距、行距、段距、页面宽度、亮度、两端对齐
- 所有设置保存在本地并在每次进入时自动应用
- 按章节 URL 记住滚动进度
- 支持自定义净化规则（CSS 移除选择器 + 正则替换）
- 阅读器顶栏可即时显示 / 隐藏网页悬浮球，设置面板也可切换并持久化
- 可选 WebDAV 自动同步 / 备份 / 恢复全部设置（标准 PUT/GET，支持坚果云、Nextcloud、Alist 等；保存设置后自动上传，读取云端后立即应用）
- 支持 Chrome、Edge、Firefox 桌面版与 Firefox Android；阅读器适配移动端触控布局

权限说明：本扩展不会收集或上传您的个人数据；全站访问权限仅用于在小说网页上提取正文、识别上下章与目录。

## 单一用途说明（Chrome Web Store）

在用户访问的小说章节网页上提供阅读模式：提取并净化当前章节正文，识别页面上的上一章、下一章与目录链接，应用本地保存的阅读设置，并可选通过用户自行配置的 WebDAV 自动同步 / 备份 / 恢复设置。

## 权限用途说明

| 权限 | 申请理由 |
|---|---|
| `storage`、`unlimitedStorage` | 保存阅读设置、阅读进度与 WebDAV 配置到本地 |
| `tabs` | 查询当前活动标签页，以响应工具栏图标/右键菜单切换阅读模式 |
| `scripting` | 对扩展安装前已打开的标签页补注入内容脚本，确保工具栏图标可用 |
| `contextMenus` | 提供「在 Legado 阅读模式中打开/关闭当前页」「Legado 阅读器设置」右键菜单 |
| `host_permissions`（http/https 全站） | 小说网站数量众多且用户自行访问；仅在当前页面提取正文、识别上下章/目录，并通过后台拉取当前页面链接指向的章节或目录，以及访问用户配置的 WebDAV 与社区规则源地址 |
| Content Script 全站匹配 | 在用户打开的任意小说网页显示「阅」悬浮入口并响应阅读模式切换 |

## 数据使用声明（Chrome Web Store User Data 表单）

| 问题 | 建议答案 |
|---|---|
| 是否收集或使用用户数据？ | 否（所有页面处理与设置在本地完成；不向开发者服务器传输） |
| 是否出售数据？ | 否 |
| 是否将数据用于与单一用途无关的目的？ | 否 |
| 是否使用远程代码？ | 否（不加载、不执行远程 JavaScript；仅拉取用户在页面链接中指定的 HTML 文本与可选的用户字体 URL） |
| 是否使用分析/统计？ | 否 |

## 审核备注 / 测试说明

- 本扩展无需登录即可使用。打开任意小说章节网页后点击页面右下角「阅」按钮或工具栏图标即可体验。
- 正文识别采用通用启发式规则；测试页面可以从 `tests/fixtures/chapter1.html` 查看示例结构。
- 「净化」仅移除当前阅读视图中的页面噪声（不修改原网页 DOM），请审核时理解为阅读模式正文提取/降噪功能，而非广告拦截产品。
- WebDAV 功能仅在用户填写地址后，于点击测试 / 上传 / 恢复或开启自动同步时向该地址发请求，用于备份或恢复设置 JSON。
- 社区规则源仅在用户填写地址并点击更新、或本地缓存过期自动刷新时拉取；只解析 CSS 选择器与安全正则，不执行规则中的 `@js:` 代码。

## 商店截图

以下 1280×800 截图位于 `docs/screenshots/`：

| 文件 | 内容 |
|---|---|
| `store-01-reader.png` | 阅读器正文与顶/底工具栏 |
| `store-02-catalog.png` | 目录抽屉 |
| `store-03-settings-webdav.png` | 阅读设置与 WebDAV 面板 |
| `store-04-options.png` | 扩展设置页（净化 / WebDAV / 安装说明） |

## Firefox AMO 提交备注

- 上传文件：`release/legado-reader-firefox-v0.2.7.xpi`。
- 如审核要求源码包：提交本仓库的 `src/`、`scripts/`、`manifests/`、`package.json`、`package-lock.json`、`tsconfig.json`、`vite.config.ts`、`options.html`；构建步骤：`npm ci && npm run build`，输出目录 `dist/firefox`。
- 不包含远程代码；`content.js` 为本地打包 IIFE，后台脚本仅使用标准 `fetch` 与 `DOMParser` 解析页面 HTML。




