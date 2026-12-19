import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (reducedMotion || lenis) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { duration: 1.4 } })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}

/**
 * Re-measure every ScrollTrigger when the page height changes (scrollbar
 * returning after the preloader, accordions opening, late fonts/images).
 * Debounced; a refresh that leaves the height unchanged doesn't re-fire.
 */
let layoutWatched = false
export function watchLayout() {
  if (layoutWatched || typeof ResizeObserver === 'undefined') return
  layoutWatched = true
  let last = 0
  let timer = 0
  new ResizeObserver(() => {
    const h = document.body.scrollHeight
    if (Math.abs(h - last) < 2) return
    last = h
    window.clearTimeout(timer)
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 180)
  }).observe(document.body)
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function scrollToHash(hash: string) {
  const target = hash === '#top' ? 0 : (document.querySelector(hash) as HTMLElement | null)
  if (target === null) return
  if (lenis) lenis.scrollTo(target, { duration: 1.4 })
  else if (target === 0) window.scrollTo({ top: 0 })
  else target.scrollIntoView()
}

/**
 * Shared state between GSAP (DOM timeline + ScrollTrigger) and the R3F render
 * loop. GSAP writes, useFrame reads; no React re-renders involved.
 */
export const heroState = { intro: 0, scroll: 0 }

export { gsap, ScrollTrigger, SplitText }
