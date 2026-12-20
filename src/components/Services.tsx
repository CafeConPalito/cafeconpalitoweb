import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { services } from '@/data/site'
import { people } from '@/data/people'
import { Icon } from '@/lib/icons'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { Technology } from '@/data/types'
import { TechIcon } from '@/lib/tech-icons'
import { cn } from '@/lib/utils'
import { canonicalTech, groupTechs, isTechnology } from '@/lib/tech-groups'

/**
 * Tecnologías de todo el equipo, sin repetir. Salen de los CV, así que la
 * tira crece sola cuando entra alguien nuevo.
 */
const TECHS: Technology[] = [
  ...new Map(
    people
      .flatMap((person) => person.techStack ?? [])
      .map((tech) => ({ ...tech, name: canonicalTech(tech.name) }))
      .filter((tech) => isTechnology(tech.name))
      .map((tech) => [tech.name, tech]),
  ).values(),
]

/** Agrupadas por área: 40 logos sueltos se leen como una sopa de palabras. */
const TECH_GROUPS = groupTechs(TECHS)

/** Por grupo se ven las primeras; el resto, a petición. Cada CV tiene la lista completa. */
const PER_GROUP = 5
const HIDDEN = TECH_GROUPS.reduce((sum, { techs }) => sum + Math.max(0, techs.length - PER_GROUP), 0)

/**
 * «Qué hacemos», sobre banda crema. Fichas con icono que se leen de un vistazo
 * y las tecnologías del equipo (la prueba de que sabemos hacerlo). La llamada
 * a escribir no va aquí: la página ya cierra con ella.
 */
export function Services() {
  const [allTechs, setAllTechs] = useState(false)

  return (
    <section id="que-hacemos" className="theme-cream border-border border-y">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            number={1}
            kicker={services.kicker}
            title={services.title}
            lead={services.lead}
            className="mb-12 max-w-3xl"
          />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, i) => (
            <li key={item.title}>
              <Reveal
                delay={i * 0.05}
                className="bg-bg-raised border-border flex h-full flex-col gap-4 rounded-2xl border p-6 shadow-xs"
              >
                <h3 className="flex items-center gap-3 text-xl leading-7 font-bold">
                  <Icon name={item.icon} size={22} className="text-accent-ink shrink-0" />
                  {item.title}
                </h3>
                <p className="text-ink-muted leading-relaxed font-light">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.05} className="mt-16">
          <div className="flex flex-col gap-5">
            <h3 className="caption text-ink-muted flex items-center gap-3">
              {services.techTitle}
              <span aria-hidden className="bg-border h-px flex-1" />
            </h3>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_GROUPS.map(({ group, techs }) => (
                <div key={group} className="flex flex-col gap-3">
                  <dt className="text-ink text-sm font-bold">{group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-5 gap-y-3">
                      {(allTechs ? techs : techs.slice(0, PER_GROUP)).map((tech) => (
                        <li key={tech.name} translate="no" className="text-ink-muted flex items-center gap-2 text-sm">
                          <TechIcon icon={tech.icon} className="text-ink text-2xl" />
                          {tech.name}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            {HIDDEN > 0 ? (
              <button
                type="button"
                aria-expanded={allTechs}
                onClick={() => setAllTechs((value) => !value)}
                className="caption text-ink-muted hover:text-accent-ink flex min-h-11 items-center gap-2 self-start rounded-sm transition-colors duration-(--ccp-dur-1)"
              >
                {allTechs ? 'Ver menos' : `Ver todas (${HIDDEN} más)`}
                <ChevronRight
                  aria-hidden
                  className={cn('size-4 transition-transform duration-(--ccp-dur-2)', allTechs && '-rotate-90')}
                />
              </button>
            ) : null}
          </div>
        </Reveal>

      </div>
    </section>
  )
}
