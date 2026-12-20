import { cn } from '@/lib/utils'

type Props = {
  kicker?: string
  /** Número de sección en la home («01», «02»...), delante del overline. */
  number?: number
  title: string
  /** Entradilla opcional bajo el titular. */
  lead?: string
  /** Centra el bloque; por defecto va alineado a la izquierda. */
  centered?: boolean
  /** `title` (28 px): secciones de una página de lectura, por debajo del h1. */
  size?: 'section' | 'title'
  /** `1`: el titular es el de la página (páginas propias como Agradecimientos). */
  level?: 1 | 2
  className?: string
}

/**
 * Overline + titular (`h2` del sistema) + subrayado mostaza.
 * El subrayado es uno de los pocos usos permitidos del acento.
 */
export function SectionHeading({ kicker, number, title, lead, centered = false, size = 'section', level = 2, className }: Props) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <div className={cn('flex flex-col gap-3', centered && 'items-center text-center', className)}>
      {kicker ? (
        <span className="caption text-ink-muted flex items-center gap-3">
          {number ? (
            <>
              <span className="text-accent-ink tabular-nums">{String(number).padStart(2, '0')}</span>
              <span aria-hidden className="bg-border-strong h-px w-6" />
            </>
          ) : null}
          {kicker}
        </span>
      ) : null}
      {/* Escala amplia: el titular de sección manda sobre el texto (que va en 300) */}
      <Heading
        className={
          size === 'title'
            ? 'text-2xl leading-8 font-bold sm:text-[28px] sm:leading-9'
            : 'text-[32px] leading-10 font-bold tracking-[-0.5px] sm:text-[48px] sm:leading-[56px]'
        }
      >
        {title}
      </Heading>
      {lead ? <p className="text-ink-muted max-w-2xl text-lg leading-relaxed font-light">{lead}</p> : null}
      <span aria-hidden className="bg-accent h-1 w-12 rounded-full" />
    </div>
  )
}
