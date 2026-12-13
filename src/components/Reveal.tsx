import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Retardo en segundos, para escalonar varios hermanos. */
  delay?: number
  className?: string
}

/** Entrada del sistema: fundido + subida de 10 px, 320 ms, curva `--ccp-ease`. */
const TRANSITION = { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] } as const

/**
 * Aparición al entrar en pantalla. Se desactiva si el sistema pide menos movimiento.
 *
 * Usa `m` en lugar de `motion`: las funciones se cargan una sola vez desde el
 * `LazyMotion` de `main.tsx`, lo que deja fuera del bundle el motor de
 * animaciones de layout, que aquí no se usa.
 */
export function Reveal({ children, delay = 0, className }: Props) {
  const reduced = useReducedMotion()

  if (reduced) return <div className={className}>{children}</div>

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      // amount 0 + margen: se dispara en cuanto el bloque asoma por abajo. Con
      // amount 0.15, un bloque alto no aparecía hasta llevar media pantalla
      // dentro y al bajar rápido se veían pantallas vacías.
      viewport={{ once: true, amount: 0, margin: '0px 0px -6% 0px' }}
      transition={{ ...TRANSITION, delay }}
    >
      {children}
    </m.div>
  )
}
