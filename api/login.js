import { sign, isAdmin, samePassword } from './_auth.js'
const WEEK = 7 * 24 * 3600
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'GET') return res.status(200).json({ admin: isAdmin(req) })
  if (req.method !== 'POST') return res.status(405).end()
  const { password, logout } = req.body || {}
  const cookie = (v, age) => `admin=${v}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${age}`
  if (logout) { res.setHeader('Set-Cookie', cookie('', 0)); return res.status(200).json({ admin: false }) }
  if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) return res.status(500).json({ error: 'ADMIN_PASSWORD and SESSION_SECRET are not set in Vercel.' })
  if (!password || !samePassword(password, process.env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 800))
    return res.status(401).json({ error: 'Wrong password.' })
  }
  res.setHeader('Set-Cookie', cookie(encodeURIComponent(sign(Date.now() + WEEK * 1000)), WEEK))
  res.status(200).json({ admin: true })
}
