/** Tipos del contenido del sitio. Derivados de `Enlaces/data.py` del proyecto Reflex. */

/**
 * `icon` es una clase de devicon ("devicon-python-plain") o una clave de
 * `src/lib/tech-icons.tsx` ("langchain", "rag"...) para lo que devicon no trae.
 */
export type Technology = {
  icon: string
  name: string
}

export type SocialLink = {
  /** Nombre de icono de lucide: "github", "linkedin", "instagram". */
  icon: string
  label: string
  url: string
}

/** Una entrada de experiencia, formación o proyecto dentro de un CV. */
export type InfoItem = {
  /** Nombre de icono de lucide: "brain-circuit", "graduation-cap"... */
  icon: string
  title: string
  subtitle: string
  /** Opcional: mejor sin descripción que una que repite el título. */
  description?: string
  date?: string
  /** Web de la entidad (empresa, centro...). Se muestra como «Web de la empresa», «Web del centro»... */
  certificate?: string
  /** Texto del enlace a esa web si no vale el de la sección («Web del centro» en un colegio dentro de Experiencia). */
  siteLabel?: string
  /** Texto del enlace `url` si no es una web que se visita («Descargar»). */
  urlLabel?: string
  /** Compañeros del grupo que participaron (slugs de `people.ts`); se enlazan a su CV. */
  team?: string[]
  technologies?: Technology[]
  image?: string
  /** Varias imágenes: se muestran en un carrusel que pasa solo. Tiene prioridad sobre `image`. */
  images?: string[]
  url?: string
  github?: string
}

export type Language = {
  name: string
  /** Nivel: "Lengua materna", "B2", "A2"... */
  level: string
}

export type Person = {
  slug: string
  name: string
  /** El nombre corto que se muestra en la tarjeta de la home. */
  shortName: string
  avatar: string
  /** Rol dentro del equipo, visible en la home. */
  role: string
  /** Titular profesional de la página de CV. */
  title?: string
  location?: string
  /** Párrafo de la home. */
  bio: string
  /** Párrafo "Sobre mí" del CV. */
  about?: string
  social: SocialLink[]
  /** Solo quien tiene CV propio genera la ruta /:slug. */
  hasPage: boolean
  /** Botones de la cabecera del CV: cada uno sale solo si está. */
  contact?: {
    email?: string
    cv?: string
    github?: string
    linkedin?: string
  }
  techStack?: Technology[]
  experience?: InfoItem[]
  education?: InfoItem[]
  languages?: Language[]
  projects?: InfoItem[]
}

export type Project = {
  name: string
  description: string
  image: string
  /** Varias imágenes: carrusel que pasa solo. Tiene prioridad sobre `image`. */
  images?: string[]
  github: string
  /** Quiénes participaron (slugs de `people.ts`); se enlazan a su CV. */
  team: string[]
  /** Competencias transversales que dejó el proyecto. */
  lessons: string[]
  /** Tecnologías empleadas. */
  techs: string[]
}

export type Teacher = {
  name: string
  linkedin?: string
}

export type Subject = {
  subject: string
  /** Curso del CFGS DAM en que se impartía. */
  year: 1 | 2
  teachers: Teacher[]
}
