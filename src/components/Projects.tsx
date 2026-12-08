import type { CSSProperties } from 'react'
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import { projects, type ProjectItem } from '../data/cv'
import { Github } from './BrandIcons'
import { SectionHeader } from './SectionHeader'

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="relative flex h-full flex-col justify-center rounded-2xl border border-line bg-surface-strong p-5 sm:p-6">
      <p className="eyebrow mb-5 flex items-center justify-between">
        <span>Flujo</span>
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
      </p>
      <ol className="relative space-y-3">
        <span aria-hidden="true" className="absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-accent to-accent-2 opacity-50" />
        {steps.map((step, i) => (
          <li key={step} className="relative flex items-center gap-3">
            <span
              className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[0.7rem] ${
                i === steps.length - 1
                  ? 'border-transparent bg-fg text-bg'
                  : 'border-line-strong bg-bg text-fg-muted'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="flex-1 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-fg">
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-primary group">
          <Github className="h-4 w-4" />
          Ver código
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
          <ExternalLink className="h-4 w-4" />
          Demo
        </a>
      )}
    </div>
  )
}

export function Projects() {
  const [featured, ...others] = projects

  return (
    <section id="proyectos" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="02"
        eyebrow="Proyectos"
        title="Lo que he"
        accent="construido"
        subtitle="Soluciones propias combinando desarrollo de software, datos e inteligencia artificial."
      />

      {featured && (
        <article className="reveal card overflow-hidden p-3 sm:p-4">
          <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col justify-between gap-8 p-4 sm:p-6">
              <div>
                <span className="chip !border-accent/30 !bg-accent-soft !text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Proyecto destacado
                </span>
                <h3 className="mt-5 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{featured.title}</h3>
                <p className="mt-3 text-lg leading-snug text-fg">{featured.summary}</p>
                <p className="mt-4 leading-relaxed text-fg-muted">{featured.problemSolved}</p>
              </div>
              <div className="space-y-6">
                <div className="flex flex-wrap gap-1.5">
                  {featured.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={featured} />
              </div>
            </div>
            {featured.pipeline && <Pipeline steps={featured.pipeline} />}
          </div>
        </article>
      )}

      {others.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((project, i) => (
            <article
              key={project.title}
              className="reveal card flex flex-col justify-between gap-6 p-6 sm:p-8"
              style={{ '--delay': `${i * 90}ms` } as CSSProperties}
            >
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-fg">{project.title}</h3>
                <p className="mt-2 text-fg">{project.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.problemSolved}</p>
              </div>
              <div className="space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
