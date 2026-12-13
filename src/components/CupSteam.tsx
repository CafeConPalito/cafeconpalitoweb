import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Vapor que sale de la taza de la portada.
 *
 * Es una pequeña simulación de partículas, que es como se comporta el humo
 * de verdad: cada «emisor» suelta partículas desde el borde de la taza y una
 * corriente de aire que cambia con la altura y el tiempo las arrastra. Como
 * cada partícula sintió la corriente de un momento distinto, al unirlas en
 * orden de salida la hebra se enrosca sola (una «línea de traza»).
 *
 * Dos capas de color plano (el sistema no admite degradados); la suavidad la
 * da un desenfoque CSS sobre cada lienzo:
 * - Cuerpo: cada partícula es una bocanada redonda que crece y se apaga,
 *   muy desenfocada.
 * - Hebras: la línea que une las partículas de cada emisor, casi nítida.
 *
 * Sale de muchos puntos repartidos por el borde (`EMITTER_COUNT`), que se
 * encienden y se apagan al azar, cada uno a su ritmo: el vapor nunca sale dos
 * veces igual. Al apagarse, un punto puede reaparecer en otro sitio del borde.
 * La intensidad viaja con cada partícula, así que lo que ya salió sigue
 * subiendo y se desvanece solo, sin parpadeos.
 *
 * Va dentro del contenedor de la foto, así que sigue al parallax. Hay una
 * brisa lenta y, con ratón, el vapor se aparta del cursor.
 * Se detiene fuera de pantalla y con la pestaña oculta. Con «reducir
 * movimiento» se simula unos segundos y se pinta ese fotograma, quieto.
 */

const CREAM = '244, 239, 228'

/** Altura de la cabecera fija más un margen: el vapor se deshace antes. */
const HEADER_CLEARANCE = 40

/** La taza ocupa el tramo central del lienzo (el lienzo mide 1,5 veces la taza). */
const CUP_FROM = 1 / 6
const CUP_SPAN = 2 / 3

/** Segundos que vive una partícula y partículas por segundo de cada emisor. */
const LIFE = 3.4
const RATE = 22

/** Puntos de salida del vapor a lo largo del borde de la taza. */
const EMITTER_COUNT = 12

/** Tramo del borde por el que sale vapor (deja libres los extremos curvos). */
const RIM_FROM = 0.14
const RIM_TO = 0.86

type Emitter = {
  /** Posición en el ancho de la taza, 0..1. */
  at: number
  phase: number
  /** Intensidad actual (0 = apagado) y hacia la que va. */
  level: number
  target: number
  /** Segundos hasta el próximo cambio de estado. */
  timer: number
}

const random = (min: number, max: number) => min + Math.random() * (max - min)

function makeEmitter(): Emitter {
  // Arranca la mitad encendidos, con el temporizador desfasado
  const on = Math.random() < 0.5
  const level = on ? random(0.45, 1) : 0
  return {
    at: random(RIM_FROM, RIM_TO),
    phase: random(0, Math.PI * 2),
    level,
    target: level,
    timer: random(0.5, 3.5),
  }
}

type Particle = { x: number; y: number; age: number; seed: number; strength: number }

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

export function CupSteam() {
  const boxRef = useRef<HTMLDivElement>(null)
  const softRef = useRef<HTMLCanvasElement>(null)
  const fineRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const box = boxRef.current
    const soft = softRef.current?.getContext('2d')
    const fine = fineRef.current?.getContext('2d')
    if (!box || !soft || !fine) return

    let width = 0
    let height = 0
    let frame = 0
    let running = false
    let inView = true
    let last = performance.now()

    // Tiempo de simulación (s) y partículas de cada emisor, de la más vieja a la más nueva
    let t = 0
    const emitters: Emitter[] = Array.from({ length: EMITTER_COUNT }, makeEmitter)
    const streams: Particle[][] = emitters.map(() => [])
    const debt = emitters.map(() => 0)

    // Brisa: la base se mueve sola y el cursor la empuja
    let wind = 0
    let pointerWind = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = box.clientWidth
      height = box.clientHeight
      for (const ctx of [soft, fine]) {
        ctx.canvas.width = Math.round(width * dpr)
        ctx.canvas.height = Math.round(height * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
    }

    /** Corriente horizontal en (altura sobre la taza, instante): ondas que suben y se ensanchan. */
    const flow = (rise: number, x: number, phase: number) => {
      const spread = 0.35 + rise / 90
      return (
        (Math.sin(rise * 0.03 - t * 1.25 + phase) * 16 +
          Math.sin(rise * 0.071 + t * 0.8 + x * 0.015 + phase * 1.9) * 9 +
          Math.sin(t * 0.33 + phase * 0.6) * 7) *
        spread
      )
    }

    const step = (dt: number) => {
      t += dt
      const target = Math.sin(t * 0.17) * 0.3 + pointerWind
      wind += (target - wind) * Math.min(1, dt * 1.8)

      const base = height - 2
      emitters.forEach((emitter, i) => {
        const stream = streams[i]

        // Encendido y apagado al azar. Encendido dura algo menos que apagado,
        // para que haya siempre unos pocos puntos activos y vayan rotando.
        emitter.timer -= dt
        if (emitter.timer <= 0) {
          const turningOn = emitter.target === 0 ? Math.random() < 0.7 : Math.random() < 0.25
          emitter.target = turningOn ? random(0.45, 1) : 0
          emitter.timer = turningOn ? random(1.2, 3.2) : random(1.5, 4.5)
        }
        // Sube y baja suave: el vapor aparece y se corta poco a poco
        emitter.level += (emitter.target - emitter.level) * Math.min(1, dt * 2.2)
        // Apagado del todo y sin rastro: puede reaparecer en otro punto del borde
        if (emitter.target === 0 && emitter.level < 0.02 && stream.length === 0) {
          emitter.at = random(RIM_FROM, RIM_TO)
        }

        // Nacen partículas al ritmo del emisor, con su intensidad de ese momento
        debt[i] += RATE * dt
        while (debt[i] >= 1) {
          debt[i] -= 1
          if (emitter.level < 0.03) {
            // Apagado: no nace nada, y el hueco corta la hebra
            if (stream.length) stream[stream.length - 1].strength = 0
            continue
          }
          stream.push({
            x: width * (CUP_FROM + CUP_SPAN * emitter.at) + Math.sin(t * 2.3 + emitter.phase) * 1.5,
            y: base,
            age: 0,
            seed: Math.random(),
            strength: emitter.level,
          })
        }

        for (const particle of stream) {
          particle.age += dt / LIFE
          const rise = base - particle.y
          // Sube rápido al salir y se frena al enfriarse
          const vy = 58 * (1 - particle.age * 0.55)
          const vx = flow(rise, particle.x, emitter.phase) * 0.9 + wind * 70 * particle.age ** 1.2
          particle.y -= vy * dt
          particle.x += vx * dt
        }

        // Fuera las viejas (están al principio) y las que pasan la cabecera
        while (stream.length && stream[0].age >= 1) stream.shift()
      })
    }

    const render = () => {
      soft.clearRect(0, 0, width, height)
      fine.clearRect(0, 0, width, height)

      const top = box.getBoundingClientRect().top
      const ceiling = Math.max(0, HEADER_CLEARANCE - top)
      const cupWidth = width * CUP_SPAN
      fine.lineCap = 'round'

      streams.forEach((stream) => {
        for (let k = 0; k < stream.length; k++) {
          const particle = stream[k]
          const fadeTop = smoothstep(ceiling, ceiling + 50, particle.y)
          const life = smoothstep(0, 0.08, particle.age) * (1 - particle.age) ** 1.5 * fadeTop * particle.strength
          if (life < 0.004) continue

          // Cuerpo: una bocanada que crece al subir (una de cada dos, basta)
          if (k % 2 === 0) {
            const radius = cupWidth * (0.02 + particle.age * 0.13) * (0.8 + particle.seed * 0.4)
            soft.fillStyle = `rgba(${CREAM}, ${(life * 0.075).toFixed(3)})`
            soft.beginPath()
            soft.arc(particle.x, particle.y, radius, 0, Math.PI * 2)
            soft.fill()
          }

          // Hebra: tramo hasta la partícula siguiente del mismo emisor
          // (una partícula con fuerza 0 marca un corte: el emisor se apagó)
          const next = stream[k + 1]
          if (next && next.strength > 0) {
            fine.strokeStyle = `rgba(${CREAM}, ${(life * 0.5).toFixed(3)})`
            fine.lineWidth = 2.2 - particle.age * 1.5
            fine.beginPath()
            fine.moveTo(particle.x, particle.y)
            fine.lineTo(next.x, next.y)
            fine.stroke()
          }
        }
      })
    }

    const loop = (time: number) => {
      // dt acotado: tras una pausa la simulación no da un salto
      const dt = Math.min((time - last) / 1000, 1 / 30)
      last = time
      step(dt)
      render()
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

    // El cursor aparta el vapor: cuanto más cerca de la taza, más empuja
    const onPointer = (event: PointerEvent) => {
      const rect = box.getBoundingClientRect()
      const dx = rect.left + rect.width / 2 - event.clientX
      const dy = rect.bottom - rect.height * 0.4 - event.clientY
      const strength = Math.exp(-Math.hypot(dx, dy) / 260)
      pointerWind = Math.max(-1, Math.min(1, (Math.sign(dx) || 1) * strength * 1.4))
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (finePointer && !reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true })

    resize()
    // Precalienta: el vapor ya está subiendo al cargar (y es el fotograma quieto
    // si se pide menos movimiento)
    for (let i = 0; i < LIFE * 30; i++) step(1 / 30)
    render()

    const resizeObserver = new ResizeObserver(() => {
      const previous = width
      resize()
      // Si cambia el ancho, las partículas se recolocan con la taza
      if (previous && previous !== width) {
        const scale = width / previous
        for (const stream of streams) for (const particle of stream) particle.x *= scale
      }
      if (!running) render()
    })
    resizeObserver.observe(box)

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) play()
      else pause()
    })
    intersection.observe(box)

    const onVisibility = () => (document.hidden ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)

    play()

    return () => {
      pause()
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [reducedMotion])

  return (
    // Más ancho que la taza (150 %) para que la brisa pueda tumbar el vapor;
    // la base entra unos píxeles en la foto para que salga «del borde».
    <div
      ref={boxRef}
      aria-hidden
      className="pointer-events-none absolute bottom-[calc(100%-8px)] left-[-25%] h-[min(300px,34vh)] w-[150%]"
    >
      <canvas ref={softRef} className="absolute inset-0 h-full w-full blur-[10px]" />
      <canvas ref={fineRef} className="absolute inset-0 h-full w-full blur-[0.7px]" />
    </div>
  )
}
