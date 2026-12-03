import { useReveal } from '../hooks/useScroll.js'

/**
 * Full-screen split menu — modelled on the supplied reference screenshot:
 * grayscale photo panel on the left half, white panel on the right with
 * large nav items, utility row (globe / EN / search / close) and social row.
 *
 * @param {boolean} open
 * @param {() => void} onClose
 * @param {(path: string) => void} onNavigate  route change
 */
export default function MenuOverlay({ open, onClose, onNavigate, query, setQuery }) {
  const [navRef, navShown] = useReveal({ threshold: 0 })

  const items = [
    { label: 'About', to: '/about', chevron: true },
    { label: 'Projects', to: '/projects', chevron: true },
    { label: 'Services', to: '/services', chevron: false },
    { label: 'Highlights', to: '/highlights', chevron: true },
    { label: 'Team', to: '/team', chevron: false },
    { label: 'Career', to: '/career', chevron: false },
    { label: 'Contact', to: '/contact', chevron: false }
  ]

  const go = (to) => {
    onNavigate(to)
    onClose()
  }

  return (
    <div className={`ov ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
      <div className="ov-left">
        <img src="img/m3.jpg" alt="The studio at work" />
        <div className="ov-left-veil" />
        <div className="ov-left-caption">
          <span className="eyebrow eyebrow--light">Zain &amp; Zayan Studio</span>
          <p>Islamabad <span className="slash">/</span> Dubai</p>
        </div>
      </div>

      <div className="ov-right">
        <div className="ov-top">
          <button className="ov-util" aria-label="Language">
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <path d="M3 12h18M4.6 7h14.8M4.6 17h14.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span>EN</span>
            <span className="caret">⌄</span>
          </button>

          <form
            className="ov-search"
            onSubmit={(e) => { e.preventDefault(); go('/projects') }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
            />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M15.4 15.4 21 21" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </form>

          <button className="ov-close" onClick={onClose} aria-label="Close menu">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>

        <nav className="ov-nav" ref={navRef}>
          {items.map((it, i) => (
            <button
              key={it.label}
              className={`ov-link ${navShown ? 'in' : ''}`}
              style={{ transitionDelay: `${80 + i * 55}ms` }}
              onClick={() => go(it.to)}
            >
              {it.label}
              {it.chevron && <span className="chev">›</span>}
            </button>
          ))}
        </nav>

        <div className="ov-foot">
          <div className="ov-social">
            {['Facebook', 'Instagram', 'YouTube', 'LinkedIn', 'Pinterest', 'TikTok'].map((n) => (
              <a key={n} href="#/" onClick={(e) => e.preventDefault()} aria-label={n}>
                {n[0] === 'I' && n === 'Instagram' ? '◎' : n === 'YouTube' ? '▶' : n === 'LinkedIn' ? 'in' : n === 'TikTok' ? '♪' : n[0]}
              </a>
            ))}
          </div>
          <p className="ov-addr">
            F-7 Markaz, Islamabad
            <br />
            studio@zainzayan.com
          </p>
        </div>
      </div>
    </div>
  )
}
