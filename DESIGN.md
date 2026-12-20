---
name: Café Con Palito
description: Web del grupo de estudio Café Con Palito — tema oscuro navy, blanco roto y un único acento mostaza.
colors:
  navy: "#142545"
  cream: "#f4efe4"
  mustard: "#e3a82b"
  mustard-hover: "#efbd4f"
  bg-100: "#142545"
  bg-200: "#1c3157"
  bg-300: "#243c68"
  bg-raised: "#243c68"
  border: "#2e4570"
  border-strong: "#7686a6"
  ink: "#f4efe4"
  ink-muted: "#aeb4c2"
  success: "#6cc08b"
  danger: "#ee877c"
  cream-bg-100: "#f4efe4"
  cream-bg-200: "#ebe3d2"
  cream-bg-300: "#e1d7c2"
  cream-bg-raised: "#fbf8f1"
  cream-border: "#d8cdb6"
  cream-border-strong: "#8d8a85"
  cream-ink-muted: "#4b5873"
  ochre-ink: "#8a5d06"
typography:
  display:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "80px"
    fontWeight: 700
    lineHeight: "84px"
    letterSpacing: "-1.5px"
  display-tablet:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 700
    lineHeight: "68px"
    letterSpacing: "-1px"
  display-mobile:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "48px"
    letterSpacing: "-1px"
  headline:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: "56px"
    letterSpacing: "-0.5px"
  headline-mobile:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "-0.5px"
  title:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
  lead:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 300
    lineHeight: 1.625
  body:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Ubuntu, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.6px"
  mono:
    fontFamily: "Ubuntu Mono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 400
rounded:
  sm: "4px"
  md: "8px"
  xl: "16px"
  pill: "999px"
spacing:
  section-y: "112px"
  section-y-mobile: "80px"
  gutter: "24px"
  gutter-mobile: "16px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.mustard-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-secondary-hover:
    textColor: "{colors.mustard}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    height: "44px"
  surface:
    backgroundColor: "{colors.bg-200}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  project-card:
    backgroundColor: "{colors.cream-bg-100}"
    textColor: "{colors.navy}"
    rounded: "{rounded.xl}"
    padding: "32px"
  badge:
    backgroundColor: "{colors.bg-300}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
    height: "20px"
---

# Design System: Café Con Palito

## Overview

**Creative North Star: "La Cafetería del Instituto"**

La web es la mesa del bar del instituto a última hora de la tarde. Hay un navy profundo como fondo, un blanco roto del color de la espuma y un único palito mostaza que, como en la broma de la máquina, solo aparece en el momento especial. Todo es plano y tranquilo. La profundidad sale del color de las superficies y de sombras suaves teñidas de navy, no de degradados ni de cristal.

Ubuntu, en una escala amplia, da una voz cercana y algo técnica: titulares en negrita muy grandes y textos en peso ligero (300) que no compiten con ellos. La página alterna bandas navy y bandas crema para marcar el ritmo, igual que se alternan la taza y el plato. La identidad la cuentan los objetos de la historia (la taza, el palito y la foto de la máquina), no la decoración genérica.

La web no puede parecer nunca una agencia ni un SaaS corporativo: nada de degradados, cristal ni métricas de venta. Tampoco una plantilla genérica de IA, con hero centrado, tarjetas clónicas o morados neón, ni un portfolio «hacker» oscuro con verde terminal o efectos glitch.

**Key Characteristics:**
- Tema oscuro navy como base, con bandas crema (`.theme-cream`) alternas.
- Un solo acento, mostaza, que se usa con mucha mesura.
- Superficies planas con bordes finos y sombras teñidas de navy.
- Ubuntu: titulares en negrita con tracking negativo y textos en 300.
- Movimiento corto y suave (120–320 ms) que respeta `prefers-reduced-motion`.

## Colors

La paleta tiene tres colores de marca: navy de noche, crema de taza y mostaza de palito. Además hay una rampa de superficies navy y su espejo crema.

### Primary
- **Mostaza de Palito** (#e3a82b): el único acento. Se usa en la acción principal de cada pantalla, el subrayado de los titulares de sección, el indicador del nav, el anillo de foco y los datos destacados. Al pasar el ratón pasa a **Mostaza Encendida** (#efbd4f).

### Neutral
- **Navy de Noche** (#142545): fondo base (`bg-100`) y texto sobre mostaza.
- **Navy Mesa** (#1c3157): superficies y tarjetas (`bg-200`).
- **Navy Elevado** (#243c68): hover, skeleton y superficie levantada (`bg-300` / `bg-raised`).
- **Borde Fino** (#2e4570) y **Borde Marcado** (#7686a6): separadores y bordes de controles.
- **Blanco Espuma** (#f4efe4): texto principal en oscuro y fondo de las bandas crema.
- **Gris Azulado** (#aeb4c2): texto secundario y entradillas.
- **Ocre Tinta** (#8a5d06): sustituye a la mostaza como texto y foco sobre crema.
- Estados: éxito (#6cc08b) y error (#ee877c).

### Named Rules
**The One Palito Rule.** Solo hay un botón mostaza por pantalla. La portada tiene «Escríbenos», y el del navbar no aparece hasta haberla dejado atrás.

**The Ochre on Cream Rule.** Sobre crema, la mostaza no llega a contraste AA como texto. Ahí el texto y el foco de acento usan el ocre (#8a5d06); los rellenos mostaza se mantienen.

## Typography

**Display / Body:** Ubuntu (con ui-sans-serif y system-ui de respaldo). Es una humanista con un punto técnico que suena a gente que programa, no a marca.
**Mono:** Ubuntu Mono, para fragmentos técnicos.

### Hierarchy
- **Display** (700, 44 → 64 → 80px, interlineado 48/68/84px, tracking −1px → −1.5px): el titular de la portada y el «404».
- **Headline** (700, 32px/40px en móvil y 48px/56px desde `sm`, tracking −0.5px): titulares de sección (`h2`), el nombre en los CV y el cierre de la portada.
- **Title** (700, 28px/36px): nombres de proyecto y subtítulos dentro de una sección.
- **Lead** (300, 18–20px, interlineado relajado, máximo ~42rem): entradillas en `ink-muted`.
- **Body** (400 o 300, 16px, interlineado 1.625): texto corrido.
- **Label / Caption** (500, 12px/16px, tracking 0.6px, mayúsculas): overlines y kickers, a menudo con un número de sección mostaza («01») y un guion fino.

Los titulares llevan `text-wrap: balance` y los párrafos `text-wrap: pretty`.

## Layout

- Contenedor centrado de 1152px de máximo (`max-w-6xl`), con márgenes laterales de 16px en móvil y 24px desde `sm`.
- Ritmo vertical de sección: 80px en móvil y 112px desde `sm`. La portada ocupa como mucho `min(100svh, 64rem)`.
- El equipo va en una rejilla de filas centradas: 2 columnas en móvil y 3 o 4 en escritorio, según cuál deje más llena la última fila. Así escala hasta ~12 personas sin carrusel.
- Los proyectos se apilan en una sola columna. En escritorio, imagen y texto van a dos columnas y el lado alterna de un proyecto a otro.
- Las secciones navy y crema (`theme-cream`, con borde arriba y abajo) se alternan a todo el ancho.
- El navbar es fijo, de 64px; `scroll-margin-top` de 5.5rem compensa los saltos con `#`.
- Las separaciones habituales son 8, 12, 16 y 24px; entre bloques grandes, 56–64px.

## Elevation & Depth

La web es casi plana. En oscuro, la elevación se ve sobre todo en el color (`bg-200` → `bg-raised`). Las sombras son suaves, siempre teñidas de navy y nunca negras. Hay cinco niveles; en `.theme-cream` se vuelven más claros.

**Shadow Vocabulary (oscuro):**
- `xs` — `0 1px 2px rgba(5,12,28,.3), 0 1px 3px rgba(5,12,28,.2)`: superficies en reposo y botón primario.
- `sm` — `0 2px 6px rgba(5,12,28,.35), 0 1px 2px rgba(5,12,28,.3)`: hover de los botones (`.lift`).
- `md` — `0 12px 32px rgba(5,12,28,.5), 0 2px 6px rgba(5,12,28,.3)`: hover de las tarjetas enlazadas (`.lift-card`).
- `lg` / `xl` — reservadas para capas flotantes (sheet, popover).

### Named Rules
**The Never Animate Shadows Rule.** No se transiciona `box-shadow`. La sombra de hover vive en un `::before` y solo se anima su opacidad. El elemento sube con `transform`: 1px en los botones y 3px en las tarjetas. Al pulsar, se encoge a 0.97.

**The No Gradients, No Glass Rule.** No hay degradados de fondo ni `backdrop-filter` decorativo. La profundidad sale de las capas planas desplazadas, como la taza de la portada que se apoya sobre otra taza plana.

## Shapes

- Radios: 4px en badges y focos pequeños, 8px en controles y botones, 16px en paneles y tarjetas grandes, y píldora para acciones en fila, botones de icono y el subrayado de sección.
- Los bordes son de 1px (`border`); los controles secundarios llevan 2px (`border-strong`).
- La forma propia de la marca es la taza: rectángulo con esquinas superiores de 16px y la base en `50%`, usada para enmarcar la foto de la portada.
- El palito es una barra mostaza estrecha y redondeada, inclinada 24°.

## Components

### Buttons
Son cálidos y táctiles: suben 1px y se hunden al pulsar.
- **Primary:** relleno mostaza, texto navy, borde transparente de 2px y sombra `xs`. Al pasar el ratón pasa a Mostaza Encendida. Hay uno por pantalla.
- **Secondary:** fondo transparente con borde de 2px `border-strong` y texto `ink`. Al pasar el ratón, el borde y el texto pasan a `accent-ink`.
- **Ghost:** solo texto en `ink-muted`. Al pasar el ratón gana fondo `bg-300` y texto `accent-ink`.
- Tamaños: `sm` de 32px, `md` de 44px, `lg` de 52px e icono de 44px. La forma es de 8px por defecto o píldora.
- Foco: anillo de 2px en `focus` con separación de 2px, solo con teclado. Deshabilitado: opacidad al 50%.

### Section Heading
Es la firma de cada sección. Lleva un overline en mayúsculas con el número mostaza («01»), un guion fino y el kicker; debajo, el `h2` Headline, una entradilla Lead opcional y un subrayado mostaza de 48 × 4px en píldora.

### Cards / Surfaces
- **Surface** (`surface`): fondo `bg-200`, borde fino, 16px de radio y sombra `xs`.
- **Project card** (`lift-card`): va sobre la banda crema, con 16px de radio, borde fino y relleno de 16, 24 o 32px según el ancho. Al pasar el ratón sube 3px, pasa a `bg-raised` con borde `border-strong` y sombra `md`, y la imagen hace un zoom del 4%. Toda la tarjeta enlaza al repositorio mediante un enlace estirado en el título.
- **Person card:** es una tarjeta del mismo tamaño en la rejilla del equipo y enlaza a su CV cuando hay página.

### Badges
Son píldoras pequeñas de 20px de alto, con 4px de radio, texto de 12px en peso 500 y borde fino. En los proyectos se usan para «Lecciones aprendidas» (fondo `bg-200`) y «Tecnologías aprendidas» (contorno `border-strong`).

### Navigation
Barra fija de 64px con el logo (que gira −6° al pasar el ratón), los enlaces de sección y un indicador mostaza de 2px que se desliza bajo la sección activa. En móvil se convierte en un sheet lateral de 288px con los enlaces en filas de 48px y la acción primaria abajo.

### Contacto
- **Un solo verbo:** «Escríbenos» en toda la web; los asuntos van rellenos según lo que se busca (proyecto, sumarse, pedir un CV).
- **Copiar dirección:** junto a cada acción de correo importante aparece la dirección en texto, seleccionable, con un botón «Copiar dirección» que confirma con «Dirección copiada» (también para lectores de pantalla). Es la salida cuando `mailto:` no abre nada.
- **Cierre de la portada** (`#contacto`): banda navy (`bg-100`, distinta del pie) tras la crema de Proyectos, con «Escríbenos» (primario, asunto neutro), la dirección copiable y dos caminos: «¿Quieres aprender con nosotros?» (enlace «Quiero sumarme») y «¿Buscas perfiles?» (los CV a mano). Mientras se ve, el navbar esconde su botón mostaza.

### CV
- **Acción principal:** «Descargar CV (PDF)» en mostaza. Si falta el PDF, pasa a «Pide el CV de <Nombre>» hacia el correo del grupo. «Escríbeme» es secundario.
- **Cierre del CV:** superficie con «¿Te encaja <Nombre>?», las mismas acciones y, debajo, tarjetas de CV anterior y siguiente más «Ver todo el equipo».
- **Tecnologías:** a partir de 9 se agrupan por área (Lenguajes, Backend, IA, Frontend y móvil, Datos, Infraestructura) con etiqueta `caption` a la izquierda.
- **Línea de tiempo:** los puestos seguidos en la misma entidad comparten tarjeta. El enlace a la entidad dice «Web de la empresa» o «Web del centro», con icono de globo; el escudo queda reservado a certificados.

### Media
Las imágenes cargan sobre un skeleton (`bg-300` con un brillo de 1,4 s) y entran con un fundido de 320ms. Las capturas de proyecto van en 16:9.

## Do's and Don'ts

### Do:
- **Do** dejar visibles sin animación el titular, las acciones y la cabecera de los CV: `Reveal` es solo para lo que está por debajo del pliegue.
- **Do** reservar la mostaza (#e3a82b) para una acción principal por pantalla, los subrayados de sección, el foco y los datos destacados.
- **Do** usar el ocre (#8a5d06) para texto y foco de acento dentro de `.theme-cream`.
- **Do** alternar bandas navy y crema a todo el ancho para dar ritmo.
- **Do** teñir de navy todas las sombras y animar solo `transform` y `opacity`, en 120/200/320ms con `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **Do** desactivar parallax, lift y shimmer con `prefers-reduced-motion`.
- **Do** contar la identidad con los objetos de la historia: la taza, el palito y la máquina de café.
- **Do** diseñar el equipo como rejilla que escala a ~12 personas.

### Don't:
- **Don't** usar degradados, cristal ni `backdrop-filter` decorativo, ni el look de agencia o SaaS corporativo.
- **Don't** caer en la plantilla genérica de IA: hero centrado de manual, tarjetas clónicas sin jerarquía, morados o azules neón.
- **Don't** convertir la web en un portfolio «hacker»: nada de verde terminal, glitch ni estética de consola.
- **Don't** poner dos botones mostaza en la misma pantalla ni usar mostaza como texto sobre crema.
- **Don't** usar sombras negras puras ni transicionar `box-shadow`.
- **Don't** usar carruseles de una persona cada vez para el equipo.
