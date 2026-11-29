import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export const srcSet = (id, sizes = [800, 1600]) =>
  sizes.map(s => `/images/${id}-${s}.webp ${s}w`).join(', ')

// An image that drifts inside its frame as the frame crosses the viewport.
export default function ParallaxImage({
  id,
  alt = '',
  ratio,
  speed = 0.08,
  sizes = '100vw',
  widths = [800, 1600],
  className = '',
  eager = false,
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`])

  return (
    <div ref={ref} className={`pimg ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <motion.img
        src={`/images/${id}-${widths[0]}.webp`}
        srcSet={srcSet(id, widths)}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1 + speed * 2.2 }}
      />
    </div>
  )
}
