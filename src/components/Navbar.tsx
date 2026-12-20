import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Icon } from '@/lib/icons'
import { isPlainClick, scrollToSection } from '@/lib/smooth-scroll'
import { cn } from '@/lib/utils'
import { mailto } from '@/lib/mailto'
import { contact, nav, site } from '@/data/site'

/** En las páginas de CV: volver al inicio o al equipo, que es de donde se viene. */
const CV_LINKS = [
  { ...nav[0], href: '/' },
  { ...nav[2], href: '/#equipo' },
] as const

/** Ancho base del indicador; se escala con transform hasta el del enlace activo. */
const INDICATOR_BASE = 100

/**
 * Cabecera fija. Sustituye a `views/navbar.py` + `components/navbar_icons.py`,
 * que mantenía dos árboles distintos para escritorio y móvil.
 *
 * `anchors` = true en la home (enlaces a secciones); en las páginas de CV solo
 * queda el enlace de vuelta al inicio, igual que hacía el flag `index` original.
 *
 * Movimiento:
 * - Los enlaces a secciones desplazan con curva propia (`scrollToSection`).
 * - Un subrayado mostaza se desliza hasta la sección activa (solo transform).
 * - Una barra fina bajo la cabecera marca cuánto se ha leído de la página.
 */
export function Navbar({ anchors = false }: { anchors?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  // En la home, el CTA del navbar espera a que la portada (que ya lleva el suyo) quede atrás
  const [pastHero, setPastHero] = useState(!anchors)
  const [active, setActive] = useState<string>(nav[0].href)
  const [menuOpen, setMenuOpen] = useState(false)

  // Mientras dura un desplazamiento lanzado desde el menú, la sección activa es
  // el destino: si no, el subrayado iría saltando por las secciones intermedias.
  const lockRef = useRef<string | null>(null)
  // Destino pendiente del menú móvil: se desplaza cuando la hoja ya se cerró y
  // soltó el bloqueo de scroll del <body>.
  const pendingRef = useRef<string | null>(null)

  const listRef = useRef<HTMLUListElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  // Fondo y sombra solo cuando la página se ha desplazado. setState con el
  // mismo booleano no vuelve a renderizar, así que el listener es barato.
  useEffect(() => {
    const hero = anchors ? document.getElementById('inicio') : null
    // El cierre de la portada lleva su propio «Escríbenos»: mientras se ve, el del navbar se esconde
    const closing = anchors ? document.getElementById('contacto') : null
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (hero) {
        const atClosing = closing ? closing.getBoundingClientRect().top < window.innerHeight * 0.85 : false
        setPastHero(window.scrollY > hero.offsetHeight - 120 && !atClosing)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [anchors])

  // Resalta la sección visible
  useEffect(() => {
    if (!anchors) return

    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return
        let best: IntersectionObserverEntry | undefined
        for (const entry of entries) {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry
          }
        }
        if (best) setActive(`#${best.target.id}`)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [anchors])

  // Coloca el subrayado bajo el enlace activo. Se escribe el estilo directamente
  // (sin estado) para no volver a renderizar la cabecera en cada cambio.
  const placeIndicator = useCallback(() => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return
    const link = list.querySelector<HTMLElement>('[aria-current="true"]')
    if (!link) {
      indicator.style.opacity = '0'
      return
    }
    const inset = 12
    const width = link.offsetWidth - inset * 2
    indicator.style.opacity = '1'
    indicator.style.transform = `translateX(${link.offsetLeft + inset}px) scaleX(${width / INDICATOR_BASE})`
  }, [])

  useLayoutEffect(() => {
    placeIndicator()
  }, [active, placeIndicator])

  // El ancho de los enlaces cambia cuando llega la fuente y al redimensionar
  useEffect(() => {
    if (!anchors) return
    document.fonts?.ready.then(placeIndicator)
    window.addEventListener('resize', placeIndicator, { passive: true })
    return () => window.removeEventListener('resize', placeIndicator)
  }, [anchors, placeIndicator])

  const goTo = useCallback((href: string) => {
    const id = href.slice(1)
    lockRef.current = href
    setActive(href)
    scrollToSection(id, {
      onDone: () => {
        if (lockRef.current === href) lockRef.current = null
      },
    })
  }, [])

  const onDesktopClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!anchors || !isPlainClick(event)) return
    event.preventDefault()
    goTo(href)
  }

  const onMobileClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isPlainClick(event)) return
    if (anchors) {
      event.preventDefault()
      pendingRef.current = href
    }
    setMenuOpen(false)
  }

  const items = anchors ? nav : CV_LINKS

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-(--ccp-dur-2)',
        // Fondo sólido: el sistema no admite cristal (No Gradients, No Glass)
        scrolled ? 'border-border bg-bg-100' : 'border-transparent',
      )}
    >
      {/* Sombra al despegarse: se anima su opacidad, nunca box-shadow */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 shadow-md transition-opacity duration-(--ccp-dur-3)',
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />

      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link to="/" className="group flex min-h-11 items-center gap-3 rounded-md" aria-label={`${site.name}, ir al inicio`}>
          <img
            src={site.logoMark}
            alt=""
            width={584}
            height={640}
            className="h-9 w-auto transition-transform duration-(--ccp-dur-2) ease-ccp-spring group-hover:-rotate-6"
          />
          <span translate="no" className="text-lg font-bold tracking-tight">
            {site.name}
          </span>
        </Link>

        {/* Escritorio */}
        <div className="hidden items-center gap-3 lg:flex">
        <ul ref={listRef} className="relative flex items-center gap-1">
          {items.map((item) => {
            const isActive = anchors && active === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => onDesktopClick(event, item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-(--ccp-dur-2)',
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink hover:bg-bg-300',
                  )}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </a>
              </li>
            )
          })}

          {anchors ? (
            <span
              ref={indicatorRef}
              aria-hidden
              style={{ width: INDICATOR_BASE, opacity: 0 }}
              className="bg-accent pointer-events-none absolute -bottom-0.5 left-0 h-0.5 origin-left rounded-full transition-[transform,opacity] duration-(--ccp-dur-3) ease-ccp motion-reduce:transition-none"
            />
          ) : null}
        </ul>

          {/* En los CV la acción principal es la de la persona: no se duplica aquí */}
          {anchors ? <ContactCta visible={pastHero} /> : null}
        </div>

        {/* Móvil: el correo a mano en cuanto se deja atrás la portada */}
        <div className="flex items-center gap-1 lg:hidden">
        {anchors ? (
          <a
            href={mailto(site.email, contact.subjects.general)}
            aria-label={`${contact.label} a ${site.email}`}
            aria-hidden={pastHero ? undefined : true}
            tabIndex={pastHero ? undefined : -1}
            className={buttonVariants({
              variant: 'primary',
              size: 'icon',
              shape: 'pill',
              className: cn(
                'transition-[opacity,transform] duration-(--ccp-dur-3) ease-ccp motion-reduce:transition-none',
                pastHero ? 'opacity-100' : 'pointer-events-none translate-y-1 opacity-0',
              ),
            })}
          >
            <Icon name="mail" size={18} />
          </a>
        ) : null}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Abrir menú">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-72"
            onCloseAutoFocus={(event) => {
              const href = pendingRef.current
              if (!href) return
              // Sin devolver el foco al botón: lo recibe la sección de destino
              event.preventDefault()
              pendingRef.current = null
              goTo(href)
            }}
          >
            <SheetTitle className="px-4 pt-4">Navegación</SheetTitle>
            <ul className="mt-2 flex flex-col gap-1 p-4">
              {items.map((item, i) => (
                <li
                  key={item.href}
                  // Entrada escalonada de los enlaces al abrir la hoja
                  className="animate-in fade-in-0 slide-in-from-right-4 fill-mode-both duration-300 ease-ccp motion-reduce:animate-none"
                  style={{ animationDelay: `${80 + i * 45}ms` }}
                >
                  <a
                    href={item.href}
                    onClick={(event) => onMobileClick(event, item.href)}
                    aria-current={anchors && active === item.href ? 'true' : undefined}
                    className="text-ink-muted hover:text-ink hover:bg-bg-300 aria-[current]:text-ink aria-[current]:bg-bg-300 flex items-center gap-3 rounded-md px-3 py-3 text-base font-medium transition-colors duration-(--ccp-dur-1)"
                  >
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto p-4">
              <a
                href={mailto(site.email, contact.subjects.general)}
                className={buttonVariants({ variant: 'primary', shape: 'pill', className: 'w-full' })}
              >
                <Icon name="mail" size={18} />
                {contact.label}
              </a>
            </div>
          </SheetContent>
        </Sheet>
        </div>
      </nav>

      {/* Progreso de lectura */}
      <m.div
        aria-hidden
        style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
        className="bg-accent absolute inset-x-0 bottom-0 h-0.5 origin-left"
      />
    </header>
  )
}

/**
 * Acción principal fija en la cabecera, como la tarjeta flotante de contacto
 * de otras webs: el contacto queda siempre a mano. Mientras se ve la portada
 * se oculta (sin dejar de ocupar su sitio, para que el menú no salte).
 */
function ContactCta({ visible }: { visible: boolean }) {
  return (
    <a
      href={mailto(site.email, contact.subjects.general)}
      title={site.email}
      aria-label={`${contact.label} a ${site.email}`}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      className={buttonVariants({
        variant: 'primary',
        size: 'sm',
        shape: 'pill',
        className: cn(
          'transition-[opacity,transform] duration-(--ccp-dur-3) ease-ccp motion-reduce:transition-none',
          visible ? 'opacity-100' : 'pointer-events-none translate-y-1 opacity-0',
        ),
      })}
    >
      <Icon name="mail" size={16} />
      {contact.label}
    </a>
  )
}
