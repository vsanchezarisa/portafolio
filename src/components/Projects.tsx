import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react'
import { projects } from '../data/cv'
import { Github } from './BrandIcons'
import { SectionHeader } from './SectionHeader'

export function Projects() {
  const isSingle = projects.length === 1

  return (
    <section
      id="proyectos"
      className="mx-auto max-w-5xl px-6 py-16 scroll-mt-20 border-t border-slate-900"
    >
      <SectionHeader
        icon={<FolderGit2 className="h-5 w-5" />}
        title="Proyectos"
        subtitle="Soluciones propias combinando desarrollo de software, datos e inteligencia artificial."
      />

      <div className={isSingle ? 'grid grid-cols-1' : 'grid grid-cols-1 gap-6 md:grid-cols-2'}>
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 sm:p-8 transition-colors hover:border-sky-500/40"
          >
            <div>
              {isSingle && (
                <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  Proyecto destacado
                </span>
              )}

              <h3 className="text-xl font-bold text-slate-100">
                {project.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-300">
                {project.summary}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {project.problemSolved}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* Stack del proyecto */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs font-medium text-sky-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Enlaces */}
              <div className="flex items-center gap-3 shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Ver código
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-medium text-slate-950 hover:bg-sky-400 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}