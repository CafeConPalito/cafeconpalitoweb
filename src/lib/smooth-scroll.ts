import type { MouseEvent } from 'react'

/**
 * Desplazamiento suave a una sección, con curva propia.
 *
 * El `scroll-behavior: smooth` del navegador no deja elegir ni la duración ni
 * la curva, y en saltos largos se siente brusco. Aquí la duración crece con la
 * distancia (con tope) y la curva acelera y frena suave.
 *
 * - Interrumpible: rueda, toque o tecla cancelan la animación en el acto.
 * - Respeta «reducir movimiento»: salta sin animar.
 * - Al terminar mueve el foco a la sección (sin volver a desplazar), para que
 *   el teclado y los lectores de pantalla sigan donde está la vista.
 * - Actualiza el hash con `replaceState`, conservando el estado del router.
 */

/** Acelera y frena: arranque suave, llegada aún más suave. */
const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)

const INTERRUPT_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const

let frame = 0
let cancelCurrent: (() => void) | null = null

type Options = {
  /** Se llama al acabar o al interrumpirse. */
  onDone?: () => void
}

export function scrollToSection(id: string, { onDone }: Options = {}) {
  const target = document.getElementById(id)
  if (!target) return

  cancelCurrent?.()

  // Una sola lectura de layout, antes de empezar a escribir scrollTop
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const start = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  const end = Math.min(Math.max(target.getBoundingClientRect().top + start - margin, 0), max)
  const distance = end - start

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    INTERRUPT_EVENTS.forEach((type) => window.removeEventListener(type, interrupt))
    cancelCurrent = null
  }

  // El usuario toma el control: se para donde esté, sin mover el foco
  const interrupt = () => {
    stop()
    onDone?.()
  }

  const finish = () => {
    stop()
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    onDone?.()
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || Math.abs(distance) < 2) {
    window.scrollTo({ top: end, behavior: 'instant' })
    finish()
    return
  }

  // 450 ms para saltos cortos, hasta 1,1 s para cruzar la página entera
  const duration = Math.min(450 + Math.abs(distance) * 0.18, 1100)
  const startTime = performance.now()

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    // 'instant': si no, el `scroll-behavior: smooth` del CSS animaría cada paso
    window.scrollTo({ top: start + distance * easeInOutQuart(progress), behavior: 'instant' })
    if (progress < 1) frame = requestAnimationFrame(step)
    else finish()
  }

  INTERRUPT_EVENTS.forEach((type) => window.addEventListener(type, interrupt, { passive: true }))
  cancelCurrent = interrupt
  frame = requestAnimationFrame(step)
}

/** Clic con modificador o con otro botón: se deja al navegador (nueva pestaña, etc.). */
export function isPlainClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}
