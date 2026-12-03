export default function Footer({ navigate }) {
  const go = (to) => () => navigate(to)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="logo-light.png" alt="Zain & Zayan" />
            <p>
              Architecture · Interior · Digital<br />
              Islamabad · Dubai
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <button onClick={go('/about')}>Studio</button>
            <button onClick={go('/projects')}>Projects</button>
            <button onClick={go('/services')}>Services</button>
            <button onClick={go('/team')}>Team</button>
            <button onClick={go('/career')}>Career</button>
            <button onClick={go('/contact')}>Contact</button>
          </nav>

          <div className="footer-contact">
            <a href="mailto:studio@zainzayan.com">studio@zainzayan.com</a>
            <a href="tel:+92510000000">+92 51 000 0000</a>
            <p>F-7 Markaz, Islamabad 44000<br />Business Bay, Dubai</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Zain &amp; Zayan Studio</p>
          <p className="footer-note">Concept website — imagery is illustrative.</p>
          <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <span className="arw">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
