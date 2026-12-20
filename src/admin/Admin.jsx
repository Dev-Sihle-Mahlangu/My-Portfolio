import { useEffect, useState } from 'react'
import { projects as defaults, categoryOrder } from '../data/projects.js'
import { imgSrc } from '../useProjects.js'

const STATUSES = ['Planned', 'In Progress', 'Completed']
const blank = { id: '', title: '', description: '', details: '', category: 'Web Applications', technologies: [], image: '', github: '', demo: '', status: 'In Progress', featured: false, contribution: '' }
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
const api = async (path, opts) => {
  const r = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...opts })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d.error || (r.status === 404 ? 'The API is not available here. Use the deployed site or "vercel dev".' : 'Something went wrong.'))
  return d
}
// Resize to max 1600px and convert to WebP in the browser so uploads stay small.
async function compress(file) {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1600 / bmp.width)
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  let q = 0.82, blob
  do { blob = await new Promise((r) => c.toBlob(r, 'image/webp', q)); q -= 0.15 } while (blob.size > 2.2e6 && q > 0.2)
  const data = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(blob) })
  return { name: file.name, type: 'image/webp', data }
}

function Login({ onDone }) {
  const [pw, setPw] = useState(''); const [err, setErr] = useState('')
  const go = async (e) => { e.preventDefault(); setErr(''); try { await api('/api/login', { method: 'POST', body: JSON.stringify({ password: pw }) }); onDone() } catch (x) { setErr(x.message) } }
  return (
    <form className="adm-card" onSubmit={go}>
      <h1>Admin login</h1>
      <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required /></label>
      <button className="btn solid" type="submit">Log in</button>
      <p className="note" role="alert">{err}</p>
    </form>
  )
}

function Editor({ item, onSave, onCancel, taken }) {
  const [f, setF] = useState({ ...item, technologies: item.technologies.join(', ') })
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const upload = async (e) => {
    const file = e.target.files[0]; if (!file) return
    setBusy(true); setMsg('Uploading image...')
    try { const { url } = await api('/api/upload', { method: 'POST', body: JSON.stringify(await compress(file)) }); setF((x) => ({ ...x, image: url })); setMsg('Image uploaded. Save the project to keep it.') }
    catch (x) { setMsg(x.message) } finally { setBusy(false) }
  }
  const submit = (e) => {
    e.preventDefault()
    const id = f.id || slug(f.title)
    if (!id) return setMsg('Give the project a title.')
    if (taken.includes(id)) return setMsg('Another project already uses this id. Change the title or id.')
    onSave({ ...f, id, technologies: f.technologies.split(',').map((t) => t.trim()).filter(Boolean) })
  }
  return (
    <form className="adm-card wide" onSubmit={submit}>
      <h2>{item.id ? 'Edit project' : 'New project'}</h2>
      <label>Title<input value={f.title} onChange={set('title')} required /></label>
      <label>Short description (shown in the list)<textarea rows="2" value={f.description} onChange={set('description')} /></label>
      <label>Details (shown when opened)<textarea rows="4" value={f.details} onChange={set('details')} /></label>
      <label>My contribution<textarea rows="3" value={f.contribution} onChange={set('contribution')} /></label>
      <div className="adm-row">
        <label>Category<select value={f.category} onChange={set('category')}>{categoryOrder.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Status<select value={f.status} onChange={set('status')}>{STATUSES.map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
      <label>Technologies (separate with commas)<input value={f.technologies} onChange={set('technologies')} placeholder="React, Node.js, PostgreSQL" /></label>
      <label>GitHub link (leave empty to hide the button)<input type="url" value={f.github} onChange={set('github')} placeholder="https://github.com/..." /></label>
      <label>Live demo link (leave empty to hide the button)<input type="url" value={f.demo} onChange={set('demo')} placeholder="https://..." /></label>
      <label className="check"><input type="checkbox" checked={f.featured} onChange={set('featured')} /> Featured project</label>
      <div className="adm-img">
        {f.image && <img src={imgSrc(f.image)} alt="Current preview" />}
        <label>Project image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} disabled={busy} /></label>
        {f.image && <button type="button" className="btn" onClick={() => setF({ ...f, image: '' })}>Remove image</button>}
      </div>
      <div className="adm-actions"><button className="btn solid" type="submit" disabled={busy}>Done</button><button className="btn" type="button" onClick={onCancel}>Cancel</button></div>
      <p className="note" role="status">{msg}</p>
    </form>
  )
}

export default function Admin() {
  const [auth, setAuth] = useState(null)
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null) // index or 'new'
  const [dirty, setDirty] = useState(false)
  const [msg, setMsg] = useState('')
  const [confirm, setConfirm] = useState(null)
  useEffect(() => {
    document.title = 'Admin'
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m)
    api('/api/login').then((d) => setAuth(d.admin)).catch(() => setAuth(false))
  }, [])
  useEffect(() => {
    if (!auth) return
    api('/api/projects').then((d) => setItems(Array.isArray(d.projects) ? d.projects : defaults)).catch(() => setItems(defaults))
  }, [auth])
  useEffect(() => { const w = (e) => dirty && e.preventDefault(); addEventListener('beforeunload', w); return () => removeEventListener('beforeunload', w) }, [dirty])
  const change = (next) => { setItems(next); setDirty(true); setMsg('') }
  const save = async () => { try { await api('/api/projects', { method: 'PUT', body: JSON.stringify({ projects: items }) }); setDirty(false); setMsg('Saved. The live site now shows these projects.') } catch (x) { setMsg(x.message) } }
  const move = (i, d) => { const n = [...items]; [n[i], n[i + d]] = [n[i + d], n[i]]; change(n) }
  const logout = async () => { await api('/api/login', { method: 'POST', body: JSON.stringify({ logout: true }) }); setAuth(false) }

  if (auth === null) return <div className="adm"><p>Loading...</p></div>
  if (!auth) return <div className="adm"><Login onDone={() => setAuth(true)} /></div>
  if (editing !== null) {
    const item = editing === 'new' ? blank : items[editing]
    return <div className="adm"><Editor item={item} taken={items.filter((_, i) => i !== editing).map((p) => p.id)} onCancel={() => setEditing(null)}
      onSave={(p) => { change(editing === 'new' ? [...items, p] : items.map((x, i) => (i === editing ? p : x))); setEditing(null) }} /></div>
  }
  return (
    <div className="adm">
      <header className="adm-top"><h1>Manage projects</h1><div><a href="/" className="btn">View site</a> <button className="btn" onClick={logout}>Log out</button></div></header>
      <div className="adm-actions"><button className="btn" onClick={() => setEditing('new')}>Add project</button><button className="btn solid" onClick={save} disabled={!dirty}>Save changes to live site</button></div>
      <p className="note" role="status">{msg || (dirty ? 'You have unsaved changes.' : '')}</p>
      <ul className="adm-list">
        {items.map((p, i) => (
          <li key={p.id}>
            <div><strong>{p.title}</strong>{p.featured && <em> Featured</em>}<small>{p.category} / {p.status}</small></div>
            <div className="adm-btns">
              <button className="btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={'Move ' + p.title + ' up'}>Up</button>
              <button className="btn" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={'Move ' + p.title + ' down'}>Down</button>
              <button className="btn" onClick={() => setEditing(i)}>Edit</button>
              {confirm === p.id
                ? <button className="btn solid" onClick={() => { change(items.filter((x) => x.id !== p.id)); setConfirm(null) }}>Confirm delete</button>
                : <button className="btn" onClick={() => setConfirm(p.id)}>Delete</button>}
            </div>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p>No projects yet. Add one to get started.</p>}
    </div>
  )
}
