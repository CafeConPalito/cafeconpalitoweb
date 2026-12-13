/**
 * Profesorado del CFGS DAM, agrupado por asignatura.
 * Origen: `components/profesores.py`, donde era una lista plana de `rx.text`.
 * 10 asignaturas y 14 profesores en total.
 */
import type { Subject } from './types'

export const subjects: Subject[] = [
  // DAM 1º Curso
  {
    subject: 'Bases de Datos',
    year: 1,
    teachers: [{ name: 'José Francisco Márquez Díaz' }],
  },
  {
    subject: 'Programación',
    year: 1,
    teachers: [{ name: 'Miguel Llano Ríos' }],
  },
  {
    subject: 'Lenguaje de Marcas y Sistemas de Gestión',
    year: 1,
    teachers: [
      { name: 'Isabel de la Peña Muñoz' },
      { name: 'Jorge Jiménez Pérez-Higueras' },
      {
        name: 'Paula Calva Villegas',
        linkedin: 'https://www.linkedin.com/in/paula-calva-villegas-80519999/',
      },
    ],
  },
  {
    subject: 'Sistemas Informáticos',
    year: 1,
    teachers: [
      { name: 'Víctor Villegas Borge' },
      {
        name: 'Roberto Macho González',
        linkedin: 'https://www.linkedin.com/in/roberto-macho-gonz%C3%A1lez-01617660/',
      },
    ],
  },
  {
    subject: 'Entornos de Desarrollo',
    year: 1,
    teachers: [
      { name: 'Yolanda Moreno Aguero' },
      { name: 'María Jesús Lobato Cucurull', linkedin: 'https://www.linkedin.com/in/mjlobato/' },
    ],
  },

  // DAM 2º Curso
  {
    subject: 'Acceso a Datos',
    year: 2,
    teachers: [{ name: 'Inmaculada D. Cerdeiriña Del Tio' }],
  },
  {
    subject: 'Desarrollo de Interfaces',
    year: 2,
    teachers: [
      {
        name: 'Carlos Solano Hidalgo',
        linkedin: 'https://www.linkedin.com/in/carlos-solano-hidalgo-ba002857/',
      },
    ],
  },
  {
    subject: 'Programación de Servicios y Procesos',
    year: 2,
    teachers: [
      {
        name: 'Joaquín Franco Ros',
        linkedin: 'https://www.linkedin.com/in/joaqu%C3%ADn-franco-0144a4192/',
      },
    ],
  },
  {
    subject: 'Sistemas de Gestión Empresarial',
    year: 2,
    teachers: [
      {
        name: 'Claudia Torre Celeizábal',
        linkedin: 'https://www.linkedin.com/in/claudia-torre-celeiz%C3%A1bal/',
      },
    ],
  },
  {
    subject: 'Programación Multimedia y Dispositivos Móviles',
    year: 2,
    teachers: [
      {
        name: 'Jonatan Pérez López',
        linkedin: 'https://www.linkedin.com/in/jonatan-p-973499158/',
      },
    ],
  },
]
