import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Expertise from './components/Expertise.jsx'
import Journey from './components/Journey.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  useEffect(() => { document.documentElement.classList.add('ready') }, [])
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Expertise />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
