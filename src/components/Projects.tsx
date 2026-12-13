import { projects } from '@/data/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

/**
 * Sección de proyectos. Origen: `views/main/projects.py`.
 *
 * Va sobre una banda crema a lo ancho (`.theme-cream`): alternar claro y
 * oscuro separa las secciones y le da ritmo a la página.
 */
export function Projects() {
  return (
    <section id="proyectos" className="theme-cream border-border border-y">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            number={3}
            kicker="Proyectos"
            title="En lo que hemos trabajado"
            centered
            className="mx-auto mb-12 max-w-2xl"
          />
        </Reveal>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.05}>
              <ProjectCard project={project} flipped={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
