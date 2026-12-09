import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import {
  BrainCircuit,
  ChartScatter,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  GraduationCap,
  MonitorSmartphone,
  Network,
  type LucideIcon,
} from 'lucide-react'
import { education, type EducationItem } from '../data/cv'
import { LanguagesCard } from './LanguagesCard'
import { SectionHeader } from './SectionHeader'

// ---------- Datos derivados: fechas como años decimales y nivel MEC ----------
const MONTHS: Record<string, number> = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11,
}
const today = new Date()
const NOW = today.getFullYear() + (today.getMonth() + today.getDate() / 31) / 12

function parseDate(text: string): number | null {
  const [m, y] = text.trim().toLowerCase().split(/\s+/)
  if (!y || m.startsWith('actual')) return null
  return Number(y) + (MONTHS[m.slice(0, 3)] ?? 0) / 12
}

interface Step extends EducationItem {
  start: number
  end: number
  ongoing: boolean
  levelNum: number
  startLabel: string
  endLabel: string
}

const steps: Step[] = education
  .map((e) => {
    const [a, b = ''] = e.period.split(/\s+-\s+/)
    const start = parseDate(a) ?? NOW
    const endParsed = parseDate(b)
    return {
      ...e,
      start,
      end: endParsed ?? NOW,
      ongoing: endParsed === null,
      levelNum: Number(e.level?.match(/\d+/)?.[0] ?? 0),
      startLabel: a,
      endLabel: endParsed === null ? 'En curso' : b,
    }
  })
  .sort((x, y) => x.start - y.start)

const MIN_YEAR = Math.floor(Math.min(...steps.map((s) => s.start)))
const MAX_YEAR = Math.max(Math.ceil(NOW) + 1, Math.ceil(Math.max(...steps.map((s) => s.end))))
const years = Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, i) => MIN_YEAR + i)
const levels = [...new Set(steps.map((s) => s.levelNum))].sort((a, b) => a - b)
const xPct = (year: number) => ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100

const ROW_H = 62
const AXIS_H = 30
const CHART_H = levels.length * ROW_H + AXIS_H + 18

// ---------- Portadas generadas para cada estudio ----------
const covers: Record<string, { Icon: LucideIcon; from: string; to: string }> = {
  'Ciencia de Datos': { Icon: ChartScatter, from: '#6366f1', to: '#c026d3' },
  'IA & Big Data': { Icon: BrainCircuit, from: '#06b6d4', to: '#4f46e5' },
  DAM: { Icon: MonitorSmartphone, from: '#f97316', to: '#e11d48' },
  SMR: { Icon: Network, from: '#10b981', to: '#0891b2' },
}
const coverFor = (s: Step) => covers[s.short] ?? { Icon: GraduationCap, from: '#6366f1', to: '#06b6d4' }

function Cover({ step }: { step: Step }) {
  const { Icon, from, to } = coverFor(step)
  const ref = useRef<HTMLDivElement>(null)

  // Parallax suave: el icono y los anillos se desplazan en sentidos opuestos
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', `${((e.clientX - r.left) / r.width - 0.5) * 2}`)
    el.style.setProperty('--py', `${((e.clientY - r.top) / r.height - 0.5) * 2}`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--px', '0')
    ref.current?.style.setProperty('--py', '0')
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="edu-cover relative isolate h-full min-h-[300px] overflow-hidden rounded-[1rem] text-white"
      style={
        {
          '--from': from,
          '--to': to,
          background: `radial-gradient(110% 85% at 0% 0%, ${from} 0%, transparent 62%), radial-gradient(100% 90% at 100% 100%, ${to} 0%, transparent 60%), #0c0d1d`,
        } as CSSProperties
      }
    >
      {/* rejilla */}
      <div aria-hidden="true" className="edu-cover-grid absolute inset-0 -z-10" />

      {/* anillos */}
      <div
        aria-hidden="true"
        className="edu-cover-layer absolute left-1/2 top-1/2 -z-10"
        style={{ '--depth': '-10px' } as CSSProperties}
      >
        <span className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <span className="absolute left-1/2 top-1/2 h-[17rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <span className="animate-spin-slow absolute left-1/2 top-1/2 h-[11rem] w-[11rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/25" />
      </div>

      {/* temas flotando */}
      {(step.topics ?? []).slice(0, 3).map((t, i) => (
        <span
          key={t}
          aria-hidden="true"
          className={`edu-chip animate-float absolute hidden rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[0.7rem] font-medium text-white/90 backdrop-blur-md sm:inline-block ${
            ['left-[7%] top-[22%]', 'right-[6%] top-[38%]', 'left-[12%] bottom-[30%]'][i]
          }`}
          style={{ animationDelay: `${i * -1.3}s` }}
        >
          {t}
        </span>
      ))}

      {/* icono central */}
      <div
        className="edu-cover-layer absolute left-1/2 top-1/2"
        style={{ '--depth': '14px' } as CSSProperties}
      >
        <div className="grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1.6rem] border border-white/25 bg-white/10 shadow-[0_20px_60px_-15px_var(--to)] backdrop-blur-xl">
          <Icon className="h-11 w-11" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute inset-x-5 top-4 flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/70">
        <span>{step.startLabel}</span>
        <span>{step.levelNum ? `MEC ${step.levelNum}` : ''}</span>
      </div>
      <p className="absolute bottom-4 left-5 right-5 font-serif text-4xl italic leading-none sm:text-5xl">
        {step.short}
      </p>
    </div>
  )
}

// ---------- Gráfico: ruta de aprendizaje (tiempo × nivel) ----------
function PathChart({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const rowBottom = (level: number) => AXIS_H + levels.indexOf(level) * ROW_H + 14

  return (
    <div className="flex">
      {/* eje de niveles */}
      <div className="relative w-12 shrink-0 sm:w-16" style={{ height: CHART_H }}>
        {levels.map((l) => (
          <span
            key={l}
            className="absolute left-0 font-mono text-[0.65rem] uppercase tracking-wider text-fg-subtle"
            style={{ bottom: rowBottom(l) + 5 }}
          >
            MEC {l}
          </span>
        ))}
      </div>

      <div className="relative flex-1" style={{ height: CHART_H }}>
        {/* guías horizontales */}
        {levels.map((l) => (
          <span
            key={l}
            aria-hidden="true"
            className="absolute inset-x-0 border-t border-dashed border-line"
            style={{ bottom: rowBottom(l) + 11 }}
          />
        ))}

        {/* eje de años */}
        <div className="absolute inset-x-0 bottom-0 border-t border-line" style={{ height: AXIS_H }}>
          {years.map((y) => (
            <span
              key={y}
              className="absolute top-2 -translate-x-1/2 font-mono text-[0.65rem] text-fg-subtle"
              style={{ left: `${xPct(y)}%` }}
            >
              <span className="absolute -top-2 left-1/2 h-1.5 w-px bg-line-strong" />
              ’{String(y).slice(2)}
            </span>
          ))}
        </div>

        {/* marcador "hoy" */}
        <div
          aria-hidden="true"
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-accent/60 to-accent"
          style={{ left: `${xPct(NOW)}%`, bottom: AXIS_H }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase text-accent-fg">
            Hoy
          </span>
        </div>

        {/* tramos */}
        {steps.map((s, i) => {
          const { from, to } = coverFor(s)
          const active = i === selected
          const left = xPct(s.start)
          const width = Math.max(xPct(s.end) - left, 1.2)
          const bottom = rowBottom(s.levelNum)
          return (
            <div key={s.degree} className="contents">
              {s.ongoing && (
                <span
                  aria-hidden="true"
                  className="absolute h-[22px] rounded-r-md border border-l-0 border-dashed"
                  style={{
                    left: `${xPct(s.end)}%`,
                    right: 0,
                    bottom,
                    borderColor: `color-mix(in oklab, ${from} 55%, transparent)`,
                    background: `linear-gradient(90deg, color-mix(in oklab, ${to} 18%, transparent), transparent)`,
                  }}
                />
              )}

              {/* Etiqueta sobre el inicio de su barra. El espaciador encoge si la etiqueta
                  no cabe hasta el borde derecho, así solo se desplaza lo justo. */}
              <div className="pointer-events-none absolute inset-x-0 flex" style={{ bottom: bottom + 28 }}>
                <span className="min-w-0 shrink" style={{ width: `${left}%` }} />
                <span
                  aria-hidden="true"
                  onClick={() => onSelect(i)}
                  className={`pointer-events-auto shrink-0 cursor-pointer whitespace-nowrap text-xs font-semibold transition-colors sm:text-[0.8rem] ${
                    active ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {s.short}
                  {s.ongoing && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle" />}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-pressed={active}
                aria-label={`${s.degree}, ${s.period}`}
                className="group absolute cursor-pointer"
                style={{ left: `${left}%`, width: `${width}%`, bottom }}
              >
                <span
                  className={`block h-[22px] transition-all duration-300 ${s.ongoing ? 'rounded-l-md' : 'rounded-md'} ${
                    active ? 'opacity-100' : 'opacity-35 group-hover:opacity-70'
                  }`}
                  style={{
                    background: `linear-gradient(90deg, ${from}, ${to})`,
                    boxShadow: active ? `0 8px 24px -8px ${to}` : undefined,
                  }}
                />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ---------- Sección ----------
export function Education() {
  const ongoingIndex = steps.findIndex((s) => s.ongoing)
  const [selected, setSelected] = useState(ongoingIndex === -1 ? steps.length - 1 : ongoingIndex)
  const step = steps[selected]
  const go = (d: number) => setSelected((i) => (i + d + steps.length) % steps.length)

  return (
    <section id="formacion" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="03"
        eyebrow="Formación"
        title="Lo que he"
        accent="estudiado"
        subtitle="Estudios universitarios y formación técnica en desarrollo de software, IA y datos."
      />

      <div className="reveal card p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">Ruta de aprendizaje</p>
          <p className="text-xs text-fg-subtle">Pulsa un tramo para ver el detalle</p>
        </div>
        <PathChart selected={selected} onSelect={setSelected} />
      </div>

      <div className="reveal card mt-5 p-3 sm:p-4" style={{ '--delay': '90ms' } as CSSProperties}>
        <div key={step.degree} className="animate-swap-in grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Cover step={step} />

          <div className="flex flex-col p-3 sm:p-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {step.ongoing && (
                <span className="chip !border-emerald-500/30 !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  En curso
                </span>
              )}
              {step.level && <span className="chip">{step.level}</span>}
            </div>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{step.degree}</h3>
            <p className="mt-1 font-serif text-lg italic text-accent">{step.institution}</p>

            {step.details && <p className="mt-4 leading-relaxed text-fg-muted">{step.details}</p>}

            {step.topics && (
              <>
                <p className="eyebrow mt-6">Lo que aprendí</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {step.topics.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-strong px-2.5 py-1.5 text-sm text-fg"
                    >
                      <CircleCheck className="h-3.5 w-3.5 text-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <dl className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                ['Inicio', step.startLabel],
                ['Fin', step.endLabel],
                ['Nivel', step.levelNum ? `MEC ${step.levelNum}` : '—'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-surface-strong px-3 py-2.5">
                  <dt className="eyebrow !text-[0.62rem]">{k}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-fg">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              <span className="font-mono text-xs text-fg-subtle">
                {String(selected + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} className="btn btn-ghost !p-2.5" aria-label="Estudio anterior">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => go(1)} className="btn btn-ghost !p-2.5" aria-label="Estudio siguiente">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LanguagesCard />
    </section>
  )
}
