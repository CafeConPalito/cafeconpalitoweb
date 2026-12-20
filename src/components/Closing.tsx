import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { closing, contact, join, site } from '@/data/site'
import { CopyEmail } from '@/components/CopyEmail'
import { Reveal } from '@/components/Reveal'
import { buttonVariants } from '@/components/ui/button'
import { Icon } from '@/lib/icons'
import { mailto } from '@/lib/mailto'
import { Link } from 'react-router-dom'
import { people } from '@/data/people'
import { Img } from '@/components/Img'

/**
 * Cierre de la portada. Banda navy (bg-100, distinta del pie en bg-200) tras la crema de Proyectos: el
 * final se nota y la petición tiene su sitio.
 * Habla a los tres públicos: «Escríbenos» (la única
 * acción mostaza en pantalla, con un asunto que vale para cualquiera) y dos
 * caminos según quién llega: quien quiere sumarse y quien busca perfiles
 * (con los CV a mano).
 */
export function Closing() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-bg-100 border-border border-t">
      <Reveal className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 id="contacto-titulo" className="text-[32px] leading-10 font-bold tracking-[-0.5px] sm:text-[48px] sm:leading-[56px]">
              {closing.title}
            </h2>
            <p className="text-ink-muted max-w-prose text-lg leading-relaxed font-light">{closing.body}</p>
            <div className="pt-2">
              <a
                href={mailto(site.email, contact.subjects.general)}
                className={buttonVariants({ variant: 'primary', size: 'lg', shape: 'pill' })}
              >
                <Icon name="mail" size={20} />
                {contact.label}
              </a>
            </div>
            <CopyEmail email={site.email} />
          </div>

          <ul className="flex flex-col gap-4">
            <li>
              <Route
                icon="user-plus"
                title={closing.routes.join.title}
                body={join.body}
                cta={closing.routes.join.cta}
                href={mailto(site.email, contact.subjects.join)}
              />
            </li>
            <li>
              {/* Los CV aquí mismo: mandar arriba a buscarlos era hacer volver a quien ya ha llegado al final */}
              <div className="surface flex flex-col gap-3 p-6">
                <p className="flex items-center gap-3 text-xl leading-7 font-bold">
                  <Icon name="users" size={22} className="text-accent-ink shrink-0" />
                  {closing.routes.recruit.title}
                </p>
                <p className="text-ink-muted leading-relaxed font-light">{closing.routes.recruit.body}</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {people
                    .filter((person) => person.hasPage)
                    .map((person) => (
                      <li key={person.slug}>
                        <Link
                          to={`/${person.slug}`}
                          className="border-border hover:border-accent-ink hover:text-accent-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm font-medium transition-colors duration-(--ccp-dur-1)"
                        >
                          <Img
                            src={person.avatar}
                            alt=""
                            width={598}
                            height={795}
                            loading="lazy"
                            frameClassName="size-8 shrink-0 rounded-full"
                            className="object-top"
                          />
                          <span className="min-w-0 truncate">{person.shortName}</span>
                          <span className="sr-only">, ver su CV</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  )
}

/** Un camino: la tarjeta entera es el enlace, y su última línea dice adónde lleva. */
function Route({
  icon,
  title,
  body,
  cta,
  href,
}: {
  icon: string
  title: string
  body: ReactNode
  cta: string
  href: string
}) {
  return (
    <a href={href} className="surface lift-card group/route flex flex-col gap-2 p-6">
      <span className="flex items-center gap-3 text-xl leading-7 font-bold">
        <Icon name={icon} size={22} className="text-accent-ink shrink-0" />
        {title}
      </span>
      <span className="text-ink-muted leading-relaxed font-light">{body}</span>
      <span className="text-accent-ink mt-1 flex items-center gap-1 font-medium">
        {cta}
        <ChevronRight aria-hidden className="size-4 transition-transform duration-(--ccp-dur-2) group-hover/route:translate-x-0.5" />
      </span>
    </a>
  )
}
