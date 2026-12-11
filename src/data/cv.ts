export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  highlights: string[]
  tech: string[]
}

export interface ProjectItem {
  title: string
  summary: string
  problemSolved: string
  tech: string[]
  githubUrl?: string
  demoUrl?: string
  image?: string
  /** Pasos del flujo del proyecto, para el diagrama de la tarjeta destacada */
  pipeline?: string[]
}

export interface EducationItem {
  degree: string
  /** Nombre corto para el gráfico de la ruta de aprendizaje */
  short: string
  institution: string
  period: string
  level?: string
  details?: string
  topics?: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface LanguageItem {
  name: string
  level: string
  /** Bandera a mostrar (ver components/Flag.tsx) */
  flag: 'ca' | 'es' | 'gb'
}

export const personalInfo = {
  name: 'Valentín Sánchez Arisa',
  shortName: 'Valentín Sánchez',
  role: 'Desarrollador de Software & Analista de Datos',
  headline:
    'Desarrollador de software con experiencia en entornos web y aplicaciones multiplataforma. Enfocado en construir soluciones prácticas combinando desarrollo de aplicaciones con modelos predictivos y análisis de datos.',
  location: 'Pineda de Mar, Barcelona',
  email: 'vsanchezarisa@gmail.com',
  github: 'https://github.com/vsanchezarisa',
  linkedin: 'https://www.linkedin.com/in/valentín-sánchez-arisa',
  cvPath: '/CV-ValentinSanchez.pdf',
}

export const experience: ExperienceItem[] = [
  {
    role: 'Desarrollador Web',
    company: 'Yumapol S.L.',
    period: 'Oct 2024 - Oct 2026',
    location: 'Mataró, España',
    highlights: [
      'Desarrollo y mantenimiento continuo de sitio web corporativo y tienda online basada en PrestaShop.',
      'Programación, personalización e integración de módulos a medida con HTML5, CSS, JavaScript, PHP y MySQL.',
      'Optimización técnica de SEO on-page (estructura, rendimiento y contenidos) y gestión de campañas de fidelización en Mailchimp.',
    ],
    tech: ['PrestaShop', 'PHP', 'JavaScript', 'HTML5', 'CSS', 'MySQL', 'Mailchimp'],
  },
  {
    role: 'Técnico de Sistemas',
    company: 'Hospital Sant Jaume de Calella',
    period: 'Sep 2022 - Ene 2023',
    location: 'Calella, España',
    highlights: [
      'Soporte técnico directo y resolución rápida de incidencias para personal sanitario en un entorno crítico.',
      'Mantenimiento preventivo, reparación de hardware y gestión de equipos y sistemas.',
    ],
    tech: ['Soporte IT', 'Hardware', 'Sistemas', 'Redes'],
  },
]

export const projects: ProjectItem[] = [
  {
    title: 'Xaubet Intelligence',
    summary:
      'Sistema de análisis predictivo y enriquecimiento automatizado de bases de datos impulsado por IA.',
    problemSolved:
      'Combina modelos de Machine Learning (XGBoost) con Modelos de Lenguaje Locales (Gemma 2) para predecir comportamientos, automatizar el análisis de datos y generar respuestas personalizadas sin depender de APIs de pago.',
    tech: ['Python', 'XGBoost', 'Gemma 2 (LLM Local)', 'Machine Learning', 'Análisis de Datos'],
    githubUrl: 'https://github.com/vsanchezarisa/XaubetIntelligence',
    pipeline: ['Base de datos', 'XGBoost', 'Gemma 2 local', 'Respuestas personalizadas'],
  },
]

export const education: EducationItem[] = [
  {
    degree: 'Grado en Ciencia de Datos',
    short: 'Ciencia de Datos',
    institution: 'Universidad Europea de Valencia',
    period: 'Sep 2026 - Actualidad',
    level: 'Nivel MEC: 6',
    details:
      'Estadística, álgebra lineal, análisis avanzado de datos y diseño y entrenamiento de modelos predictivos de Machine Learning e IA.',
    topics: ['Estadística', 'Álgebra lineal', 'Análisis avanzado de datos', 'Modelos predictivos', 'Machine Learning e IA'],
  },
  {
    degree: 'Curso de Especialización en IA y Big Data (IA & BD)',
    short: 'IA & BD',
    institution: 'Institut Sa Palomera, Blanes',
    period: 'Sep 2025 - May 2026',
    level: 'Nivel MEC: 5',
    details:
      'Machine Learning, procesos ETL, bases de datos SQL y NoSQL, programación aplicada con Python, cloud computing y automatización.',
    topics: ['Machine Learning', 'Procesos ETL', 'SQL y NoSQL', 'Python', 'Cloud computing', 'Automatización'],
  },
  {
    degree: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)',
    short: 'DAM',
    institution: 'Escola Pia Santa Anna, Mataró',
    period: 'Sep 2023 - Jun 2025',
    level: 'Nivel MEC: 5',
    details:
      'Programación orientada a objetos (Java), desarrollo web y backend (JavaScript, PHP), bases de datos y control de versiones con Git.',
    topics: ['POO con Java', 'Desarrollo web', 'Backend (JavaScript, PHP)', 'Bases de datos', 'Git'],
  },
  {
    degree: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
    short: 'SMR',
    level: 'Nivel MEC: 4',
    institution: 'Escola Freta, Calella',
    period: 'Sep 2021 - Jun 2023',
    details:
      'Administración de sistemas operativos (Windows y Linux), redes locales, servicios en red, seguridad informática básica y soporte de hardware.',
    topics: ['Windows y Linux', 'Redes locales', 'Servicios en red', 'Seguridad informática', 'Hardware'],
  },
]

export const languages: LanguageItem[] = [
  { name: 'Catalán', level: 'Nativo', flag: 'ca' },
  { name: 'Castellano', level: 'Nativo', flag: 'es' },
  { name: 'Inglés', level: 'B2', flag: 'gb' },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Lenguajes',
    items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Java', 'SQL'],
  },
  {
    category: 'Datos e IA',
    items: ['Machine Learning', 'XGBoost', 'LLMs Locales (Gemma 2)', 'ETL', 'SQL / NoSQL'],
  },
  {
    category: 'Desarrollo Web',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'PrestaShop', 'SEO Técnico'],
  },
  {
    category: 'Herramientas',
    items: ['Git', 'GitHub', 'AWS', 'Azure', 'Mailchimp'],
  },
]