/**
 * Entrada del prerenderizado. Solo la usa `scripts/prerender.mjs` en el build:
 * pinta cada ruta a HTML para que el contenido llegue ya escrito a Google y a
 * quien comparta un enlace, sin esperar a que se ejecute JavaScript.
 *
 * En el navegador la app arranca con `createRoot` (no con hidratación) y
 * vuelve a pintar encima: el HTML estático solo tiene que existir, no casar
 * nodo a nodo con lo que pinte React.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import App from './App'

export { people } from '@/data/people'
export { homeMeta, personMeta, appreciationMeta, notFoundMeta, SITE_URL, absoluteUrl } from '@/lib/seo'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </LazyMotion>
    </StrictMode>,
  )
}
