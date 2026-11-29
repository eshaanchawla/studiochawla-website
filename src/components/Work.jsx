import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Expand } from 'lucide-react'
import work from '../data/work.json'
import ParallaxImage from './ParallaxImage.jsx'
import Lightbox from './Lightbox.jsx'
import { scrollToTarget } from '../lib/smoothScroll.js'

const DISCIPLINES = [
  { key: 'interiors', label: 'Interiors', cats: ['residential', 'commercial', 'workspaces', 'hospitality'] },
  { key: 'architecture', label: 'Architecture', cats: ['residential', 'commercial', 'educational', 'hospitality'] },
]

const title = s => s[0].toUpperCase() + s.slice(1)

// Repeating editorial rhythm: one wide frame, then an offset pair.
const LAYOUT = [
  { cls: 'w-full', ratio: '16 / 9', sizes: '100vw', speed: 0.07 },
  { cls: 'w-wide', ratio: '4 / 3', sizes: '(max-width: 767px) 100vw, 58vw', speed: 0.1 },
  { cls: 'w-narrow', ratio: '4 / 5', sizes: '(max-width: 767px) 100vw, 38vw', speed: 0.14 },
]

export default function Work() {
  const [d, setD] = useState(0)
  const [cat, setCat] = useState(DISCIPLINES[0].cats[0])
  const [open, setOpen] = useState(null)

  const disc = DISCIPLINES[d]
  const items = work[disc.key][cat]
  const heading = `${title(cat)} ${disc.label.toLowerCase()}`

  // The next category in reading order, wrapping into the other discipline.
  const ci = disc.cats.indexOf(cat)
  const next = ci < disc.cats.length - 1
    ? { d, cat: disc.cats[ci + 1] }
    : { d: (d + 1) % DISCIPLINES.length, cat: DISCIPLINES[(d + 1) % DISCIPLINES.length].cats[0] }

  const chooseDisc = i => {
    if (i === d) return
    setD(i)
    setCat(DISCIPLINES[i].cats[0])
  }

  // Arrow keys move between the discipline tabs (WAI-ARIA tabs pattern).
  const onTabKey = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: -d, End: DISCIPLINES.length - 1 - d }[e.key]
    if (step === undefined) return
    e.preventDefault()
    const i = (d + step + DISCIPLINES.length) % DISCIPLINES.length
    chooseDisc(i)
    document.getElementById(`tab-${DISCIPLINES[i].key}`)?.focus()
  }

  const goNext = () => {
    setD(next.d)
    setCat(next.cat)
    scrollToTarget('#work-filters')
  }

  return (
    <section id="work" tabIndex={-1} className="work section" aria-labelledby="work-title">
      <h2 id="work-title" className="h2">Selected work</h2>

      <div id="work-filters" className="filters">
        <div className="tabs" role="tablist" aria-label="Discipline" onKeyDown={onTabKey}>
          {DISCIPLINES.map((x, i) => (
            <button
              key={x.key}
              id={`tab-${x.key}`}
              role="tab"
              aria-selected={i === d}
              aria-controls="work-panel"
              tabIndex={i === d ? 0 : -1}
              onClick={() => chooseDisc(i)}
            >
              {x.label}
              {i === d && <motion.span layoutId="tab-line" className="tab-line" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
            </button>
          ))}
        </div>

        <div className="cats" role="group" aria-label={`${disc.label} categories`}>
          {disc.cats.map(c => (
            <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>
              <span>{title(c)}</span>
              <span className="cat-count">
                {work[disc.key][c].length}<span className="sr-only"> images</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${disc.key}-${cat}`}
          id="work-panel"
          role="tabpanel"
          aria-labelledby={`tab-${disc.key}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="panel-head" aria-live="polite">
            <h3 className="h3">{heading}</h3>
            <p className="meta">{items.length} images</p>
          </div>

          <ul className="gallery">
            {items.map((item, i) => {
              const l = LAYOUT[i % 3]
              return (
                <motion.li
                  key={item.id}
                  className={`shot ${l.cls}`}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button className="shot-btn" onClick={() => setOpen(i)}>
                    <ParallaxImage
                      id={item.id}
                      ratio={l.ratio}
                      sizes={l.sizes}
                      speed={l.speed}
                      alt={`${heading} by Studio Chawla, image ${i + 1} of ${items.length}. Opens a larger view.`}
                    />
                    <span className="shot-open" aria-hidden="true"><Expand size={18} strokeWidth={1.5} /></span>
                  </button>
                </motion.li>
              )
            })}
          </ul>

          <button className="next-cat" onClick={goNext}>
            <span className="meta">Next</span>
            <span className="next-cat-title">
              {title(next.cat)} {DISCIPLINES[next.d].label.toLowerCase()}
              <ArrowRight size={28} strokeWidth={1.25} aria-hidden="true" />
            </span>
          </button>
        </motion.div>
      </AnimatePresence>

      <Lightbox items={items} index={open} label={heading} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}
