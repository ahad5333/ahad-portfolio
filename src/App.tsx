import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Message from './components/Message'
import PhotoStrip from './components/PhotoStrip'
import HallOfFame from './components/HallOfFame'
import Experience from './components/Experience'
import Lab from './components/Lab'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { initSmoothScroll, lockScroll, ScrollTrigger, watchLayout } from './lib/motion'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initSmoothScroll()
    lockScroll(true)
  }, [])

  const handleDone = () => {
    lockScroll(false)
    setReady(true)
    // The scrollbar comes back here and text rewraps: measure again, then watch for changes.
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      watchLayout()
    })
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {!ready && <Preloader onDone={handleDone} />}
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <Message />
        <PhotoStrip />
        <HallOfFame />
        <Experience />
        <Lab />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
