import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Stack } from './components/Stack'
import { Footer } from './components/Footer'

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Stack />
      </main>
      <Footer />
    </div>
  )
}

export default App