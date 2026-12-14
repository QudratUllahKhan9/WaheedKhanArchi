import ContactForm from '../components/ContactForm.jsx'
import { site } from '../data/site.js'

export default function Contact() {
  return (
    <div className="wrap page-top contact">
      <div>
        <h1>Tell us what you’re planning</h1>
        <p className="lead">A few lines are enough to start.</p>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          {site.phone && <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></dd></div>}
          {site.whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`}>Message us</a></dd></div>}
          <div><dt>Studio</dt><dd>{site.address}</dd></div>
          <div><dt>Hours</dt><dd>{site.hours}</dd></div>
        </dl>
      </div>
      <ContactForm />
    </div>
  )
}
