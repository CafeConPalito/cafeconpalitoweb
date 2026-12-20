import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { projects } from '@/data/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** Tarjetas a la vista; el resto, a petición. Seis enteras eran el 38 % de la portada en móvil. */
const VISIBLE = 4

/**
 * Sección de proyectos. Origen: `views/main/projects.py`.
 *
 * Va sobre una banda crema a lo ancho (`.theme-cream`): alternar claro y
 * oscuro separa las secciones y le da ritmo a la página.
 */
export function Projects() {
  const [all, setAll] = useState(false)
  const shown = all ? projects : projects.slice(0, VISIBLE)
  const hidden = projects.length - VISIBLE

  return (
    <section id="proyectos" className="theme-cream border-border border-y">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            number={3}
            kicker="Proyectos"
            title="En lo que hemos trabajado"
            className="mb-12 max-w-3xl"
          />
        </Reveal>

        <div id="lista-proyectos" className="flex flex-col gap-8">
          {shown.map((project, index) => (
            <Reveal key={project.name} delay={index < VISIBLE ? index * 0.05 : 0}>
              <ProjectCard project={project} flipped={index % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {hidden > 0 ? (
          <button
            type="button"
            aria-expanded={all}
            aria-controls="lista-proyectos"
            onClick={() => setAll((value) => !value)}
            className={buttonVariants({ variant: 'secondary', shape: 'pill', className: 'mt-8' })}
          >
            {all ? 'Ver menos proyectos' : `Ver más proyectos (${hidden})`}
            <ChevronRight
              aria-hidden
              className={cn('size-4 transition-transform duration-(--ccp-dur-2)', all ? '-rotate-90' : 'rotate-90')}
            />
          </button>
        ) : null}
      </div>
    </section>
  )
}
