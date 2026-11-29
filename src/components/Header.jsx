import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import { scrollToTarget } from '../lib/smoothScroll.js'

export function navTo(e, target) {
  e.preventDefault()
  scrollToTarget(target)
}

export default function Header() {
  const [solid, setSolid] = useState(false)
  const ref = useRef(null)

  // Publishes the header height so sticky elements can dock beneath it.
  useEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)
    )
    ro.observe(el, { box: 'border-box' })
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={ref} className={`header ${solid ? 'is-solid' : ''}`}>
      <a href="#top" className="header-logo" onClick={e => navTo(e, '#top')}>
        <Logo />
      </a>
      <nav className="header-nav" aria-label="Primary">
        <a href="#work" onClick={e => navTo(e, '#work')}>Work</a>
        <a href="#contact" onClick={e => navTo(e, '#contact')}>Contact</a>
      </nav>
    </header>
  )
}
