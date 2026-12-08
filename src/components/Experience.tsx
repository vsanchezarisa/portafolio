import type { CSSProperties } from 'react'
import { MapPin } from 'lucide-react'
import { experience } from '../data/cv'
import { SectionHeader } from './SectionHeader'

export function Experience() {
  return (
    <section id="experiencia" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="01"
        eyebrow="Experiencia"
        title="Dónde he"
        accent="trabajado"
        subtitle="Trayectoria en desarrollo web, comercio electrónico y soporte de sistemas."
      />

      <ol className="relative">
        {/* línea de tiempo */}
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-line-strong to-transparent md:left-[calc(13rem+7px)]"
        />

        {experience.map((job, index) => (
          <li
            key={`${job.company}-${job.period}`}
            className="reveal relative grid gap-4 pb-12 pl-8 last:pb-0 md:grid-cols-[13rem_1fr] md:gap-10 md:pl-0"
            style={{ '--delay': `${index * 90}ms` } as CSSProperties}
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-bg md:left-[13rem] ${
                index === 0 ? 'bg-accent shadow-[0_0_0_5px_var(--accent-soft)]' : 'bg-line-strong'
              }`}
            />

            <div className="md:pr-10 md:pt-0.5 md:text-right">
              <p className="font-mono text-xs font-medium text-fg">{job.period}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-fg-subtle">
                <MapPin className="h-3 w-3" />
                {job.location}
              </p>
            </div>

            <article className="card p-6 sm:p-7 md:ml-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-fg">{job.role}</h3>
                <p className="font-serif text-lg italic text-accent">{job.company}</p>
              </div>

              <ul className="mt-5 space-y-3 text-[0.94rem] leading-relaxed text-fg-muted">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-accent/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.tech.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
