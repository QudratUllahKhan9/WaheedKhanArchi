import { useEffect, useState } from 'react'
import { useScrolled } from '../hooks/useScroll.js'

const links = [
  ['/about', 'Studio'],
  ['/projects', 'Work'],
  ['/team', 'Team'],
  ['/contact', 'Contact']
]

export default function Header({ onOpenMenu, navigate, route }) {
  const scrolled = useScrolled(40)
  const dark = route !== '/' || scrolled

  return (
    <header className={`site-header ${dark ? 'solid' : 'on-hero'}`}>
      <div className="wrap header-inner">
        <button className="brand" onClick={() => navigate('/')} aria-label="Zain & Zayan — home">
          <img className="brand-mark" src="logo.png" alt="Zain & Zayan" width="150" height="48" />
          <img className="brand-mark brand-mark--light" src="logo-light.png" alt="" aria-hidden="true" width="150" height="48" />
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
            Islamabad <span className="dot">·</span> Dubai
          </button>
          <button className="btn btn--line header-cta" onClick={() => navigate('/contact')}>
            Start a project <span className="arw">↗</span>
          </button>

          <button className="menu-btn" onClick={onOpenMenu} aria-label="Open menu" aria-expanded="true">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
