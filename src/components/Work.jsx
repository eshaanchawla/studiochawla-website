import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { srcSet } from './ParallaxImage.jsx'
import Lightbox from './Lightbox.jsx'
import { scrollToTarget } from '../lib/smoothScroll.js'
import {
  CARD_SIZES, DISCIPLINES, coverOf, hrefFor, projectHref, projectsIn, title, useRoute,
} from '../lib/portfolio.js'

const EASE = [0.22, 1, 0.36, 1]

// A fixed-ratio, cropped image: every tile in a grid lines up.
export function Frame({ id, alt = '', sizes = CARD_SIZES, eager = false }) {
  return (
    <div className="frame">
      <img
        src={`/images/${id}-800.webp`}
        srcSet={srcSet(id)}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}

function Card({ href, img, name, meta, i = 0, eager }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.08, ease: EASE }}
    >
      <a className="card" href={href}>
        <Frame id={img} eager={eager} />
        <span className="card-text">
          <span className="card-name">{name}</span>
          <span className="meta">{meta}</span>
        </span>
        <ArrowUpRight className="card-arrow" size={24} strokeWidth={1.25} aria-hidden="true" />
      </a>
    </motion.li>
  )
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

function Disciplines() {
  return (
    <ul className="grid grid-disc">
      {DISCIPLINES.map((d, i) => {
        const list = projectsIn(d.key)
        return (
          <Card
            key={d.key}
            i={i}
            eager
            href={hrefFor(d.key)}
            img={coverOf(list)}
            name={d.label}
            meta={`${plural(d.divisions.length, 'division')} · ${plural(list.length, 'project')}`}
          />
        )
      })}
    </ul>
  )
}

function Divisions({ disc }) {
  return (
    <ul className="grid">
      {disc.divisions.map((v, i) => {
        const list = projectsIn(disc.key, v)
        return (
          <Card key={v} i={i} eager href={hrefFor(disc.key, v)} img={coverOf(list)} name={title(v)} meta={plural(list.length, 'project')} />
        )
      })}
    </ul>
  )
}

function Projects({ disc, div }) {
  return (
    <ul className="grid">
      {projectsIn(disc.key, div).map((p, i) => (
        <Card key={p.slug} i={i} href={projectHref(p)} img={p.cover} name={p.title} meta={plural(p.images.length, 'image')} />
      ))}
    </ul>
  )
}

function Project({ disc, project }) {
  const [open, setOpen] = useState(null)
  const items = project.images.map(id => ({ id }))

  // Next project in reading order through this discipline, wrapping round.
  const all = disc.divisions.flatMap(v => projectsIn(disc.key, v))
  const next = all[(all.indexOf(project) + 1) % all.length]

  return (
    <>
      <ul className="gallery">
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: EASE }}
          >
            <button className="shot" onClick={() => setOpen(i)}>
              <Frame
                id={item.id}
                eager={i < 2}
                alt={`${project.title} by Studio Chawla, image ${i + 1} of ${items.length}. Opens full screen.`}
              />
            </button>
          </motion.li>
        ))}
      </ul>

      {next !== project && (
        <a className="next-cat" href={projectHref(next)}>
          <span className="meta">Next project</span>
          <span className="next-cat-title">
            {next.title}
            <ArrowRight size={28} strokeWidth={1.25} aria-hidden="true" />
          </span>
        </a>
      )}

      <Lightbox items={items} index={open} label={project.title} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  )
}

function Crumbs({ disc, div, project }) {
  const trail = [
    { href: hrefFor(), label: 'Work' },
    disc && { href: hrefFor(disc.key), label: disc.label },
    div && { href: hrefFor(disc.key, div), label: title(div) },
    project && { label: project.title },
  ].filter(Boolean)
  const back = trail.length > 1 ? trail[trail.length - 2] : null

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {back && (
        <a className="crumbs-back" href={back.href}>
          <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Back to {back.label}</span>
        </a>
      )}
      <ol>
        {trail.map((c, i) => (
          <Fragment key={c.label}>
            {i > 0 && <li aria-hidden="true" className="crumbs-sep">/</li>}
            <li>{c.href && i < trail.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}

export default function Work() {
  const route = useRoute()
  const { disc, div, project } = route

  // Each step down (or Back) brings the top of the section into view.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    scrollToTarget('.work-head')
  }, [route.key])

  const heading = project?.title
    ?? (div ? `${title(div)} ${disc.label.toLowerCase()}` : disc?.label ?? 'Our work')
  const sub = project
    ? `${disc.label} · ${title(div)} · ${plural(project.images.length, 'image')}`
    : div ? 'Choose a project'
      : disc ? 'Choose a division'
        : 'Architecture or interiors: where would you like to begin?'

  return (
    <section id="work" tabIndex={-1} className="work section" aria-labelledby="work-title">
      <AnimatePresence mode="wait">
        <motion.div
          key={route.key}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <header className="work-head">
            {disc && <Crumbs {...route} />}
            <h2 id="work-title" className="h2" aria-live="polite">{heading}</h2>
            <p className="meta">{sub}</p>
          </header>

          {project ? <Project disc={disc} project={project} />
            : div ? <Projects disc={disc} div={div} />
              : disc ? <Divisions disc={disc} />
                : <Disciplines />}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
