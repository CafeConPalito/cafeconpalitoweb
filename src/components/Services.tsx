import { collaboration, services, site } from '@/data/site'
import { people } from '@/data/people'
import { Icon } from '@/lib/icons'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { Technology } from '@/data/types'
import { TechIcon } from '@/lib/tech-icons'

/**
 * Tecnologías de todo el equipo, sin repetir. Salen de los CV, así que la
 * tira crece sola cuando entra alguien nuevo.
 */
const TECHS: Technology[] = [
  ...new Map(people.flatMap((person) => person.techStack ?? []).map((tech) => [tech.name, tech])).values(),
]

/**
 * «Qué hacemos», sobre banda crema. Fichas con icono que se leen de un vistazo,
 * una tira con las tecnologías del equipo (la prueba de que sabemos hacerlo)
 * y una llamada a colaborar al final.
 */
export function Services() {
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
                <span className="bg-navy text-mustard grid size-12 place-items-center rounded-xl">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3 className="text-xl leading-7 font-bold">{item.title}</h3>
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
            <ul className="flex flex-wrap gap-x-7 gap-y-5">
              {TECHS.map((tech) => (
                <li key={tech.name} translate="no" className="text-ink-muted flex items-center gap-2 text-sm">
                  <TechIcon icon={tech.icon} className="text-ink text-[28px]" />
                  {tech.name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-16">
          <div className="bg-navy text-cream flex flex-col gap-5 rounded-2xl p-8 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex max-w-xl flex-col gap-2">
              <p className="text-2xl leading-8 font-bold">{collaboration.title}</p>
              <p className="text-cream/75 leading-relaxed font-light">{collaboration.body}</p>
            </div>
            {/* Va con borde y no en mostaza: la acción principal sigue siendo la del navbar */}
            <a
              href={`mailto:${site.email}`}
              className="lift border-mustard text-mustard hover:bg-mustard hover:text-navy inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border-2 px-6 font-medium"
            >
              <Icon name="mail" size={18} />
              Escríbenos
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
