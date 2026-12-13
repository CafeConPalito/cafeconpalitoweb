import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LazyMotion } from 'framer-motion'
import App from './App'
import './index.css'

const motionFeatures = () => import('@/lib/motion-features').then((mod) => mod.default)

// El HTML prerenderizado trae título, metadatos y JSON-LD en el <head> para los
// buscadores. Desde aquí los gestiona <Seo>, así que se quita la copia estática
// para no duplicarlos.
document.head.querySelectorAll('[data-prerender]').forEach((node) => node.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* strict: obliga a usar `m` en vez de `motion`, que rearrastraría todo el bundle */}
    <LazyMotion features={motionFeatures} strict>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LazyMotion>
  </StrictMode>,
)
