/**
 * Copia los assets del proyecto Reflex original a public/ optimizando de paso.
 *
 *   node scripts/optimize-assets.mjs [ruta-al-proyecto-reflex]
 *
 * Todas las imágenes (PNG, JPG y también los WebP heredados, que venían sin
 * comprimir: 835 kB para un avatar de 598x795) se reescriben a WebP con el lado
 * mayor limitado. Los logos van en WebP sin pérdida y a menor tamaño: son
 * planos y con alfa, y con pérdida pesaban más que el PNG de origen. Los PDF se
 * copian tal cual. El favicon.ico original (242 kB) se descarta y en su lugar se
 * generan iconos PNG pequeños. Se ejecuta a mano una sola vez; no entra en el build.
 */
import { mkdir, copyFile, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = process.argv[2] ?? 'D:/Aprendiendo-Reflex-Python/assets'
const OUT = path.resolve(import.meta.dirname, '..', 'public')
const MAX_SIDE = 1600
const LOGO_MAX_SIDE = 640

const IMAGE = new Set(['.png', '.jpg', '.jpeg', '.webp'])
const COPY = new Set(['.pdf', '.svg'])
const SKIP = new Set(['.ico']) // se regenera más abajo, más pequeño

const isLogo = (rel) => path.basename(rel).startsWith('logo')

const kb = (n) => `${(n / 1024).toFixed(1).padStart(7)} kB`
const sizes = {}
let before = 0
let after = 0

async function walk(dir, rel = '') {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const from = path.join(dir, entry.name)
    const relPath = path.posix.join(rel, entry.name)

    if (entry.isDirectory()) {
      await walk(from, relPath)
      continue
    }

    const ext = path.extname(entry.name).toLowerCase()
    const srcBytes = (await stat(from)).size

    if (SKIP.has(ext)) {
      console.log(`skip  ${relPath.padEnd(34)} ${kb(srcBytes)}  (se regenera)`)
      continue
    }
    before += srcBytes

    if (IMAGE.has(ext)) {
      const logo = isLogo(relPath)
      const side = logo ? LOGO_MAX_SIDE : MAX_SIDE
      const outRel = relPath.slice(0, -ext.length) + '.webp'
      const to = path.join(OUT, outRel)
      await mkdir(path.dirname(to), { recursive: true })

      const { data, info } = await sharp(from)
        // withoutEnlargement: las imágenes ya pequeñas no se tocan
        .resize({ width: side, height: side, fit: 'inside', withoutEnlargement: true })
        .webp(logo ? { lossless: true, effort: 6 } : { quality: 82, effort: 5 })
        .toBuffer({ resolveWithObject: true })
      await writeFile(to, data)

      after += data.length
      sizes['/' + outRel] = { w: info.width, h: info.height }
      const delta = (((srcBytes - data.length) / srcBytes) * 100).toFixed(0)
      console.log(
        `webp  ${relPath.padEnd(34)} ${kb(srcBytes)} -> ${kb(data.length)}  (-${delta}%)  ${info.width}x${info.height}`,
      )
    } else if (COPY.has(ext)) {
      const to = path.join(OUT, relPath)
      await mkdir(path.dirname(to), { recursive: true })
      await copyFile(from, to)
      after += srcBytes
      console.log(`copy  ${relPath.padEnd(34)} ${kb(srcBytes)}`)
    } else {
      console.log(`skip  ${relPath}`)
    }
  }
}

await walk(SRC)

// Iconos del navegador, a partir del logo simple
const logoSrc = path.join(SRC, 'logo-simple-negative-rb.png')
for (const [name, size] of [
  ['favicon-96.png', 96],
  ['apple-touch-icon.png', 180],
]) {
  const buf = await sharp(logoSrc)
    .resize(size, size, { fit: 'contain', background: { r: 7, g: 25, b: 82, alpha: 1 } })
    .png({ compressionLevel: 9 })
    .toBuffer()
  await writeFile(path.join(OUT, name), buf)
  after += buf.length
  console.log(`icon  ${name.padEnd(34)} ${kb(buf.length)}                    ${size}x${size}`)
}

console.log('\nDimensiones (para los atributos width/height):')
for (const [file, { w, h }] of Object.entries(sizes).sort()) {
  console.log(`  ${file.padEnd(38)} ${w} x ${h}`)
}
console.log(`\nTotal ${kb(before)} -> ${kb(after)}  (-${(((before - after) / before) * 100).toFixed(0)}%)`)
