import type { ComponentProps } from 'react'
import { useParams } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Img } from '@/components/Img'
import { Navbar } from '@/components/Navbar'
import NotFound from '@/pages/NotFound'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'
import { TechStack } from '@/components/TechStack'
import { Timeline } from '@/components/Timeline'
import { buttonVariants } from '@/components/ui/button'
import { Icon } from '@/lib/icons'
import { getPerson } from '@/data/people'
import { personMeta } from '@/lib/seo'

/**
 * Página de CV, generada a partir de `people.ts`.
 * Sustituye a las funciones `albano()` y `ramiro()` de `Enlaces.py`, que eran
 * ~300 líneas de datos incrustados en la vista y una por persona.
 */
export default function PersonPage() {
  const { slug } = useParams()
  const person = getPerson(slug)

  // Slug desconocido o integrante sin CV propio: 404 de verdad, no un salto a
  // la portada (para Google, una redirección así es un «soft 404»)
  if (!person) return <NotFound />

  const { contact } = person

  return (
    <>
      <Seo meta={personMeta(person)} />
      <Navbar />

      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto flex max-w-4xl flex-col gap-16 px-4 pt-28 pb-16 outline-none sm:px-6 sm:pt-32 sm:pb-24"
      >
        {/* Cabecera */}
        <Reveal>
          <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
            <Img
              src={person.avatar}
              alt={person.name}
              width={598}
              height={795}
              fetchPriority="high"
              frameClassName="border-border-strong size-32 shrink-0 rounded-full border-2 shadow-md sm:size-36"
              className="object-top"
            />

            <div className="flex min-w-0 flex-col items-center gap-3 sm:items-start">
              <h1 className="text-[40px] leading-12 font-bold">{person.name}</h1>
              <p className="text-ink-muted text-lg font-medium">{person.title ?? person.role}</p>

              {person.location ? (
                <p className="text-ink-muted flex items-center gap-1.5 text-sm">
                  <Icon name="map-pin" size={16} />
                  {person.location}
                </p>
              ) : null}

              {contact ? (
                <div className="mt-1 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className={buttonVariants({ variant: 'primary', shape: 'pill', className: 'max-w-full' })}
                    >
                      <Icon name="mail" size={16} />
                      <span className="truncate">{contact.email}</span>
                    </a>
                  ) : null}
                  {contact.cv ? <ContactLink icon="file-text" href={contact.cv} label="CV" download /> : null}
                  {contact.github ? <ContactLink icon="github" href={contact.github} label="GitHub" /> : null}
                  {contact.linkedin ? (
                    <ContactLink icon="linkedin" href={contact.linkedin} label="LinkedIn" />
                  ) : null}
                </div>
              ) : null}
            </div>
          </header>
        </Reveal>

        {/* Sobre mí */}
        {person.about ? (
          <Reveal>
            <section className="flex flex-col gap-4">
              <SectionHeading title="Sobre mí" />
              <p className="text-ink-muted leading-relaxed">{person.about}</p>
            </section>
          </Reveal>
        ) : null}

        {/* Tecnologías */}
        {person.techStack && person.techStack.length > 0 ? (
          <Reveal>
            <section className="flex flex-col gap-5">
              <SectionHeading title="Tecnologías" />
              <TechStack technologies={person.techStack} />
            </section>
          </Reveal>
        ) : null}

        {person.experience && person.experience.length > 0 ? (
          <Timeline title="Experiencia" items={person.experience} />
        ) : null}
        {person.education && person.education.length > 0 ? (
          <Timeline title="Formación" items={person.education} />
        ) : null}

        {/* Idiomas */}
        {person.languages && person.languages.length > 0 ? (
          <Reveal>
            <section className="flex flex-col gap-5">
              <SectionHeading title="Idiomas" />
              <ul className="flex flex-wrap gap-2">
                {person.languages.map((language) => (
                  <li
                    key={language.name}
                    className="border-border bg-bg-200 flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm"
                  >
                    <span className="font-medium">{language.name}</span>
                    <span className="text-ink-muted">· {language.level}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ) : null}

        {person.projects && person.projects.length > 0 ? (
          <Timeline title="Proyectos" items={person.projects} />
        ) : null}
      </main>

      <Footer />
    </>
  )
}

/** Enlace de contacto secundario; acepta cualquier atributo de <a> (p. ej. `download`). */
function ContactLink({
  icon,
  label,
  className,
  ...props
}: ComponentProps<'a'> & { icon: string; label: string }) {
  return (
    <a
      target="_blank"
      rel="noreferrer noopener"
      {...props}
      className={buttonVariants({ variant: 'secondary', shape: 'pill', className })}
    >
      <Icon name={icon} size={16} />
      {label}
    </a>
  )
}
