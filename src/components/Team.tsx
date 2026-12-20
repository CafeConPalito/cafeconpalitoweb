import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { people } from '@/data/people'
import { team } from '@/data/site'
import { Icon } from '@/lib/icons'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { Person } from '@/data/types'
import { cn } from '@/lib/utils'

/**
 * Sobre nosotros: el objetivo, la historia del nombre y el equipo entero a la
 * vista. Sustituye al carrusel de una persona cada 15 s: con 4 integrantes
 * escondía a 3, y el grupo crecerá a una docena.
 *
 * Las tarjetas van en filas que se centran: si la última no se llena, queda
 * en el centro en vez de pegada a la izquierda. En escritorio se usan 3 o 4
 * columnas según cuál deje la última fila más llena (ver `desktopColumns`),
 * siempre con tarjetas del mismo tamaño. Basta con añadir gente a `people.ts`.
 */
export function Team() {
  const { origin } = team
  const columns = desktopColumns(people.length)

  return (
    <section id="equipo" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <SectionHeading number={2} kicker={team.kicker} title={team.title} lead={team.intro} className="mb-12 max-w-3xl" />
      </Reveal>

      <ul
        className={cn(
          'mx-auto flex flex-wrap justify-center gap-4 sm:gap-6',
          // Con 3 columnas la lista se estrecha para que las tarjetas midan lo mismo que con 4
          columns === 3 && 'lg:max-w-[calc(75%_-_0.375rem)]',
        )}
      >
        {people.map((person, i) => (
          <li
            key={person.slug}
            className={cn(
              'w-[calc(50%_-_0.5rem)] sm:w-[calc(50%_-_0.75rem)]',
              columns === 3 ? 'lg:w-[calc((100%_-_3rem)/3)]' : 'lg:w-[calc((100%_-_4.5rem)/4)]',
            )}
          >
            {/* Escalonado corto y con tope: con 12 tarjetas no debe hacerse eterno */}
            <Reveal delay={Math.min(i, 4) * 0.05} className="h-full">
              <PersonCard person={person} eager={i < 4} />
            </Reveal>
          </li>
        ))}
      </ul>

      {/* De dónde viene el nombre: antes llenaba la portada. El pie de foto del hero salta aquí */}
      <Reveal className="mt-20">
        <div id="de-donde-viene" tabIndex={-1} className="scroll-mt-28 outline-none grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="flex flex-col gap-4">
            <h3 className="text-[28px] leading-9 font-bold">{origin.title}</h3>
            <p className="text-ink-muted leading-relaxed font-light">
              {origin.before}
              <a
                href={origin.link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-accent-ink decoration-accent-ink/40 hover:decoration-accent-ink rounded-sm underline underline-offset-4 transition-[text-decoration-color] duration-(--ccp-dur-1)"
              >
                {origin.link.label}
              </a>
              {origin.after}
            </p>
          </div>

          {/* La anécdota y luego el desenlace: el nombre se entiende cuando ya conoces la broma */}
          <div className="flex flex-col gap-5">
            <blockquote className="surface relative p-8 text-lg leading-relaxed shadow-md">
              <Icon name="coffee" size={28} className="text-accent-ink mb-4" />
              {origin.anecdote}
            </blockquote>
            <p className="text-ink-muted max-w-prose leading-relaxed font-light">{origin.closing}</p>
            {/* La clase de la que salimos tiene su página de agradecimientos */}
            <Link
              to="/agradecimientos"
              className="text-accent-ink hover:decoration-accent-ink decoration-accent-ink/40 flex min-h-11 items-center gap-2 self-start rounded-sm font-medium underline underline-offset-4 transition-[text-decoration-color] duration-(--ccp-dur-1)"
            >
              <Icon name="heart-handshake" size={18} />
              Gracias a quienes nos acompañaron
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/**
 * Columnas en escritorio: 4 salvo que 3 dejen la última fila más llena.
 * 5 → 3 + 2, 6 → 3 + 3, 7 → 4 + 3, 9 → 3 × 3, 10 → 4 + 4 + 2, 12 → 4 × 3.
 */
function desktopColumns(count: number): 3 | 4 {
  const fill = (cols: number) => (count % cols === 0 ? 1 : (count % cols) / cols)
  return count > 4 && fill(3) > fill(4) ? 3 : 4
}

/**
 * Tarjeta de integrante. Si tiene CV propio, toda la tarjeta enlaza a él (el
 * enlace del nombre se estira con ::after); las redes quedan por encima.
 */
function PersonCard({ person, eager }: { person: Person; eager: boolean }) {
  return (
    <article
      className={cn(
        'surface group flex h-full flex-col overflow-hidden',
        // Solo la tarjeta con CV se comporta como enlace; la otra es una ficha quieta
        person.hasPage ? 'lift-card' : 'bg-bg-100',
      )}
    >
      <Img
        src={person.avatar}
        alt=""
        width={598}
        height={795}
        loading={eager ? 'eager' : 'lazy'}
        className="zoom-media object-top"
        frameClassName="aspect-4/5 rounded-none"
      />

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg leading-6 font-bold sm:text-xl sm:leading-7">
            {person.hasPage ? (
              <Link
                to={`/${person.slug}`}
                className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
              >
                {person.shortName}
                <span className="sr-only"> — ver su CV</span>
              </Link>
            ) : (
              person.shortName
            )}
          </h3>
          <p className="text-ink-muted text-sm leading-5 font-medium">{person.role}</p>
        </div>

        {/* Sin recorte: la rejilla iguala la altura de las tarjetas de cada fila */}
        <p
          className="text-ink-muted hidden text-sm leading-relaxed font-light sm:block"
        >
          {/* La primera frase: la tarjeta resume y todas miden lo mismo; el resto está en el CV */}
          {firstSentence(person.bio)}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-2">
          {/* En móvil la tarjeta es estrecha: quien tiene CV lleva sus redes allí */}
          <div className={cn('relative z-10 -ml-2', person.hasPage ? 'hidden sm:flex' : 'flex')}>
            {person.social.filter((social) => social.icon !== 'instagram').map((social) => (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${person.shortName} en ${social.label}`}
                className="text-ink-muted hover:text-accent-ink hover:bg-bg-300 grid size-11 place-items-center rounded-full transition-colors duration-(--ccp-dur-1)"
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
          </div>

          {person.hasPage ? null : <span className="text-ink-muted text-sm">CV próximamente</span>}
          {person.hasPage ? (
            <span aria-hidden className="text-accent-ink flex items-center gap-1 text-sm font-medium whitespace-nowrap">
              Ver CV
              <ArrowRight className="size-4 transition-transform duration-(--ccp-dur-1) group-hover:translate-x-0.5" />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  )
}

/** Primera frase de un texto (hasta el primer punto seguido de espacio). */
function firstSentence(text: string) {
  const end = text.search(/\.\s/)
  return end === -1 ? text : text.slice(0, end + 1)
}
