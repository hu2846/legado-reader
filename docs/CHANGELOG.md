# 更新记录

## v0.2.0 (2026-12-15)

### 变更
- 重新定位为「网页小说阅读器」扩展：移除书架页、详情页、书源搜索与演示书架数据。
- 新增网页悬浮入口「阅」与工具栏图标一键进入/退出阅读模式（Shadow DOM 隔离，不污染宿主页面）。
- 新增正文提取与净化：启发式定位正文容器、移除脚本/样式/导航/广告/推荐节点、过滤常见站点噪声行、支持自定义 CSS 选择器与正则替换规则。
- 新增上一章/下一章识别：优先通过后台 `FETCH_HTML` 无刷新加载并解析，失败时自动回退为跳转原页面并自动进入阅读模式。
- 新增目录抽屉：优先使用当前页章节链接，或拉取目录页解析章节列表。
- 新增阅读设置：7 套主题、字体、字号、字距、行距、段距、页面宽度、亮度、两端对齐。
- 新增设置持久化（`chrome.storage.local: legado.settings.v2`）与进入时自动应用。
- 新增按章节 URL 的阅读进度保存与恢复（`legado.progress.v1`）。
- 新增 WebDAV 设置备份/恢复接口：测试连接、上传设置、恢复设置（标准 `PUT/GET/OPTIONS/MKCOL`，Basic Auth）。
- 新增 Chrome/Edge (MV3 service worker) 与 Firefox (MV3 background.scripts) 双 manifest 构建，content script 以 IIFE 输出。
- 新增响应式移动端布局（390×844 已测试）。
- 新增打包脚本：`release/` 输出 Chrome/Edge zip、Firefox xpi、CRX3、全平台汇总包与 SHA-256。

### 已知限制
- 正文/目录识别采用启发式规则，特殊站点可能需要自定义净化选择器。
- WebDAV 备份仅包含设置，不包含阅读进度。
- Chrome Android / Edge Android 官方版不支持加载第三方扩展；移动端请使用 Firefox Android。
