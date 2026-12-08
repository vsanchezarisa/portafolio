import { useSyncExternalStore } from 'react'

export type ThemePref = 'system' | 'light' | 'dark'
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function readPref(): ThemePref {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

let pref: ThemePref = readPref()

function resolve(): Theme {
  if (pref === 'system') return media.matches ? 'dark' : 'light'
  return pref
}

function apply() {
  document.documentElement.dataset.theme = resolve()
  listeners.forEach((l) => l())
}

// Si el usuario no ha elegido nada, seguimos al sistema/navegador en vivo.
media.addEventListener('change', () => {
  if (pref === 'system') apply()
})

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function getTheme(): Theme {
  return resolve()
}

export function subscribeTheme(cb: () => void) {
  return subscribe(cb)
}

/**
 * Cambia la preferencia. Si se pasa el origen del clic y el navegador soporta
 * View Transitions, el nuevo tema se revela con un círculo desde ese punto.
 */
export function setThemePref(next: ThemePref, origin?: { x: number; y: number }) {
  const before = resolve()
  pref = next
  try {
    if (next === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* almacenamiento no disponible */
  }

  const changes = resolve() !== before
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> }
  }

  if (!changes || reduced || !doc.startViewTransition || !origin) {
    apply()
    return
  }

  const { x, y } = origin
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const transition = doc.startViewTransition(apply)
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {})
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, resolve)
  const preference = useSyncExternalStore(subscribe, () => pref)
  return { theme, preference, setPreference: setThemePref }
}
