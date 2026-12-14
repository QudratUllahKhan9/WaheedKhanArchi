import { useEffect, useState } from 'react'

const links = [['/projects', 'Projects'], ['/services', 'Services'], ['/about', 'Studio'], ['/team', 'Team'], ['/career', 'Careers'], ['/contact', 'Contact']]

export default function Header({ route }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  return (
    <header className="header">
      <a className="brand" href="#/"><img src="brand/logo-khan.png" alt="Khan Studio home" width="808" height="198" /></a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav">
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav" className={open ? 'is-open' : ''} aria-label="Main">
        {links.map(([to, label]) => (
          <a key={to} href={`#${to}`} aria-current={route === to ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
