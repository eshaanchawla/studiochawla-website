import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './Logo.jsx'
import { srcSet } from './ParallaxImage.jsx'
import { lockScroll, scrollToTarget } from '../lib/smoothScroll.js'
import { CARD_SIZES, DISCIPLINES, coverOf, projectsIn } from '../lib/portfolio.js'

const KEY = 'sc-intro-seen'
const EASE = [0.22, 1, 0.36, 1]

const seen = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }
const remember = () => { try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ } }

// What the visitor sees first: the hero (behind them when they scroll back up)
// and the Architecture / Interiors / division covers.
const PRELOAD = [
  { srcset: srcSet('hero', [1280, 2560]), sizes: '100vw' },
  ...new Set(DISCIPLINES.flatMap(d => [coverOf(projectsIn(d.key)), ...d.divisions.map(v => coverOf(projectsIn(d.key, v)))])),
].map(x => (typeof x === 'string' ? { srcset: srcSet(x), sizes: CARD_SIZES } : x))

function load({ srcset, sizes }) {
  return new Promise(resolve => {
    const img = new Image()
    img.onload = img.onerror = resolve
    img.sizes = sizes
    img.srcset = srcset
  })
}

// A linen screen with the logo while the first images load. The first scroll
// lifts it away onto the work; it never comes back (the hero sits above).
export default function Intro() {
  const [show, setShow] = useState(() => !seen())
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const gone = useRef(false)
  const cue = useRef(null)

  useEffect(() => {
    if (!show) return undefined
    lockScroll(true)
    let alive = true
    let done = 0
    const loads = PRELOAD.map(p => load(p).then(() => alive && setProgress(++done / PRELOAD.length)))
    const wait = ms => new Promise(r => setTimeout(r, ms))
    Promise.race([Promise.all([...loads, document.fonts.ready]), wait(10000)])
      .then(() => Promise.all([wait(400), minShown]))
      .then(() => alive && setReady(true))
    return () => { alive = false }
  }, [show])

  useEffect(() => {
    if (!ready) return undefined
    cue.current?.focus({ preventScroll: true })
    let y0 = null
    const onWheel = e => { if (e.deltaY > 2) dismiss() }
    const onTouchStart = e => { y0 = e.touches[0].clientY }
    const onTouchMove = e => { if (y0 !== null && y0 - e.touches[0].clientY > 20) dismiss() }
    const onKey = e => {
      if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); dismiss() }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKey)
    }
  }, [ready])

  function dismiss() {
    if (gone.current) return
    gone.current = true
    remember()
    lockScroll(false)
    // Jump under the curtain first, so lifting it reveals the categories.
    scrollToTarget('.work-head', { immediate: true })
    document.getElementById('work')?.focus({ preventScroll: true })
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          role="dialog"
          aria-modal="true"
          aria-label="Studio Chawla"
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <motion.div
            className="intro-logo"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <Logo />
          </motion.div>

          <div className="intro-foot">
            <AnimatePresence mode="wait">
              {ready ? (
                <motion.button
                  key="cue"
                  ref={cue}
                  className="intro-cue"
                  onClick={dismiss}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  Scroll down to see more
                  <span className="intro-cue-line" aria-hidden="true" />
                </motion.button>
              ) : (
                <motion.div key="bar" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <div
                    className="intro-bar"
                    role="progressbar"
                    aria-label="Loading"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress * 100)}
                  >
                    <motion.span animate={{ scaleX: progress }} transition={{ duration: 0.6, ease: EASE }} />
                  </div>
                  <p className="intro-pct" aria-hidden="true">{Math.round(progress * 100)}%</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Started at import, so the logo gets a moment even on a fast connection.
const minShown = new Promise(r => setTimeout(r, 1400))
