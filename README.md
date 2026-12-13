# Café Con Palito — web

Web del equipo **Café Con Palito**: presentación del grupo, proyectos, agradecimientos al
profesorado del CFGS DAM y currículums individuales.

Es la reescritura en React de la versión anterior, hecha en
[Reflex](https://reflex.dev/) (Python) y conservada en `Aprendiendo-Reflex-Python`.
Mismo contenido, arquitectura distinta: los textos viven ahora en `src/data/` y las
vistas son responsive por CSS, sin duplicar el contenido por breakpoint.

## Stack

| Pieza | Elección |
| --- | --- |
| Base | Vite + React 19 + TypeScript |
| Estilos | Tailwind CSS v4 (tokens en `@theme`, sin `tailwind.config.js`) |
| Componentes | shadcn/ui (Radix + CVA) |
| Iconos | lucide-react, más `devicon@2.16.0` por CDN para los logos de tecnologías |
| Tipografía | Ubuntu y Ubuntu Mono (Google Fonts) |
| Animación | framer-motion, cargada de forma diferida vía `LazyMotion` |
| Rutas | react-router-dom |

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build -> dist/
npm run preview    # sirve dist/ con fallback a index.html
```

## Estructura

```
public/              Imágenes, logos y los CV en PDF (servidos desde la raíz)
scripts/
  optimize-assets.mjs  Copia y optimiza los assets del proyecto Reflex (uso manual)
src/
  components/        Componentes propios (Navbar, Hero, Timeline...)
  components/ui/     Primitivos de shadcn/ui
  data/              Todo el contenido del sitio, tipado
  lib/icons.tsx      Nombres de icono en kebab-case -> componentes de lucide
  pages/             Home, PersonPage, NotFound
  index.css          Tokens del sistema Café Con Palito y utilidades surface/caption/lift/skel
```

### Dónde tocar el contenido

Nada de texto vive en los componentes. Para cambiar la web se editan los datos:

- `src/data/people.ts` — integrantes y sus CV completos.
- `src/data/projects.ts` — proyectos del equipo.
- `src/data/teachers.ts` — profesorado, agrupado por asignatura y curso.
- `src/data/site.ts` — copys del hero, presentación del equipo, llamada a colaborar,
  agradecimientos, navegación y pie. La dirección de contacto es `site.email`, y solo
  aparece ahí.

**Añadir a alguien con página de CV propia**: añadir su objeto a `people.ts` con
`hasPage: true` y rellenar `contact`, `techStack`, `experience`, `education` y
`projects`. La ruta `/<slug>` aparece sola, no hay que tocar el router.
Con `hasPage: false` la persona sale en la home pero `/<slug>` redirige al inicio.

## Assets

`scripts/optimize-assets.mjs` copia los archivos desde el proyecto Reflex y los
optimiza. Ya se ejecutó una vez y `public/` está en el repositorio, así que solo hace
falta volver a lanzarlo si cambian los originales:

```bash
node scripts/optimize-assets.mjs "D:/Aprendiendo-Reflex-Python/assets"
```

Convierte todo a WebP (incluidos los WebP heredados, que venían sin comprimir: un
avatar de 598×795 ocupaba 835 kB), limita el lado mayor a 1600 px, trata los logos
sin pérdida porque son planos y con alfa, copia los PDF tal cual y genera los iconos
del navegador. En total, 7,4 MB → 2,1 MB. Al terminar imprime las dimensiones de cada
imagen, que son las que van en los atributos `width`/`height` del marcado.

## Despliegue

Es una SPA: el servidor debe devolver `index.html` para cualquier ruta, o `/albano`
dará 404 al recargar. En Netlify, Vercel o Cloudflare Pages es la opción de
*SPA fallback*; en Nginx, `try_files $uri /index.html;`.

## Notas

- El equipo se muestra en filas centradas (`src/components/Team.tsx`): 2 columnas en
  móvil y tableta, y 3 o 4 en escritorio según cuál deje la última fila más llena
  (5 → 3 + 2, 7 → 4 + 3, 12 → 4 × 3). Si una fila no se completa, queda centrada.
  Basta con añadirlos a
  `people.ts`; la tira de tecnologías de «Qué hacemos» se calcula con los `techStack`
  de todos, así que también crece sola.
- Las secciones alternan navy y crema. La banda clara es la clase `.theme-cream`
  (en `index.css`): redefine los tokens en el propio elemento, de modo que todo lo
  que va dentro cambia de tema sin tocar su código. Sobre crema, `accent-ink` pasa
  a un ocre oscuro para que el texto de acento llegue a contraste AA.
- La acción principal es «Contáctanos». En la home, el botón del navbar aparece al
  dejar atrás la portada, que ya lleva el suyo: nunca hay dos mostaza a la vez.
- El estilo sigue el sistema de diseño **Café Con Palito**: navy `#142545`, blanco roto
  `#f4efe4` y mostaza `#e3a82b` como acento escaso (una acción principal por pantalla;
  sobre mostaza, siempre texto navy). Tipografía Ubuntu 300/400/500/700 (300 para textos largos), radios 8/16 px,
  sombras suaves teñidas de navy y sin degradados. Los tokens viven en `:root` dentro
  de `src/index.css` con los mismos nombres que en el sistema (`bg-100`, `ink`,
  `accent-ink`...), y se usan como utilidades (`bg-bg-200`, `text-ink-muted`).
- Los botones y enlaces con forma de botón usan `buttonVariants()` de
  `src/components/ui/button.tsx` (`primary` · `secondary` · `ghost`, `shape: 'pill'`).
- Las imágenes van con `<Img>` (`src/components/Img.tsx`): skeleton mientras descargan y
  fundido al entrar, como pide el sistema.
- El sitio es solo modo oscuro: `index.html` lleva `class="dark"` fijo y los tokens
  de `:root` y `.dark` son los mismos.
- Los iconos de marca (GitHub, LinkedIn, Instagram) van como SVG propios en
  `src/lib/icons.tsx`: lucide v1 retiró los iconos de marca.
- Las clases `devicon-*` de `src/data/` dependen de la hoja de estilos del CDN que
  carga `index.html`. Si los logos de tecnologías salen como cuadros vacíos, es eso.
- Los enlaces del menú no usan el `scroll-behavior` del navegador: los desplaza
  `scrollToSection` (`src/lib/smooth-scroll.ts`), con duración según la distancia,
  interrumpible con rueda, toque o teclado, y sin animación si el sistema pide menos
  movimiento. En móvil el desplazamiento empieza cuando la hoja del menú ya se cerró.
- Las tarjetas enlazadas usan `.lift-card` (en `index.css`, fuera de `@layer` para que
  su hover gane a las utilidades de color): suben 3 px, pasan a `bg-raised` y ganan
  `shadow-md`; la imagen con `.zoom-media` hace un zoom suave.
- El fondo no es un color plano: `src/components/Backdrop.tsx` pinta, detrás de todo,
  formas grandes con el motivo de la taza, palitos y rejillas de puntos en tonos navy
  muy cercanos al fondo, más un grano fino fijo. Las formas se mueven con el scroll a
  velocidades distintas (parallax, solo `transform`) y se quedan quietas con «reducir
  movimiento». Para moverlas o añadir más, se edita la lista `SHAPES`.
