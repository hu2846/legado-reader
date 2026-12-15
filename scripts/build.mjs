import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { build as esbuild } from 'esbuild'

const targets = process.argv[2] ? [process.argv[2]] : ['chrome', 'firefox']

if (!existsSync(resolve(process.cwd(), 'public/icons/icon128.png'))) {
  spawnSync(process.execPath, ['scripts/gen-icons.mjs'], { stdio: 'inherit' })
}

for (const target of targets) {
  if (!['chrome', 'firefox'].includes(target)) {
    console.error(`unknown target: ${target}`)
    process.exit(1)
  }
  const result = spawnSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'build'],
    {
      stdio: 'inherit',
      env: { ...process.env, TARGET: target },
      shell: process.platform === 'win32',
    },
  )
  if (result.status !== 0) process.exit(result.status ?? 1)
  copyFileSync(
    resolve(process.cwd(), `manifests/manifest.${target}.json`),
    resolve(process.cwd(), `dist/${target}/manifest.json`),
  )
  await esbuild({
    entryPoints: [resolve(process.cwd(), 'src/content/index.tsx')],
    bundle: true,
    format: 'iife',
    outfile: resolve(process.cwd(), `dist/${target}/content.js`),
    jsx: 'automatic',
    jsxImportSource: 'preact',
    loader: { '.css': 'text' },
    plugins: [
      {
        name: 'css-raw-text',
        setup(build) {
          build.onResolve({ filter: /\.css\?raw$/ }, (args) => ({
            path: resolve(args.resolveDir, args.path.replace(/\?raw$/, '')),
          }))
          build.onLoad({ filter: /\.css$/ }, (args) => ({
            contents: readFileSync(args.path, 'utf8'),
            loader: 'text',
          }))
        },
      },
    ],
    target: ['chrome100', 'firefox115'],
    minify: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'info',
  })
  console.log(`[build] ${target} -> dist/${target}`)
}
