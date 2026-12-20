/**
 * Prerenderizado: se ejecuta después de `vite build` y del build SSR.
 *
 * Por cada ruta (portada, cada página de CV, agradecimientos y la 404) escribe un HTML con el
 * contenido ya pintado y, en el <head>, su título, descripción, URL canónica,
 * Open Graph, Twitter y JSON-LD. Así Google indexa sin esperar a renderizar
 * JavaScript y las redes sociales enseñan la vista previa correcta.
 *
 * También genera `sitemap.xml` y `robots.txt`.
 *
 *   dist/index.html          → /
 *   dist/<slug>/index.html   → /<slug>
 *   dist/404.html            → cualquier otra ruta (el servidor responde 404)
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, people, homeMeta, personMeta, appreciationMeta, notFoundMeta, SITE_URL, absoluteUrl } = await import(
  pathToFileURL(ssrEntry).href
)

const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Etiquetas del <head>. `data-prerender` permite a main.tsx quitarlas al arrancar. */
function headTags(meta) {
  const url = `${SITE_URL}${meta.path}`
  const image = absoluteUrl(meta.image)
  const tags = [
    `<title data-prerender>${escapeHtml(meta.title)}</title>`,
    `<meta data-prerender name="description" content="${escapeHtml(meta.description)}" />`,
    meta.noindex
      ? `<meta data-prerender name="robots" content="noindex" />`
      : `<link data-prerender rel="canonical" href="${url}" />`,
    `<meta data-prerender property="og:type" content="website" />`,
    `<meta data-prerender property="og:site_name" content="Café Con Palito" />`,
    `<meta data-prerender property="og:locale" content="es_ES" />`,
    `<meta data-prerender property="og:url" content="${url}" />`,
    `<meta data-prerender property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta data-prerender property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta data-prerender property="og:image" content="${image}" />`,
    `<meta data-prerender name="twitter:card" content="summary_large_image" />`,
    `<meta data-prerender name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta data-prerender name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta data-prerender name="twitter:image" content="${image}" />`,
  ]
  if (meta.jsonLd) {
    // "<" escapado: un texto con "</script>" no puede cerrar la etiqueta antes de tiempo
    const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')
    tags.push(`<script data-prerender type="application/ld+json">${json}</script>`)
  }
  return tags.join('\n    ')
}

/**
 * React 19 emite en línea lo que pinta <Seo>; aquí ya va en el <head>, así que
 * se quita del cuerpo para no duplicarlo.
 */
const stripSeo = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<meta [^>]*>/g, '')
    .replace(/<link rel="canonical"[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')

function page(url, meta) {
  const body = stripSeo(render(url))
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '')
    .replace('</head>', `    ${headTags(meta)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const routes = [
  { url: '/', file: 'index.html', meta: homeMeta(people) },
  ...people
    .filter((person) => person.hasPage)
    .map((person) => ({ url: `/${person.slug}`, file: `${person.slug}/index.html`, meta: personMeta(person) })),
  { url: '/agradecimientos', file: 'agradecimientos/index.html', meta: appreciationMeta },
]

for (const route of routes) {
  const file = path.join(dist, route.file)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, page(route.url, route.meta))
  console.log(`  ${route.url.padEnd(12)} → dist/${route.file}`)
}

await writeFile(path.join(dist, '404.html'), page('/404-no-existe', notFoundMeta))
console.log(`  404          → dist/404.html`)

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${SITE_URL}${route.url}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`
await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`  sitemap.xml (${routes.length} URL) y robots.txt`)

// El bundle SSR solo hacía falta para pintar; no se publica
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
