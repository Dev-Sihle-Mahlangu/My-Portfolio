import { useEffect, useState } from 'react'
import { nav } from '../data/site.js'
// Floating dock: shows where you are, expands into the full menu.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    nav.forEach((n) => { const s = document.getElementById(n.id); s && io.observe(s) })
    const hero = document.getElementById('top'); hero && io.observe(hero)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { io.disconnect(); removeEventListener('keydown', esc) }
  }, [])
  const label = nav.find((n) => n.id === current)?.label || 'Sihle Mahlangu'
  return (
    <nav className={'dock' + (open ? ' open' : '')} aria-label="Main">
      <button className="dock-btn" aria-expanded={open} aria-controls="dock-menu" onClick={() => setOpen(!open)} data-magnetic>
        <span className="dock-icon" aria-hidden="true"><i /><i /></span>
        <span className="dock-label">{open ? 'Close' : label}</span>
      </button>
      <ul id="dock-menu" hidden={!open}>
        {nav.map((n) => (
          <li key={n.id}>
            <a href={'#' + n.id} aria-current={current === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>{n.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
