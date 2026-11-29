import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

// Lenis drives the page scroll; GSAP's ticker drives Lenis so ScrollTrigger
// (used by the ReactBits components) and motion's useScroll stay in sync.
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ lerp: 0.09 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = time => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

// Scrolls so `target` sits just below the fixed header.
export function scrollToTarget(target) {
  const el = document.querySelector(target)
  if (!el) return
  const header = (document.querySelector('.header')?.offsetHeight ?? 0) + 24
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset: -header, force: true })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - header, behavior: 'smooth' })
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
