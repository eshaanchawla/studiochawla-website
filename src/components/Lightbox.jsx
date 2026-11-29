import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { srcSet } from './ParallaxImage.jsx'
import { lockScroll } from '../lib/smoothScroll.js'

const pad = n => String(n).padStart(2, '0')

export default function Lightbox({ items, index, label, onClose, onIndex }) {
  const isOpen = index !== null
  const go = step => onIndex((index + step + items.length) % items.length)

  useEffect(() => {
    if (!isOpen) return undefined
    lockScroll(true)
    return () => lockScroll(false)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const item = isOpen ? items[index] : null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
        >
          <div className="lb-top" onClick={e => e.stopPropagation()}>
            <p className="eyebrow">{label}</p>
            <button className="icon-btn" onClick={onClose} aria-label="Close" autoFocus>
              <X size={20} strokeWidth={1.25} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.img
              key={item.id}
              className="lb-img"
              src={`/images/${item.id}-1600.webp`}
              srcSet={srcSet(item.id)}
              sizes="100vw"
              alt={`${label}, image ${index + 1}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
            />
          </AnimatePresence>

          <div className="lb-bottom" onClick={e => e.stopPropagation()}>
            <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous image">
              <ChevronLeft size={20} strokeWidth={1.25} />
            </button>
            <span className="lb-count">{pad(index + 1)} / {pad(items.length)}</span>
            <button className="icon-btn" onClick={() => go(1)} aria-label="Next image">
              <ChevronRight size={20} strokeWidth={1.25} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
