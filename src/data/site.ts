export const site = {
  name: 'Ivan Garcia Vega',
  role: 'Cofundador en EduSynth · Arquitecto de integraciones LMS & APIs',
  description:
    'Cofundador de EduSynth (QORASUITE). Arquitecto de integraciones LMS y APIs con más de 10 años en EdTech: PHP, Laravel, Moodle (MCCC) y Ruby.',
  url: 'https://igarcia53.github.io',
  email: 'iva.gar.veg@gmail.com',
  linkedin: 'https://www.linkedin.com/in/igarciavega/',
  twitter: 'https://twitter.com/ivangarciavega3',
  twitterHandle: '@ivangarciavega3',
  cvPath: '/cv/CV_Ivan_Garcia_Vega_full.pdf',
  ogImage: '/open-graph.png',
  ogImageAlt: 'Ivan Garcia Vega, EduSynth, LMS e integraciones EdTech.',
  locale: 'es',
  ogLocale: 'es_PE',
} as const;

export const knowsAbout = [
  'Arquitectura de integraciones',
  'APIs',
  'LMS',
  'Moodle',
  'PHP',
  'Laravel',
  'JavaScript',
  'Ruby',
  'MySQL',
  'Docker',
  'EdTech',
  'SIS',
] as const;

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/work/', label: 'Trayectoria' },
  { href: '/projects/', label: 'Proyectos' },
  { href: '/blog/', label: 'Blog' },
  { href: '/learn/', label: 'EdTech' },
  { href: '/media/', label: 'Media' },
] as const;

export const skills = [
  {
    label: 'Arquitectura',
    items: ['Integraciones', 'APIs', 'LMS', 'SIS'],
  },
  {
    label: 'Desarrollo',
    items: ['PHP', 'Laravel', 'JavaScript', 'Ruby'],
  },
  {
    label: 'Datos',
    items: ['MySQL', 'SQL Server'],
  },
  {
    label: 'Infraestructura',
    items: ['Docker', 'Git', 'WSL'],
  },
  {
    label: 'Plataformas',
    items: ['Moodle (MCCC)', 'Google Workspace'],
  },
] as const;
