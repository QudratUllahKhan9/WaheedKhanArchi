import { useEffect, useState } from 'react'
import { useScrolled } from '../hooks/useScroll.js'

const links = [
  ['/about', 'Studio'],
  ['/projects', 'Work'],
  ['/services', 'Services'],
  ['/team', 'Team'],
  ['/contact', 'Contact']
]

export default function Header({ onOpenMenu, navigate, route }) {
  const scrolled = useScrolled(40)
  const light = route !== '/' || scrolled

  return (
    <header className={`site-header ${light ? 'solid' : 'on-hero'}`}>
      <div className="wrap header-inner">
        <button className="brand" onClick={() => navigate('/')} aria-label="Khan Studio, home">
          <img className="brand-mark" src="logo-khan.png" alt="Khan Studio" width="150" height="37" />
          <img className="brand-mark brand-mark--light" src="logo-khan-white.png" alt="" aria-hidden="true" width="150" height="37" />
        </button>

        <nav className="nav" aria-label="Primary">
          {links.map(([to, label]) => (
            <button
              key={to}
              className={`nav-link ${route === to ? 'is-current' : ''}`}
              onClick={() => navigate(to)}
            >
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="header-right">
          <button className="nav-meta" onClick={() => navigate('/contact')}>
            E-11 <span className="dot">/</span> Islamabad
          </button>
          <button className="btn btn--line header-cta" onClick={() => navigate('/contact')}>
            Start a project <span className="arw">+</span>
          </button>

          <button className="menu-btn" onClick={onOpenMenu} aria-label="Open menu" aria-expanded="false">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
