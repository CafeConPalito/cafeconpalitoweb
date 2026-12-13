import { absoluteUrl, SITE_URL, type PageMeta } from '@/lib/seo'
import { site } from '@/data/site'

/**
 * Metadatos por página. React 19 eleva `<title>`, `<meta>` y `<link>` al
 * `<head>` solo, así que no hace falta react-helmet.
 *
 * El HTML prerenderizado ya trae estos mismos datos (ver `scripts/prerender.mjs`);
 * `main.tsx` quita esa copia estática al arrancar para que no queden duplicados
 * y, a partir de ahí, este componente los mantiene al navegar entre páginas.
 */
export function Seo({ meta }: { meta: PageMeta }) {
  const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
  const image = absoluteUrl(meta.image)

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
      {meta.jsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(meta.jsonLd) }} />
      ) : null}
    </>
  )
}
