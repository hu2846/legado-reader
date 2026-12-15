import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outDir = resolve(process.cwd(), 'public/icons')
mkdirSync(outDir, { recursive: true })

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function makePng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size)
  const bg = [245, 234, 204]
  const paper = [237, 231, 218]
  const ink = [62, 61, 59]
  const accent = [229, 57, 53]
  let p = 0
  for (let y = 0; y < size; y++) {
    raw[p++] = 0
    for (let x = 0; x < size; x++) {
      const u = x / (size - 1)
      const v = y / (size - 1)
      let c = accent
      const inBook = u > 0.22 && u < 0.78 && v > 0.16 && v < 0.84
      if (inBook) {
        c = paper
        const spine = Math.abs(u - 0.5) < 0.035
        const textLine =
          (Math.abs(v - 0.34) < 0.035 || Math.abs(v - 0.5) < 0.035 || Math.abs(v - 0.66) < 0.035) &&
          u > 0.32 &&
          u < 0.68
        const bookmark = u > 0.56 && u < 0.68 && v > 0.16 && v < 0.38
        if (spine) c = ink
        if (textLine) c = ink
        if (bookmark) c = bg
      }
      raw[p++] = c[0]
      raw[p++] = c[1]
      raw[p++] = c[2]
      raw[p++] = 255
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

for (const size of [16, 32, 48, 128]) {
  writeFileSync(resolve(outDir, `icon${size}.png`), makePng(size))
}
console.log('icons generated')
