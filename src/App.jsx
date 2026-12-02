import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Projects from './components/Projects.jsx'
import Studio from './components/Studio.jsx'
import Expertise from './components/Expertise.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import { projects } from './data/projects.js'

export default function App() {
  const [active, setActive] = useState(null)

  /* Lock scroll while a project panel is open (the panel scrolls itself). */
  useEffect(() => {
    document.body.classList.toggle('panel-open', Boolean(active))
    return () => document.body.classList.remove('panel-open')
  }, [active])

  const openProject = (project) => {
    setActive(project)
    window.scrollTo({ top: window.scrollY })
  }

  const nextProject = () => {
    if (!active) return
    const i = projects.findIndex((p) => p.id === active.id)
    const next = projects[(i + 1) % projects.length]
    setActive({ ...next, nextName: projects[(i + 2) % projects.length].name })
  }

  const withNext = active
    ? {
        ...active,
        nextName:
          projects[(projects.findIndex((p) => p.id === active.id) + 1) % projects.length].name
      }
    : null

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Projects onOpen={openProject} />
        <Studio />
        <Expertise />
        <Contact />
      </main>
      <Footer />

      {withNext && (
        <ProjectDetail project={withNext} onClose={() => setActive(null)} onNext={nextProject} />
      )}
    </>
  )
}
