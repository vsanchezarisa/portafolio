import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, type ThemePref } from '../lib/theme'

const options: { value: ThemePref; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Tema claro', Icon: Sun },
  { value: 'system', label: 'Tema del sistema', Icon: Monitor },
  { value: 'dark', label: 'Tema oscuro', Icon: Moon },
]

export function ThemeSwitcher() {
  const { preference, setPreference } = useTheme()

  return (
    <div
      role="radiogroup"
      aria-label="Tema de color"
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface-strong p-0.5"
    >
      {options.map(({ value, label, Icon }) => {
        const active = preference === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={(e) => setPreference(value, { x: e.clientX, y: e.clientY })}
            className={`grid h-7 w-7 cursor-pointer place-items-center rounded-full transition-colors ${
              active ? 'bg-fg text-bg' : 'text-fg-subtle hover:text-fg'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        )
      })}
    </div>
  )
}
