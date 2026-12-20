import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { appreciation } from '@/data/site'
import { buttonVariants } from '@/components/ui/button'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TeacherList } from '@/components/TeacherList'

/**
 * Agradecimientos. Origen: `views/main/appreciation.py`.
 * La web nació como proyecto de fin de curso; ahora su trabajo es darnos a
 * conocer, así que el agradecimiento vive en su propia página
 * (`/agradecimientos`) en vez de alargar la portada. Aquí se viene a leerlo,
 * así que va entero: texto, foto y profesorado, sin plegar.
 */
export function Appreciation() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 sm:pb-28">
      <SectionHeading level={1} kicker={appreciation.kicker} title={appreciation.title} lead={appreciation.lead} className="max-w-3xl" />
      <Link
        to="/#de-donde-viene"
        className="text-accent-ink decoration-accent-ink/40 hover:decoration-accent-ink mt-2 mb-10 flex min-h-11 w-fit items-center gap-1 rounded-sm font-medium underline underline-offset-4 transition-[text-decoration-color] duration-(--ccp-dur-1)"
      >
        {appreciation.leadLink}
        <ChevronRight aria-hidden className="size-4" />
      </Link>

      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="text-ink-muted flex max-w-prose flex-col gap-4 leading-relaxed font-light">
          {appreciation.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{appreciation.outro}</p>
          <p className="text-ink text-xl leading-7 font-medium">{appreciation.closing}</p>
        </div>

        {/* En móvil, la foto primero: es lo que viene a buscar quien sale en ella */}
        <figure className="relative order-first lg:order-none">
          {/* Lámina girada detrás de la foto, como una copia apoyada en la mesa */}
          <div
            aria-hidden
            className="bg-bg-200 border-border absolute inset-x-0 top-0 aspect-[1600/1066] -rotate-2 rounded-2xl border"
          />
          {/* alt vacío: el pie de foto ya la describe y no se lee dos veces */}
          <Img
            src={appreciation.photo}
            alt=""
            width={1600}
            height={1066}
            frameClassName="border-border-strong/60 relative aspect-[1600/1066] rotate-1 rounded-2xl border shadow-xl"
          />
          <figcaption className="text-ink-muted mt-3 text-sm">{appreciation.photoAlt}</figcaption>
        </figure>
      </div>

      <Reveal className="mt-20">
        <section aria-label="El profesorado" className="flex flex-col gap-8">
          <SectionHeading title="El profesorado" lead={appreciation.teachersIntro} size="title" />
          <TeacherList />
        </section>
      </Reveal>

      {/* La página no acaba en una lista: a quien llega desde la clase se le cuenta qué es hoy el grupo */}
      <section aria-labelledby="seguimos" className="surface mt-20 flex flex-col items-start gap-4 p-6 sm:p-8">
        <h2 id="seguimos" className="text-2xl leading-8 font-bold sm:text-[28px] sm:leading-9">
          {appreciation.next.title}
        </h2>
        <p className="text-ink-muted max-w-prose leading-relaxed font-light">{appreciation.next.body}</p>
        <Link to="/#proyectos" className={buttonVariants({ variant: 'secondary', shape: 'pill' })}>
          {appreciation.next.cta}
          <ChevronRight aria-hidden className="size-4" />
        </Link>
      </section>
    </div>
  )
}
