import { useCallback, useState, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<'img'>, 'width' | 'height'> & {
  /** Dimensiones intrínsecas, obligatorias: reservan el hueco y evitan saltos (CLS). */
  width: number
  height: number
  /** Clases del contenedor, que es quien lleva el radio, el borde y el skeleton. */
  frameClassName?: string
}

/**
 * Imagen con la carga del sistema: mientras descarga se ve un skeleton con la
 * misma forma y, al terminar, la imagen entra con un fundido.
 *
 * El ref de callback cubre las imágenes que ya estaban en caché: esas pueden
 * estar `complete` antes de que llegue el evento `load`.
 */
export function Img({ frameClassName, className, onLoad, ...props }: Props) {
  const [loaded, setLoaded] = useState(false)

  const ref = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <div
      className={cn('skel overflow-hidden', frameClassName)}
      data-loaded={loaded ? '' : undefined}
    >
      <img
        ref={ref}
        decoding="async"
        {...props}
        onLoad={(event) => {
          setLoaded(true)
          onLoad?.(event)
        }}
        data-loaded={loaded ? '' : undefined}
        className={cn('fade-img block h-full w-full object-cover', className)}
      />
    </div>
  )
}
