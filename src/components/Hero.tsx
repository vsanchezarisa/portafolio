import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { ArrowDownToLine, Check, Copy, GraduationCap, Languages, MapPin, MousePointer2 } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { Flag } from './Flag'
import { education, languages, personalInfo } from '../data/cv'
import { useCopy } from '../lib/effects'

const [firstName, ...rest] = personalInfo.name.split(' ')
const lastNames = rest.join(' ')
const current = education.find((e) => e.period.includes('Actualidad')) ?? education[0]
const [roleA, roleB] = personalInfo.role.split(' & ')

export function Hero() {
  const { copied, copy } = useCopy(personalInfo.email)
  const tiltRef = useRef<HTMLDivElement>(null)

  // Inclinación 3D suave de la tarjeta de perfil
  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`
  }
  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = ''
  }

  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pb-20 pt-32">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="reveal chip !py-1.5" style={{ '--delay': '0ms' } as CSSProperties}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Abierto a nuevas oportunidades
          </div>

          <h1
            className="reveal mt-7 text-[clamp(2.9rem,8vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-fg"
            style={{ '--delay': '80ms' } as CSSProperties}
          >
            {firstName}
            <br />
            <span className="font-serif font-normal italic tracking-[-0.01em] text-gradient pr-2">{lastNames}</span>
          </h1>

          <p
            className="reveal mt-6 text-lg font-medium text-fg sm:text-xl"
            style={{ '--delay': '160ms' } as CSSProperties}
          >
            {roleA}
            {roleB && (
              <>
                <span className="mx-2 font-serif italic text-fg-subtle">&amp;</span>
                {roleB}
              </>
            )}
          </p>

          <p
            className="reveal mt-4 max-w-xl text-base leading-relaxed text-fg-muted"
            style={{ '--delay': '220ms' } as CSSProperties}
          >
            {personalInfo.headline}
          </p>

          <div
            className="reveal mt-9 flex flex-wrap items-center gap-3"
            style={{ '--delay': '300ms' } as CSSProperties}
          >
            <a href={personalInfo.cvPath} download className="btn btn-primary">
              <ArrowDownToLine className="h-4 w-4" />
              Descargar CV
            </a>
            <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  ¡Email copiado!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copiar email
                </>
              )}
            </button>
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="btn btn-ghost !p-3"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="btn btn-ghost !p-3"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="reveal lg:col-span-5" style={{ '--delay': '200ms' } as CSSProperties}>
          <div
            ref={tiltRef}
            onPointerMove={onTilt}
            onPointerLeave={resetTilt}
            className="card mx-auto max-w-sm p-3 transition-transform duration-300 ease-out will-change-transform"
          >
            <div className="relative overflow-hidden rounded-[0.9rem]">
              <img
                src="/fotoPerfil.png"
                alt={`Foto de ${personalInfo.name}`}
                className="aspect-[4/4.3] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5" />
                {personalInfo.location}
              </span>
            </div>

            <dl className="mt-3 divide-y divide-line text-sm">
              <div className="flex items-start gap-3 px-2 py-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="min-w-0">
                  <dt className="eyebrow !text-[0.65rem]">Ahora</dt>
                  <dd className="mt-0.5 font-medium text-fg">{current.degree}</dd>
                  <dd className="text-xs text-fg-muted">{current.institution}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 px-2 py-3">
                <Languages className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="eyebrow !text-[0.65rem]">Idiomas</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {languages.map((l) => (
                      <span
                        key={l.name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft py-0.5 pl-1 pr-2 text-xs text-fg"
                      >
                        <Flag code={l.flag} className="block h-3 w-[1.1rem] rounded-full object-cover" />
                        {l.name} <span className="text-fg-subtle">· {l.level}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-6 bottom-8 flex items-end justify-between">
        <a
          href="#experiencia"
          className="pointer-events-auto flex items-center gap-3 text-xs text-fg-subtle transition-colors hover:text-fg"
        >
          <span className="relative flex h-8 w-5 justify-center rounded-full border border-line-strong pt-1.5">
            <span className="animate-scroll-hint h-1.5 w-0.5 rounded-full bg-fg-muted" />
          </span>
          <span className="eyebrow">Desliza</span>
        </a>
        <p className="eyebrow hidden items-center gap-2 md:flex">
          <MousePointer2 className="h-3.5 w-3.5" />
          Mueve el cursor · haz clic en el fondo
        </p>
      </div>
    </section>
  )
}
