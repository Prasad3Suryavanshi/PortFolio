import { useEffect } from 'react'
import Lenis from 'lenis'
import { prefersReducedMotion, registerSmoothScroll } from '../lib/smoothScroll'

export function SmoothScroll() {
  useEffect(() => {
    // Lenis needs ResizeObserver and a real animation frame loop; jsdom and
    // reduced-motion visitors both keep the browser's native scrolling.
    if (typeof ResizeObserver === 'undefined' || prefersReducedMotion()) {
      return
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })
    registerSmoothScroll(lenis)

    let frame = 0
    const animate = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      registerSmoothScroll(null)
      lenis.destroy()
    }
  }, [])

  return null
}
