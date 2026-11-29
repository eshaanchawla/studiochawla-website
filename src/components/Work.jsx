import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import work from '../data/work.json'
import ParallaxImage from './ParallaxImage.jsx'
import Lightbox from './Lightbox.jsx'
import AnimatedContent from './reactbits/AnimatedContent.jsx'

const DISCIPLINES = [
  { key: 'architecture', label: 'Architecture', cats: ['residential', 'commercial', 'educational', 'hospitality'] },
  { key: 'interiors', label: 'Interiors', cats: ['residential', 'commercial', 'workspaces', 'hospitality'] },
]

const title = s => s[0].toUpperCase() + s.slice(1)
const pad = n => String(n).padStart(2, '0')

// Repeating editorial rhythm: one wide frame, then an offset pair.
const LAYOUT = [
  { cls: 'w-full', ratio: '16 / 9', sizes: '100vw', speed: 0.07 },
  { cls: 'w-wide', ratio: '4 / 3', sizes: '(max-width: 767px) 100vw, 58vw', speed: 0.1 },
  { cls: 'w-narrow', ratio: '4 / 5', sizes: '(max-width: 767px) 100vw, 38vw', speed: 0.14 },
]

export default function Work() {
  const [disc, setDisc] = useState(DISCIPLINES[0])
  const [cat, setCat] = useState(DISCIPLINES[0].cats[0])
  const [open, setOpen] = useState(null)

  const items = work[disc.key][cat]

  const chooseDisc = d => {
    if (d.key === disc.key) return
    setDisc(d)
    setCat(d.cats[0])
  }

  return (
    <section id="work" className="work section">
      <AnimatedContent distance={40} duration={1.1} className="work-head">
        <p className="label"><span>02</span>Work</p>
        <div className="disc-switch" role="tablist" aria-label="Discipline">
          {DISCIPLINES.map(d => (
            <button
              key={d.key}
              role="tab"
              aria-selected={d.key === disc.key}
              className={`disc ${d.key === disc.key ? 'is-active' : ''}`}
              onClick={() => chooseDisc(d)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </AnimatedContent>

      <div className="cat-bar" role="tablist" aria-label="Category">
        {disc.cats.map(c => (
          <button
            key={c}
            role="tab"
            aria-selected={c === cat}
            className={`cat ${c === cat ? 'is-active' : ''}`}
            onClick={() => setCat(c)}
          >
            {title(c)}
            <sup>{pad(work[disc.key][c].length)}</sup>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${disc.key}-${cat}`}
          className="gallery"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((item, i) => {
            const l = LAYOUT[i % 3]
            return (
              <motion.figure
                key={item.id}
                className={`shot ${l.cls}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <button className="shot-btn" onClick={() => setOpen(i)} aria-label={`View ${title(cat)} ${disc.label} image ${i + 1}`}>
                  <ParallaxImage id={item.id} ratio={l.ratio} sizes={l.sizes} speed={l.speed} alt={`${title(cat)} ${disc.label.toLowerCase()} by Studio Chawla`} />
                  <span className="shot-open" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.25} /></span>
                </button>
                <figcaption>
                  <span>{pad(i + 1)}</span>
                  {title(cat)}
                </figcaption>
              </motion.figure>
            )
          })}
        </motion.div>
      </AnimatePresence>

      <Lightbox
        items={items}
        index={open}
        label={`${disc.label} — ${title(cat)}`}
        onClose={() => setOpen(null)}
        onIndex={setOpen}
      />
    </section>
  )
}
