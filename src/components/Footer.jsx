export default function Footer({ navigate }) {
  const go = (to) => () => navigate(to)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="logo-khan-white.png" alt="Khan Studio" width="190" height="47" />
            <p>
              Architecture, Interior, Digital<br />
              Founded 2021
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
            <a href="mailto:studio@khanstudio.pk">studio@khanstudio.pk</a>
            <a href="tel:+92510000000">+92 51 000 0000</a>
            <p>E-11, Islamabad, Pakistan</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright {new Date().getFullYear()} Khan Studio</p>
          <p className="footer-note">Studio website. Project imagery is illustrative.</p>
          <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <span className="arw">&#8593;</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
