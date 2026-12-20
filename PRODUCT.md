# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Tres públicos con el mismo peso; ninguno manda sobre los demás:

- **Empresas y reclutadores** que quieren conocer a los integrantes: entran a ver el equipo, los proyectos y los CV individuales.
- **Gente que quiere sumarse**: estudiantes o desarrolladores que buscan un grupo con el que seguir aprendiendo.
- **Alguien con un proyecto** que necesita una mano con el desarrollo.

Público secundario: el profesorado y los compañeros del CFGS DAM, a quienes va dirigida la página de agradecimientos (`/agradecimientos`).

## Product Purpose

Presentar a Café Con Palito, un grupo de estudio nacido en el CFGS Desarrollo de Aplicaciones Multiplataforma (DAM) del IES Augusto González de Linares (Santander, curso 2021-2022). La web cuenta quiénes son, qué proyectos han hecho juntos y aloja el CV de cada integrante.

El éxito es:
1. Que los visitantes lean las páginas de CV (`/<slug>`) y descarguen los PDF.
2. Que escriban a `contacto@cafeconpalito.com`.

## Positioning

Es un grupo de estudio, no una empresa que vende software. Se juntan para seguir formándose fuera de clase con proyectos reales, revisan el código entre todos y, si alguien lo necesita, echan una mano con un desarrollo. La ayuda es una posibilidad, no un servicio. El nombre viene de una broma de la cafetería del instituto: la máquina de café nunca daba palitos.

## Operating Context

- Web pública en español, desplegada con Docker y nginx en un VPS detrás de Nginx Proxy Manager.
- Las páginas se prerenderizan (SSR en el build) para SEO y Open Graph. Cada persona tiene su imagen OG en `public/og/`.
- Los integrantes editan el contenido en `src/data/` (`site.ts`, `people.ts`, `projects.ts`, `teachers.ts`). Ningún texto vive en los componentes.

## Capabilities and Constraints

- Stack actual: Vite + React 19 + TypeScript, Tailwind CSS v4 (tokens en `@theme`), shadcn/ui, framer-motion con `LazyMotion` y react-router-dom.
- Rutas: la portada (`#inicio`, `#que-hacemos`, `#equipo`, `#proyectos`, `#contacto`), `/agradecimientos` (antes era una sección de la portada; `/#agradecimientos` redirige) y una página de CV por cada integrante con `hasPage: true`, generada sin tocar el router.
- Ahora hay 5 integrantes en `people.ts`, de los cuales 4 tienen página de CV (Albano, Daniel, Ramiro e Isabel; Carmen no). Prevén llegar a unos 12: todo diseño de equipo tiene que escalar a una rejilla de ~12 personas, nada de carruseles de uno en uno.
- La dirección de contacto solo aparece en `site.email`.

## Brand Commitments

- Nombre: **Café Con Palito**. Logos: `public/logo-negative-rb.webp` y `public/logo-simple-negative-rb.webp`.
- Lema, que se usa tal cual: «Made By Café Con Palito with ❤️».
- Voz: cercana, en primera persona del plural («aprendemos juntos», «echamos una mano»). Nunca comercial ni de venta.
- La historia de la máquina de café (`public/maquina.webp`) forma parte de la identidad.

## Evidence on Hand

- Fotos de los integrantes en `public/img/` y CV en PDF en `public/data/`.
- Capturas de los proyectos en `public/projects/` y `public/data/`: Agentic OS, Web V2, Acortador de URLs, Chikara, Proyecto VaX y Agilizando Mentes II.
- Foto de grupo de la promoción 2022-2024 (`public/appreciation.webp`) y listado del profesorado (`src/data/teachers.ts`).
- No hay testimonios, clientes, cifras ni casos de éxito comerciales. No hay que inventarlos.

## Product Principles

1. Primero es un grupo que aprende; la ayuda en desarrollos viene después, como algo secundario.
2. El trabajo de cada persona tiene que poder encontrarse: llegar a un CV o a un PDF nunca debe costar más de un clic desde el equipo.
3. Escribir al grupo tiene que ser fácil y no dar sensación de compromiso.
4. Debe aguantar que el grupo crezca: añadir personas o proyectos no debe obligar a rediseñar.
5. Es honesta y tiene historia propia: se cuentan el origen y el agradecimiento, sin adornos corporativos.

## Accessibility & Inclusion

Sin requisitos especiales: buenas prácticas WCAG 2.2 AA por defecto.
