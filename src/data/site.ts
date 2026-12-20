/** Textos generales del sitio. Origen: `views/main/home.py` y `views/main/appreciation.py`. */

export const site = {
  name: 'Café Con Palito',
  logo: '/logo-negative-rb.webp',
  logoMark: '/logo-simple-negative-rb.webp',
  tagline: 'Somos un grupo de estudio de programación de Cantabria: aprendemos programando, juntos, y crecemos como equipo.',
  /** Buzón de contacto del equipo. Es el único sitio donde aparece la dirección. */
  email: 'contacto@cafeconpalito.com',
} as const

export const nav = [
  { label: 'Inicio', icon: 'house', href: '#inicio' },
  { label: 'Qué hacemos', icon: 'lightbulb', href: '#que-hacemos' },
  { label: 'Equipo', icon: 'users', href: '#equipo' },
  { label: 'Proyectos', icon: 'square-kanban', href: '#proyectos' },
] as const

/** Organización de GitHub del grupo, enlazada desde el pie. */
export const githubOrg = 'https://github.com/CafeConPalito'

/**
 * Portada: una sola idea y una acción. Somos un grupo de estudio, no una
 * empresa: el tono es cercano y la ayuda en desarrollos es una posibilidad,
 * no un servicio que se vende. La historia del nombre vive en `team.origin`.
 */
export const hero = {
  kicker: 'Grupo de estudio de programación · Santander',
  title: 'Aprendemos programando, juntos.',
  lead: 'Somos un grupo de estudio de programación: nos formamos y crecemos en equipo. Y si tu proyecto necesita una mano con el desarrollo, nos la puedes pedir.',
  secondaryCta: { label: 'Conoce al equipo', href: '#equipo' },
  image: '/maquina.webp',
  imageAlt: 'La máquina de café que nunca daba palitos',
} as const

/** Qué hacemos, en fichas. Primero lo que somos (aprender) y al final la ayuda. */
export const services = {
  kicker: 'Qué hacemos',
  title: 'Un equipo para aprender y construir',
  lead: 'Nos juntamos para seguir formándonos más allá de las clases, con proyectos de verdad.',
  items: [
    {
      icon: 'book-open',
      title: 'Estudiamos juntos',
      body: 'Compartimos lo que aprende cada uno, resolvemos dudas y nos ponemos al día con tecnologías nuevas.',
    },
    {
      icon: 'square-kanban',
      title: 'Hacemos proyectos reales',
      body: 'Aplicaciones completas, de la toma de requisitos al despliegue, trabajando como un equipo de desarrollo.',
    },
    {
      icon: 'users',
      title: 'Crecemos como equipo',
      body: 'Revisamos el código entre todos y hay sitio para quien quiera sumarse y aprender con nosotros.',
    },
    {
      icon: 'hand-helping',
      title: 'Echamos una mano',
      body: 'Si tienes una idea o un proyecto que necesita ayuda con el desarrollo, escríbenos y lo vemos juntos.',
    },
  ],
  techTitle: 'Tecnologías con las que trabajamos',
} as const

/**
 * Contacto. Un solo verbo en toda la web («Escríbenos») y asuntos ya
 * rellenos según lo que busque quien escribe.
 */
export const contact = {
  label: 'Escríbenos',
  copyLabel: 'Copiar dirección',
  copiedLabel: 'Dirección copiada',
  copyFailedLabel: 'No se ha podido copiar: la dirección ya está seleccionada, pulsa Ctrl+C (o mantén pulsado en el móvil).',
  subjects: {
    /** Para los botones que hablan a todo el mundo. */
    general: 'Hola, Café Con Palito',
    project: 'Tengo un proyecto',
    join: 'Quiero sumarme',
    /** El nombre de la persona se añade detrás. */
    cvRequest: 'Me gustaría recibir el CV de',
  },
} as const

/** Llamada para sumarse al grupo: el público que quiere aprender con nosotros. */
export const join = {
  title: '¿Quieres aprender con nosotros?',
  body: 'Hay sitio para quien quiera sumarse: estudiamos juntos, hacemos proyectos y revisamos el código entre todos.',
  cta: 'Quiero sumarme',
} as const

/** Cierre de la portada: tras los proyectos, una última mano tendida. */
export const closing = {
  title: '¿Hablamos?',
  body: 'Tanto si tienes un proyecto que necesita una mano como si quieres aprender con nosotros, escríbenos.',
  /** Caminos según quién llega: cada uno con su destino. */
  routes: {
    join: { title: '¿Quieres aprender con nosotros?', cta: 'Quiero sumarme' },
    recruit: { title: '¿Buscas perfiles?', body: 'Aquí tienes el currículum de cada integrante.' },
  },
} as const

/** Llamada a colaborar: cierra la sección «Qué hacemos» y el pie. */
export const collaboration = {
  title: '¿Tienes un proyecto en mente?',
  body: 'Además de aprender, nos gusta ayudar. Si tienes una idea que quieras sacar adelante, escríbenos.',
} as const

/**
 * Sobre el equipo: el objetivo y la historia del nombre, que antes
 * ocupaban la portada.
 */
export const team = {
  kicker: 'Sobre nosotros',
  title: 'El equipo',
  intro:
    'Nuestro objetivo es crear un ambiente de aprendizaje y colaboración para todas las personas que desean aprender y crecer en el mundo de la programación.',
  origin: {
    title: 'De dónde viene el nombre',
    /** El texto lleva un enlace en medio, así que va troceado. */
    before:
      'Surgimos como equipo cuando empezamos a estudiar el CFGS Desarrollo de Aplicaciones Multiplataforma (DAM) durante el curso 2021-2022 en el ',
    link: { label: 'IES Augusto González de Linares', url: 'https://www.iesaglinares.com/' },
    after: '.',
    anecdote:
      'En nuestro tiempo libre nos juntábamos para tomar un café y hablar sobre las clases, nuestra broma era que el día que la máquina de café diera palitos, sería un día especial, porque nunca los daba.',
    closing:
      'En cuanto tuvimos la oportunidad de crear un proyecto en común, decidimos que nuestro nombre de equipo sería Café con Palito, para invocar a la fortuna.',
  },
} as const

export const appreciation = {
  kicker: 'CFGS DAM · Promoción 2022-2024',
  title: '¡Gracias!',
  lead: 'De esta clase del IES Augusto González de Linares nació Café Con Palito.',
  leadLink: 'Así empezó todo',
  /** Al final de la página: quien llega por aquí, que vea en qué andamos ahora. */
  next: { title: 'Seguimos aprendiendo juntos', body: 'El grupo sigue: hacemos proyectos, nos revisamos el código y estamos abiertos a quien quiera sumarse.', cta: 'Mira en qué andamos ahora' },
  intro: [
    'Este espacio es para agradecer a todos los profesores y compañeros que nos han acompañado en nuestro camino. Sin vuestro apoyo, no podríamos haber llegado tan lejos.',
    'Muchas gracias a todos los profesores por la infinita paciencia, ya sabemos que no es fácil lidiar con nosotros, pero gracias a vosotros hemos aprendido mucho y hemos crecido como personas y como profesionales.',
  ],
  teachersIntro:
    'El siguiente listado es para darles visibilidad y agradecerles por todo lo que han hecho por nosotros.',
  outro:
    'Y a nuestros compañeros, gracias por las risas, por los momentos difíciles que compartimos y por estar ahí incluso en los días más complicados. Aguantarnos mutuamente no siempre fue fácil, pero juntos superamos cada obstáculo, y eso nos hizo más fuertes. Aunque cada uno siga su camino, siempre recordaremos los buenos momentos que pasamos juntos.',
  closing: 'Recordad que siempre podéis contar con nosotros para lo que necesitéis. ¡Gracias por todo!',
  photo: '/appreciation.webp',
  photoAlt: 'Foto grupal de la promoción 2022-2024',
} as const

export const footer = {
  blurb: 'Grupo de estudio nacido en el CFGS DAM del IES Augusto González de Linares (Santander).',
  /** Lema de la marca: se usa tal cual, en pies, firmas y créditos. */
  motto: 'Made By Café Con Palito with ❤️',
} as const
