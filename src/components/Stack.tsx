import type { CSSProperties } from 'react'
import { BrainCircuit, Code2, Globe, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/cv'
import { skillIcons, type SkillIcon } from '../data/skillIcons'
import { SectionHeader } from './SectionHeader'

const categoryIcons: Record<string, LucideIcon> = {
  Lenguajes: Code2,
  'Datos e IA': BrainCircuit,
  'Desarrollo Web': Globe,
  Herramientas: Wrench,
}

// --- Ajuste del color de marca para que contraste en cada tema ---
type RGB = [number, number, number]
const toRgb = (hex: string): RGB => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const toHex = (c: RGB) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB
const luminance = ([r, g, b]: RGB) => {
  const f = (v: number) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
function themedColors(hex: string) {
  const c = toRgb(hex)
  const l = luminance(c)
  const light = l > 0.45 ? mix(c, [40, 30, 0], 0.38) : c // amarillos → ámbar legible
  const dark = l < 0.05 ? ([226, 229, 240] as RGB) : l < 0.12 ? mix(c, [255, 255, 255], 0.45) : c
  return { '--c-light': toHex(light), '--c-dark': toHex(dark) } as CSSProperties
}

function Glyph({ icon }: { icon: SkillIcon }) {
  if (icon.kind === 'lucide') {
    const { Icon } = icon
    return <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.9} />
  }
  return (
    <svg viewBox={icon.viewBox} className="h-[1.3rem] w-[1.3rem]" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

export function Stack() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0)

  return (
    <section id="stack" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="04"
        eyebrow="Stack"
        title="Con qué"
        accent="trabajo"
        subtitle="Lenguajes, frameworks y herramientas con los que trabajo."
      />

      <div className="reveal card overflow-hidden">
        {skillGroups.map((group, gi) => {
          const CategoryIcon = categoryIcons[group.category] ?? Code2
          return (
            <div
              key={group.category}
              className={`grid gap-5 p-5 sm:p-7 lg:grid-cols-[14rem_1fr] lg:gap-10 ${
                gi > 0 ? 'border-t border-line' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3 lg:flex-col lg:items-start lg:justify-start lg:pt-1.5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface-strong text-fg-muted">
                    <CategoryIcon className="h-[1.05rem] w-[1.05rem]" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-fg">{group.category}</h3>
                </div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-fg-subtle lg:pl-12">
                  {String(group.items.length).padStart(2, '0')} tecnologías
                </p>
              </div>

              <ul
                className="reveal grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 md:grid-cols-3"
                style={{ '--delay': `${gi * 70}ms` } as CSSProperties}
              >
                {group.items.map((skill) => {
                  const icon = skillIcons[skill]
                  return (
                    <li
                      key={skill}
                      className="skill-tile"
                      style={icon ? themedColors(icon.hex) : undefined}
                    >
                      <span className="skill-icon">{icon ? <Glyph icon={icon} /> : <Code2 className="h-4 w-4" />}</span>
                      <span className="min-w-0 text-sm font-medium leading-tight text-fg">{skill}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-strong/60 px-5 py-3.5 sm:px-7">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-fg-subtle">
            {total} tecnologías · {skillGroups.length} áreas
          </p>
          <p className="text-xs text-fg-subtle">Siempre aprendiendo algo nuevo.</p>
        </div>
      </div>
    </section>
  )
}
