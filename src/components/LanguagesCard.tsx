import type { CSSProperties } from 'react'
import { Languages } from 'lucide-react'
import { languages } from '../data/cv'
import { Flag } from './Flag'

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
const CEFR_NAMES: Record<string, string> = {
  A1: 'Básico',
  A2: 'Elemental',
  B1: 'Intermedio',
  B2: 'Intermedio alto',
  C1: 'Avanzado',
  C2: 'Maestría',
}

function levelInfo(level: string) {
  const native = level.toLowerCase().startsWith('nativ')
  const idx = CEFR.indexOf(level.toUpperCase() as (typeof CEFR)[number])
  return {
    native,
    filled: native ? CEFR.length : idx + 1,
    label: native ? 'Lengua materna' : (CEFR_NAMES[level.toUpperCase()] ?? level),
  }
}

export function LanguagesCard() {
  return (
    <div className="reveal card mt-5 flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
      <div className="flex shrink-0 items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
          <Languages className="h-5 w-5" />
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-fg">Idiomas</h3>
      </div>

      <ul className="grid flex-1 gap-2.5 sm:grid-cols-3">
        {languages.map((lang, i) => {
          const { native, filled, label } = levelInfo(lang.level)
          return (
            <li
              key={lang.name}
              className="lang-item group"
              style={{ '--li': i } as CSSProperties}
              title={`${lang.name}: ${native ? 'nativo' : lang.level}`}
            >
              <span className="flag-badge">
                <Flag code={lang.flag} className="block h-full w-full" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-fg">{lang.name}</p>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.68rem] font-medium ${
                      native
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-accent-soft text-accent'
                    }`}
                  >
                    {native ? 'Nativo' : lang.level}
                  </span>
                </div>
                <p className="text-xs text-fg-subtle">{label}</p>
                <div className="mt-2 flex gap-0.5" role="img" aria-label={`Nivel ${lang.level}`}>
                  {CEFR.map((c, k) => (
                    <span
                      key={c}
                      className="lang-seg h-1 flex-1 rounded-full"
                      data-on={k < filled}
                      style={{ '--i': k } as CSSProperties}
                    />
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
