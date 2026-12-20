import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { contact, hero, site } from '@/data/site'
import { CopyEmail } from '@/components/CopyEmail'
import { Icon } from '@/lib/icons'
import { mailto } from '@/lib/mailto'
import { CupSteam } from '@/components/CupSteam'
import { Img } from '@/components/Img'
import { buttonVariants } from '@/components/ui/button'
import { isPlainClick, scrollToSection } from '@/lib/smooth-scroll'

/**
 * Portada. Una sola idea y una acción, como en las webs que mejor convierten:
 * qué somos en el titular, una frase y «Contáctanos». La historia del nombre
 * se mudó a la sección del equipo.
 *
 * «Contáctanos» es la acción principal de la pantalla: el único botón mostaza.
 * El del navbar no aparece hasta dejar atrás la portada, para no duplicarlo.
 *
 * Profundidad sin degradados: la foto tiene forma de taza y se apoya sobre
 * otra taza plana desplazada; el palito mostaza asoma por detrás, como en el
 * logotipo, y al desplazar la página se mueve a otra velocidad que la foto.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stickY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -90])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 36])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative isolate flex min-h-[min(100svh,64rem)] items-center overflow-x-clip pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        {/* Sin Reveal: el titular y la acción son lo primero que se ve y no pueden esperar a una animación */}
        <div className="flex flex-col gap-7">
          <span className="caption text-ink-muted flex items-center gap-3">
            <span aria-hidden className="bg-accent h-px w-8" />
            {hero.kicker}
          </span>

          {/* `display`: el titular manda. 44 px en móvil, 80 px en escritorio */}
          <h1 className="text-[44px] leading-[48px] font-bold tracking-[-1px] sm:text-[64px] sm:leading-[68px] lg:text-[80px] lg:leading-[84px] lg:tracking-[-1.5px]">
            {hero.title}
          </h1>

          <p className="text-ink-muted max-w-xl text-lg leading-relaxed font-light sm:text-xl sm:leading-8">
            {hero.lead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={mailto(site.email, contact.subjects.general)}
              className={buttonVariants({ variant: 'primary', size: 'lg', shape: 'pill' })}
            >
              <Icon name="mail" size={20} />
              {contact.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              onClick={(event) => {
                if (!isPlainClick(event)) return
                event.preventDefault()
                scrollToSection(hero.secondaryCta.href.slice(1))
              }}
              className={buttonVariants({ variant: 'secondary', size: 'lg', shape: 'pill', className: 'group' })}
            >
              {hero.secondaryCta.label}
              <ArrowDown
                aria-hidden
                className="size-5 transition-transform duration-(--ccp-dur-1) group-hover:translate-y-0.5"
              />
            </a>
          </div>
          <CopyEmail email={site.email} className="-mt-3" />
        </div>

        <div className="pt-14 lg:pt-28">
          <div className="relative mx-auto max-w-[13rem] sm:max-w-[16rem] lg:max-w-xs">
            {/* Taza plana de fondo, desplazada: da la sensación de capa */}
            <div
              aria-hidden
              className="bg-bg-200 border-border absolute inset-0 translate-x-4 translate-y-4 rounded-t-2xl rounded-b-[50%] border lg:translate-x-6 lg:translate-y-6"
            />

            {/* El palito, que asoma por detrás de la foto */}
            <m.div aria-hidden style={{ y: stickY }} className="absolute -top-14 right-[24%] h-[42%] w-3.5 sm:-top-20 sm:w-4">
              <div className="bg-accent h-full w-full rotate-[24deg] rounded-sm" />
            </m.div>

            <m.div style={{ y: photoY }} className="relative">
              {/* Vapor que sale del borde de la taza; sigue al parallax de la foto */}
              <CupSteam />
              {/* Motivo de la taza: recto arriba, semicírculo abajo */}
              <Img
                src={hero.image}
                alt={hero.imageAlt}
                width={1200}
                height={1600}
                // Imagen principal: no se difiere, entra en el LCP
                fetchPriority="high"
                frameClassName="border-border-strong/60 aspect-3/4 rounded-t-2xl rounded-b-[50%] border shadow-lg"
              />
            </m.div>
          </div>

          {/* Pie de foto: la máquina se explica en «De dónde viene el nombre» */}
          <a
            href="#de-donde-viene"
            onClick={(event) => {
              if (!isPlainClick(event)) return
              event.preventDefault()
              scrollToSection('de-donde-viene')
            }}
            className="text-ink-muted hover:text-accent-ink mt-10 lg:mt-12 flex min-h-11 items-center justify-center gap-2 rounded-sm text-center text-sm transition-colors duration-(--ccp-dur-1)"
          >
            {hero.imageAlt}
            <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
