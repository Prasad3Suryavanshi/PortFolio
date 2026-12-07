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

    let frame = 0
    let running = false
    // Feed Lenis a monotonic clock with clamped deltas. After an idle gap the
    // raw rAF timestamp can jump by seconds, which makes the scroll animation
    // leap instead of easing.
    let clock = 0
    let lastFrameTime = 0

    const tick = (time: number) => {
      const delta = lastFrameTime ? Math.min(time - lastFrameTime, 50) : 16.7
      lastFrameTime = time
      clock += delta
      lenis.raf(clock)

      // Stop the loop once the scroll settles so an idle page costs nothing.
      if (lenis.isScrolling || lenis.isSmooth) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        running = false
      }
    }

    const wake = () => {
      if (running) return
      running = true
      frame = requestAnimationFrame(tick)
    }

    registerSmoothScroll(lenis, wake)
    wake()

    // Re-arm the loop when a new scroll gesture or programmatic scroll starts.
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'scroll'] as const
    for (const name of events) {
      window.addEventListener(name, wake, { passive: true })
    }

    return () => {
      for (const name of events) {
        window.removeEventListener(name, wake)
      }
      cancelAnimationFrame(frame)
      registerSmoothScroll(null)
      lenis.destroy()
    }
  }, [])

  return null
}
