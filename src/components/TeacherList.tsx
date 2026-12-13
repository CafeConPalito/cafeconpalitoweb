import { Icon } from '@/lib/icons'
import { subjects } from '@/data/teachers'

/** Asignaturas agrupadas por curso, calculado una vez al cargar el módulo. */
const BY_YEAR = ([1, 2] as const).map((year) => ({
  year,
  subjects: subjects.filter((subject) => subject.year === year),
}))

/**
 * Profesorado agrupado por asignatura y curso.
 * Origen: `components/profesores.py`, que era un muro plano de `rx.text`.
 */
export function TeacherList() {
  return (
    <div className="flex flex-col gap-10">
      {BY_YEAR.map(({ year, subjects: list }) => (
        <div key={year} className="flex flex-col gap-4">
          <h3 className="caption text-ink-muted text-center">{year}.º curso · CFGS DAM</h3>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((subject) => (
              <li key={subject.subject} className="surface flex flex-col gap-3 rounded-md p-6">
                <h4 className="text-base leading-6 font-medium">{subject.subject}</h4>
                <ul className="flex flex-col gap-2">
                  {subject.teachers.map((teacher) => (
                    <li
                      key={teacher.name}
                      className="text-ink-muted flex min-w-0 items-center justify-between gap-2 text-sm"
                    >
                      <span className="min-w-0 break-words">{teacher.name}</span>
                      {teacher.linkedin ? (
                        <a
                          href={teacher.linkedin}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${teacher.name} en LinkedIn`}
                          className="hover:text-accent-ink -m-1.5 shrink-0 rounded-sm p-1.5 transition-colors duration-(--ccp-dur-1)"
                        >
                          <Icon name="linkedin" size={16} />
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
