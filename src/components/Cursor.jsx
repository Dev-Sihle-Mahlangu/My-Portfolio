import { useEffect, useRef } from 'react'
// Custom cursor (fine pointers only) and magnetic hover for [data-magnetic].
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('has-cursor')
    const el = ref.current
    let magnet = null
    const move = (e) => {
      el.style.transform = `translate(${e.clientX}px,${e.clientY}px)`
      const hot = e.target.closest('a,button,input,textarea,[role=tab]')
      el.classList.toggle('hot', !!hot)
      const m = e.target.closest('[data-magnetic]')
      if (magnet && magnet !== m) magnet.style.transform = ''
      magnet = m
      if (m) {
        const r = m.getBoundingClientRect()
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`
      }
    }
    addEventListener('pointermove', move)
    return () => { removeEventListener('pointermove', move); document.documentElement.classList.remove('has-cursor') }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true" />
}
