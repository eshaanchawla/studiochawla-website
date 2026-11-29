import { useEffect } from 'react'
import { lockScroll } from './smoothScroll.js'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

// Modal behaviour: lock page scroll, keep Tab inside `ref`, close on Escape,
// and hand focus back to whatever opened the dialog.
export default function useDialog(open, ref, onClose) {
  useEffect(() => {
    if (!open) return undefined
    const opener = document.activeElement
    lockScroll(true)
    const raf = requestAnimationFrame(() => ref.current?.querySelector(FOCUSABLE)?.focus())

    const onKey = e => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const items = [...ref.current.querySelectorAll(FOCUSABLE)]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
      // Return focus to the opener only if nothing outside the dialog took it
      // (e.g. a menu link that moved focus into the enquiry form).
      const active = document.activeElement
      const lost = !active || active === document.body || ref.current?.contains(active)
      if (lost) opener?.focus?.()
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
}
