import { useEffect, useState } from 'react'
import { useScrolled } from '../hooks/useScroll.js'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' }
]

export default function Header() {
  const scrolled = useScrolled(48)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={`site-header ${scrolled ? 'solid' : 'on-hero'} ${open ? 'menu-open' : ''}`}>
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Zain & Zayan — home">
            <img
              className="brand-mark"
              src="logo.png"
              alt="Zain & Zayan"
              width="150"
              height="48"
            />
            <img
              className="brand-mark brand-mark--light"
              src="logo-light.png"
              alt=""
              aria-hidden="true"
              width="150"
              height="48"
            />
          </a>

          <nav className="nav" aria-label="Primary">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">
                <span>{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-right">
            <a className="nav-meta" href="#contact">
              Islamabad <span className="dot">·</span> PK
            </a>
            <a className="btn btn--line header-cta" href="#contact">
              Start a project <span className="arw">↗</span>
            </a>
            <button
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          <p className="eyebrow">Menu</p>
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              <span className="mm-index">0{i + 1}</span>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            <span className="mm-index">05</span>Contact
          </a>
          <div className="mobile-menu-foot">
            <p>
              Zain &amp; Zayan Studio
              <br />
              F-7 Markaz, Islamabad
            </p>
            <p>
              <a href="mailto:studio@zainzayan.com">studio@zainzayan.com</a>
              <br />
              <a href="tel:+92510000000">+92 51 000 0000</a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
