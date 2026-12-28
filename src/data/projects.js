/**
 * Lista de proyectos del portfolio.
 *
 * Campos de cada proyecto:
 * - `context`: subtítulo breve de contexto que aparece arriba del título.
 * - `status` (opcional): badge sutil de estado (ej. "En desarrollo"). Omitilo o dejalo vacío si no aplica.
 * - `repoUrl`: enlace al repositorio en GitHub. Si queda vacío (""), se muestra "Código disponible próximamente".
 * - `demoUrl` (opcional): enlace a una demo publicada si existe.
 */

export const projects = [
  {
    id: 'educacion-desarrollo-productivo',
    context: 'Proyecto grupal · Laboratorio de Datos, UBA',
    title: 'Educación y desarrollo productivo en Argentina',
    description:
      'Análisis exploratorio de datos abiertos (Censo 2022 y padrones nacionales) para evaluar la relación entre establecimientos educativos y actividad productiva en Argentina. Incluye calidad de datos (GQM), modelado relacional en 3FN, consultas SQL y visualizaciones.',
    technologies: ['Python', 'Pandas', 'SQL', 'DuckDB', 'Matplotlib'],
    repoUrl: 'https://github.com/jazzmindos/TP-labo-datos.git',
    demoUrl: '',
  },
  {
    id: 'speakup-kids-teens',
    context: 'Proyecto individual · Fundación Pescar',
    status: 'En desarrollo',
    title: 'SpeakUp Kids & Teens',
    description:
      'Sistema de reservas de clases de inglés y lógica de cálculo de precios y descuentos, desarrollado para automatizar la gestión de turnos y tarifas.',
    technologies: ['JavaScript', 'Node.js', 'Git/GitHub'],
    repoUrl: 'https://github.com/jazzmindos/proyecto-integrador-individual',
    demoUrl: '',
  },
  {
    id: 'byte-cafe',
    context: 'Proyecto grupal · Fundación Pescar',
    status: 'En desarrollo',
    title: 'Byte Cafe',
    description:
      'Plataforma web de reservas para un espacio híbrido de cybercafé y estudio/coworking. Trabajo colaborativo en identidad visual, diseño de interfaz y flujo de reserva de puestos.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'airmiles',
    context: 'Proyecto grupal · Algoritmos y Estructuras de Datos, UBA',
    title: 'AirMiles',
    description:
      'Sistema de fidelidad de aerolínea implementado en Java para gestionar cuentas y millas usando árboles binarios de búsqueda (ABB), heaps con handles y tries con foco en la eficiencia algorítmica.',
    technologies: ['Java', 'Estructuras de datos'],
    repoUrl: '',
    demoUrl: '',
  },
];
