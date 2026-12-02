import { Calendar, GraduationCap, Languages } from 'lucide-react'
import { education, languages } from '../data/cv'
import { SectionHeader } from './SectionHeader'

export function Education() {
  return (
    <section
      id="formacion"
      className="mx-auto max-w-5xl px-6 py-16 scroll-mt-20 border-t border-slate-900"
    >
      <SectionHeader
        icon={<GraduationCap className="h-5 w-5" />}
        title="Formación"
        subtitle="Estudios universitarios y formación técnica en desarrollo de software, IA y datos."
      />

      {/* Listado de estudios */}
      <div className="space-y-4">
        {education.map((item) => (
          <article
            key={`${item.degree}-${item.period}`}
            className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 transition-colors hover:border-slate-700"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg font-semibold text-slate-100">
                    {item.degree}
                  </h3>
                  {item.level && (
                    <span className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 text-xs font-medium text-slate-400">
                      {item.level}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {item.institution}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
                <Calendar className="h-3.5 w-3.5" />
                {item.period}
              </span>
            </div>

            {item.details && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.details}
              </p>
            )}
          </article>
        ))}
      </div>

      {/* Bloque de Idiomas */}
      <div className="mt-8 rounded-xl border border-slate-800/80 bg-slate-900/40 p-6">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-200 mb-4">
          <Languages className="h-4 w-4 text-sky-400" />
          <h3>Idiomas</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3"
            >
              <span className="text-sm font-medium text-slate-200">
                {lang.name}
              </span>
              <span className="rounded-md bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-400">
                {lang.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}