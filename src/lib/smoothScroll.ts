import type Lenis from 'lenis'

let instance: Lenis | null = null

export function registerSmoothScroll(next: Lenis | null) {
  instance = next
}

export function getSmoothScroll() {
  return instance
}

export function prefersReducedMotion() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function scrollToElement(target: HTMLElement) {
  if (instance) {
    instance.scrollTo(target, { duration: 1.1 })
    return
  }

  target.scrollIntoView?.({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}

export function scrollToTop() {
  if (instance) {
    instance.scrollTo(0, { duration: 1.1 })
    return
  }

  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export function setScrollLocked(locked: boolean) {
  if (!instance) return
  if (locked) {
    instance.stop()
  } else {
    instance.start()
  }
}
