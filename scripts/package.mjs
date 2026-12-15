import AdmZip from 'adm-zip'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const chromeDir = resolve(root, 'dist/chrome')
const firefoxDir = resolve(root, 'dist/firefox')
for (const dir of [chromeDir, firefoxDir]) {
  if (!existsSync(resolve(dir, 'manifest.json'))) {
    console.error(`missing build output: ${dir} (run npm run build first)`)
    process.exit(1)
  }
}

const chromeManifest = JSON.parse(readFileSync(resolve(chromeDir, 'manifest.json'), 'utf8'))
const firefoxManifest = JSON.parse(readFileSync(resolve(firefoxDir, 'manifest.json'), 'utf8'))
const version = chromeManifest.version
if (firefoxManifest.version !== version) {
  console.error('manifest versions differ')
  process.exit(1)
}

const releaseDir = resolve(root, 'release')
mkdirSync(releaseDir, { recursive: true })

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function pack(name, srcDir, outFile, required) {
  for (const rel of required) {
    if (!existsSync(resolve(srcDir, rel))) {
      console.error(`missing ${rel} in ${srcDir}`)
      process.exit(1)
    }
  }
  const zip = new AdmZip()
  zip.addLocalFolder(srcDir)
  zip.writeZip(outFile)
  const check = new AdmZip(outFile)
  const names = check.getEntries().map((e) => e.entryName.replace(/\\/g, '/'))
  if (!names.includes('manifest.json')) {
    console.error(`${name}: manifest.json must be at archive root`)
    process.exit(1)
  }
  if (names.some((n) => n.startsWith('/') || n.split('/').includes('..'))) {
    console.error(`${name}: unsafe path in archive`)
    process.exit(1)
  }
  for (const rel of required) {
    if (!names.includes(rel)) {
      console.error(`${name}: archive missing ${rel}`)
      process.exit(1)
    }
  }
  const size = readFileSync(outFile).length
  const hash = sha256(outFile)
  console.log(`✓ ${name}: ${outFile}`)
  console.log(`  files=${names.length} size=${(size / 1024).toFixed(1)}KB`)
  console.log(`  sha256=${hash}`)
  return { name, file: outFile, size, hash, entries: names.length }
}

const results = []
results.push(
  pack(
    'chrome/edge zip',
    chromeDir,
    resolve(releaseDir, `legado-reader-chrome-v${version}.zip`),
    ['manifest.json', 'background.js', 'content.js', 'options.html'],
  ),
)
results.push(
  pack(
    'firefox xpi',
    firefoxDir,
    resolve(releaseDir, `legado-reader-firefox-v${version}.xpi`),
    ['manifest.json', 'background.js', 'content.js', 'options.html'],
  ),
)

// 同时产出解压好的「可直接加载」目录，避免用户误选汇总包解压目录（其中没有 manifest.json）
function copyUnpacked(srcDir, dstDir) {
  if (existsSync(dstDir)) rmSync(dstDir, { recursive: true, force: true })
  cpSync(srcDir, dstDir, { recursive: true })
  console.log(`✓ unpacked: ${dstDir}`)
}
copyUnpacked(chromeDir, resolve(releaseDir, `legado-reader-chrome-v${version}`))
copyUnpacked(firefoxDir, resolve(releaseDir, `legado-reader-firefox-v${version}`))

const psScript = [
  "$ErrorActionPreference = 'Stop'",
  `$ext = Join-Path $PSScriptRoot 'legado-reader-chrome-v${version}'`,
  "$candidates = @((Join-Path ${env:ProgramFiles(x86)} 'Microsoft\\Edge\\Application\\msedge.exe'), (Join-Path $env:ProgramFiles 'Microsoft\\Edge\\Application\\msedge.exe'))",
  "$edge = $candidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1",
  "if (-not $edge) { Write-Host '未找到 Microsoft Edge'; Read-Host '按回车退出'; exit 1 }",
  "if (-not (Test-Path (Join-Path $ext 'manifest.json'))) { Write-Host '未找到扩展目录（manifest.json 缺失）'; Read-Host '按回车退出'; exit 1 }",
  "$profile = Join-Path $env:LOCALAPPDATA 'LegadoReaderEdgeProfile'",
  'Start-Process -FilePath $edge -ArgumentList @("--user-data-dir=`"$profile`"", "--load-extension=`"$ext`"", "--disable-extensions-except=`"$ext`"", "--no-first-run", "edge://extensions/")',
  "Write-Host '已启动 Edge 并加载扩展（独立配置目录）。'",
  '',
].join('\r\n')
writeFileSync(resolve(releaseDir, 'launch-edge-with-extension.ps1'), psScript, 'utf8')
writeFileSync(
  resolve(releaseDir, '启动Edge并加载扩展.cmd'),
  '@echo off\r\npowershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0launch-edge-with-extension.ps1"\r\n',
  'utf8',
)

const installNotes = `Legado Reader v${version} 安装说明
====================================

1) Chrome / Edge（Windows / macOS / Linux）
   - 最简单：直接选择已经解压好的文件夹 release/legado-reader-chrome-v${version}（里面第一层应看到 manifest.json）。
   - 也可以解压 legado-reader-chrome-v${version}.zip 后，选择解压出来的文件夹。
   - 注意：不要选择 release 目录，也不要选择 legado-reader-all-platforms-v${version} 汇总包解压目录
     （这两个目录里没有 manifest.json，Edge 会报「无法加载清单」/「Manifest file is missing or unreadable」）。
   - Chrome 打开 chrome://extensions ，Edge 打开 edge://extensions 。
   - 开启右上角「开发者模式」。
   - 点击「加载已解压的扩展程序」，选择解压后的文件夹（里面应直接看到 manifest.json）。
   - 打开任意小说章节网页：点击工具栏扩展图标，或页面右下角「阅」悬浮按钮进入阅读模式。
   - 也可双击 release/启动Edge并加载扩展.cmd，用独立配置目录启动已加载扩展的 Edge 进行调试。

2) Firefox（Windows / macOS / Linux / Android）
   - Firefox 桌面版：打开 about:debugging#/runtime/this-firefox ，点击「临时载入附加组件」，
     选择 legado-reader-firefox-v${version}.xpi（或解压后的 manifest.json）。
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
   - legado-reader-chrome-v${version}.crx 由本机 Edge 使用项目密钥签名生成，可用于企业内部策略分发或支持 CRX 的 Chromium 环境。
   - Chrome / Edge 官方桌面版通常会阻止直接安装非商店来源的 CRX；普通安装仍推荐使用上面的解压目录或上传商店。
   - 签名凭据仅由发布者本地妥善保管，不应上传到代码仓库或安装包中。
`
writeFileSync(resolve(releaseDir, 'README-安装说明.txt'), installNotes, 'utf8')

const sumLines = results.map((r) => `${r.hash}  ${r.file.split(/[\\/]/).pop()}`).join('\n') + '\n'
writeFileSync(resolve(releaseDir, 'SHA256SUMS.txt'), sumLines, 'utf8')

// 汇总包：包含两个平台安装包与安装说明
let allSumLines = sumLines
const crxPath = resolve(releaseDir, `legado-reader-chrome-v${version}.crx`)
const hasCrx = existsSync(crxPath)
if (hasCrx) {
  allSumLines += `${sha256(crxPath)}  legado-reader-chrome-v${version}.crx\n`
}
const allZipPath = resolve(releaseDir, `legado-reader-all-platforms-v${version}.zip`)
const allZip = new AdmZip()
for (const r of results) allZip.addLocalFile(r.file)
if (hasCrx) allZip.addLocalFile(crxPath)
allZip.addLocalFile(resolve(releaseDir, 'README-安装说明.txt'))
allZip.addLocalFile(resolve(releaseDir, 'SHA256SUMS.txt'))
allZip.writeZip(allZipPath)
const allHash = sha256(allZipPath)
console.log(`✓ all-platforms bundle: ${allZipPath}`)
console.log(`  size=${(readFileSync(allZipPath).length / 1024).toFixed(1)}KB sha256=${allHash}`)
writeFileSync(
  resolve(releaseDir, 'SHA256SUMS.txt'),
  allSumLines + `${allHash}  legado-reader-all-platforms-v${version}.zip\n`,
  'utf8',
)
console.log('PACKAGE OK')
