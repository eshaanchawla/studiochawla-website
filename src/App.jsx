import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import Work from './components/Work.jsx'
import Enquire, { Footer } from './components/Enquire.jsx'
import { initSmoothScroll } from './lib/smoothScroll.js'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Statement />
        <Work />
        <Enquire />
      </main>
      <Footer />
    </MotionConfig>
  )
}
