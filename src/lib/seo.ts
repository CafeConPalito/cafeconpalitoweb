/**
 * Metadatos de cada página, en un solo sitio.
 *
 * Los usan dos consumidores: el componente `<Seo>` en el navegador y el
 * prerenderizado del build (`scripts/prerender.mjs`), que los escribe en el
 * `<head>` de cada HTML para que Google y las redes sociales los lean sin
 * ejecutar JavaScript.
 */
import { githubOrg, site } from '@/data/site'
import type { Person } from '@/data/types'

/** Dominio público, sin barra final. Las URL de Open Graph y canónicas deben ser absolutas. */
export const SITE_URL = 'https://cafeconpalito.com'

/** Imagen para compartir la portada: 1200 × 630, el tamaño que piden las redes. */
export const OG_IMAGE = '/og/cafeconpalito.jpg'

export type PageMeta = {
  title: string
  description: string
  /** Ruta de la página, empezando por "/". */
  path: string
  /** Ruta o URL de la imagen para compartir. */
  image: string
  /** Para la 404: que no se indexe. */
  noindex?: boolean
  /** Datos estructurados schema.org (JSON-LD). */
  jsonLd?: Record<string, unknown>
}

export const absoluteUrl = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl}`

const organization = (people: Person[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: `${SITE_URL}/`,
  logo: absoluteUrl(site.logo),
  email: site.email,
  description: site.tagline,
  sameAs: [githubOrg],
  member: people.map((person) => ({
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    ...(person.hasPage ? { url: `${SITE_URL}/${person.slug}` } : {}),
  })),
})

export function homeMeta(people: Person[]): PageMeta {
  return {
    title: `${site.name} · Grupo de estudio de desarrollo de software`,
    description:
      'Café Con Palito es un grupo de estudio de desarrolladores de Cantabria nacido en el CFGS DAM. Proyectos de backend, IA generativa, web y móvil, y los currículums de quienes formamos el equipo.',
    path: '/',
    image: OG_IMAGE,
    jsonLd: organization(people),
  }
}

export function personMeta(person: Person): PageMeta {
  const jobTitle = person.title ?? person.role
  return {
    title: `${person.name} · ${person.role} | ${site.name}`,
    description: person.about ?? person.bio,
    path: `/${person.slug}`,
    // JPG: es el formato que aceptan todas las redes para la vista previa
    image: `/og/${person.slug}.jpg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${SITE_URL}/${person.slug}`,
      mainEntity: {
        '@type': 'Person',
        name: person.name,
        jobTitle,
        description: person.about ?? person.bio,
        image: absoluteUrl(person.avatar),
        url: `${SITE_URL}/${person.slug}`,
        ...(person.location ? { homeLocation: { '@type': 'Place', name: person.location } } : {}),
        sameAs: person.social.map((social) => social.url),
        memberOf: { '@type': 'Organization', name: site.name, url: `${SITE_URL}/` },
        ...(person.techStack ? { knowsAbout: person.techStack.map((tech) => tech.name) } : {}),
      },
    },
  }
}

export const appreciationMeta: PageMeta = {
  title: `Agradecimientos | ${site.name}`,
  description:
    'Gracias a los profesores y compañeros del CFGS DAM que nos acompañaron: de aquella clase nació Café Con Palito.',
  path: '/agradecimientos',
  image: OG_IMAGE,
}

export const notFoundMeta: PageMeta = {
  title: `Página no encontrada | ${site.name}`,
  description: 'La página que buscas no existe.',
  path: '/404',
  image: OG_IMAGE,
  noindex: true,
}
