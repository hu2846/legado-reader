import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

let failed = false
const check = (cond, msg) => {
  if (cond) console.log(`✓ ${msg}`)
  else {
    console.error(`✗ ${msg}`)
    failed = true
  }
}

for (const target of ['chrome', 'firefox']) {
  const dir = resolve(process.cwd(), 'dist', target)
  const manifestPath = resolve(dir, 'manifest.json')
  check(existsSync(manifestPath), `${target}: manifest.json 存在`)
  if (!existsSync(manifestPath)) continue
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  check(manifest.manifest_version === 3, `${target}: manifest_version = 3`)
  if (target === 'chrome') {
    check(manifest.background?.service_worker === 'background.js', 'chrome: service_worker = background.js')
  } else {
    check(
      Array.isArray(manifest.background?.scripts) &&
        manifest.background.scripts.includes('background.js'),
      'firefox: background.scripts 包含 background.js',
    )
    check(!!manifest.browser_specific_settings?.gecko?.id, 'firefox: 已设置 gecko id')
  }
  check(existsSync(resolve(dir, 'background.js')), `${target}: background.js 存在`)
  for (const [size, iconPath] of Object.entries(manifest.icons || {})) {
    check(existsSync(resolve(dir, iconPath)), `${target}: 图标 ${size} -> ${iconPath}`)
  }
  check(existsSync(resolve(dir, 'content.js')), `${target}: content.js 存在`)
  const manifestText = readFileSync(manifestPath, 'utf8')
  check(manifestText.includes('"content.js"'), `${target}: manifest 声明 content.js`)
  for (const page of ['options.html']) {
    const pagePath = resolve(dir, page)
    check(existsSync(pagePath), `${target}: ${page} 存在`)
    if (!existsSync(pagePath)) continue
    const html = readFileSync(pagePath, 'utf8')
    const refs = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map((m) => m[1])
    const missing = refs.filter((ref) => !existsSync(resolve(dir, ref)))
    check(missing.length === 0, `${target}: ${page} 静态资源引用完整${missing.length ? `（缺失 ${missing.join(', ')}）` : ''}`)
  }
  const assets = readdirSync(resolve(dir, 'assets'))
  check(assets.some((f) => f.endsWith('.js')) && assets.some((f) => f.endsWith('.css')), `${target}: assets 含 JS/CSS`)
}

if (failed) {
  process.exit(1)
} else {
  console.log('DIST VERIFY OK')
}
