import type { CSSProperties } from 'react'
import { BrainCircuit, Code2, Globe, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/cv'
import { SectionHeader } from './SectionHeader'

const icons: Record<string, LucideIcon> = {
  Lenguajes: Code2,
  'Datos e IA': BrainCircuit,
  'Desarrollo Web': Globe,
  Herramientas: Wrench,
}

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="04"
        eyebrow="Stack"
        title="Con qué"
        accent="trabajo"
        subtitle="Lenguajes, frameworks y herramientas con los que trabajo."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.category] ?? Code2
          // Bento: alterna anchos en escritorio
          const span = i === 0 || i === 3 ? 'lg:col-span-7' : 'lg:col-span-5'
          return (
            <div
              key={group.category}
              className={`reveal card group p-6 sm:p-7 ${span}`}
              style={{ '--delay': `${(i % 2) * 90}ms` } as CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-fg">{group.category}</h3>
                </div>
                <span className="font-mono text-xs text-fg-subtle">{String(group.items.length).padStart(2, '0')}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-line bg-surface-strong px-3 py-1.5 text-sm text-fg-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-fg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
