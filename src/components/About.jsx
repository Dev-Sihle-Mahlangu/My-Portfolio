import { useState } from 'react'
const layers = [
  { id: 'ui', name: 'Interface', tools: 'React, HTML, CSS, Android', text: 'What people see and touch: web pages in React and screens in a native Android app.' },
  { id: 'logic', name: 'Application logic', tools: 'C#, .NET, ASP.NET Core, Java, Python', text: 'The rules that make the software behave: bookings, validation, APIs and the link to a Python risk model.' },
  { id: 'data', name: 'Database', tools: 'SQL Server, Entity Framework Core, SQLite', text: 'Where the information lives: relational design, migrations and the structure everything else depends on.' },
]
export default function About() {
  const [sel, setSel] = useState('data')
  const cur = layers.find((l) => l.id === sel)
  return (
    <section id="about" className="about" aria-labelledby="about-h">
      <h2 id="about-h" className="big">From the database to the screen.</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>I'm completing my BSc in Information Technology, specialising in Software Development, at Richfield Graduate Institute of Technology in Johannesburg.</p>
          <p>I'm passionate about building practical applications that solve real problems. Application development, backend systems, databases, APIs and full-stack work interest me most, and I like understanding how every part of an application fits together.</p>
        </div>
        <div className="layers" role="tablist" aria-label="Layers of an application">
          {layers.map((l, i) => (
            <button key={l.id} role="tab" id={'t-' + l.id} aria-selected={sel === l.id} aria-controls="layer-panel" tabIndex={sel === l.id ? 0 : -1}
              className={'layer'} style={{ '--i': i }} onClick={() => setSel(l.id)} onMouseEnter={() => setSel(l.id)}
              onKeyDown={(e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = layers[(i + d + 3) % 3]; setSel(n.id); document.getElementById('t-' + n.id).focus() } }}>
              {l.name}
            </button>
          ))}
          <div id="layer-panel" role="tabpanel" aria-labelledby={'t-' + sel} className="layer-panel">
            <strong>{cur.tools}</strong>
            <p>{cur.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
