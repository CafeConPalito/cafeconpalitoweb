import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * Fondo con profundidad, sin degradados (el sistema no los admite):
 *
 * 1. Formas grandes con el motivo de la taza (recta arriba, semicírculo abajo)
 *    y palitos, en tonos navy muy cercanos al fondo. Se mueven con el scroll a
 *    velocidades distintas: las lejanas, poco; las cercanas, más. Ese desfase es
 *    lo que da sensación de capas.
 * 2. Una rejilla de puntos tras la portada.
 * 3. Un grano muy fino en todo el fondo, fijo, que quita el aspecto de color plano.
 *
 * Todo es decorativo (aria-hidden), no recibe clics y solo anima transform.
 * Con «reducir movimiento» las formas se quedan quietas.
 */

type Shape = {
  /** Posición y tamaño, como clases de Tailwind. */
  className: string
  /** Desplazamiento por píxel de scroll: negativo sube más rápido que la página. */
  speed: number
  kind: 'cup-outline' | 'cup' | 'stick' | 'dots'
}

/** Posiciones en % de la altura de la página, para que valgan en la home y en los CV. */
const SHAPES: Shape[] = [
  // Portada
  { kind: 'dots', className: 'top-28 left-[-2rem] h-64 w-80 sm:left-[2%]', speed: 0.08 },
  { kind: 'cup-outline', className: 'top-[-8rem] right-[-14rem] h-[46rem] w-[38rem]', speed: 0.18 },
  // Equipo
  { kind: 'cup', className: 'top-[16%] left-[-12rem] h-[30rem] w-[24rem]', speed: -0.06 },
  { kind: 'stick', className: 'top-[22%] right-[6%] h-[22rem] w-7', speed: -0.14 },
  { kind: 'cup-outline', className: 'top-[32%] left-[-18rem] h-[36rem] w-[30rem]', speed: 0.05 },
  { kind: 'dots', className: 'top-[40%] right-[3%] h-72 w-64', speed: -0.08 },
  // Proyectos y agradecimientos
  { kind: 'cup-outline', className: 'top-[48%] right-[-16rem] h-[40rem] w-[32rem]', speed: 0.1 },
  { kind: 'stick', className: 'top-[64%] left-[4%] h-[26rem] w-8', speed: -0.1 },
  { kind: 'cup', className: 'top-[78%] right-[-8rem] h-[26rem] w-[21rem]', speed: -0.05 },
  { kind: 'dots', className: 'top-[84%] left-[2%] h-64 w-72', speed: -0.04 },
  { kind: 'cup-outline', className: 'top-[90%] left-[-14rem] h-[34rem] w-[28rem]', speed: 0.06 },
]

/** Puntos de 1,5 px cada 22 px, en el color de borde. SVG y no gradiente. */
const DOTS_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Ccircle cx='2' cy='2' r='1.6' fill='%23415d92'/%3E%3C/svg%3E\")"

/** Ruido fractal teñido de blanco roto; se repite en losetas de 160 px. */
const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .96 0 0 0 0 .94 0 0 0 0 .89 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const SHAPE_STYLES: Record<Shape['kind'], string> = {
  // Trazo grueso y plano, como el del logotipo
  'cup-outline': 'rounded-b-[50%] border-[28px] border-bg-300/55',
  cup: 'rounded-b-[50%] bg-bg-200',
  stick: 'rotate-[24deg] rounded-sm bg-bg-300/60',
  dots: '',
}

export function Backdrop() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SHAPES.map((shape, i) => (
        <ParallaxShape key={i} shape={shape} scrollY={scrollY} still={Boolean(reduced)} />
      ))}

      {/* Grano fijo sobre todo el fondo, por debajo del contenido */}
      <div
        className="fixed inset-0 opacity-[0.06]"
        style={{ backgroundImage: GRAIN_SVG, backgroundSize: '160px 160px' }}
      />
    </div>
  )
}

function ParallaxShape({ shape, scrollY, still }: { shape: Shape; scrollY: MotionValue<number>; still: boolean }) {
  const y = useTransform(scrollY, (v) => (still ? 0 : v * shape.speed))

  return (
    <m.div style={{ y }} className={cn('absolute will-change-transform', shape.className)}>
      <div
        className={cn('h-full w-full', SHAPE_STYLES[shape.kind])}
        style={shape.kind === 'dots' ? { backgroundImage: DOTS_SVG } : undefined}
      />
    </m.div>
  )
}
