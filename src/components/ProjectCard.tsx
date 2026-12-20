import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { people } from '@/data/people'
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

        <Description text={project.description} />

        <Team slugs={project.team} />

        <div className="flex flex-col gap-4">
          <TagGroup title="Tecnologías" items={project.techs} limit={MAX_TECHS} badgeClassName="border-border-strong text-ink bg-transparent" />

          {/* Las lecciones, plegadas: la tarjeta se lee de un vistazo y quien quiera, las abre.
              relative z-10: por encima del enlace estirado de la tarjeta */}
          {project.lessons.length > 0 ? (
            <details className="group/lessons relative z-10 self-start">
              <summary className="caption text-ink-muted hover:text-accent-ink flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm transition-colors duration-(--ccp-dur-1) [&::-webkit-details-marker]:hidden">
                <Icon name="lightbulb" size={14} />
                Qué aprendimos ({project.lessons.length})
                <ChevronRight aria-hidden className="size-4 transition-transform duration-(--ccp-dur-2) group-open/lessons:rotate-90" />
              </summary>
              <TagGroup
                items={project.lessons}
                // bg-200 y no bg-300: en hover la tarjeta pasa a bg-raised y se fundirían
                badgeClassName="border-border bg-bg-200"
              />
            </details>
          ) : null}
        </div>
      </div>
    </article>
  )
}

/**
 * Quién hizo el proyecto, con su foto. Quien tiene CV se enlaza a él: así se
 * llega del trabajo a la persona. relative z-10: por encima del enlace
 * estirado de la tarjeta.
 */
function Team({ slugs }: { slugs: string[] }) {
  const members = slugs
    .map((slug) => people.find((person) => person.slug === slug))
    .filter((person) => person !== undefined)
  if (members.length === 0) return null

  return (
    <div className="flex flex-col gap-2">
      <h4 className="caption text-ink-muted">Hecho por</h4>
      <ul className="relative z-10 flex flex-wrap gap-2">
        {members.map((person) => {
          const content = (
            <>
              <Img
                src={person.avatar}
                alt=""
                width={598}
                height={795}
                loading="lazy"
                frameClassName="size-7 shrink-0 rounded-full"
                className="object-top"
              />
              {person.shortName}
            </>
          )
          return (
            <li key={person.slug}>
              {person.hasPage ? (
                <Link
                  to={`/${person.slug}`}
                  aria-label={`${person.shortName}, ver su CV`}
                  className="border-border hover:border-accent-ink hover:text-accent-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm font-medium transition-colors duration-(--ccp-dur-1) sm:min-h-9"
                >
                  {content}
                </Link>
              ) : (
                <span className="text-ink-muted flex min-h-11 items-center gap-2 py-1 pr-3 pl-1 text-sm sm:min-h-9">
                  {content}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Tecnologías visibles por tarjeta; el resto se resume en «+N». */
const MAX_TECHS = 6

function TagGroup({
  title,
  items,
  limit,
  badgeClassName,
}: {
  title?: string
  items: string[]
  limit?: number
  badgeClassName?: string
}) {
  if (items.length === 0) return null

  const shown = limit ? items.slice(0, limit) : items
  const rest = items.slice(shown.length)

  return (
    <div className="flex flex-col gap-2">
      {title ? <h4 className="caption text-ink-muted">{title}</h4> : null}
      <ul className="flex flex-wrap gap-2">
        {shown.map((item) => (
          <li key={item}>
            <Badge variant="secondary" className={cn('h-auto py-1 text-sm font-normal', badgeClassName)}>
              {item}
            </Badge>
          </li>
        ))}
        {rest.length > 0 ? (
          <li>
            <Badge variant="secondary" title={rest.join(', ')} className={cn('h-auto py-1 text-sm font-normal', badgeClassName)}>
              +{rest.length}
              <span className="sr-only">: {rest.join(', ')}</span>
            </Badge>
          </li>
        ) : null}
      </ul>
    </div>
  )
}

/** Por encima de esto, la descripción se recorta a 3 líneas con «Leer más». */
const LONG_DESCRIPTION = 200

/**
 * Descripción del proyecto. Las largas se recortan: seis tarjetas enteras
 * hacían la sección eterna en móvil. relative z-10: el botón queda por encima
 * del enlace estirado de la tarjeta.
 */
function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const long = text.length > LONG_DESCRIPTION

  return (
    <div className="flex flex-col items-start gap-1">
      <p className={cn('text-ink-muted leading-relaxed', long && !open && 'line-clamp-3')}>{text}</p>
      {long ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="text-accent-ink relative z-10 -my-2 min-h-11 rounded-sm text-sm font-medium underline-offset-4 hover:underline"
        >
          {open ? 'Leer menos' : 'Leer más'}
        </button>
      ) : null}
    </div>
  )
}
