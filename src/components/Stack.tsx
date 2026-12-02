import { Layers } from 'lucide-react'
import { skillGroups } from '../data/cv'
import { SectionHeader } from './SectionHeader'

export function Stack() {
  return (
    <section
      id="stack"
      className="mx-auto max-w-5xl px-6 py-16 scroll-mt-20 border-t border-slate-900"
    >
      <SectionHeader
        icon={<Layers className="h-5 w-5" />}
        title="Stack tecnológico"
        subtitle="Lenguajes, frameworks y herramientas con los que trabajo."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400 mb-4">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-sm text-slate-300 hover:border-slate-700 hover:text-slate-100 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}