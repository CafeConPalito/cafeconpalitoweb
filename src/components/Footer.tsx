import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { collaboration, footer as copy, githubOrg, nav, site } from '@/data/site'
import { people } from '@/data/people'
import { Icon } from '@/lib/icons'

/** El año no cambia mientras la página está abierta: se calcula una vez. */
const YEAR = new Date().getFullYear()

/** Solo quien tiene CV propio sale en la columna de currículums. */
const WITH_CV = people.filter((person) => person.hasPage)

/**
 * Pie en columnas: marca y lema, navegación, currículums y contacto, con una
 * barra inferior. Los enlaces de sección van a `/#id`, así valen también
 * desde las páginas de CV. Lleva el lema tal cual, como pide la marca.
 */
export function Footer() {
  return (
    <footer className="border-border bg-bg-200 border-t pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col items-start gap-4">
          <img
            src={site.logo}
            alt={site.name}
            width={640}
            height={466}
            loading="lazy"
            decoding="async"
            className="h-16 w-auto"
          />
          <p className="text-ink-muted max-w-xs text-sm leading-relaxed font-light">{copy.blurb}</p>
          {/* El lema es el único texto en cursiva que admite el sistema */}
          <p className="text-sm italic" translate="no">
            {copy.motto}
          </p>
        </div>

        <FooterColumn title="Navegación">
          {nav.map((item) => (
            <li key={item.href}>
              <Link to={`/${item.href}`} className={LINK}>
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Currículums">
          {WITH_CV.map((person) => (
            <li key={person.slug}>
              <Link to={`/${person.slug}`} className={LINK}>
                {person.shortName}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <div className="flex flex-col gap-4">
          <h2 className="caption text-ink-muted">Contacto</h2>
          <p className="font-medium">{collaboration.title}</p>
          <a href={`mailto:${site.email}`} className={`${LINK} flex items-center gap-2 break-all`}>
            <Icon name="mail" size={16} className="shrink-0" />
            {site.email}
          </a>
          <a
            href={githubOrg}
            target="_blank"
            rel="noreferrer noopener"
            className={`${LINK} flex items-center gap-2`}
          >
            <Icon name="github" size={16} className="shrink-0" />
            github.com/CafeConPalito
          </a>
        </div>
      </div>

      <div className="border-border border-t">
        <p className="caption text-ink-muted mx-auto max-w-6xl px-4 py-5 tabular-nums sm:px-6">
          © {YEAR} <span translate="no">{site.name}</span>
        </p>
      </div>
    </footer>
  )
}

const LINK =
  'text-ink-muted hover:text-accent-ink rounded-sm text-sm transition-colors duration-(--ccp-dur-1)'

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-4">
      <h2 className="caption text-ink-muted">{title}</h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </nav>
  )
}
