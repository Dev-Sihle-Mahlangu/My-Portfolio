import { useState } from 'react'
import { skillGroups } from '../data/skills.js'
import { useProjects } from '../useProjects.js'
// Pick a technology to see which of your projects use it (derived from projects.js).
export default function Expertise() {
  const projects = useProjects()
  const [sel, setSel] = useState(null)
  const used = sel ? projects.filter((p) => (sel.match || []).some((m) => p.technologies.join('|').toLowerCase().includes(m))) : []
  return (
    <section id="expertise" className="expertise" aria-labelledby="ex-h">
      <h2 id="ex-h" className="big">Technical expertise</h2>
      <p className="lede">Choose a technology to see where I've used it.</p>
      <div className="ecosystem">
        {skillGroups.map((g) => (
          <div key={g.group} className="grp">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.name}><button aria-pressed={sel?.name === s.name} onClick={() => setSel(sel?.name === s.name ? null : s)} data-magnetic>{s.name}</button></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="used" aria-live="polite">
        {!sel && <p>Nothing selected.</p>}
        {sel && used.length > 0 && <p><strong>{sel.name}</strong> in: {used.map((p) => p.title).join(', ')}</p>}
        {sel && used.length === 0 && <p><strong>{sel.name}</strong> has been part of my coursework and practice. It isn't tied to a project listed here yet.</p>}
      </div>
    </section>
  )
}
