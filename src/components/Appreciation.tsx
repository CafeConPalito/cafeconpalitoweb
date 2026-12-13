import { appreciation } from '@/data/site'
import { Img } from '@/components/Img'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TeacherList } from '@/components/TeacherList'

/** Sección de agradecimientos. Origen: `views/main/appreciation.py`. */
export function Appreciation() {
  return (
    <section id="agradecimientos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <SectionHeading
          number={4}
          kicker={appreciation.kicker}
          title={appreciation.title}
          centered
          className="mx-auto mb-8 max-w-2xl"
        />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="text-ink-muted mx-auto flex max-w-3xl flex-col gap-4 text-center leading-relaxed">
          {appreciation.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="mt-2">{appreciation.teachersIntro}</p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <TeacherList />
      </Reveal>

      <Reveal delay={0.05} className="mt-14">
        <div className="text-ink-muted mx-auto flex max-w-3xl flex-col gap-5 text-center leading-relaxed">
          <p>{appreciation.outro}</p>
          <p className="text-accent-ink text-xl leading-7 font-medium">{appreciation.closing}</p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <figure className="relative mx-auto max-w-3xl">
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
          <figcaption className="text-ink-muted mt-3 text-center text-sm">{appreciation.photoAlt}</figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
