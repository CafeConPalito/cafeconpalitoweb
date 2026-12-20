import { useEffect, type ComponentProps } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CopyEmail } from '@/components/CopyEmail'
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
import { mailto } from '@/lib/mailto'
import { cn } from '@/lib/utils'
import { getPerson, people } from '@/data/people'
import { contact as contactCopy, site } from '@/data/site'
import type { InfoItem, Person } from '@/data/types'
import { projects as groupProjects } from '@/data/projects'
import { personMeta } from '@/lib/seo'

/** Integrantes con CV propio, en el orden de `people.ts`: dan el anterior y el siguiente. */
const WITH_CV = people.filter((person) => person.hasPage)

/**
 * Página de CV, generada a partir de `people.ts`.
 *
 * Está pensada alrededor de lo que se viene a hacer aquí: leer el CV y
 * llevárselo o escribir a la persona. La descarga es la acción principal
 * (la única en mostaza); si alguien aún no tiene PDF, la acción pasa a
 * pedírselo al grupo con el asunto ya escrito. Al terminar de leer, una banda
 * repite las dos acciones y lleva al siguiente currículum.
 */
export default function PersonPage() {
  const { slug } = useParams()
  const person = getPerson(slug)

  // Al imprimir se abren los plegados: en papel no se puede desplegar nada
  useEffect(() => {
    const openAll = () => document.querySelectorAll('main details').forEach((el) => el.setAttribute('open', ''))
    window.addEventListener('beforeprint', openAll)
    return () => window.removeEventListener('beforeprint', openAll)
  }, [])

  // Slug desconocido o integrante sin CV propio: 404 de verdad, no un salto a
  // la portada (para Google, una redirección así es un «soft 404»)
  if (!person) return <NotFound />

  const [headline, ...keywords] = (person.title ?? person.role).split(' | ')
  const projects = projectsOf(person)

  return (
    <>
      <Seo meta={personMeta(person)} />
      <Navbar />

      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto flex max-w-4xl flex-col gap-16 px-4 pt-28 pb-16 outline-none sm:px-6 sm:pt-32 sm:pb-24"
      >
        {/* Cabecera. Sin Reveal: es lo primero que se lee y no puede depender de una animación */}
        <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          <Img
            src={person.avatar}
            alt=""
            width={598}
            height={795}
            fetchPriority="high"
            frameClassName="border-border-strong size-32 shrink-0 rounded-full border-2 shadow-md sm:size-36"
            className="object-top"
          />

          <div className="flex min-w-0 flex-col items-center gap-3 sm:items-start">
            <Link
              to="/#equipo"
              className="caption text-ink-muted hover:text-accent-ink -my-2 flex min-h-11 items-center gap-2 rounded-sm transition-colors duration-(--ccp-dur-1) print:hidden"
            >
              <Icon name="coffee" size={14} className="text-accent-ink" />
              <span>
                Miembro de <span translate="no">{site.name}</span>
              </span>
            </Link>
            <h1 className="text-[32px] leading-10 font-bold tracking-[-0.5px] sm:text-[48px] sm:leading-[56px]">
              {person.name}
            </h1>
            <div className="flex flex-col gap-1">
              <p className="text-lg font-medium">{headline}</p>
              {keywords.length > 0 ? (
                <p className="text-ink-muted text-sm">{keywords.join(' · ')}</p>
              ) : null}
            </div>

            {person.location ? (
              <p className="text-ink-muted flex items-center gap-1.5 text-sm">
                <Icon name="map-pin" size={16} />
                {person.location}
              </p>
            ) : null}

            <Actions person={person} className="mt-2 justify-center sm:justify-start" />
            {person.contact?.email ? <CopyEmail email={person.contact.email} className="justify-center sm:justify-start" /> : null}
          </div>
        </header>

        {person.about ? (
          <Reveal>
            <section className="flex flex-col gap-4">
              <SectionHeading title="Sobre mí" size="title" />
              <p className="text-ink-muted max-w-prose leading-relaxed">{person.about}</p>
            </section>
          </Reveal>
        ) : null}

        {person.experience && person.experience.length > 0 ? (
          <Timeline title="Experiencia" items={person.experience} siteLabel="Web de la empresa" foldBefore={2020} />
        ) : null}

        {/* Proyectos: los del CV y los del grupo en los que participó. Se ven 3; el resto, plegado */}
        {projects.length > 0 ? (
          <Timeline title="Proyectos" items={projects} visible={3} foldLabel="Ver más proyectos" />
        ) : null}

        {person.techStack && person.techStack.length > 0 ? (
          <Reveal>
            <section className="flex flex-col gap-5">
              <SectionHeading title="Tecnologías" size="title" />
              <TechStack technologies={person.techStack} />
            </section>
          </Reveal>
        ) : null}

        {person.education && person.education.length > 0 ? (
          <Timeline title="Formación" items={person.education} siteLabel="Web del centro" />
        ) : null}

        {person.languages && person.languages.length > 0 ? (
          <Reveal>
            <section className="flex flex-col gap-5">
              <SectionHeading title="Idiomas" size="title" />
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

        <Closing person={person} />
      </main>

      <Footer currentSlug={person.slug} />
    </>
  )
}

const firstName = (person: Person) => person.shortName.split(' ')[0]

/**
 * Proyectos de una persona: los de su CV y, detrás, los del grupo en los que
 * participó (`team` en `projects.ts`). Si un proyecto está en los dos sitios,
 * manda el del CV, completado con las imágenes del de la portada.
 */
function projectsOf(person: Person): InfoItem[] {
  const own = (person.projects ?? []).map((item) => {
    const shared = groupProjects.find((project) => project.name === item.title)
    return shared && !item.image && !item.images ? { ...item, image: shared.image, images: shared.images } : item
  })
  const fromGroup = groupProjects
    .filter((project) => project.team.includes(person.slug))
    .filter((project) => !own.some((item) => item.title === project.name))
    .map<InfoItem>((project) => ({
      icon: 'square-kanban',
      title: project.name,
      subtitle: 'Proyecto del grupo',
      description: project.description,
      image: project.image,
      images: project.images,
      github: project.github,
      team: project.team.filter((slug) => slug !== person.slug),
    }))
  return [...own, ...fromGroup]
}

/**
 * Acciones del CV. La primera es la única en mostaza: descargar el PDF o, si
 * todavía no hay, pedirlo al grupo. «Escríbeme» le sigue. En la cabecera,
 * GitHub y LinkedIn van como enlaces discretos; en el cierre no se repiten y
 * el botón habla en tercera persona, como el texto que lo acompaña.
 */
function Actions({
  person,
  place = 'header',
  className,
}: {
  person: Person
  place?: 'header' | 'closing'
  className?: string
}) {
  const { contact } = person
  const name = firstName(person)

  return (
    <div className={cn('flex flex-col gap-3 print:hidden', className)}>
      <div className="flex flex-wrap justify-[inherit] gap-2">
        {contact?.cv ? (
          <a href={contact.cv} download className={buttonVariants({ variant: 'primary', shape: 'pill' })}>
            <Icon name="download" size={16} />
            Descargar CV <span className="font-normal opacity-80">(PDF)</span>
          </a>
        ) : (
          <a
            href={mailto(site.email, `${contactCopy.subjects.cvRequest} ${person.shortName}`)}
            className={buttonVariants({ variant: 'primary', shape: 'pill' })}
          >
            <Icon name="mail" size={16} />
            Pide el CV de {name}
          </a>
        )}
        {contact?.email ? (
          <a href={mailto(contact.email)} className={buttonVariants({ variant: 'secondary', shape: 'pill' })}>
            <Icon name="mail" size={16} />
            {place === 'header' ? 'Escríbeme' : `Escribe a ${name}`}
          </a>
        ) : null}
      </div>

      {place === 'header' && (contact?.github || contact?.linkedin) ? (
        <div className="flex flex-wrap justify-[inherit] gap-1">
          {contact.github ? <ExternalLink icon="github" href={contact.github} label="GitHub" /> : null}
          {contact.linkedin ? <ExternalLink icon="linkedin" href={contact.linkedin} label="LinkedIn" /> : null}
        </div>
      ) : null}
    </div>
  )
}

/** Cierre del CV: las acciones otra vez, ahora que ya se ha leído, y el paso al siguiente. */
function Closing({ person }: { person: Person }) {
  const index = WITH_CV.findIndex((p) => p.slug === person.slug)
  const prev = WITH_CV[(index - 1 + WITH_CV.length) % WITH_CV.length]
  const next = WITH_CV[(index + 1) % WITH_CV.length]

  return (
    <Reveal>
      <section aria-labelledby="cierre" className="flex flex-col gap-8">
        <div className="surface flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <h2 id="cierre" className="text-[28px] leading-9 font-bold">
              ¿Te encaja {firstName(person)}?
            </h2>
            <p className="text-ink-muted max-w-prose leading-relaxed font-light">
              {person.contact?.cv
                ? `Llévate su CV en PDF${person.contact.email ? ' o escríbele directamente' : ''}.`
                : 'Su CV en PDF aún no está aquí: pídeselo al grupo y te lo hacemos llegar.'}
            </p>
          </div>
          <Actions person={person} place="closing" />
        </div>

        {WITH_CV.length > 1 ? (
          <nav aria-label="Otros currículums" className="flex flex-col gap-4 print:hidden">
            <div className="grid gap-3 sm:grid-cols-2">
              {/* Con solo dos CV, el anterior y el siguiente son la misma persona */}
              {prev !== next ? <PersonLink person={prev} direction="prev" /> : null}
              <PersonLink person={next} direction="next" />
            </div>
            <Link
              to="/#equipo"
              className="text-ink-muted hover:text-accent-ink flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-medium transition-colors duration-(--ccp-dur-1)"
            >
              <Icon name="users" size={16} />
              Ver todo el equipo
            </Link>
          </nav>
        ) : null}
      </section>
    </Reveal>
  )
}

function PersonLink({ person, direction }: { person: Person; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next'
  return (
    <Link
      to={`/${person.slug}`}
      className={cn(
        'lift-card surface flex items-center gap-4 rounded-md p-4',
        isNext && 'sm:flex-row-reverse sm:text-right',
      )}
    >
      <Img
        src={person.avatar}
        alt=""
        width={598}
        height={795}
        loading="lazy"
        frameClassName="size-12 shrink-0 rounded-full"
        className="object-top"
      />
      <span className="flex min-w-0 flex-col">
        <span className={cn('caption text-ink-muted flex items-center gap-1', isNext && 'sm:justify-end')}>
          {isNext ? null : <Icon name="arrow-left" size={14} />}
          {isNext ? 'Siguiente CV' : 'CV anterior'}
          {isNext ? <Icon name="arrow-right" size={14} /> : null}
        </span>
        <span className="font-medium">{person.shortName}</span>
        <span className="text-ink-muted truncate text-sm">{person.role}</span>
      </span>
    </Link>
  )
}

/** Enlace externo secundario (GitHub, LinkedIn): se abre en otra pestaña y lo avisa. */
function ExternalLink({ icon, label, className, ...props }: ComponentProps<'a'> & { icon: string; label: string }) {
  return (
    <a
      target="_blank"
      rel="noreferrer noopener"
      {...props}
      className={buttonVariants({ variant: 'ghost', size: 'md', shape: 'pill', className: cn('px-3', className) })}
    >
      <Icon name={icon} size={16} />
      {label}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}
