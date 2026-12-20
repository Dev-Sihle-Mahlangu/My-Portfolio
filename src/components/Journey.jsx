import { useEffect, useRef } from 'react'
import { journey } from '../data/journey.js'
export default function Journey() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const upd = () => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height))
      el.style.setProperty('--p', p.toFixed(3))
    }
    upd(); addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd)
    return () => { removeEventListener('scroll', upd); removeEventListener('resize', upd) }
  }, [])
  return (
    <section id="journey" className="journey" aria-labelledby="j-h">
      <h2 id="j-h" className="big">My journey</h2>
      <ol className="timeline" ref={ref}>
        {journey.map((j) => (
          <li key={j.when}>
            <time>{j.when}</time>
            <div><h3>{j.title}</h3><small>{j.place}</small><p>{j.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
