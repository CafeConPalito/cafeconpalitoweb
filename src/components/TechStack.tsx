import type { Technology } from '@/data/types'
import { groupTechs, isTool } from '@/lib/tech-groups'
import { TechIcon } from '@/lib/tech-icons'

/**
 * Tecnologías de un CV, agrupadas por categoría (Lenguajes, Backend, IA...).
 * Con listas cortas un solo grupo no aporta nada, así que van sin agrupar.
 */
export function TechStack({ technologies: all }: { technologies: Technology[] }) {
  const technologies = all.filter((tech) => isTool(tech.name))
  const groups = groupTechs(technologies)

  if (technologies.length <= 8 || groups.length < 2) return <Chips technologies={technologies} />

  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-[9rem_1fr]">
      {groups.map(({ group, techs }) => (
        <div key={group} className="contents">
          <dt className="caption text-ink-muted pt-2">{group}</dt>
          <dd>
            <Chips technologies={techs} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Chips({ technologies }: { technologies: Technology[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <li
          key={tech.name}
          translate="no"
          className="border-border bg-bg-200 flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm"
        >
          <TechIcon icon={tech.icon} className="text-lg" />
          <span>{tech.name}</span>
        </li>
      ))}
    </ul>
  )
}
