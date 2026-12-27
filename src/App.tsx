import Nav from './ui/Nav'
import Hero from './ui/Hero'
import Projects from './ui/Projects'
import Experience from './ui/Experience'
import Education from './ui/Education'
import Skills from './ui/Skills'
import Services from './ui/Services'
import Contact from './ui/ContactConsole'

// Order reads like a resume (experience, projects, education, skills); services come last, linked from the header.
export default function App() {
  return (
    <>
      <div className="backdrop" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Experience />
        <div className="band"><Projects /></div>
        <Education />
        <div className="band"><Skills /></div>
        <Services />
        <div className="band"><Contact /></div>
      </main>
    </>
  )
}
