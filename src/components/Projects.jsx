import { useMemo, useState } from 'react'
import { categoryOrder } from '../data/projects.js'
import { useProjects, imgSrc } from '../useProjects.js'

function Preview({ p }) {
  const [bad, setBad] = useState(false)
  if (p.image && !bad) return <img className="pv-img" src={imgSrc(p.image)} alt={p.title + ' preview'} loading="lazy" onError={() => setBad(true)} />
  const initials = p.title.split(/\s+/).slice(0, 2).map((w) => w[0]).join('')
  return <div className="pv-tile" aria-hidden="true"><b>{initials}</b><span>{p.technologies.slice(0, 3).join(' / ')}</span></div>
}

function Project({ p, open, toggle }) {
  const status = p.status || 'Planned'
  const slug = status.toLowerCase().replace(/\s/g, '-')
  return (
    <article className={'proj' + (p.featured ? ' featured' : '') + (open ? ' open' : '')}>
      <h3>
        <button aria-expanded={open} aria-controls={'p-' + p.id} onClick={toggle}>
          <span className="proj-title">{p.title}</span>
          <span className={'status ' + slug}>{status}</span>
        </button>
      </h3>
      <p className="proj-short">{p.description}</p>
      <div className="proj-body" id={'p-' + p.id}>
        <div className="proj-inner">
          <Preview p={p} />
          <div className="proj-info">
            {p.details && <p>{p.details}</p>}
            {p.contribution && <><h4>My contribution</h4><p>{p.contribution}</p></>}
            {p.technologies?.length > 0 && <ul className="tags" aria-label="Technologies">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>}
            <div className="links">
              {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer" data-magnetic>View on GitHub</a>}
              {p.demo && <a className="btn solid" href={p.demo} target="_blank" rel="noreferrer" data-magnetic>Open live demo</a>}
              {!p.demo && <span className="note">No live demo yet</span>}
              {!p.github && <span className="note">Repository not public</span>}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const projects = useProjects()
  const [cat, setCat] = useState('All')
  const [picked, setOpenId] = useState(undefined)
  const openId = picked === undefined ? projects.find((p) => p.featured)?.id : picked
  const cats = useMemo(() => {
    const present = [...new Set(projects.map((p) => p.category || 'Other'))]
    return ['All', ...present.sort((a, b) => (categoryOrder.indexOf(a) + 99) % 99 - (categoryOrder.indexOf(b) + 99) % 99)]
  }, [projects])
  const list = useMemo(() => projects
    .filter((p) => cat === 'All' || (p.category || 'Other') === cat)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured)), [cat, projects])
  return (
    <section id="projects" className="projects" aria-labelledby="proj-h">
      <h2 id="proj-h" className="big">Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="count" aria-live="polite">{list.length} {list.length === 1 ? 'project' : 'projects'}</p>
      <div className="proj-list">
        {list.map((p) => <Project key={p.id} p={p} open={openId === p.id} toggle={() => setOpenId(openId === p.id ? null : p.id)} />)}
      </div>
    </section>
  )
}
