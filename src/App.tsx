import { lazy, Suspense } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Stack } from './components/Stack'
import { Contact, Footer } from './components/Footer'
import { useCardSpotlight, useRevealOnScroll } from './lib/effects'

// three.js se carga aparte para no retrasar el primer pintado
const Background = lazy(() => import('./components/Background'))

export function App() {
  useRevealOnScroll()
  useCardSpotlight()

  return (
    <>
      <Suspense fallback={null}>
        <Background />
      </Suspense>
      <div className="relative z-10 min-h-screen">
        <a
          href="#experiencia"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Education />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
