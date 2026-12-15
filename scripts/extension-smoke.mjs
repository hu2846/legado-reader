import http from 'node:http'
import { readFile, rm } from 'node:fs/promises'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

const target = process.env.TARGET === 'firefox' ? 'firefox' : 'chrome'
const extPath = resolve(process.cwd(), 'dist', target)
const artifacts = resolve(process.cwd(), 'artifacts')
mkdirSync(artifacts, { recursive: true })
const EXE =
  process.env.BROWSER_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const fixturesDir = resolve(process.cwd(), 'tests/fixtures')
const profileDir = resolve(artifacts, `edge-ext-profile-${Date.now()}`)
mkdirSync(profileDir, { recursive: true })

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT FAILED: ${msg}`)
}
const log = (msg) => console.log(`✓ ${msg}`)

async function revealMenu(page) {
  if ((await page.locator('.lr-topbar.open').count()) > 0) return
  const box = await page.locator('.lr-main').boundingBox()
  if (!box) throw new Error('lr-main not visible')
  await page.mouse.click(box.x + box.width / 2, box.y + Math.min(box.height / 2, 260))
  await page.waitForSelector('.lr-topbar.open', { timeout: 2500 })
}

// ---------- 静态测试页服务器 ----------
const staticServer = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
  if (urlPath === '/favicon.ico') {
    res.writeHead(204)
    res.end()
    return
  }
  const safe = urlPath.replace(/^\/+/, '').replace(/\.\./g, '') || 'chapter1.html'
  const file = resolve(fixturesDir, safe)
  if (!file.startsWith(fixturesDir)) {
    res.writeHead(403)
    res.end('forbidden')
    return
  }
  try {
    const data = await readFile(file)
    res.writeHead(200, {
      'Content-Type': safe.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8',
    })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('not found')
  }
})
await new Promise((r) => staticServer.listen(0, '127.0.0.1', r))
const staticBase = `http://127.0.0.1:${staticServer.address().port}`

// ---------- WebDAV Mock 服务器 ----------
let davStore = ''
const expectedAuth = `Basic ${Buffer.from('user:pass').toString('base64')}`
const davServer = http.createServer(async (req, res) => {
  if (req.headers.authorization !== expectedAuth) {
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="dav"' })
    res.end()
    return
  }
  const chunks = []
  for await (const c of req) chunks.push(c)
  const body = Buffer.concat(chunks).toString('utf8')
  if (req.method === 'OPTIONS') {
    res.writeHead(200, { DAV: '1,2' })
    res.end()
    return
  }
  if (req.method === 'MKCOL') {
    res.writeHead(201)
    res.end()
    return
  }
  if (req.url === '/legado-reader/settings.json') {
    if (req.method === 'PUT') {
      davStore = body
      res.writeHead(201)
      res.end()
      return
    }
    if (req.method === 'GET') {
      if (!davStore) {
        res.writeHead(404)
        res.end()
        return
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
      res.end(davStore)
      return
    }
  }
  res.writeHead(404)
  res.end()
})
await new Promise((r) => davServer.listen(0, '127.0.0.1', r))
const davBase = `http://127.0.0.1:${davServer.address().port}`
log(`fixture server: ${staticBase}；WebDAV mock: ${davBase}`)

const context = await chromium.launchPersistentContext(profileDir, {
  executablePath: EXE,
  headless: true,
  viewport: { width: 1366, height: 900 },
  args: [
    `--disable-extensions-except=${extPath}`,
    `--load-extension=${extPath}`,
    '--no-sandbox',
    '--disable-crash-reporter',
  ],
})

const errors = []
const attachErrors = (p) => {
  p.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console.error: ${m.text()}`)
  })
}

try {
  let sw = context.serviceWorkers()[0]
  if (!sw) sw = await context.waitForEvent('serviceworker', { timeout: 15000 })
  const extId = new URL(sw.url()).host
  log(`扩展已加载：${extId}`)

  // 1. 设置页
  const optPage = await context.newPage()
  attachErrors(optPage)
  await optPage.goto(`chrome-extension://${extId}/options.html`, { waitUntil: 'networkidle' })
  await optPage.waitForSelector('.option-card')
  const optText = await optPage.locator('body').innerText()
  assert(optText.includes('WebDAV 设置备份 / 实时同步'), '设置页缺少 WebDAV 区块')
  assert(optText.includes('悬浮阅读按钮'), '设置页缺少悬浮入口开关')
  assert(optText.includes('正文净化'), '设置页缺少净化区块')
  assert(optText.includes('内置社区规则源'), '设置页缺少内置社区规则源')
  assert(
    (await optPage.locator('[aria-label="内置社区规则源"]').inputValue()) === 'builtin://official',
    '默认规则源不是官方内置规则',
  )
  await optPage.screenshot({ path: resolve(artifacts, 'web-options.png') })
  await optPage.close()
  log('设置页：净化 / WebDAV / 悬浮入口 / 安装说明渲染正常')

  // 2. 打开测试章节，出现网页悬浮按钮
  const page = await context.newPage()
  attachErrors(page)
  await page.goto(`${staticBase}/chapter1.html`, { waitUntil: 'networkidle' })
  await page.waitForSelector('.lr-float', { timeout: 8000 })
  // 2b. 悬浮按钮可拖动，位置保存并在刷新后恢复
  const floatBefore = await page.locator('.lr-float').boundingBox()
  assert(!!floatBefore, '悬浮按钮不可见')
  await page.mouse.move(floatBefore.x + floatBefore.width / 2, floatBefore.y + floatBefore.height / 2)
  await page.mouse.down()
  await page.mouse.move(
    floatBefore.x + floatBefore.width / 2 - 320,
    floatBefore.y + floatBefore.height / 2 - 180,
    { steps: 10 },
  )
  await page.mouse.up()
  await page.waitForTimeout(250)
  assert((await page.locator('.lr-overlay').count()) === 0, '拖动悬浮按钮不应进入阅读器')
  const floatMoved = await page.locator('.lr-float').boundingBox()
  assert(
    Math.hypot(floatMoved.x - floatBefore.x, floatMoved.y - floatBefore.y) > 100,
    '悬浮按钮拖动后位置未变化',
  )
  const storedFloat = await sw.evaluate(async () => {
    const res = await chrome.storage.local.get('legado.settings.v2')
    return res['legado.settings.v2']?.prefs?.floatPos
  })
  assert(
    storedFloat && Math.abs(storedFloat.x - floatMoved.x) < 4 && Math.abs(storedFloat.y - floatMoved.y) < 4,
    '悬浮按钮位置未保存到设置',
  )
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForSelector('.lr-float', { timeout: 8000 })
  const floatReloaded = await page.locator('.lr-float').boundingBox()
  assert(
    Math.abs(floatReloaded.x - floatMoved.x) < 4 && Math.abs(floatReloaded.y - floatMoved.y) < 4,
    '刷新后悬浮按钮位置未恢复',
  )
  await page.screenshot({ path: resolve(artifacts, 'web-float.png') })
  log('网页悬浮入口「阅」图标可拖动，拖动位置已保存并在刷新后恢复')

  // 3. 点击悬浮按钮进入阅读器：标题/净化/段落
  await page.locator('.lr-float').click()
  await page.waitForSelector('.lr-overlay')
  await page.waitForSelector('.lr-title')
  const title1 = await page.locator('.lr-title').innerText()
  assert(title1 === '第1章 初入青石巷', `期望章节标题「第1章 初入青石巷」，实际「${title1}」`)
  const paraCount = await page.locator('.lr-para').count()
  assert(paraCount === 7, `期望净化后 7 段（含自定义块），实际 ${paraCount}`)
  const overlayText = await page.locator('.lr-overlay').innerText()
  assert(!overlayText.includes('请收藏本站'), '净化未移除站点噪声行')
  assert(!overlayText.includes('广告位'), '净化未移除广告节点')
  await page.screenshot({ path: resolve(artifacts, 'web-reader-desktop.png') })
  log('进入阅读器：标题、正文与净化结果正确')

  // 3b. 菜单自动隐藏：进入 3 秒后隐藏；向下滚动隐藏；向上滚动（上滑）显示
  const menuVisibleInitially = await page.locator('.lr-topbar.open').count()
  assert(menuVisibleInitially === 1, '进入阅读模式时菜单应先显示')
  await page.waitForTimeout(3300)
  const menuAfter3s = await page.locator('.lr-topbar.open').count()
  assert(menuAfter3s === 0, '进入阅读模式 3 秒后菜单应自动隐藏')
  await revealMenu(page)
  await page.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.style.paddingBottom = '1400px'
  })
  await page.waitForTimeout(80)
  await page.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.scrollTop = 320
  })
  await page.waitForTimeout(250)
  const menuAfterScrollDown = await page.locator('.lr-topbar.open').count()
  assert(menuAfterScrollDown === 0, '向下滚动时菜单应隐藏')
  await page.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.scrollTop = 80
  })
  await page.waitForTimeout(250)
  const menuAfterScrollUp = await page.locator('.lr-topbar.open').count()
  assert(menuAfterScrollUp === 1, '向上滚动（上滑）时菜单应显示')
  await page.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) {
      main.style.paddingBottom = ''
      main.scrollTop = 0
    }
  })
  log('菜单自动隐藏：进入 3 秒后隐藏 / 向下滚动隐藏 / 上滑显示')

  // 4. 下一章：通过 background FETCH_HTML 无刷新加载
  await page.locator('.lr-chapter-nav .lr-btn', { hasText: '下一章' }).click()
  await page.waitForFunction(
    () =>
      document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-title')?.textContent ===
      '第2章 旧书摊',
    undefined,
    { timeout: 8000 },
  )
  const text2 = await page.locator('.lr-overlay').innerText()
  assert(!text2.includes('手机用户请浏览'), '第二章站点噪声未移除')
  assert(page.url().endsWith('/chapter1.html'), '无刷新加载下一章时不应改变当前标签页 URL')
  log('下一章：后台拉取并解析成功，标签页 URL 保持不变')

  // 5. 目录抽屉：拉取目录页并点击跳转
  await revealMenu(page)
  await page.locator('.lr-topbar .lr-bar-btn', { hasText: '目录' }).click()
  await page.waitForFunction(
    () =>
      (document.querySelector('#legado-reader-root')?.shadowRoot?.querySelectorAll('.lr-catalog-item')
        ?.length || 0) >= 4,
    undefined,
    { timeout: 8000 },
  )
  await page.screenshot({ path: resolve(artifacts, 'web-catalog.png') })
  await page.locator('.lr-catalog-item', { hasText: '第1章 初入青石巷' }).click()
  await page.waitForFunction(
    () =>
      document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-title')?.textContent ===
      '第1章 初入青石巷',
    undefined,
    { timeout: 8000 },
  )
  log('目录抽屉：拉取目录页、显示 4 章并成功跳转')

  // 6. 阅读设置即时生效
  await revealMenu(page)
  await page.locator('.lr-topbar .lr-bar-btn', { hasText: '设置' }).click()
  await page.waitForSelector('.lr-settings-drawer')
  await page.locator('.lr-theme-dot').nth(6).click()
  const bg = await page.locator('.lr-overlay').evaluate((el) => getComputedStyle(el).backgroundColor)
  assert(bg === 'rgb(0, 0, 0)', `夜间主题未生效：${bg}`)
  const fontBefore = await page
    .locator('.lr-para')
    .first()
    .evaluate((el) => getComputedStyle(el).fontSize)
  await page.locator('[aria-label="字体大小增加"]').click()
  const fontAfter = await page
    .locator('.lr-para')
    .first()
    .evaluate((el) => getComputedStyle(el).fontSize)
  assert(parseFloat(fontAfter) === parseFloat(fontBefore) + 2, '字号增加未即时生效')
  log(`阅读设置即时生效：夜间主题 + 字号 ${fontBefore} -> ${fontAfter}`)

  // 6b. 自定义主题颜色即时生效
  await page.locator('.lr-theme-dot').nth(7).click()
  await page.locator('[aria-label="自定义主题背景色"]').evaluate((el) => {
    el.value = '#123456'
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  const customBg = await page.locator('.lr-overlay').evaluate((el) => getComputedStyle(el).backgroundColor)
  assert(customBg === 'rgb(18, 52, 86)', `自定义主题背景色未生效：${customBg}`)
  await page.locator('.lr-theme-dot').nth(6).click()
  log('自定义主题：背景色 #123456 即时生效')

  // 6c. 阅读界面顶栏悬浮球开关：切换后持久化，再次进入按保存值显示/隐藏
  await page.locator('[aria-label="关闭设置"]').click()
  await revealMenu(page)
  const floatToggle = page.locator('[aria-label="切换网页悬浮球显示"]')
  await floatToggle.click()
  let floatEnabled = await sw.evaluate(async () => {
    const res = await chrome.storage.local.get('legado.settings.v2')
    return res['legado.settings.v2']?.prefs?.showFloatingButton
  })
  assert(floatEnabled === false, '阅读界面悬浮球开关关闭后未持久化')
  await floatToggle.click()
  floatEnabled = await sw.evaluate(async () => {
    const res = await chrome.storage.local.get('legado.settings.v2')
    return res['legado.settings.v2']?.prefs?.showFloatingButton
  })
  assert(floatEnabled === true, '阅读界面悬浮球开关重新开启后未持久化')
  log('阅读界面悬浮球开关：显示/隐藏切换即时生效并持久化')
  await revealMenu(page)
  await page.locator('.lr-topbar .lr-bar-btn', { hasText: '设置' }).click()
  await page.waitForSelector('.lr-settings-drawer')

  // 7. WebDAV：测试连接 / 上传 / 修改后恢复
  await page.locator('[aria-label="WebDAV 地址"]').fill(davBase)
  await page.locator('[aria-label="WebDAV 账号"]').fill('user')
  await page.locator('[aria-label="WebDAV 密码"]').fill('pass')
  await page.locator('[aria-label="WebDAV 远程路径"]').fill('legado-reader/settings.json')
  await page.getByRole('button', { name: '测试连接' }).click()
  await page.waitForFunction(
    () =>
      document
        .querySelector('#legado-reader-root')
        ?.shadowRoot?.querySelector('.lr-webdav-status')
        ?.textContent?.includes('连接成功'),
    undefined,
    { timeout: 8000 },
  )
  await page.getByRole('button', { name: '上传设置' }).click()
  await page.waitForFunction(
    () =>
      document
        .querySelector('#legado-reader-root')
        ?.shadowRoot?.querySelector('.lr-webdav-status')
        ?.textContent?.includes('上传成功'),
    undefined,
    { timeout: 8000 },
  )
  assert(davStore.includes('"theme": 6'), 'WebDAV 上传内容缺少夜间主题设置')
  assert(davStore.includes('"fontSize": 20'), 'WebDAV 上传内容缺少字号 20 设置')
  await page.locator('.lr-theme-dot').nth(4).click()
  let autoSynced = false
  const autoSyncDeadline = Date.now() + 5000
  while (Date.now() < autoSyncDeadline) {
    if (davStore.includes('"theme": 4')) {
      autoSynced = true
      break
    }
    await page.waitForTimeout(100)
  }
  assert(autoSynced, 'WebDAV 自动同步未在设置保存后上传新主题')
  await page.locator('.lr-theme-dot').nth(6).click()
  autoSynced = false
  const restoreSyncDeadline = Date.now() + 5000
  while (Date.now() < restoreSyncDeadline) {
    if (davStore.includes('"theme": 6')) {
      autoSynced = true
      break
    }
    await page.waitForTimeout(100)
  }
  assert(autoSynced, 'WebDAV 自动同步未在第二次保存后上传')
  log('WebDAV 自动同步：保存设置后实时上传云端')
  await page.locator('.lr-theme-dot').nth(0).click()
  const beforeRestore = await page
    .locator('.lr-overlay')
    .evaluate((el) => getComputedStyle(el).backgroundColor)
  assert(beforeRestore !== 'rgb(0, 0, 0)', '切换浅色主题失败')
  await page.getByRole('button', { name: '恢复设置' }).click()
  await page.waitForFunction(
    () =>
      document
        .querySelector('#legado-reader-root')
        ?.shadowRoot?.querySelector('.lr-webdav-status')
        ?.textContent?.includes('已从 WebDAV 恢复'),
    undefined,
    { timeout: 8000 },
  )
  const restoredBg = await page
    .locator('.lr-overlay')
    .evaluate((el) => getComputedStyle(el).backgroundColor)
  assert(restoredBg === 'rgb(0, 0, 0)', 'WebDAV 恢复设置后夜间主题未生效')
  await page.screenshot({ path: resolve(artifacts, 'web-settings-webdav.png') })
  log('WebDAV：测试连接 / 上传设置 / 从远端恢复设置全部通过')

  // 8. 保存在 chrome.storage.local 的设置（Service Worker 视角）
  const stored = await sw.evaluate(async () => {
    const res = await chrome.storage.local.get('legado.settings.v2')
    return res['legado.settings.v2']
  })
  assert(stored?.readConfigs?.[0]?.theme === 6, '设置未持久化到 chrome.storage.local')
  assert(stored?.readConfigs?.[0]?.fontSize === 20, '字号未持久化到 chrome.storage.local')
  assert(stored?.webdav?.url === davBase, 'WebDAV 配置未持久化')
  assert(stored?.webdav?.autoSync === true, 'WebDAV 自动同步开关未持久化')
  log('设置持久化：chrome.storage.local 中存在主题/字号/WebDAV 配置')

  // 9. 退出后刷新页面再次进入：自动应用保存的设置
  await page.locator('[aria-label="关闭设置"]').click()
  await page.locator('.lr-topbar .lr-bar-btn', { hasText: '退出' }).click()
  await page.waitForFunction(
    () => !document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-overlay'),
    undefined,
    { timeout: 5000 },
  )
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForSelector('.lr-float')
  await page.locator('.lr-float').click()
  await page.waitForSelector('.lr-overlay')
  const bgAgain = await page.locator('.lr-overlay').evaluate((el) => getComputedStyle(el).backgroundColor)
  assert(bgAgain === 'rgb(0, 0, 0)', '再次进入时未应用已保存的夜间主题')
  const fontAgain = await page
    .locator('.lr-para')
    .first()
    .evaluate((el) => getComputedStyle(el).fontSize)
  assert(parseFloat(fontAgain) === 20, `再次进入时未应用已保存字号 20px，实际 ${fontAgain}`)
  log('再次进入自动应用保存的设置（夜间主题 + 20px 字号）')

  // 10. 工具栏消息路径（background -> content script 的 LEGADO_TOGGLE_READER）
  await revealMenu(page)
  await page.locator('.lr-topbar .lr-bar-btn', { hasText: '退出' }).click()
  await page.waitForFunction(
    () => !document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-overlay'),
    undefined,
    { timeout: 5000 },
  )
  const sent = await sw.evaluate(async () => {
    const tabs = await chrome.tabs.query({})
    const tab = tabs.find((t) => t.url && t.url.includes('/chapter1.html'))
    if (!tab) return false
    await chrome.tabs.sendMessage(tab.id, { type: 'LEGADO_TOGGLE_READER' })
    return true
  })
  assert(sent, '未找到测试标签页')
  await page.waitForSelector('.lr-overlay')
  await sw.evaluate(async () => {
    const tabs = await chrome.tabs.query({})
    const tab = tabs.find((t) => t.url && t.url.includes('/chapter1.html'))
    if (tab) await chrome.tabs.sendMessage(tab.id, { type: 'LEGADO_TOGGLE_READER' })
  })
  await page.waitForFunction(
    () => !document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-overlay'),
    undefined,
    { timeout: 5000 },
  )
  log('工具栏消息路径：LEGADO_TOGGLE_READER 可进入并退出阅读模式')

  // 11. 移动端视口（390×844）
  const mobile = await context.newPage()
  attachErrors(mobile)
  await mobile.setViewportSize({ width: 390, height: 844 })
  await mobile.goto(`${staticBase}/chapter2.html`, { waitUntil: 'networkidle' })
  await mobile.waitForSelector('.lr-float')
  await mobile.locator('.lr-float').click()
  await mobile.waitForSelector('.lr-overlay')
  await mobile.waitForSelector('.lr-para')
  const mobileTitle = await mobile.locator('.lr-title').innerText()
  assert(mobileTitle === '第2章 旧书摊', '移动端阅读页标题不对')
  await mobile.screenshot({ path: resolve(artifacts, 'web-reader-mobile.png') })
  assert((await mobile.locator('.lr-topbar.open').count()) === 1, '移动端进入阅读模式时菜单应先显示')
  await mobile.waitForTimeout(3300)
  assert((await mobile.locator('.lr-topbar.open').count()) === 0, '移动端进入 3 秒后菜单应自动隐藏')
  await revealMenu(mobile)
  await mobile.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.style.paddingBottom = '1400px'
  })
  await mobile.waitForTimeout(80)
  await mobile.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.scrollTop = 320
  })
  await mobile.waitForTimeout(250)
  assert((await mobile.locator('.lr-topbar.open').count()) === 0, '移动端向下滚动时菜单应隐藏')
  await mobile.evaluate(() => {
    const root = document.querySelector('#legado-reader-root')?.shadowRoot
    const main = root?.querySelector('.lr-main')
    if (main) main.scrollTop = 80
  })
  await mobile.waitForTimeout(250)
  assert((await mobile.locator('.lr-topbar.open').count()) === 1, '移动端上滑时菜单应显示')
  log('移动端 390×844：悬浮入口 / 3 秒自动隐藏 / 滚动隐藏 / 上滑显示正常')

  // 12. Readability 自动识别正文（无常见正文 class 时也能剔除导航/页脚）
  const autoPage = await context.newPage()
  attachErrors(autoPage)
  await autoPage.goto(`${staticBase}/auto-detect.html`, { waitUntil: 'networkidle' })
  await autoPage.waitForSelector('.lr-float')
  await autoPage.locator('.lr-float').click()
  await autoPage.waitForSelector('.lr-para')
  const autoText = await autoPage.locator('.lr-overlay').innerText()
  assert(autoText.includes('自动识别正文段落一'), 'Readability 未识别到正文段落')
  assert(autoText.includes('自动识别正文段落四'), 'Readability 未保留完整正文')
  assert(!autoText.includes('首页导航'), 'Readability 自动识别后仍混入导航文字')
  await autoPage.close()
  log('Readability 自动识别：无常见正文 class 也能剔除导航与页脚')

  // 13. 社区规则源：后台拉取、域名匹配选择器与安全替换
  const rulePage = await context.newPage()
  attachErrors(rulePage)
  await rulePage.goto(`${staticBase}/rulepack-chapter.html`, { waitUntil: 'networkidle' })
  await rulePage.waitForSelector('.lr-float')
  await rulePage.locator('.lr-float').click()
  await rulePage.waitForSelector('.lr-overlay')
  await revealMenu(rulePage)
  await rulePage.locator('.lr-topbar .lr-bar-btn', { hasText: '设置' }).click()
  await rulePage.waitForSelector('.lr-settings-drawer')
  await rulePage.locator('[aria-label="社区规则源地址"]').fill(`${staticBase}/rulepack.json`)
  await rulePage.getByRole('button', { name: '更新规则源' }).click()
  await rulePage.waitForFunction(
    () =>
      document
        .querySelector('#legado-reader-root')
        ?.shadowRoot?.querySelector('.lr-rulepack-status')
        ?.textContent?.includes('已更新：'),
    undefined,
    { timeout: 8000 },
  )
  await rulePage.locator('[aria-label="关闭设置"]').click()
  await rulePage.waitForFunction(
    () => {
      const text = document.querySelector('#legado-reader-root')?.shadowRoot?.querySelector('.lr-overlay')?.textContent || ''
      return text.includes('第一段正文') && !text.includes('社区规则应移除') && !text.includes('广告词')
    },
    undefined,
    { timeout: 8000 },
  )
  const ruleText = await rulePage.locator('.lr-overlay').innerText()
  assert(ruleText.includes('第三段正常正文'), '规则源净化后丢失正常正文')
  await rulePage.close()
  log('社区规则源：后台拉取、域名命中移除推广节点并应用安全替换')

  if (errors.length > 0) {
    console.error('Browser errors:\n' + errors.join('\n'))
    process.exitCode = 1
  } else {
    log('无 pageerror / console.error')
    console.log('EXT SMOKE OK')
  }
} finally {
  await context.close()
  await new Promise((r) => staticServer.close(r))
  await new Promise((r) => davServer.close(r))
  try {
    await rm(profileDir, { recursive: true, force: true })
  } catch {
    /* ignore */
  }
}
