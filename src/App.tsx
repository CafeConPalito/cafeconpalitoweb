import { useEffect } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Backdrop } from '@/components/Backdrop'
import AppreciationPage from '@/pages/AppreciationPage'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import PersonPage from '@/pages/PersonPage'

/** Al cambiar de ruta se vuelve arriba; si la URL lleva ancla, se salta a ella. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    // Los agradecimientos eran una sección de la portada: los enlaces y QR
    // antiguos a /#agradecimientos siguen llegando a su sitio
    if (pathname === '/' && hash === '#agradecimientos') {
      navigate('/agradecimientos', { replace: true })
      return
    }

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    // Al entrar en frío a /#equipo la sección todavía no existe cuando el
    // navegador intenta saltar a ella, porque la web se renderiza en cliente.
    // Lo hacemos aquí, ya montada. Los clics dentro de la página no pasan por
    // aquí (son anclas normales, no navegación del router), así que no se
    // duplica el desplazamiento.
    // getElementById y no querySelector: un ancla que no sea un selector CSS
    // válido haría saltar una excepción y dejaría la página en blanco. Chrome
    // genera anclas así al copiar un enlace a texto destacado (#:~:text=...).
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))

    // 'instant': al llegar de fuera se aterriza directamente en la sección, sin
    // recorrer la página entera con el desplazamiento suave del CSS.
    target?.scrollIntoView({ behavior: 'instant' })
  }, [pathname, hash, navigate])

  return null
}

export default function App() {
  return (
    <>
      {/* Salto al contenido: primer elemento tabulable, visible solo con foco */}
      <a
        href="#contenido"
        className="bg-accent text-on-accent fixed top-3 left-3 z-[60] -translate-y-20 rounded-md px-4 py-2.5 font-medium shadow-lg focus-visible:translate-y-0"
      >
        Saltar al contenido
      </a>
      <ScrollManager />
      {/* isolate: el fondo (-z-10) queda sobre el color del body y bajo el contenido */}
      <div className="relative isolate min-h-dvh">
        <Backdrop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agradecimientos" element={<AppreciationPage />} />
          <Route path="/:slug" element={<PersonPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}
