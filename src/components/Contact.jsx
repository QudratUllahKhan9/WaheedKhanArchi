import { useState } from 'react'
import Reveal from './Reveal.jsx'

const interests = [
  'Architecture',
  'Interior design',
  'Digital / BIM',
  'Masterplanning',
  'Collaboration',
  'Careers'
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', interest: 'Architecture', message: '' })
  const [sent, setSent] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <p className="eyebrow">04 — Get in touch</p>
            <h2 className="section-title big">
              Have a project <span className="ital">in mind?</span>
            </h2>
            <p className="lead">
              Tell us what you are imagining. We would be glad to hear about your
              project, collaboration or career interest.
            </p>

            <dl className="contact-info">
              <div>
                <dt>Studio</dt>
                <dd>
                  Office 4, Second Floor
                  <br />
                  F-7 Markaz, Islamabad 44000
                  <br />
                  Pakistan
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:studio@zainzayan.com">studio@zainzayan.com</a>
                </dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd>
                  <a href="tel:+92510000000">+92 51 000 0000</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Mon — Fri, 10:00 — 18:00 PKT</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={100}>
            {sent ? (
              <div className="form-sent">
                <p className="eyebrow">Enquiry prepared</p>
                <h3>Thank you, {form.name || 'friend'}.</h3>
                <p>
                  This is a concept form — nothing has been sent yet. Connect it to your
                  studio inbox or CRM and enquiries will land there directly.
                </p>
                <button className="btn btn--line" onClick={() => setSent(false)}>
                  Write another <span className="arw">↗</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={change}
                    required
                    placeholder="Full name"
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={change}
                    required
                    placeholder="you@example.com"
                  />
                </div>

                <div className="field full">
                  <label htmlFor="interest">I am interested in</label>
                  <select id="interest" name="interest" value={form.interest} onChange={change}>
                    {interests.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <div className="field full">
                  <label htmlFor="message">Tell us about it</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={change}
                    placeholder="Site, scale, timeline — as much or as little as you like."
                  />
                </div>

                <div className="form-foot">
                  <p className="form-note">
                    We reply to every enquiry within two working days.
                  </p>
                  <button className="btn btn--solid" type="submit">
                    Send enquiry <span className="arw">↗</span>
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
