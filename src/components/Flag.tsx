import { useId } from 'react'
import type { LanguageItem } from '../data/cv'

interface FlagProps {
  code: LanguageItem['flag']
  className?: string
}

/** Banderas en SVG, sin imágenes externas. Se recortan al centro para encajar (p. ej. en un círculo). */
export function Flag({ code, className = '' }: FlagProps) {
  const id = `flag${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  if (code === 'ca') {
    // Senyera: nueve franjas, cuatro rojas sobre fondo amarillo
    return (
      <svg viewBox="0 0 9 6" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="9" height="6" fill="#FCDD09" />
        {[1, 2, 3, 4].map((i) => (
          <rect key={i} y={(i * 2 - 1) * (6 / 9)} width="9" height={6 / 9} fill="#DA121A" />
        ))}
      </svg>
    )
  }

  if (code === 'es') {
    // Rojigualda (versión civil, sin escudo)
    return (
      <svg viewBox="0 0 3 2" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="3" height="2" fill="#AA151B" />
        <rect y="0.5" width="3" height="1" fill="#F1BF00" />
      </svg>
    )
  }

  // Union Jack (2:1), recortado a 3:2 por los lados
  const clipDiag = `${id}-diag`
  return (
    <svg viewBox="0 0 60 30" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <clipPath id={clipDiag}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clipDiag})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}
