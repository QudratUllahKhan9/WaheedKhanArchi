import { useState } from 'react'

const interests = [
  'Architecture',
  'Interior design',
  'Digital / BIM',
  'Masterplanning',
  'Collaboration',
  'Careers'
]

export default function ContactForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', interest: 'Architecture', message: '' })
  const [sent, setSent] = useState(false)
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  if (sent) {
    return (
      <div className="form-sent">
        <p className="eyebrow">Enquiry prepared</p>
        <h3>Thank you, {form.name || 'friend'}.</h3>
        <p>
          This is a front-end concept form — nothing has been sent yet. Connect it to
          the studio inbox or a CRM and enquiries land there directly.
        </p>
        <button className="btn btn--line" onClick={() => setSent(false)}>
          Write another <span className="arw">↗</span>
        </button>
      </div>
    )
  }

  return (
    <form className={`contact-form ${compact ? 'is-compact' : ''}`} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" value={form.name} onChange={change} required placeholder="Full name" />
      </div>
      <div className="field">
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com" />
      </div>
      <div className="field full">
        <label htmlFor="interest">I am interested in</label>
        <select id="interest" name="interest" value={form.interest} onChange={change}>
          {interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="message">Tell us about it</label>
        <textarea id="message" name="message" rows="4" value={form.message} onChange={change}
          placeholder="Site, scale, timeline — as much or as little as you like." />
      </div>
      <div className="form-foot">
        <p className="form-note">We reply to every enquiry within two working days.</p>
        <button className="btn btn--solid" type="submit">Send enquiry <span className="arw">↗</span></button>
      </div>
    </form>
  )
}
