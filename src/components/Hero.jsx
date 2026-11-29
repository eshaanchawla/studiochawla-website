import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import BlurText from './reactbits/BlurText.jsx'
import { srcSet } from './ParallaxImage.jsx'
import { navTo } from './Header.jsx'

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%'])
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section id="top" ref={ref} className="hero" aria-label="Introduction">
      <motion.div className="hero-media" style={reduce ? undefined : { y: imgY, scale: imgScale }}>
        <motion.img
          src="/images/hero-1280.webp"
          srcSet={srcSet('hero', [1280, 2560])}
          sizes="100vw"
          alt="Bedroom by Studio Chawla: sculpted timber headboard, wavy mirror and lattice screens in afternoon light"
          fetchPriority="high"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />

      <motion.div className="hero-content" style={reduce ? undefined : { y: textY, opacity: fade }}>
        <BlurText
          as="h1"
          text="Spaces, quietly composed."
          className="hero-title"
          trigger="load"
          delay={140}
          animateBy="words"
          direction="bottom"
          distance={40}
          blur={14}
        />
        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn-light" href="#work" onClick={e => navTo(e, '#work')}>
            View work <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost-light" href="#enquire" onClick={e => navTo(e, '#enquire')}>
            Enquire
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
