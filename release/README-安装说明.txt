Legado Reader v0.2.7 安装说明
====================================

1) Chrome / Edge（Windows / macOS / Linux）
   - 最简单：直接选择已经解压好的文件夹 release/legado-reader-chrome-v0.2.7（里面第一层应看到 manifest.json）。
   - 也可以解压 legado-reader-chrome-v0.2.7.zip 后，选择解压出来的文件夹。
   - 注意：不要选择 release 目录，也不要选择 legado-reader-all-platforms-v0.2.7 汇总包解压目录
     （这两个目录里没有 manifest.json，Edge 会报「无法加载清单」/「Manifest file is missing or unreadable」）。
   - Chrome 打开 chrome://extensions ，Edge 打开 edge://extensions 。
   - 开启右上角「开发者模式」。
   - 点击「加载已解压的扩展程序」，选择解压后的文件夹（里面应直接看到 manifest.json）。
   - 打开任意小说章节网页：点击工具栏扩展图标，或页面右下角「阅」悬浮按钮进入阅读模式。
   - 也可双击 release/启动Edge并加载扩展.cmd，用独立配置目录启动已加载扩展的 Edge 进行调试。

2) Firefox（Windows / macOS / Linux / Android）
   - Firefox 桌面版：打开 about:debugging#/runtime/this-firefox ，点击「临时载入附加组件」，
     选择 legado-reader-firefox-v0.2.7.xpi（或解压后的 manifest.json）。
   - Firefox Android：需使用已签名 .xpi 或通过桌面 about:debugging 远程调试加载；
     未签名的 xpi 仅适合临时测试。
   - 正式发布/长期安装：使用 AMO 或 web-ext sign 对 .xpi 签名。
   - 首次使用请确认扩展的主机权限（访问所有网站数据），否则内容脚本无法在网页运行。

3) 手机端
   - Firefox Android 支持加载本扩展；界面已适配 390px 宽度。
   - Chrome Android / Edge Android 官方版不支持加载第三方扩展；iOS 版浏览器不支持 MV3 扩展。

4) 数据与备份
   - 设置保存在 chrome.storage.local（legado.settings.v2）；阅读进度保存在 legado.progress.v1。
   - 在阅读器「设置 → WebDAV 设置备份 / 实时同步」或扩展设置页配置 WebDAV 后，可上传/恢复全部设置。
   - 开启自动同步后，每次保存设置都会实时上传云端；从云端读取后会立即应用。
   - 在「自动识别与社区规则源」中可开启 Readability 自动正文识别，并从内置规则源选择官方规则、AdGuard 中文规则、EasyList China、Legado 社区规则安全子集，或填写自定义规则源 URL。

5) CRX 安装包（可选）
   - legado-reader-chrome-v0.2.7.crx 由本机 Edge 使用项目密钥签名生成，可用于企业内部策略分发或支持 CRX 的 Chromium 环境。
   - Chrome / Edge 官方桌面版通常会阻止直接安装非商店来源的 CRX；普通安装仍推荐使用上面的解压目录或上传商店。
   - 签名凭据仅由发布者本地妥善保管，不应上传到代码仓库或安装包中。
