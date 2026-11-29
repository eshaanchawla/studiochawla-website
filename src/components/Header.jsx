import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { scrollToTarget } from '../lib/smoothScroll.js'
import useDialog from '../lib/useDialog.js'
import { EMAIL, INSTAGRAM, NAV, PHONE_DISPLAY, PHONE_TEL } from '../lib/contact.js'

// Where keyboard focus lands for each destination. Enquire goes straight
// into the form so visitors can start typing.
const FOCUS = { '#enquire': '#enq-name' }
// Where the scroll stops: skip the section's top padding so the form sits high.
const SCROLL = { '#enquire': '.enquire-title' }

export function navTo(e, target, { afterClose = false } = {}) {
  e.preventDefault()
  // Focus synchronously inside the tap, otherwise iOS won't raise the keyboard.
  document.querySelector(FOCUS[target] ?? target)?.focus({ preventScroll: true })
  if (afterClose) {
    // wait for the menu to release its scroll lock
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(SCROLL[target] ?? target)))
  } else {
    scrollToTarget(SCROLL[target] ?? target)
  }
}

function MobileMenu({ open, onClose }) {
  const ref = useRef(null)
  useDialog(open, ref, onClose)

  const go = (e, href) => {
    onClose()
    navTo(e, href, { afterClose: true })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          id="mobile-menu"
          className="menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="menu-top">
            <Logo />
            <button className="icon-btn" onClick={onClose} aria-label="Close menu">
              <X size={22} strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Mobile" className="menu-nav">
            <ol>
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href={item.href} onClick={e => go(e, item.href)}>{item.label}</a>
                </motion.li>
              ))}
            </ol>
          </nav>

          <div className="menu-contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noreferrer">
              @{INSTAGRAM}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  const ref = useRef(null)

  // Publishes the header height so the page can offset anchors beneath it.
  useEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)
    )
    ro.observe(el, { box: 'border-box' })
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header ref={ref} className={`header ${solid ? 'is-solid' : ''}`}>
        <a href="#top" className="header-logo" onClick={e => navTo(e, '#top')} aria-label="Studio Chawla, back to top">
          <Logo />
        </a>

        <nav className="header-nav" aria-label="Primary">
          {NAV.slice(0, 2).map(item => (
            <a key={item.href} href={item.href} onClick={e => navTo(e, item.href)}>{item.label}</a>
          ))}
          <a className="btn btn-sm" href="#enquire" onClick={e => navTo(e, '#enquire')}>Enquire</a>
        </nav>

        <button
          className="icon-btn menu-toggle"
          onClick={() => setMenu(true)}
          aria-label="Open menu"
          aria-expanded={menu}
          aria-controls="mobile-menu"
        >
          <Menu size={22} strokeWidth={1.25} />
        </button>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
