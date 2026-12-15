import { spawnSync } from 'node:child_process'
import { createHash, createPublicKey, generateKeyPairSync } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const chromeDir = resolve(root, 'dist/chrome')
const manifestPath = resolve(chromeDir, 'manifest.json')
if (!existsSync(manifestPath)) {
  console.error('missing dist/chrome (run npm run build first)')
  process.exit(1)
}
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const version = manifest.version
const releaseDir = resolve(root, 'release')
const keyDir = resolve(root, '.local')
mkdirSync(keyDir, { recursive: true })
let keyPath = process.env.CRX_KEY_PATH ? resolve(process.env.CRX_KEY_PATH) : ''
if (!keyPath && existsSync(keyDir)) {
  const candidates = readdirSync(keyDir).filter((name) => /\.(pem|key)$/i.test(name))
  if (candidates.length > 1) {
    console.error('multiple signing keys found in .local; set CRX_KEY_PATH explicitly')
    process.exit(1)
  }
  if (candidates.length === 1) keyPath = resolve(keyDir, candidates[0])
}
if (!keyPath) keyPath = resolve(keyDir, 'key.pem')

if (!existsSync(keyPath)) {
  const { privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  })
  writeFileSync(keyPath, privateKey, { encoding: 'utf8', mode: 0o600 })
  console.log('generated new signing key:', keyPath)
}

function extensionIdFromKey(pemPath) {
  const pem = readFileSync(pemPath, 'utf8')
  const der = createPublicKey(pem).export({ type: 'spki', format: 'der' })
  const hash = createHash('sha256').update(der).digest()
  return [...hash.subarray(0, 16)]
    .map((b) => String.fromCharCode(97 + (b >> 4)) + String.fromCharCode(97 + (b & 15)))
    .join('')
}

function sha256(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex')
}

const edgeCandidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean)
const edge = edgeCandidates.find((p) => existsSync(p))
if (!edge) {
  console.error('Edge executable not found; set BROWSER_PATH')
  process.exit(1)
}

const stageRoot = resolve(root, 'artifacts/crx-stage')
if (existsSync(stageRoot)) rmSync(stageRoot, { recursive: true, force: true })
const stageDir = resolve(stageRoot, `legado-reader-chrome-v${version}`)
mkdirSync(stageRoot, { recursive: true })
cpSync(chromeDir, stageDir, { recursive: true })

const args = [
  `--pack-extension=${stageDir}`,
  `--pack-extension-key=${keyPath}`,
  `--user-data-dir=${resolve(stageRoot, 'profile')}`,
  '--no-sandbox',
]
const r = spawnSync(edge, args, { stdio: 'ignore', timeout: 30000, windowsHide: true })
if (r.error) {
  console.error('Edge pack failed:', r.error.message)
  process.exit(1)
}
const produced = `${stageDir}.crx`
if (!existsSync(produced)) {
  console.error('CRX was not produced by Edge')
  process.exit(1)
}
const outPath = resolve(releaseDir, `legado-reader-chrome-v${version}.crx`)
cpSync(produced, outPath)

const buf = readFileSync(outPath)
if (buf.subarray(0, 4).toString('ascii') !== 'Cr24') {
  console.error('invalid CRX magic')
  process.exit(1)
}
const crxVersion = buf.readUInt32LE(4)
if (crxVersion !== 3) console.warn(`warning: CRX version is ${crxVersion}, expected 3`)
const extId = extensionIdFromKey(keyPath)
const hash = sha256(outPath)
console.log(`✓ CRX: ${outPath}`)
console.log(`  version=${version} crxVersion=${crxVersion} size=${(buf.length / 1024).toFixed(1)}KB`)
console.log(`  extensionId=${extId}`)
console.log(`  sha256=${hash}`)

const sumPath = resolve(releaseDir, 'SHA256SUMS.txt')
if (existsSync(sumPath)) {
  const lines = readFileSync(sumPath, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.endsWith(`legado-reader-chrome-v${version}.crx`))
  lines.push(`${hash}  legado-reader-chrome-v${version}.crx`)
  writeFileSync(sumPath, lines.join('\n') + '\n', 'utf8')
}
try {
  rmSync(stageRoot, { recursive: true, force: true })
} catch {
  /* ignore */
}
console.log('CRX OK')
