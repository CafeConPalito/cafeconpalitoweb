import type { Technology } from '@/data/types'
import { TechIcon } from '@/lib/tech-icons'

/** Chips con el icono devicon y el nombre. Origen: `views/people/tech_stack.py`. */
export function TechStack({ technologies }: { technologies: Technology[] }) {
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
