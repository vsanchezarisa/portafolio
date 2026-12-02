import { useState } from 'react'
import { Check, Download, Mail, MapPin } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { personalInfo } from '../data/cv'

export function Hero() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="flex flex-col items-center text-center">
        {/* Foto redonda */}
        <img
          src="/fotoPerfil.jpg"
          alt={`Foto de ${personalInfo.name}`}
          className="h-32 w-32 rounded-full object-cover border-2 border-slate-800 shadow-lg shadow-sky-500/10 mb-6 bg-slate-900"
        />

        {/* Ubicación */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-xs text-slate-400 mb-4">
          <MapPin className="h-3.5 w-3.5 text-sky-400" />
          <span>{personalInfo.location}</span>
        </div>

        {/* Nombre y Rol */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          {personalInfo.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-sky-400 sm:text-xl">
          {personalInfo.role}
        </p>

        {/* Descripción */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
          {personalInfo.headline}
        </p>

        {/* Botones de acción */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-700 hover:bg-slate-800 transition-colors"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-700 hover:bg-slate-800 transition-colors"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-700 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-400">Email copiado</span>
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" />
                <span>Copiar email</span>
              </>
            )}
          </button>

          <a
            href={personalInfo.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
          >
            <Download className="h-4 w-4" />
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  )
}