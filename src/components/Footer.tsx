import { ArrowDownToLine, ArrowUpRight, Check, Copy } from 'lucide-react'
import { personalInfo } from '../data/cv'
import { useCopy } from '../lib/effects'
import { Github, Linkedin } from './BrandIcons'

export function Contact() {
  const { copied, copy } = useCopy(personalInfo.email)

  return (
    <section id="contacto" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <div className="reveal card overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-[32rem] max-w-full -translate-x-1/2 -translate-y-2/3 rounded-full opacity-35 blur-3xl dark:opacity-25"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
        />
        <p className="eyebrow">
          <span className="text-accent">05</span> — Contacto
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-fg sm:text-6xl">
          ¿Construimos algo <span className="font-serif font-normal italic text-gradient pr-1">juntos</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-fg-muted">
          Abierto a oportunidades en desarrollo de software y ciencia de datos. Escríbeme y te respondo lo antes posible.
        </p>

        <button
          type="button"
          onClick={copy}
          className="group mx-auto mt-10 flex cursor-pointer items-center gap-3 rounded-full border border-line-strong bg-surface-strong py-2 pl-5 pr-2 text-left transition-colors hover:border-accent/50"
          aria-live="polite"
        >
          <span className="font-mono text-sm text-fg sm:text-base">{personalInfo.email}</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-fg text-bg transition-transform group-hover:scale-105">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </span>
        </button>
        <p className="mt-2 h-4 text-xs text-fg-subtle">{copied ? 'Copiado al portapapeles' : ''}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost group">
            <Linkedin className="h-4 w-4" />
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-ghost group">
            <Github className="h-4 w-4" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={personalInfo.cvPath} download className="btn btn-primary">
            <ArrowDownToLine className="h-4 w-4" />
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-6 pb-10">
      <div className="flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-xs text-fg-subtle sm:flex-row">
        <p>
          © {year} {personalInfo.name}
        </p>
        <p className="font-mono">React · TypeScript · Tailwind · three.js</p>
      </div>
    </footer>
  )
}
