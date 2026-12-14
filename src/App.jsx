import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Project from './pages/Project.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Team from './pages/Team.jsx'
import Career from './pages/Career.jsx'
import Contact from './pages/Contact.jsx'
import { bySlug } from './data/projects.js'

const pages = {
  '/': [Home, 'Khan Studio | Architects, Interior Designers and BIM in Islamabad'],
  '/projects': [Projects, 'Our work | Khan Studio'],
  '/services': [Services, 'Services | Khan Studio'],
  '/about': [About, 'Studio | Khan Studio'],
  '/team': [Team, 'Team | Khan Studio'],
  '/career': [Career, 'Careers | Khan Studio'],
  '/contact': [Contact, 'Contact | Khan Studio']
}
const read = () => (location.hash.startsWith('#/') ? location.hash.slice(1) : '/')

export default function App() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const change = () => { setRoute(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  const slug = route.startsWith('/project/') ? route.slice(9) : null
  const [Page, title] = pages[route] || pages['/']

  useEffect(() => {
    document.title = slug && bySlug(slug) ? `${bySlug(slug).name} | Khan Studio` : title
  }, [slug, title])

  return (
    <>
      <Header route={route} />
      <main key={route}>{slug ? <Project slug={slug} /> : <Page />}</main>
      <Footer />
    </>
  )
}
