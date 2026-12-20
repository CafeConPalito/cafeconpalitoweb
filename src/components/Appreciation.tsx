import { ChevronRight } from 'lucide-react'
import { appreciation } from '@/data/site'
import { subjects } from '@/data/teachers'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TeacherList } from '@/components/TeacherList'

const TEACHER_COUNT = new Set(subjects.flatMap((subject) => subject.teachers.map((t) => t.name))).size

/**
 * Sección de agradecimientos. Origen: `views/main/appreciation.py`.
 * El texto va alineado a la izquierda, como el resto de secciones, y el
 * listado del profesorado se despliega a petición: es largo y no es lo que
 * viene a buscar la mayoría de visitas.
 */
export function Appreciation() {
  return (
    <section id="agradecimientos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <SectionHeading number={4} kicker={appreciation.kicker} title={appreciation.title} className="mb-8 max-w-3xl" />
      </Reveal>

      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <Reveal delay={0.05}>
          <div className="text-ink-muted flex max-w-prose flex-col gap-4 leading-relaxed font-light">
            <p>{appreciation.intro[0]}</p>
            {/* El resto, a petición: es un mensaje para profes y compañeros, no para quien llega de fuera */}
            <details className="group/more">
              <summary className="caption hover:text-accent-ink flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm transition-colors duration-(--ccp-dur-1) [&::-webkit-details-marker]:hidden">
                Seguir leyendo
                <ChevronRight aria-hidden className="size-4 transition-transform duration-(--ccp-dur-2) group-open/more:rotate-90" />
              </summary>
              <div className="flex flex-col gap-4 pt-2">
                {appreciation.intro.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{appreciation.outro}</p>
              </div>
            </details>
            <p className="text-accent-ink text-xl leading-7 font-medium">{appreciation.closing}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="relative">
            {/* Lámina girada detrás de la foto, como una copia apoyada en la mesa */}
            <div
              aria-hidden
              className="bg-bg-200 border-border absolute inset-x-0 top-0 aspect-[1600/1066] -rotate-2 rounded-2xl border"
            />
            <Img
              src={appreciation.photo}
              alt={appreciation.photoAlt}
              width={1600}
              height={1066}
              loading="lazy"
              frameClassName="border-border-strong/60 relative aspect-[1600/1066] rotate-1 rounded-2xl border shadow-xl"
            />
            <figcaption className="text-ink-muted mt-3 text-sm">{appreciation.photoAlt}</figcaption>
          </figure>
        </Reveal>
      </div>

      <Reveal delay={0.05} className="mt-12">
        <details className="group/teachers">
          <summary className="surface hover:border-border-strong flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md px-5 py-4 transition-colors duration-(--ccp-dur-1) [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col gap-0.5">
              <span className="font-medium">Ver el profesorado ({TEACHER_COUNT})</span>
              <span className="text-ink-muted text-sm">{appreciation.teachersIntro}</span>
            </span>
            <ChevronRight
              aria-hidden
              className="text-ink-muted size-5 shrink-0 transition-transform duration-(--ccp-dur-2) group-open/teachers:rotate-90"
            />
          </summary>
          <div className="pt-8">
            <TeacherList />
          </div>
        </details>
      </Reveal>
    </section>
  )
}
