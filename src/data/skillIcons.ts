import {
  BrainCircuit,
  Database,
  DatabaseZap,
  SearchCheck,
  Sparkles,
  Trees,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMailchimp,
  siPhp,
  siPrestashop,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'
import { deviconPaths } from './deviconPaths'

/**
 * Icono de cada tecnología del stack.
 *  - `brand`: logotipo oficial (Simple Icons / Devicon) en un solo color.
 *  - `lucide`: icono genérico para conceptos sin logotipo (ETL, Machine Learning…).
 * `hex` es el color de marca; el componente lo ajusta para que contraste en cada tema.
 */
export type SkillIcon =
  | { kind: 'brand'; path: string; viewBox: string; hex: string }
  | { kind: 'lucide'; Icon: LucideIcon; hex: string }

const si = (icon: { path: string; hex: string }): SkillIcon => ({
  kind: 'brand',
  path: icon.path,
  viewBox: '0 0 24 24',
  hex: `#${icon.hex}`,
})
const dev = (key: keyof typeof deviconPaths, hex: string): SkillIcon => ({
  kind: 'brand',
  ...deviconPaths[key],
  hex,
})
const lucide = (Icon: LucideIcon, hex: string): SkillIcon => ({ kind: 'lucide', Icon, hex })

export const skillIcons: Record<string, SkillIcon> = {
  // Lenguajes
  Python: si(siPython),
  JavaScript: si(siJavascript),
  TypeScript: si(siTypescript),
  PHP: si(siPhp),
  Java: dev('java', '#E76F00'),
  SQL: lucide(Database, '#4479A1'),

  // Datos e IA
  'Machine Learning': lucide(BrainCircuit, '#8B5CF6'),
  XGBoost: lucide(Trees, '#189FDD'),
  'LLMs Locales (Gemma 2)': lucide(Sparkles, '#4285F4'),
  ETL: lucide(Workflow, '#10B981'),
  'SQL / NoSQL': lucide(DatabaseZap, '#47A248'),

  // Desarrollo web
  React: si(siReact),
  HTML5: si(siHtml5),
  CSS3: si(siCss),
  'Tailwind CSS': si(siTailwindcss),
  PrestaShop: si(siPrestashop),
  'SEO Técnico': lucide(SearchCheck, '#458CF5'),

  // Herramientas
  Git: si(siGit),
  GitHub: si(siGithub),
  AWS: dev('aws', '#FF9900'),
  Azure: dev('azure', '#0078D4'),
  Mailchimp: si(siMailchimp),
}
