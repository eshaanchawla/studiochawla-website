import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Frame } from './Work.jsx'
import { FEATURED, discOf, projectHref, title } from '../lib/portfolio.js'

const SIZES = '(max-width: 767px) 85vw, 42vw'

export default function Featured() {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current
    const on = () => setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    })
    on()
    el.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      el.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const step = dir => {
    const el = track.current
    const card = el.querySelector('li')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <section className="featured section" aria-labelledby="featured-title">
      <div className="featured-head">
        <div>
          <h2 id="featured-title" className="h2">Featured</h2>
          <p className="meta">A few projects we're proud of</p>
        </div>
        <div className="featured-nav">
          <button className="icon-btn" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous projects">
            <ChevronLeft size={22} strokeWidth={1.25} />
          </button>
          <button className="icon-btn" onClick={() => step(1)} disabled={edge.end} aria-label="Next projects">
            <ChevronRight size={22} strokeWidth={1.25} />
          </button>
        </div>
      </div>

      <ul ref={track} className="featured-track">
        {FEATURED.map(p => (
          <li key={p.slug}>
            <a className="card" href={projectHref(p)}>
              <Frame id={p.cover} sizes={SIZES} />
              <span className="card-text">
                <span className="card-name">{p.title}</span>
                <span className="meta">{discOf(p.discipline).label} · {title(p.division)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
