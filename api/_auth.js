import crypto from 'node:crypto'
const secret = () => process.env.SESSION_SECRET || ''
const hmac = (p) => crypto.createHmac('sha256', secret()).update(p).digest('hex')
export const sign = (exp) => `${exp}.${hmac(String(exp))}`
export function isAdmin(req) {
  if (!secret()) return false
  const m = (req.headers.cookie || '').match(/(?:^|; )admin=([^;]+)/)
  if (!m) return false
  const [p, s] = decodeURIComponent(m[1]).split('.')
  if (!p || !s) return false
  const a = Buffer.from(s), b = Buffer.from(hmac(p))
  return a.length === b.length && crypto.timingSafeEqual(a, b) && Number(p) > Date.now()
}
export function samePassword(input, real) {
  const h = (x) => crypto.createHash('sha256').update(String(x)).digest()
  return crypto.timingSafeEqual(h(input), h(real))
}
