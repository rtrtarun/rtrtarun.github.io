import Nav from './ui/Nav'
import Hero from './ui/Hero'
import Projects from './ui/Projects'
import Experience from './ui/Experience'
import Education from './ui/Education'
import Skills from './ui/Skills'
import Services from './ui/Services'
import Contact from './ui/ContactConsole'

export default function App() {
  return (
    <>
      <div className="backdrop" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Services />
        <Contact />
      </main>
    </>
  )
}
