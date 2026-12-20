import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Img } from '@/components/Img'
import { ImageCarousel } from '@/components/ImageCarousel'
import { Icon } from '@/lib/icons'
import { TechIcon } from '@/lib/tech-icons'
import { SectionHeading } from '@/components/SectionHeading'
import { people } from '@/data/people'
import type { InfoItem } from '@/data/types'

type Props = {
  title: string
  items: InfoItem[]
  /** Texto del enlace a la web de la entidad («Web de la empresa», «Web del centro»...). */
  siteLabel?: string
  /** Se ven las N primeras tarjetas; el resto, plegado. */
  visible?: number
  /** Lo que acabó antes de este año se pliega en «{title} anterior». */
  foldBefore?: number
  /** Qué se pliega, para la etiqueta «Ver {foldLabel} (N)»; por defecto, según el motivo. */
  foldLabel?: string
  /** Ancla de la sección, para el índice del CV. */
  id?: string
}

/**
 * Línea de tiempo vertical con el icono como nodo.
 * Origen: `components/people/info_detail.py`, que apilaba todo en un `rx.flex`.
 *
 * Las entradas seguidas de la misma entidad (dos puestos en la misma empresa)
 * se juntan en una tarjeta: así se ve la progresión y no parecen dos empleos.
 * Lo antiguo o lo que pasa de cierto número se pliega: un CV se escanea.
 */
export function Timeline({ title, items, siteLabel = 'Web', visible, foldBefore, foldLabel, id }: Props) {
  const groups = groupByEntity(items)
  const split =
    foldBefore !== undefined
      ? groups.findIndex((group) => endYear(group[0].date) < foldBefore)
      : visible !== undefined && groups.length > visible
        ? visible
        : -1
  // Plegar un solo elemento no ahorra nada: la barra ocupa casi lo mismo
  const fold = split !== -1 && groups.length - split >= 2
  const shown = fold ? groups.slice(0, split) : groups
  const folded = fold ? groups.slice(split) : []
  // Un solo patrón: «Ver … (N)»
  const label = `Ver ${foldLabel ?? (foldBefore !== undefined ? `${title.toLowerCase()} anterior a ${foldBefore}` : 'más')}`

  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-8">
      <SectionHeading title={title} size="title" />

      <TimelineList groups={shown} siteLabel={siteLabel} />

      {folded.length > 0 ? (
        <details className="group/fold">
          <summary className="surface hover:border-border-strong flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md px-5 py-3 font-medium transition-colors duration-(--ccp-dur-1) [&::-webkit-details-marker]:hidden">
            <span>
              <span className="group-open/fold:hidden">{label}</span>
              <span className="hidden group-open/fold:inline">Ocultar</span>{' '}
              <span className="text-ink-muted font-normal">({folded.length})</span>
            </span>
            <ChevronRight
              aria-hidden
              className="text-ink-muted size-5 shrink-0 transition-transform duration-(--ccp-dur-2) group-open/fold:rotate-90"
            />
          </summary>
          <div className="pt-6">
            <TimelineList groups={folded} siteLabel={siteLabel} />
          </div>
        </details>
      ) : null}
    </section>
  )
}

/** Año en que acabó: el último año de la fecha, o el actual si sigue («Actualidad») o no tiene fecha. */
function endYear(date?: string) {
  if (!date || /actualidad/i.test(date)) return Number.POSITIVE_INFINITY
  const years = date.match(/\d{4}/g)
  return years ? Number(years.at(-1)) : Number.POSITIVE_INFINITY
}

function TimelineList({ groups, siteLabel }: { groups: InfoItem[][]; siteLabel: string }) {
  return (
    // En móvil, sin raíl ni nodos: cada píxel de ancho es texto
    <ol className="border-border relative flex flex-col gap-6 sm:ml-2 sm:border-l-2 sm:pl-8">
      {groups.map((group) => (
        <li key={`${group[0].title}-${group[0].subtitle}`} className="relative">
          {/* Nodo sobre la línea */}
          <span
            aria-hidden
            className="border-border bg-bg-300 text-ink absolute top-5 hidden size-11 -translate-x-1/2 items-center justify-center rounded-full border sm:-left-[calc(2rem+1px)] sm:flex"
          >
            <Icon name={group[0].icon} size={18} />
          </span>

          {/* Sin fundido por tarjeta: es una página de lectura y se recorre deprisa */}
          <TimelineCard entries={group} siteLabel={siteLabel} />
        </li>
      ))}
    </ol>
  )
}

/** Junta entradas consecutivas con el mismo título (la misma empresa o centro). */
function groupByEntity(items: InfoItem[]) {
  const groups: InfoItem[][] = []
  for (const item of items) {
    const last = groups.at(-1)
    if (last && last[0].title === item.title) last.push(item)
    else groups.push([item])
  }
  return groups
}

function TimelineCard({ entries, siteLabel }: { entries: InfoItem[]; siteLabel: string }) {
  const [first] = entries
  const single = entries.length === 1
  const withSite = entries.find((entry) => entry.certificate)

  return (
    <article className="surface flex min-w-0 flex-col gap-4 rounded-md p-5 sm:ml-8 sm:p-6">
      {single ? (
        <Entry item={first} heading />
      ) : (
        <>
          <h3 className="text-xl leading-7 font-medium break-words">{first.title}</h3>
          <ol className="border-border flex flex-col gap-4">
            {entries.map((entry, i) => (
              <li key={entry.subtitle} className={i > 0 ? 'border-border border-t pt-4' : undefined}>
                <Entry item={entry} />
              </li>
            ))}
          </ol>
        </>
      )}

      {withSite?.certificate ? (
        <div className="flex flex-wrap gap-2">
          <LinkButton icon="globe" href={withSite.certificate} label={withSite.siteLabel ?? siteLabel} />
        </div>
      ) : null}
    </article>
  )
}

/** Un puesto, curso o proyecto. Con `heading` lleva el título de la entidad como h3. */
function Entry({ item, heading = false }: { item: InfoItem; heading?: boolean }) {
  const team = (item.team ?? [])
    .map((slug) => people.find((person) => person.slug === slug))
    .filter((person) => person !== undefined)

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-0.5">
          {heading ? (
            <>
              <h3 className="text-xl leading-7 font-medium break-words">{item.title}</h3>
              <p className="text-ink-muted text-sm font-medium">{item.subtitle}</p>
            </>
          ) : (
            <h4 className="text-base leading-6 font-medium">{item.subtitle}</h4>
          )}
        </div>
        {item.date ? (
          <Badge variant="secondary" className="w-fit shrink-0 font-normal tabular-nums">
            {item.date}
          </Badge>
        ) : null}
      </div>

      {item.description ? (
        <p className="text-ink-muted max-w-prose text-sm leading-relaxed">{item.description}</p>
      ) : null}

      {team.length > 0 ? (
        <p className="text-ink-muted text-sm">
          Con{' '}
          {team.map((person, i) => (
            <span key={person.slug}>
              {i > 0 ? (i === team.length - 1 ? ' y ' : ', ') : null}
              {person.hasPage ? (
                <Link
                  to={`/${person.slug}`}
                  className="text-accent-ink decoration-accent-ink/40 hover:decoration-accent-ink rounded-sm underline underline-offset-4"
                >
                  {person.shortName}
                </Link>
              ) : (
                person.shortName
              )}
            </span>
          ))}
        </p>
      ) : null}

      {item.technologies && item.technologies.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <li key={tech.name}>
              <Badge variant="secondary" translate="no" className="gap-1.5 font-normal">
                <TechIcon icon={tech.icon} />
                {tech.name}
              </Badge>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Las capturas, a petición: a ancho completo hacían de cada CV un segundo portfolio */}
      {item.images?.length || item.image ? (
        <details className="group/shots">
          <summary
            className={buttonVariants({
              variant: 'ghost',
              size: 'sm',
              shape: 'pill',
              className: '-ml-3 w-fit cursor-pointer list-none max-sm:h-11 [&::-webkit-details-marker]:hidden',
            })}
          >
            <Icon name="camera" size={14} />
            Ver capturas{item.images && item.images.length > 1 ? ` (${item.images.length})` : ''}
            <ChevronRight aria-hidden className="size-4 transition-transform duration-(--ccp-dur-2) group-open/shots:rotate-90" />
          </summary>
          <div className="pt-2">
            {item.images && item.images.length > 0 ? (
              <ImageCarousel images={item.images} alt={item.title} />
            ) : (
              <Img
                src={item.image!}
                alt={item.title}
                width={1600}
                height={805}
                loading="lazy"
                frameClassName="border-border aspect-[1600/805] rounded-md border"
              />
            )}
          </div>
        </details>
      ) : null}

      {item.url || item.github ? (
        <div className="mt-1 flex flex-wrap gap-2">
          {item.url ? (
            <LinkButton
              icon={item.urlLabel === 'Descargar' ? 'download' : 'link'}
              href={item.url}
              label={item.urlLabel ?? 'Ver online'}
            />
          ) : null}
          {item.github ? <LinkButton icon="github" href={item.github} label="Código" /> : null}
        </div>
      ) : null}
    </div>
  )
}

/** Enlace externo con forma de botón secundario pequeño. */
function LinkButton({ icon, href, label }: { icon: string; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={buttonVariants({ variant: 'secondary', size: 'sm', shape: 'pill', className: 'max-sm:h-11 max-sm:px-4' })}
    >
      <Icon name={icon} size={14} />
      {label}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}
