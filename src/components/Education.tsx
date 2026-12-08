import type { CSSProperties } from 'react'
import { Languages } from 'lucide-react'
import { education, languages } from '../data/cv'
import { SectionHeader } from './SectionHeader'

export function Education() {
  return (
    <section id="formacion" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="03"
        eyebrow="Formación"
        title="Lo que he"
        accent="estudiado"
        subtitle="Estudios universitarios y formación técnica en desarrollo de software, IA y datos."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => {
          const ongoing = item.period.includes('Actualidad')
          return (
            <article
              key={`${item.degree}-${item.period}`}
              className={`reveal card flex flex-col p-6 sm:p-7 ${ongoing ? 'md:col-span-2' : ''}`}
              style={{ '--delay': `${(i % 2) * 90}ms` } as CSSProperties}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-fg-subtle">{item.period}</span>
                <div className="flex items-center gap-1.5">
                  {ongoing && (
                    <span className="chip !border-emerald-500/30 !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      En curso
                    </span>
                  )}
                  {item.level && <span className="chip">{item.level}</span>}
                </div>
              </div>

              <h3
                className={`mt-5 font-semibold tracking-tight text-fg ${ongoing ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}
              >
                {item.degree}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-accent">{item.institution}</p>

              {item.details && (
                <p className={`mt-4 leading-relaxed text-fg-muted ${ongoing ? 'max-w-3xl' : 'text-sm'}`}>
                  {item.details}
                </p>
              )}
            </article>
          )
        })}
      </div>

      <div className="reveal card mt-5 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
            <Languages className="h-5 w-5" />
          </span>
          <h3 className="text-lg font-semibold tracking-tight text-fg">Idiomas</h3>
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:flex sm:gap-3">
          {languages.map((lang) => (
            <li
              key={lang.name}
              className="flex items-center justify-between gap-6 rounded-xl border border-line bg-surface-strong px-4 py-2.5"
            >
              <span className="text-sm font-medium text-fg">{lang.name}</span>
              <span className="font-mono text-xs text-accent">{lang.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
