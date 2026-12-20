import { put } from '@vercel/blob'
import { isAdmin } from './_auth.js'
const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }
export const config = { api: { bodyParser: { sizeLimit: '4mb' } } }
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).end()
  if (!isAdmin(req)) return res.status(401).json({ error: 'Please log in again.' })
  const { name, type, data } = req.body || {}
  if (!TYPES[type] || typeof data !== 'string') return res.status(400).json({ error: 'Only WebP, JPEG or PNG images are allowed.' })
  const buf = Buffer.from(data, 'base64')
  if (buf.length > 3 * 1024 * 1024) return res.status(400).json({ error: 'Image is larger than 3 MB.' })
  const base = String(name || 'image').replace(/\.[^.]+$/, '').replace(/[^a-z0-9-]+/gi, '-').slice(0, 40) || 'image'
  try {
    const b = await put(`projects/${base}.${TYPES[type]}`, buf, { access: 'public', addRandomSuffix: true, contentType: type })
    res.status(200).json({ url: b.url })
  } catch (e) {
    console.error('upload error', e)
    res.status(500).json({ error: 'Upload failed: ' + String(e?.message || e).slice(0, 300) })
  }
}
