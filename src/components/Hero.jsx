import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import BlurText from './reactbits/BlurText.jsx'
import { srcSet } from './ParallaxImage.jsx'
import { navTo } from './Header.jsx'

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section id="top" ref={ref} className="hero">
      <motion.div className="hero-media" style={reduce ? undefined : { y: imgY, scale: imgScale }}>
        <motion.img
          src="/images/hero-1280.webp"
          srcSet={srcSet('hero', [1280, 2560])}
          sizes="100vw"
          alt="Bedroom interior with sculpted timber headboard in afternoon light"
          fetchPriority="high"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <div className="hero-shade" />

      <motion.div className="hero-content" style={reduce ? undefined : { y: textY, opacity: fade }}>
        <h1 className="sr-only">Studio Chawla — Architecture and Interiors</h1>
        <BlurText
          text="Architecture | Interiors"
          className="eyebrow hero-eyebrow"
          trigger="load"
          delay={90}
          animateBy="words"
          direction="bottom"
          distance={16}
        />
        <BlurText
          text="Spaces, quietly composed."
          className="hero-title"
          trigger="load"
          delay={140}
          animateBy="words"
          direction="bottom"
          distance={40}
          blur={14}
        />
      </motion.div>

      <a href="#studio" className="hero-scroll" onClick={e => navTo(e, '#studio')} aria-label="Scroll to content">
        <ArrowDown size={18} strokeWidth={1.25} />
      </a>
    </section>
  )
}
