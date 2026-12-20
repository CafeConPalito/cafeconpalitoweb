import { useEffect, useState, type ComponentProps } from 'react'
import { Link, useParams } from 'react-router-dom'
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
  // Antes del posible 404: los hooks van siempre en el mismo orden
  const current = useCurrentSection(SECTION_IDS)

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
  const sections = [
    person.about && { id: 'sobre-mi', label: 'Sobre mí' },
    person.experience?.length && { id: 'experiencia', label: 'Experiencia' },
    person.education?.length && { id: 'formacion', label: 'Formación' },
    person.techStack?.length && { id: 'tecnologias', label: 'Tecnologías' },
    projects.length && { id: 'proyectos', label: 'Proyectos' },
    person.languages?.length && { id: 'idiomas', label: 'Idiomas' },
  ].filter((section): section is { id: string; label: string } => Boolean(section))

  return (
    <>
      <Seo meta={personMeta(person)} />
      <Navbar />

      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto flex max-w-4xl flex-col gap-16 px-4 pt-28 pb-16 outline-none sm:px-6 sm:pt-32 sm:pb-24"
      >
        {/* Cabecera compacta: foto, quién es y todas las acciones en una sola franja,
            con el índice debajo. Sin Reveal: es lo primero que se lee */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:gap-7 sm:text-left">
            {/* La foto con forma de taza y la taza plana desplazada detrás, como en la portada */}
            <div className="relative w-24 shrink-0 sm:w-28">
              <div
                aria-hidden
                className="bg-bg-200 border-border absolute inset-0 translate-x-2 translate-y-2 rounded-t-xl rounded-b-[50%] border"
              />
              <Img
                src={person.avatar}
                alt=""
                width={598}
                height={795}
                fetchPriority="high"
                frameClassName="border-border-strong/60 relative aspect-3/4 rounded-t-xl rounded-b-[50%] border shadow-md"
                className="object-top"
              />
            </div>

            <div className="flex min-w-0 flex-col items-center gap-2 sm:items-start">
              <h1 className="text-[32px] leading-10 font-bold tracking-[-0.5px] sm:text-[40px] sm:leading-[48px]">
                {person.name}
              </h1>
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
                <span className="text-lg font-medium">{headline}</span>
                {person.location ? (
                  <span className="text-ink-muted flex items-center gap-1 text-sm">
                    <Icon name="map-pin" size={14} />
                    {person.location}
                  </span>
                ) : null}
              </p>
              {keywords.length > 0 ? <p className="text-ink-muted text-sm">{keywords.join(' · ')}</p> : null}

              <Actions person={person} className="mt-3 justify-center sm:justify-start" />
            </div>
          </div>

          {/* Índice de la página: en un CV largo, saltar a Formación no debería ser a ciegas */}
          <nav aria-label="Secciones del CV" className="border-border border-t pt-5 print:hidden">
            {/* A todo el ancho y con peso: es la forma de moverse por el CV */}
            <ul className="grid grid-cols-3 gap-2 sm:flex">
              {sections.map((section) => (
                <li key={section.id} className="sm:flex-1">
                  <a
                    href={`#${section.id}`}
                    aria-current={section.id === current ? 'location' : undefined}
                    className="border-border bg-bg-200 text-ink hover:border-border-strong hover:bg-bg-300 aria-[current]:border-accent aria-[current]:bg-bg-300 flex min-h-11 items-center justify-center rounded-full border px-3 text-[15px] font-medium transition-colors duration-(--ccp-dur-1)"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {person.about ? (
          <section id="sobre-mi" className="flex scroll-mt-24 flex-col gap-4">
            <SectionHeading title="Sobre mí" size="title" />
            <p className="text-ink-muted leading-relaxed">{person.about}</p>
          </section>
        ) : null}

        {/* Orden de lectura de quien selecciona: dónde trabaja, qué ha estudiado, con qué, qué ha hecho */}
        {person.experience && person.experience.length > 0 ? (
          <Timeline id="experiencia" title="Experiencia" items={person.experience} siteLabel="Web de la empresa" foldBefore={2020} />
        ) : null}

        {person.education && person.education.length > 0 ? (
          <Timeline id="formacion" title="Formación" items={person.education} siteLabel="Web del centro" />
        ) : null}

        {person.techStack && person.techStack.length > 0 ? (
          <section id="tecnologias" className="flex scroll-mt-24 flex-col gap-5">
            <SectionHeading title="Tecnologías" size="title" />
            <TechStack technologies={person.techStack} />
          </section>
        ) : null}

        {/* Proyectos: los del CV y los del grupo en los que participó. Se ven 3; el resto, plegado */}
        {projects.length > 0 ? (
          <Timeline id="proyectos" title="Proyectos" items={projects} visible={3} foldLabel="más proyectos" />
        ) : null}

        {person.languages && person.languages.length > 0 ? (
          <section id="idiomas" className="flex scroll-mt-24 flex-col gap-5">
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
        ) : null}

        <Closing person={person} />
      </main>

      <Footer currentSlug={person.slug} />
    </>
  )
}

const firstName = (person: Person) => person.shortName.split(' ')[0]

/**
 * Sección que se está leyendo: la última cuyo título ya ha pasado por debajo
 * de la cabecera fija. Marca el chip del índice correspondiente.
 */
const SECTION_IDS = ['sobre-mi', 'experiencia', 'formacion', 'tecnologias', 'proyectos', 'idiomas']

function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState<string | undefined>(undefined)
  const key = ids.join(',')

  useEffect(() => {
    const update = () => {
      const line = 120
      let found: string | undefined
      for (const id of key.split(',')) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) found = id
      }
      setCurrent(found)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return current
}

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
    <div className={cn('flex flex-wrap items-center gap-2 print:hidden', className)}>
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

      {place === 'header' ? (
        <>
          {contact?.github ? <ExternalLink icon="github" href={contact.github} label="GitHub" /> : null}
          {contact?.linkedin ? <ExternalLink icon="linkedin" href={contact.linkedin} label="LinkedIn" /> : null}
        </>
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
      aria-label={`${label} (se abre en otra pestaña)`}
      title={label}
      {...props}
      className={buttonVariants({ variant: 'ghost', size: 'icon', shape: 'pill', className })}
    >
      <Icon name={icon} size={20} />
    </a>
  )
}
