import { useEffect, useState } from 'react'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { personalInfo } from '../data/cv'
import { useActiveSection } from '../lib/effects'
import { ThemeSwitcher } from './ThemeSwitcher'

const navLinks = [
  { label: 'Experiencia', id: 'experiencia' },
  { label: 'Proyectos', id: 'proyectos' },
  { label: 'Formación', id: 'formacion' },
  { label: 'Stack', id: 'stack' },
  { label: 'Contacto', id: 'contacto' },
]
const sectionIds = navLinks.map((l) => l.id)

const initials = personalInfo.shortName
  .split(' ')
  .map((w) => w[0])
  .join('')

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pl-2 pr-2 transition-all duration-500 ${
          scrolled
            ? 'border-line bg-surface-strong shadow-[var(--shadow)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5 rounded-full pr-3" aria-label="Inicio">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-fg font-mono text-xs font-semibold tracking-tight text-bg transition-transform duration-300 group-hover:rotate-[-8deg]">
            {initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-fg sm:block">
            {personalInfo.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    isActive ? 'bg-accent-soft text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <a href={personalInfo.cvPath} download className="btn btn-primary hidden !py-2.5 sm:inline-flex">
            <ArrowDownToLine className="h-4 w-4" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-surface-strong text-fg lg:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line bg-surface-strong shadow-[var(--shadow)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col p-2">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-fg hover:bg-accent-soft"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="p-2 sm:hidden">
            <a href={personalInfo.cvPath} download className="btn btn-primary w-full">
              <ArrowDownToLine className="h-4 w-4" />
              Descargar CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
