import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { personalInfo } from '../data/cv'

const navLinks = [
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Stack', href: '#stack' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Izquierda: Nombre */}
        <a
          href="#"
          className="text-base font-semibold tracking-tight text-slate-100 hover:text-sky-400 transition-colors"
        >
          {personalInfo.shortName}
          <span className="text-sky-400">.</span>
        </a>

        {/* Centro: Navegación escritorio */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-slate-100 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Derecha: Botón principal de CV */}
        <div className="hidden md:block">
          <a
            href={personalInfo.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
          >
            <Download className="h-4 w-4" />
            Descargar CV
          </a>
        </div>

        {/* Botón hamburguesa para móvil */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-slate-100"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Menú desplegable en móvil */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 hover:text-sky-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-slate-800">
              <a
                href={personalInfo.cvPath}
                download
                className="inline-flex items-center gap-2 text-sky-400 font-medium"
              >
                <Download className="h-4 w-4" />
                Descargar CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}