# 实施进度与验收记录（v0.2.7 网页小说阅读器）

## 目标（Goal Mode）

将 Legado Reader 重构为网页小说阅读器扩展：移除书架/详情；工具栏图标 + 网页悬浮图标进入阅读器；正文识别与净化、上一章/下一章、目录、设置持久化与自动应用、进度记忆、阅读器顶栏悬浮球开关、WebDAV 实时自动同步与读取后即时应用；兼容 Chrome/Edge/Firefox 桌面与移动客户端。

## 阶段状态

| 阶段 | 内容 | 状态 | 产物 |
|---|---|---|---|
| 0 | 需求确认与方案调整 | ✅ | 移除书架、详情、书源搜索；确认工具栏 + 网页悬浮双入口 |
| 1 | 清理旧架构 | ✅ | 删除 shelf/detail/old reader、Dexie 演示书架与旧测试 |
| 2 | 核心解析与净化 | ✅ | `src/shared/parser.ts`（启发式 + Readability 自动正文识别、噪声清理、上下章/目录链接、替换规则）、`src/shared/rulepack.ts`（社区规则包解析、域名匹配与缓存） |
| 3 | 阅读器内容脚本 | ✅ | `src/content/*`（Shadow DOM、浮窗、阅读覆盖层、目录抽屉、设置面板、进度、字体/主题） |
| 4 | 后台与 WebDAV | ✅ | `src/background.ts`、`src/shared/webdav.ts`、`src/shared/progress.ts` |
| 5 | 设置页与持久化 | ✅ | `src/pages/options/*`、`src/shared/settings.ts`（`legado.settings.v2`） |
| 6 | 双浏览器构建 | ✅ | `dist/chrome`、`dist/firefox`；content.js 为 IIFE，Chrome SW / Firefox background.scripts |
| 7 | 类型检查 / 单测 / 产物校验 | ✅ | `npm run typecheck` / `npm test` / `npm run build` / `npm run verify` |
| 8 | 无头 Edge 真实扩展端到端冒烟 | ✅ | `scripts/extension-smoke.mjs`、`artifacts/web-*.png` |
| 9 | 安装包打包 | ✅ | `scripts/package.mjs`、`release/legado-reader-chrome-v0.2.7.zip`、`release/legado-reader-firefox-v0.2.7.xpi`、`release/legado-reader-all-platforms-v0.2.7.zip` |

## 验证结果（2026-12-15）

| 命令 | 结果 |
|---|---|
| `npm run typecheck` | 通过（0 errors） |
| `npm test` | 4 个测试文件 / 27 项测试通过（parser 11、rulepack 6、webdav 5、readerMath 5） |
| `npm run build` | Chrome 与 Firefox 构建成功；`content.js` 约 55.5KB |
| `npm run verify` | 通过：manifest、content.js、options.html、图标、资源引用完整 |
| `npm run smoke` | 通过：扩展加载 → 设置页 → 悬浮入口 → 阅读器 → 净化 → 下一章 → 目录 → 设置 → 悬浮球开关 → WebDAV 自动同步/恢复 → 持久化 → 再进入 → 工具栏消息 → 移动端 → Readability 自动识别 → 社区规则源命中净化 |
| `npm run package` | 通过：生成 Chrome zip、Firefox xpi、全平台汇总包与 SHA256SUMS |

## 冒烟测试覆盖点

1. 设置页渲染：净化开关、WebDAV 配置、悬浮入口、安装说明。
2. 测试章节页注入「阅」悬浮按钮。
3. 点击悬浮按钮进入阅读器，标题为「第1章 初入青石巷」，净化后 7 段，噪声行与广告节点被移除。
4. 点击下一章：后台 `FETCH_HTML` 拉取并解析「第2章 旧书摊」，标签页 URL 不变。
5. 打开目录：拉取 `catalog.html`，显示 4 章，点击跳转「第1章 初入青石巷」。
6. 设置面板：夜间主题背景 `rgb(0,0,0)`；字号 18px → 20px 立即生效。
7. WebDAV Mock：`OPTIONS` 测试连接、`PUT` 上传设置、改回浅色主题后 `GET` 恢复为夜间主题。
8. `chrome.storage.local`（Service Worker 视角）：`theme=6`、`fontSize=20`、WebDAV 配置已持久化。
9. 退出并刷新页面再次进入：自动应用夜间主题与 20px 字号。
10. 后台 → 内容脚本 `LEGADO_TOGGLE_READER` 消息可进入/退出阅读模式（与工具栏图标共用同一路径）。
11. 移动端 390×844：浮窗、阅读器、点击中部隐藏工具栏正常。
12. 无 `pageerror` / `console.error`。
13. 菜单自动隐藏：进入 3 秒后隐藏、向下滚动隐藏、上滑/向上滚动显示（桌面与移动端均验证）。
14. 自定义主题：切换至自定义主题并将背景色设为 `#123456`，阅读器背景即时变为 `rgb(18, 52, 86)`。
15. 阅读界面悬浮球开关：顶栏切换后 `showFloatingButton` 即时持久化。
16. WebDAV 自动同步：配置 WebDAV 后修改主题，约 700ms 防抖自动 `PUT` 到 Mock 服务器；从云端恢复后阅读器立即应用设置。
17. Readability 自动识别：无常见正文 class 的页面自动剔除导航/页脚并保留正文。
18. 社区规则源：后台拉取 JSON 规则包，按域名移除推广节点并应用安全替换。
19. 内置规则源：默认规则源为 `builtin://official`，设置页下拉列表包含官方、AdGuard、EasyList China、Legado 社区预设。

## 浏览器兼容说明

| 浏览器 / 平台 | 支持情况 |
|---|---|
| Chrome（Win/macOS/Linux） | 支持；`dist/chrome`，MV3 service_worker（已在 Edge/Chromium 内核实测） |
| Edge（Win/macOS/Linux） | 支持；`dist/chrome`，已用无头 Edge 加载实测 |
| Firefox（Win/macOS/Linux） | 支持；`dist/firefox`，MV3 `background.scripts` + gecko id；Firefox MV3 主机权限需用户确认 |
| Firefox Android | 支持加载（签名 `.xpi` / 调试加载）；阅读器响应式与触控已适配 |
| Chrome Android / Edge Android | 官方版不支持第三方扩展（浏览器平台限制），无法通过代码绕过 |
| iOS（Chrome/Edge/Firefox） | 不支持加载本 MV3 扩展；iOS 仅 Safari 支持部分 WebExtension 且需 Xcode 打包签名 |

## 已知限制

- 通用启发式解析对特殊站点可能需在设置中补充 CSS 移除选择器或替换规则。
- 后台 `FETCH_HTML` 失败（需登录/强防盗链/JS 渲染）时自动回退到跳转原 URL 并自动进入阅读模式。
- WebDAV 同步仅包含设置，不包含阅读进度。
- Firefox 桌面版未在本机做运行时冒烟（本机无 Firefox），通过 TypeScript 类型、Vite 构建、manifest 校验与 Edge 实测覆盖 Chromium 路径；Firefox manifest 使用与 Chrome 相同的内容脚本 IIFE 与兼容 API。

## 恢复锚点

```text
[COMPACTION-RECOVERY]
Route: ct-attack-defense
Active target: Legado Reader 工作区 (v0.2.7)
Goal: 网页小说阅读器扩展（悬浮入口 + 工具栏入口、悬浮球开关、自动识别与内置/社区规则净化、上下章、目录、设置持久化、WebDAV 实时同步、进度）
Exact identifiers/evidence: package.json, dist/chrome, dist/firefox, artifacts/web-*.png, IMPLEMENTATION_STATUS.md
Bound slots: content_scripts all http/https; storage keys legado.settings.v2 / legado.progress.v1
Technical scope: content script Shadow DOM overlay + background SW fetch/WebDAV proxy + options page
Deliverable checkpoints: parser, content UI, background, webdav, options, build, verify, smoke all done
Current stage & primary technique: Stage 8 complete; awaiting user feedback / real site selector tuning
Observed ledger: typecheck pass; 27 unit tests pass; build pass; dist verify pass; Edge extension smoke pass
Next action: user testing on preferred novel site; add site-specific purify rules if needed
Continuation cues: continue / 继续 / 照做
```





