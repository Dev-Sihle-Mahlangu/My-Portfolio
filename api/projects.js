import { put, list } from '@vercel/blob'
import { isAdmin } from './_auth.js'
const CATS = ['Web Applications', 'Desktop Applications', 'Android Applications', 'AI', 'Other']
const STAT = ['Planned', 'In Progress', 'Completed']
const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '')
const url = (v) => { const s = str(v, 500); return s === '' || /^https?:\/\//i.test(s) ? s : null }
function clean(p) {
  const id = str(p.id, 60)
  const github = url(p.github), demo = url(p.demo)
  const image = str(p.image, 500)
  if (!/^[a-z0-9-]+$/.test(id) || !str(p.title, 100) || github === null || demo === null) return null
  if (image && !/^https?:\/\//i.test(image) && !/^[\w.-]+$/.test(image)) return null
  return {
    id, title: str(p.title, 100), description: str(p.description, 400), details: str(p.details, 1500),
    category: CATS.includes(p.category) ? p.category : 'Other',
    technologies: (Array.isArray(p.technologies) ? p.technologies : []).map((t) => str(t, 40)).filter(Boolean).slice(0, 30),
    image, github, demo, status: STAT.includes(p.status) ? p.status : 'Planned', featured: !!p.featured, contribution: str(p.contribution, 1500),
  }
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    if (req.method === 'GET') {
      const { blobs } = await list({ prefix: 'data/projects.json' })
      const b = blobs.find((x) => x.pathname === 'data/projects.json')
      if (!b) return res.status(200).json({ projects: null })
      const r = await fetch(b.url + '?t=' + Date.now(), { cache: 'no-store' })
      return res.status(200).json(await r.json())
    }
    if (req.method === 'PUT') {
      if (!isAdmin(req)) return res.status(401).json({ error: 'Please log in again.' })
      const input = req.body?.projects
      if (!Array.isArray(input) || input.length > 100) return res.status(400).json({ error: 'Invalid project list.' })
      const out = input.map(clean)
      if (out.includes(null)) return res.status(400).json({ error: 'A project has an invalid id, title or link. Links must start with http:// or https://.' })
      if (new Set(out.map((p) => p.id)).size !== out.length) return res.status(400).json({ error: 'Two projects share the same id.' })
      await put('data/projects.json', JSON.stringify({ projects: out }), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 })
      return res.status(200).json({ ok: true })
    }
    res.status(405).end()
  } catch (e) {
    console.error('projects error', e)
    res.status(500).json({ error: 'Storage error: ' + String(e?.message || e).slice(0, 300) })
  }
}
