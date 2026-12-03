import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MenuOverlay from './components/MenuOverlay.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import Services from './pages/Services.jsx'
import Highlights from './pages/Highlights.jsx'
import Team from './pages/Team.jsx'
import Career from './pages/Career.jsx'
import ContactPage from './pages/ContactPage.jsx'
import { projects } from './data/projects.js'

/* ── tiny hash router ─────────────────────────────────────────── */
const readRoute = () => {
  const h = window.location.hash.replace(/^#/, '')
  return h.startsWith('/') ? h : '/'
}

const TITLES = {
  '/': 'Zain & Zayan — Architecture, Interior & Digital',
  '/about': 'About — Zain & Zayan',
  '/projects': 'Projects — Zain & Zayan',
  '/services': 'Services — Zain & Zayan',
  '/highlights': 'Highlights — Zain & Zayan',
  '/team': 'Team — Zain & Zayan',
  '/career': 'Career — Zain & Zayan',
  '/contact': 'Contact — Zain & Zayan'
}

export default function App() {
  const [route, setRoute] = useState(readRoute())
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute())
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = TITLES[route] || TITLES['/']
  }, [route])

  useEffect(() => {
    document.body.style.overflow = menu || active ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu, active])

  const navigate = (to) => {
    if (readRoute() === to) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = to
  }

  const openProject = (p) => setActive(p)

  const nextProject = () => {
    if (!active) return
    const i = projects.findIndex((p) => p.id === active.id)
    setActive(projects[(i + 1) % projects.length])
  }

  const withNext = active
    ? {
        ...active,
        nextName: projects[(projects.findIndex((p) => p.id === active.id) + 1) % projects.length].name
      }
    : null

  let page = <Home navigate={navigate} />
  if (route === '/about') page = <About />
  else if (route === '/projects') page = <ProjectsPage onOpen={openProject} />
  else if (route === '/services') page = <Services />
  else if (route === '/highlights') page = <Highlights />
  else if (route === '/team') page = <Team navigate={navigate} />
  else if (route === '/career') page = <Career />
  else if (route === '/contact') page = <ContactPage />

  return (
    <>
      <Header onOpenMenu={() => setMenu(true)} navigate={navigate} route={route} />

      <main key={route} className="page">
        {page}
      </main>

      <Footer navigate={navigate} />

      <MenuOverlay
        open={menu}
        onClose={() => setMenu(false)}
        onNavigate={navigate}
        query={query}
        setQuery={setQuery}
      />

      {withNext && (
        <ProjectDetail project={withNext} onClose={() => setActive(null)} onNext={nextProject} />
      )}
    </>
  )
}
