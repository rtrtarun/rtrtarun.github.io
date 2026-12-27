import Nav from './ui/Nav'
import Hero from './ui/Hero'
import Projects from './ui/Projects'
import Experience from './ui/Experience'
import Education from './ui/Education'
import Skills from './ui/Skills'
import Services from './ui/Services'
import Contact from './ui/ContactConsole'

// Order is client-first: what he builds, how to work with him, then the background behind it.
export default function App() {
  return (
    <>
      <div className="backdrop" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <div className="band"><Services /></div>
        <Experience />
        <div className="band"><Skills /></div>
        <Education />
        <div className="band"><Contact /></div>
      </main>
    </>
  )
}
