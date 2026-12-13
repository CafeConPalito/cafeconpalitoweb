import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Img } from '@/components/Img'
import { ImageCarousel } from '@/components/ImageCarousel'
import { Icon } from '@/lib/icons'
import { cn } from '@/lib/utils'
import type { Project } from '@/data/types'

type Props = {
  project: Project
  /** Alterna el lado de la imagen en escritorio. */
  flipped?: boolean
}

/**
 * Tarjeta de proyecto. Fusiona `project()` y `project_mobile()` de
 * `components/project.py`, que eran el mismo contenido escrito dos veces.
 */
export function ProjectCard({ project, flipped = false }: Props) {
  return (
    // Toda la tarjeta enlaza al repositorio: el enlace del título se estira con
    // ::after sobre la tarjeta (sigue funcionando Cmd/Ctrl+clic).
    <article className="lift-card bg-bg-100 border-border grid rounded-2xl border shadow-xs gap-6 p-4 sm:p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
      {project.images && project.images.length > 0 ? (
        // relative z-10: los puntos del carrusel quedan por encima del enlace estirado de la tarjeta
        <ImageCarousel
          images={project.images}
          alt={project.name}
          className={cn('relative z-10', flipped && 'lg:order-2')}
          frameClassName="aspect-video"
        />
      ) : (
        <Img
          src={project.image}
          alt={project.name}
          width={1600}
          height={900}
          loading="lazy"
          className="zoom-media"
          frameClassName={cn('border-border aspect-video rounded-md border', flipped && 'lg:order-2')}
        />
      )}

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[28px] leading-9 font-bold break-words">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
            >
              {project.name}
              <span className="sr-only"> (repositorio en GitHub)</span>
            </a>
          </h3>
          {/* Indicador visual del destino; el enlace real es el título */}
          <span
            aria-hidden
            className={buttonVariants({ variant: 'secondary', size: 'icon', shape: 'pill', className: 'pointer-events-none' })}
          >
            <Icon name="github" size={20} />
          </span>
        </div>

        <p className="text-ink-muted leading-relaxed">{project.description}</p>

        <div className="flex flex-col gap-4">
          <TagGroup
            title="Lecciones aprendidas"
            items={project.lessons}
            // bg-200 y no bg-300: en hover la tarjeta pasa a bg-raised y se fundirían
            badgeClassName="border-border bg-bg-200"
          />
          <TagGroup
            title="Tecnologías aprendidas"
            items={project.techs}
            badgeClassName="border-border-strong text-ink bg-transparent"
          />
        </div>
      </div>
    </article>
  )
}

function TagGroup({
  title,
  items,
  badgeClassName,
}: {
  title: string
  items: string[]
  badgeClassName?: string
}) {
  if (items.length === 0) return null

  return (
    <div className="flex flex-col gap-2">
      <h4 className="caption text-ink-muted">{title}</h4>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <Badge variant="secondary" className={cn('h-auto py-1 text-sm font-normal', badgeClassName)}>
              {item}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
