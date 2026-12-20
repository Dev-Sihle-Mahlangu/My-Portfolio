import { useState } from 'react'
import { site } from '../data/site.js'
export default function Contact() {
  const [status, setStatus] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    if (site.formEndpoint) {
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
        if (!r.ok) throw new Error()
        setStatus('Message sent. Thank you, I will reply by email.'); e.target.reset()
      } catch { setStatus('The message could not be sent. Please email ' + site.email + ' directly.') }
    } else {
      const body = encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)
      location.href = `mailto:${site.email}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${body}`
      setStatus('Your email app should open with the message ready to send.')
    }
  }
  return (
    <section id="contact" className="contact" aria-labelledby="c-h">
      <h2 id="c-h" className="mega">GOOD SOFTWARE STARTS WITH THE RIGHT PEOPLE.</h2>
      <div className="contact-grid">
        <div>
          <p className="lede">I'm ready to contribute, learn from experienced developers and build solutions that make a difference.</p>
          <ul className="contact-links">
            <li><a href={'mailto:' + site.email} data-magnetic>{site.email}</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer" data-magnetic>LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noreferrer" data-magnetic>GitHub</a></li>
            <li><a href={site.cv} download data-magnetic>Download CV (PDF)</a></li>
          </ul>
        </div>
        <form onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="4" required /></label>
          <button className="btn solid" type="submit" data-magnetic>Send message</button>
          <p className="note" role="status">{status}</p>
        </form>
      </div>
      <footer>© {new Date().getFullYear()} Sihle Mahlangu. Johannesburg, South Africa.</footer>
    </section>
  )
}
