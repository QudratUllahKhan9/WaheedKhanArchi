export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="logo-light.png" alt="Zain & Zayan" />
            <p>
              Architecture · Interior · Digital
              <br />
              Islamabad, Pakistan
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#studio">Studio</a>
            <a href="#expertise">Expertise</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-contact">
            <a href="mailto:studio@zainzayan.com">studio@zainzayan.com</a>
            <a href="tel:+92510000000">+92 51 000 0000</a>
            <p>F-7 Markaz, Islamabad 44000</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Zain &amp; Zayan Studio</p>
          <p className="footer-note">
            Concept website — project imagery is illustrative.
          </p>
          <a href="#top" className="to-top">
            Back to top <span className="arw">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
