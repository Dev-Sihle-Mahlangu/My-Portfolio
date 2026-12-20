import { useRef } from 'react'
export default function Hero() {
  const ref = useRef(null)
  const onMove = (e) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  return (
    <header id="top" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero-photo">
        <img src="/images/sihle.webp" alt="Portrait of Sihle Mahlangu wearing glasses and a navy blazer" width="1100" height="1187" fetchpriority="high" />
      </div>
      <h1 className="hero-name" aria-label="Sihle Mahlangu">
        <span className="ln"><span>SIHLE</span></span>
        <span className="ln"><span>MAHLANGU</span></span>
      </h1>
      <p className="hero-role">Junior Software Engineer</p>
      <p className="hero-line">I build practical software solutions, explore ideas through code and turn complex problems into working applications.</p>
      <a className="hero-scroll" href="#about"><span>Explore</span><i aria-hidden="true" /></a>
    </header>
  )
}
