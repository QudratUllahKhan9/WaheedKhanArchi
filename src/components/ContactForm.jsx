import { useState } from 'react'
import { site } from '../data/site.js'

const topics = ['A new house', 'A commercial or public building', 'Interior design', 'BIM or 3D rendering', 'A job or internship', 'Something else']
const empty = { name: '', email: '', phone: '', topic: topics[0], message: '', _honey: '' }

export default function ContactForm() {
  const [form, setForm] = useState(empty)
  const [state, setState] = useState('idle') // idle | sending | sent | failed
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'not given'}\nAbout: ${form.topic}\n\n${form.message}`
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Enquiry: ' + form.topic)}&body=${encodeURIComponent(body)}`

  const submit = async (e) => {
    e.preventDefault()
    if (form._honey) return // spam bots fill the hidden field
    // Opened straight from a folder, there is no server: use the mail app.
    if (location.protocol === 'file:') {
      location.href = mailto
      setState('failed')
      return
    }
    setState('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Website enquiry: ${form.topic}`, _template: 'table' })
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message)
      setState('sent')
      setForm(empty)
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <h2>Your message has been sent.</h2>
        <p>Thank you. We will reply by email.</p>
        <button className="pill" onClick={() => setState('idle')}>Send another</button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" value={form.name} onChange={set} required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={set} required autoComplete="email" /></label>
      <label>Phone or WhatsApp (optional)<input name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" /></label>
      <label>What is it about?
        <select name="topic" value={form.topic} onChange={set}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label className="full">Message
        <textarea name="message" rows="6" value={form.message} onChange={set} required placeholder="Where is the site, how big is it and when would you like to start?" />
      </label>
      <input className="honey" name="_honey" value={form._honey} onChange={set} tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <div className="full form-end">
        <button className="pill pill--solid" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
        {state === 'failed' && (
          <p role="alert">The form could not send this. <a href={mailto}>Send it from your email app instead</a>.</p>
        )}
      </div>
    </form>
  )
}
