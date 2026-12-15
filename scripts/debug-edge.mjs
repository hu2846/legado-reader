import { chromium } from 'playwright-core'
import { resolve } from 'node:path'
import { mkdirSync, rmSync } from 'node:fs'

const ext = resolve(process.cwd(), process.argv[2] || 'artifacts/edge-debug-ext')
const profile = resolve(process.cwd(), 'artifacts/edge-debug-profile')
try {
  rmSync(profile, { recursive: true, force: true })
} catch {
  /* ignore */
}
mkdirSync(profile, { recursive: true })
const EXE =
  process.env.BROWSER_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'

const context = await chromium.launchPersistentContext(profile, {
  executablePath: EXE,
  headless: true,
  viewport: { width: 1280, height: 820 },
  args: [
    `--disable-extensions-except=${ext}`,
    `--load-extension=${ext}`,
    '--no-sandbox',
    '--disable-crash-reporter',
  ],
})
context.on('serviceworker', (w) => console.log('[serviceworker event]', w.url()))
context.on('console', (m) => console.log('[context console]', m.type(), m.text()))
await new Promise((r) => setTimeout(r, 2500))
const workers = context.serviceWorkers()
console.log('serviceWorkers:', workers.map((w) => w.url()))
if (workers[0]) {
  const w = workers[0]
  w.on('console', (m) => console.log('[sw console]', m.type(), m.text()))
  try {
    const info = await w.evaluate(async () => {
      const manifest = chrome.runtime.getManifest()
      const self = await chrome.management.getSelf()
      return {
        id: chrome.runtime.id,
        manifestVersion: manifest.manifest_version,
        name: manifest.name,
        version: manifest.version,
        installType: self.installType,
        enabled: self.enabled,
      }
    })
    console.log('extension info:', JSON.stringify(info, null, 2))
  } catch (err) {
    console.log('sw evaluate error:', err.message)
  }
  const extId = new URL(w.url()).host
  const page = await context.newPage()
  const errs = []
  page.on('pageerror', (e) => errs.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errs.push(m.text())
  })
  await page.goto(`chrome-extension://${extId}/options.html`, { waitUntil: 'networkidle' })
  await page.waitForSelector('.option-card', { timeout: 5000 })
  console.log('options page title:', await page.title())
  console.log('options page errors:', errs)
  await page.screenshot({ path: resolve(process.cwd(), 'artifacts/edge-debug-options.png') })
  await page.close()
}
await context.close()
