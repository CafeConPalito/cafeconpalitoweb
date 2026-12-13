import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { hero, site } from '@/data/site'
import { people } from '@/data/people'
import { projects } from '@/data/projects'
import { Icon } from '@/lib/icons'
import { CupSteam } from '@/components/CupSteam'
import { HeroCoffee } from '@/components/HeroCoffee'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { buttonVariants } from '@/components/ui/button'
import { isPlainClick, scrollToSection } from '@/lib/smooth-scroll'

/** Cifras de la portada, sacadas de los propios datos para que no se queden viejas. */
const STATS = [
  { value: String(people.length), label: 'integrantes' },
  { value: String(projects.length), label: 'proyectos' },
  { value: '2021', label: 'desde' },
] as const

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
      {/* Fondo en movimiento: granos de café flotando (el vapor sale de la taza) */}
      <HeroCoffee />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <Reveal className="flex flex-col gap-7">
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
              href={`mailto:${site.email}`}
              aria-label={`Contáctanos en ${site.email}`}
              title={site.email}
              className={buttonVariants({ variant: 'primary', size: 'lg', shape: 'pill' })}
            >
              <Icon name="mail" size={20} />
              Contáctanos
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
        </Reveal>

        <Reveal delay={0.08} className="mb-8 pt-24 lg:mb-0 lg:pt-28">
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

            {/* Cifras flotando sobre la foto */}
            <dl className="bg-bg-raised border-border absolute -bottom-8 left-1/2 z-10 flex -translate-x-1/2 divide-x divide-[var(--border)] rounded-xl border py-3 shadow-lg lg:-left-12 lg:translate-x-0">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse items-center px-4 sm:px-5">
                  <dt className="caption text-ink-muted">{stat.label}</dt>
                  <dd className="text-accent-ink text-2xl leading-8 font-bold tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
