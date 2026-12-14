import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-ask">Have a plot, a flat or a drawing set waiting?</p>
        <a className="pill pill--solid" href="#/contact">Write to us</a>
        <div className="footer-row">
          <img src="brand/logo-khan.png" alt="Khan Studio" width="808" height="198" loading="lazy" />
          <p>{site.address}</p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.phone && <><br /><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></>}
          </p>
          <p>© {new Date().getFullYear()} Khan Studio</p>
        </div>
      </div>
    </footer>
  )
}
