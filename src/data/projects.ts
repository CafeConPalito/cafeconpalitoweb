/**
 * Proyectos del equipo, del más reciente al más antiguo.
 * Origen de los tres primeros del ciclo: `views/main/projects.py`.
 */
import type { Project } from './types'

export const projects: Project[] = [
  {
    name: 'Agentic OS',
    team: ['albano'],
    description:
      'Una aplicación de escritorio que reparte el trabajo de un proyecto de software entre varios asistentes de IA, cada uno con su papel, y deja a la persona revisar y aprobar cada paso. Funciona sobre Claude Code y Antigravity CLI: cada agente trabaja en una terminal real con human-in-the-loop, y se combinan en pipelines multiagente (Requisitos → Arquitectura → Desarrollo → QA → Despliegue). Incluye RAG 100 % local, un grafo de conocimiento y dictado por voz. Se desarrolló con Spec-Driven Development: 26 fases, 31 ADR y unos 500 commits en menos de un mes.',
    image: '/data/agentic_os/1.webp',
    images: [
      '/data/agentic_os/1.webp',
      '/data/agentic_os/2.webp',
      '/data/agentic_os/3.webp',
      '/data/agentic_os/4.webp',
    ],
    github: 'https://github.com/CafeConPalito/AgenticOS',
    lessons: [
      'Spec-Driven Development',
      'Orquestación multiagente',
      'RAG local y búsqueda híbrida',
      'Grafos de conocimiento',
      'Human-in-the-loop',
      'Decisiones de arquitectura (ADR)',
    ],
    techs: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tauri', 'Rust', 'ONNX', 'Whisper', 'MCP'],
  },
  {
    name: 'Web Café con Palito V2',
    team: ['albano'],
    description:
      'La web que estás viendo: rehecha desde cero para mostrar los proyectos y los currículums del equipo. Es una SPA con un sistema de diseño propio, pensada para crecer con el grupo: cada integrante y cada proyecto nuevo se añade desde los datos, sin tocar las páginas.',
    image: '/projects/web_v2.webp',
    github: 'https://github.com/CafeConPalito/cafeconpalitoweb',
    lessons: [
      'Sistemas de diseño',
      'Accesibilidad',
      'Rendimiento web',
      'Diseño responsive',
      'Animación de interfaces',
    ],
    techs: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'shadcn/ui'],
  },
  {
    name: 'Acortador de URLs',
    team: ['albano'],
    description:
      'Un acortador de URLs sencillo pero funcional, montado en un par de tardes para experimentar con tecnologías nuevas. El backend genera un identificador corto, lo guarda en Redis y redirige a la URL original al visitar el enlace acortado.',
    image: '/projects/acortador.webp',
    github: 'https://github.com/TerciodeMarte/URL-Shortener',
    lessons: ['Bases de datos en memoria', 'Diseño de APIs', 'Despliegue'],
    techs: ['Python', 'uv', 'Redis', 'JavaScript'],
  },
  {
    name: 'Chikara',
    team: ['albano', 'carmen', 'daniel', 'ramiro'],
    description:
      'Este proyecto busca inspirar y motivar a las personas mediante contenido positivo, ayudando a superar desafíos diarios y alcanzar metas. Permite crear motivaciones personales, compartirlas públicamente para inspirar a otros y recibir apoyo de la comunidad para lograrlas.',
    image: '/projects/chikara.webp',
    github: 'https://github.com/CafeConPalito/TFCProyectoChikara',
    lessons: [
      'Arquitectura de Microservicios',
      'API Rest',
      'Base de datos no-relacionales',
      'Desarrollo de Aplicaciones Moviles',
      'Diseño de Interfaces Responsivas',
      'CI/CD',
      'Documentación de Proyectos',
    ],
    techs: ['MongoDB', 'FastAPI', 'GitLab CI/CD', 'MS Azure', 'Kotlin'],
  },
  {
    name: 'Proyecto VaX',
    team: ['albano', 'carmen', 'daniel', 'ramiro'],
    description:
      'El proyecto busca crear un clon de Steam, una plataforma digital para comprar, descargar y gestionar videojuegos. Incluye funciones clave como cuentas de usuario, tienda virtual y descarga automática de juegos. El enfoque será ofrecer una interfaz intuitiva, segura y escalable, compatible con múltiples dispositivos.',
    image: '/projects/vax.webp',
    github: 'https://github.com/CafeConPalito/ProyectoVax',
    lessons: [
      'Aplicaciones Cliente-Servidor',
      'Despliegue en Cloud',
      'Diseño de Videojuegos',
      'GitFlow',
    ],
    techs: ['PostgreSQL', 'Sockets', 'JavaFX', 'Hibernate', 'AWS', 'Google Cloud'],
  },
  {
    name: 'Agilizando Mentes II',
    team: ['albano', 'carmen', 'daniel', 'ramiro'],
    description:
      'El proyecto consiste en desarrollar aplicaciones para mejorar el cálculo mental en alumnos de 1º a 4º de la ESO, con niveles de dificultad ajustados por curso. Incluirá ejercicios como divisiones simples, cálculo de restos y el uso del algoritmo de Euclides para el máximo común divisor. Además, las aplicaciones deberán ser accesibles y fáciles de usar.',
    image: '/projects/agilizando.webp',
    github: 'https://github.com/CafeConPalito/AgilizandoMentes2',
    lessons: [
      'Toma de Requisitos',
      'Trabajo en equipo',
      'Gestión de recursos y tiempo',
      'Diseño UX/UI',
      'Base de Datos Relacionales',
    ],
    techs: ['MySQL', 'Docker', 'Java Swing', 'JDBC', 'JUnit', 'Maven'],
  },
]
