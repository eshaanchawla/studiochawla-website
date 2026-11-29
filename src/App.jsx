import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import Work from './components/Work.jsx'
import Contact from './components/Contact.jsx'
import { initSmoothScroll } from './lib/smoothScroll.js'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Contact />
      </main>
    </MotionConfig>
  )
}
