import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * Granos de café que flotan despacio hacia arriba por la portada, girando un
 * poco, en navy cercano al fondo; uno de cada seis en mostaza, que sigue
 * siendo acento. El vapor de la taza va aparte, en `CupSteam`.
 *
 * Color plano, sin degradados. Canvas 2D, DPR limitado a 2, se para fuera de
 * pantalla y con la pestaña oculta. Con «reducir movimiento», fotograma quieto.
 */

type Bean = {
  x: number
  y: number
  size: number
  angle: number
  spin: number
  rise: number
  sway: number
  phase: number
  accent: boolean
}

/** Colores del sistema, en RGB para poder variar la opacidad. */
const BEAN = '36, 60, 104' // --bg-300
const BEAN_EDGE = '46, 69, 112' // --border
const MUSTARD = '227, 168, 43'
const BG = '20, 37, 69' // --bg-100, para la raja del grano

function makeBeans(count: number, width: number, height: number): Bean[] {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 9 + Math.random() * 13,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.25,
    rise: 6 + Math.random() * 10,
    sway: 6 + Math.random() * 12,
    phase: Math.random() * Math.PI * 2,
    // Uno de cada seis, en mostaza
    accent: i % 6 === 0,
  }))
}

function drawBean(ctx: CanvasRenderingContext2D, bean: Bean, x: number, y: number) {
  const w = bean.size * 0.62
  const h = bean.size
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(bean.angle)

  ctx.beginPath()
  ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2)
  if (bean.accent) {
    ctx.strokeStyle = `rgba(${MUSTARD}, 0.55)`
    ctx.lineWidth = 1.5
    ctx.stroke()
  } else {
    ctx.fillStyle = `rgba(${BEAN}, 0.9)`
    ctx.fill()
    ctx.strokeStyle = `rgba(${BEAN_EDGE}, 1)`
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // La raja del grano: una S a lo largo
  ctx.beginPath()
  ctx.moveTo(0, -h * 0.82)
  ctx.bezierCurveTo(w * 0.55, -h * 0.3, -w * 0.55, h * 0.3, 0, h * 0.82)
  ctx.strokeStyle = bean.accent ? `rgba(${MUSTARD}, 0.55)` : `rgba(${BG}, 0.9)`
  ctx.lineWidth = Math.max(1.2, bean.size * 0.12)
  ctx.lineCap = 'round'
  ctx.stroke()

  ctx.restore()
}

export function HeroCoffee({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let beans: Bean[] = []
    let frame = 0
    let running = false
    let inView = true
    let last = performance.now()
    const start = last

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      beans = makeBeans(width < 640 ? 10 : 18, width, height)
    }

    const draw = (time: number, dt: number) => {
      const t = (time - start) / 1000
      ctx.clearRect(0, 0, width, height)

      for (const bean of beans) {
        bean.y -= bean.rise * dt
        bean.angle += bean.spin * dt
        // Al salir por arriba vuelve a entrar por abajo, en otra columna
        if (bean.y < -40) {
          bean.y = height + 40
          bean.x = Math.random() * width
        }
        const x = bean.x + Math.sin(t * 0.5 + bean.phase) * bean.sway
        drawBean(ctx, bean, x, bean.y)
      }

    }

    const loop = (time: number) => {
      // dt acotado: tras una pausa los granos no dan un salto
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      draw(time, dt)
      frame = requestAnimationFrame(loop)
    }

    const play = () => {
      if (running || reducedMotion || !inView || document.hidden) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    resize()
    // Fotograma inicial (y el único si se pide menos movimiento)
    draw(performance.now(), 0)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (!running) draw(performance.now(), 0)
    })
    resizeObserver.observe(canvas)

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) play()
      else pause()
    })
    intersection.observe(canvas)

    const onVisibility = () => (document.hidden ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)

    play()

    return () => {
      pause()
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10 h-full w-full', className)}
    />
  )
}
