import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { srcSet } from './ParallaxImage.jsx'
import useDialog from '../lib/useDialog.js'

export default function Lightbox({ items, index, label, onClose, onIndex }) {
  const ref = useRef(null)
  const isOpen = index !== null
  useDialog(isOpen, ref, onClose)

  const go = step => onIndex((index + step + items.length) % items.length)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = e => {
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
          ref={ref}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${label} gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="lb-top">
            <p className="lb-title">{label}</p>
            <button className="icon-btn" onClick={onClose} aria-label="Close gallery">
              <X size={22} strokeWidth={1.25} />
            </button>
          </div>

          <div className="lb-stage" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.img
                key={item.id}
                className="lb-img"
                src={`/images/${item.id}-1600.webp`}
                srcSet={srcSet(item.id)}
                sizes="100vw"
                alt={`${label} by Studio Chawla, image ${index + 1} of ${items.length}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={e => e.stopPropagation()}
              />
            </AnimatePresence>
          </div>

          <div className="lb-bottom">
            <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous image">
              <ChevronLeft size={22} strokeWidth={1.25} />
            </button>
            <p className="lb-count" aria-live="polite">
              {index + 1} <span aria-hidden="true">/</span><span className="sr-only">of</span> {items.length}
            </p>
            <button className="icon-btn" onClick={() => go(1)} aria-label="Next image">
              <ChevronRight size={22} strokeWidth={1.25} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
