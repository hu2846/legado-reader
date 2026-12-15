# Legado Reader 隐私政策 / Privacy Policy

生效日期：2026-12-15

本隐私政策适用于浏览器扩展 **Legado Reader · 网页小说阅读器**（以下简称“本扩展”），项目地址：<https://github.com/hu2846/legado-reader>。

## 1. 我们收集什么数据

**本扩展不收集、不上传、不向开发者传输任何个人数据。** 本扩展没有统计 SDK、没有广告 SDK、没有开发者服务器。

## 2. 数据在本地如何处理

| 数据类型 | 处理方式 | 存储位置 |
|---|---|---|
| 当前网页的正文、标题、上下章链接、目录链接 | 仅在浏览器本地通过 `DOMParser` 解析、净化并显示 | 不存储网页正文 |
| 阅读设置（主题、字体、字号、间距、宽度、亮度、净化规则、WebDAV 配置） | 本地保存并应用 | `chrome.storage.local` 的 `legado.settings.v2` |
| 阅读进度（章节 URL 与滚动位置） | 本地保存、恢复阅读位置 | `chrome.storage.local` 的 `legado.progress.v1` |
| 社区规则包缓存（规则源 URL、拉取时间、解析后的选择器/替换规则） | 内置官方规则包直接随扩展打包使用；在线规则源仅在用户选择/更新或缓存过期自动刷新时拉取、解析并本地缓存；不执行其中脚本 | `chrome.storage.local` 的 `legado.rulepack.v1` |
| WebDAV 账号与密码 | 仅在用户配置 WebDAV 后，于主动测试 / 上传 / 恢复或开启自动同步时，用于向用户自己配置的 WebDAV 服务器发起请求 | 本地 `chrome.storage.local`；不会发送给开发者或其他第三方 |

## 3. 网络请求说明

本扩展仅在以下情况下发起网络请求：

1. 用户点击「上一章 / 下一章 / 目录」时，由后台 Service Worker 请求当前小说网站上的对应链接（用于无刷新加载章节或目录）。
2. 用户配置 WebDAV 并主动使用备份/恢复或开启自动同步时，请求用户填写的 WebDAV 地址；保存设置后会自动上传设置 JSON，从云端读取后立即在本地应用。
3. 用户配置社区规则源并点击更新或缓存过期自动刷新时，请求用户填写的规则源 URL；仅解析 JSON/文本中的 CSS 选择器与安全正则，不执行远程 JavaScript。
4. 用户选择自定义字体 URL 时，由浏览器加载该字体文件。

所有请求均由用户操作触发或由当前页面链接决定，不包含开发者埋点或数据回传。

## 4. 权限用途

| 权限 | 用途 |
|---|---|
| `storage` / `unlimitedStorage` | 保存阅读设置、阅读进度、WebDAV 配置与社区规则包本地缓存 |
| `tabs` / `scripting` / `contextMenus` | 工具栏图标与右键菜单切换阅读模式、在已打开页面补注入内容脚本 |
| `host_permissions: http://*/*, https://*/*` 与 `content_scripts` 全站匹配 | 在任意小说章节网页显示「阅」悬浮入口、提取正文、净化、识别上下章/目录、后台拉取章节与目录，以及拉取用户配置的社区规则源与 WebDAV |

## 5. 第三方共享

本扩展不与任何第三方共享数据；不包含第三方分析、广告或追踪服务。

## 6. 儿童隐私

本扩展不收集任何用户数据，因此不涉及儿童个人信息收集。

## 7. 用户控制

- 可在阅读器顶栏或扩展设置页关闭悬浮入口；可在扩展设置页清除阅读进度 / 恢复默认设置。
- 可随时卸载扩展以删除本地保存的设置与进度。
- WebDAV 配置与备份文件由用户自行管理，可在 WebDAV 面板关闭自动同步。

## 8. 变更与联系

本政策如有更新将在仓库中公布。如有疑问，请通过 GitHub Issues 联系：<https://github.com/hu2846/legado-reader/issues>。

---

## English Summary

Legado Reader is a web novel reader browser extension. It processes page content locally in your browser and does **not** collect, transmit, sell, or share personal data. Settings and reading progress are stored locally via `chrome.storage.local`. WebDAV credentials are stored locally and used only to contact the WebDAV server you configure when you explicitly test, upload, restore, or enable automatic sync for settings. Network requests are limited to fetching chapter/catalog links from the current novel site, loading a custom font URL you provide, and WebDAV requests to your own server.
