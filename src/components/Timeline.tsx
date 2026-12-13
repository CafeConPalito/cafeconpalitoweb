import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Img } from '@/components/Img'
import { ImageCarousel } from '@/components/ImageCarousel'
import { Icon } from '@/lib/icons'
import { TechIcon } from '@/lib/tech-icons'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { InfoItem } from '@/data/types'

/**
 * Línea de tiempo vertical con el icono como nodo.
 * Origen: `components/people/info_detail.py`, que apilaba todo en un `rx.flex`.
 */
export function Timeline({ title, items }: { title: string; items: InfoItem[] }) {
  return (
    <section className="flex flex-col gap-8">
      <SectionHeading title={title} />

      <ol className="border-border relative ml-3 flex flex-col gap-6 border-l-2 pl-6 sm:ml-2 sm:pl-8">
        {items.map((item, index) => (
          <li key={`${item.title}-${item.subtitle}`} className="relative">
            {/* Nodo sobre la línea */}
            <span
              aria-hidden
              className="border-border bg-bg-300 text-ink absolute top-5 -left-[calc(1.5rem+1px)] flex size-9 -translate-x-1/2 items-center justify-center rounded-full border sm:size-11 sm:-left-[calc(2rem+1px)]"
            >
              <Icon name={item.icon} size={20} />
            </span>

            <Reveal delay={Math.min(index * 0.04, 0.2)}>
              <TimelineCard item={item} />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

function TimelineCard({ item }: { item: InfoItem }) {
  const hasLinks = Boolean(item.url || item.github || item.certificate)

  return (
    <article className="surface ml-6 flex min-w-0 flex-col gap-3 rounded-md p-6 sm:ml-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-xl leading-7 font-medium break-words">{item.title}</h3>
          <p className="text-ink-muted text-sm font-medium">{item.subtitle}</p>
        </div>
        {item.date ? (
          <Badge variant="secondary" className="w-fit shrink-0 font-normal tabular-nums">
            {item.date}
          </Badge>
        ) : null}
      </div>

      <p className="text-ink-muted text-sm leading-relaxed">{item.description}</p>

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

      {item.images && item.images.length > 0 ? (
        <ImageCarousel images={item.images} alt={item.title} className="mt-1" />
      ) : item.image ? (
        <Img
          src={item.image}
          alt={item.title}
          width={1600}
          height={805}
          loading="lazy"
          frameClassName="border-border mt-1 aspect-[1600/805] rounded-md border"
        />
      ) : null}

      {hasLinks ? (
        <div className="mt-1 flex flex-wrap gap-2">
          {item.url ? <LinkButton icon="link" href={item.url} label="Ver online" /> : null}
          {item.github ? <LinkButton icon="github" href={item.github} label="Código" /> : null}
          {item.certificate ? (
            <LinkButton icon="shield-check" href={item.certificate} label="Web oficial" />
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

/** Enlace externo con forma de botón secundario pequeño. */
function LinkButton({ icon, href, label }: { icon: string; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={buttonVariants({ variant: 'secondary', size: 'sm', shape: 'pill' })}
    >
      <Icon name={icon} size={14} />
      {label}
    </a>
  )
}
