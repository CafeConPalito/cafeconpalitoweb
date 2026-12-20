import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const INTERVAL_MS = 4500

/**
 * Carrusel de imágenes que pasa solo, con fundido entre una y otra.
 *
 * Las imágenes se apilan en el mismo marco y solo cambia la opacidad, así que
 * el hueco no salta. Se detiene con el ratón encima, con el foco dentro, fuera
 * de pantalla, con la pestaña oculta y con «reducir movimiento»: en ese caso
 * solo cambia con los puntos. Las imágenes se ven enteras (`object-contain`)
 * sobre navy, porque pueden no tener la proporción del marco.
 */
export function ImageCarousel({
  images,
  alt,
  className,
  frameClassName = 'aspect-[1600/805]',
}: {
  images: string[]
  alt: string
  className?: string
  /** Clases del marco: la proporción y, si hace falta, el radio. */
  frameClassName?: string
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const reducedMotion = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = frameRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const autoplay = !reducedMotion && !paused && inView && images.length > 1

  useEffect(() => {
    if (!autoplay) return
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % images.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [autoplay, images.length])

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={alt}
      className={cn('flex flex-col gap-3', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={frameRef}
        className={cn('border-border bg-navy relative overflow-hidden rounded-md border', frameClassName)}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt}, imagen ${i + 1} de ${images.length}`}
            aria-hidden={i !== index}
            loading="lazy"
            decoding="async"
            className={cn(
              'absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ease-out motion-reduce:transition-none',
              i === index ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>

      {images.length > 1 ? (
        <div className="flex justify-center">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver imagen ${i + 1} de ${images.length}`}
              aria-current={i === index ? 'true' : undefined}
              // 44 px de área táctil aunque el punto se vea de 6
              className="group flex h-11 min-w-11 items-center justify-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none',
                  i === index ? 'bg-mustard w-6' : 'bg-ink-muted/40 group-hover:bg-ink-muted w-1.5',
                )}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
