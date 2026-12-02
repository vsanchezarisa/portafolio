import { Download, Mail } from 'lucide-react'
import { personalInfo } from '../data/cv'
import { Github, Linkedin } from './BrandIcons'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-900 bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-base font-semibold text-slate-100">
              {personalInfo.name}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Abierto a oportunidades en desarrollo de software y ciencia de datos.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-slate-100 transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-slate-100 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-slate-100 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>

            <a
              href={personalInfo.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-medium text-slate-950 hover:bg-sky-400 transition-colors"
            >
              <Download className="h-4 w-4" />
              CV
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-900 pt-6 text-center text-xs text-slate-500">
          © {currentYear} {personalInfo.shortName}. Construido con React, TypeScript y Tailwind CSS.
        </div>
      </div>
    </footer>
  )
}