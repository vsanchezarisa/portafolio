import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../data/cv'
import { SectionHeader } from './SectionHeader'

export function Experience() {
  return (
    <section
      id="experiencia"
      className="mx-auto max-w-5xl px-6 py-16 scroll-mt-20 border-t border-slate-900"
    >
      <SectionHeader
        icon={<Briefcase className="h-5 w-5" />}
        title="Experiencia laboral"
        subtitle="Trayectoria en desarrollo web, comercio electrónico y soporte de sistemas."
      />

      <div className="relative space-y-8 border-l border-slate-800 pl-6 sm:pl-8">
        {experience.map((job, index) => (
          <article
            key={`${job.company}-${job.period}`}
            className="relative rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 transition-colors hover:border-slate-700"
          >
            {/* Punto en la línea temporal */}
            <span
              className={`absolute -left-[31px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 border-slate-950 ${
                index === 0 ? 'bg-sky-400 ring-4 ring-sky-400/20' : 'bg-slate-600'
              }`}
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-sky-400">
                  {job.company}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-400 sm:text-right">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {job.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
              </div>
            </div>

            {/* Logros y responsabilidades */}
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
              {job.highlights.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Etiquetas de tecnologías */}
            <div className="mt-5 flex flex-wrap gap-2">
              {job.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}