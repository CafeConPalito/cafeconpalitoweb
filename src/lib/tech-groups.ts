import type { Technology } from '@/data/types'

/**
 * Categorías de tecnología, para agrupar las listas largas de los CV y de la
 * portada. Lo que no esté aquí cae en «Otras»: añadir una tecnología nueva no
 * rompe nada, solo conviene darle su grupo.
 */
export const TECH_GROUPS = ['Lenguajes', 'Backend', 'IA', 'Frontend y móvil', 'Datos', 'Infraestructura', 'Otras'] as const

export type TechGroup = (typeof TECH_GROUPS)[number]

const GROUP_OF: Record<string, TechGroup> = {
  Python: 'Lenguajes',
  Java: 'Lenguajes',
  'Java SE': 'Lenguajes',
  JavaScript: 'Lenguajes',
  TypeScript: 'Lenguajes',
  PHP: 'Lenguajes',

  FastAPI: 'Backend',
  Django: 'Backend',
  Spring: 'Backend',
  'Spring Boot': 'Backend',
  JPA: 'Backend',
  Celery: 'Backend',
  'Node.js': 'Backend',
  Android: 'Frontend y móvil',

  LangChain: 'IA',
  LangGraph: 'IA',
  LlamaIndex: 'IA',
  RAG: 'IA',
  'Agentes de IA': 'IA',
  'Azure OpenAI': 'IA',
  'Google Gemini': 'IA',
  Langfuse: 'IA',

  React: 'Frontend y móvil',
  VueJS: 'Frontend y móvil',
  HTML: 'Frontend y móvil',
  HTML5: 'Frontend y móvil',
  CSS: 'Frontend y móvil',
  'Tailwind CSS': 'Frontend y móvil',
  'Material UI': 'Frontend y móvil',
  Bootstrap: 'Frontend y móvil',

  SQL: 'Datos',
  PostgreSQL: 'Datos',
  MySQL: 'Datos',
  MongoDB: 'Datos',
  Redis: 'Datos',
  'FAISS / Qdrant': 'Datos',

  Docker: 'Infraestructura',
  Kubernetes: 'Infraestructura',
  Terraform: 'Infraestructura',
  AWS: 'Infraestructura',
  Azure: 'Infraestructura',
  'CI/CD': 'Infraestructura',
  GitLab: 'Infraestructura',
  Git: 'Infraestructura',
  Linux: 'Infraestructura',
  Grafana: 'Infraestructura',
}

/**
 * Nombre común para variantes de la misma tecnología, así la portada no
 * enseña «Java» y «Java SE» como si fueran dos cosas.
 */
const CANONICAL: Record<string, string> = {
  'Java SE': 'Java',
  HTML5: 'HTML',
  Spring: 'Spring Boot',
  'Node npm': 'Node.js',
}

/**
 * Lo que va en un CV pero no es una tecnología que alguien elija para su
 * proyecto (técnicas, prácticas, herramientas de negocio). La portada no lo
 * enseña en su lista; cada CV sí.
 */
const CONCEPTS = new Set(['RAG', 'Agentes de IA', 'CI/CD'])
const NOT_A_TECH = new Set([...CONCEPTS, 'Salesforce'])

/** Para la portada: ni técnicas ni herramientas de negocio. */
export const isTechnology = (name: string) => !NOT_A_TECH.has(name)

/** Para los CV: las técnicas van en el texto, no como si fueran herramientas. */
export const isTool = (name: string) => !CONCEPTS.has(name)

export const canonicalTech = (name: string) => CANONICAL[name] ?? name

export const groupOf = (name: string): TechGroup => GROUP_OF[name] ?? 'Otras'

/** Agrupa en el orden de `TECH_GROUPS`, conservando el orden de cada lista; omite grupos vacíos. */
export function groupTechs(techs: Technology[]) {
  return TECH_GROUPS.map((group) => ({
    group,
    techs: techs.filter((tech) => groupOf(tech.name) === group),
  })).filter((entry) => entry.techs.length > 0)
}
