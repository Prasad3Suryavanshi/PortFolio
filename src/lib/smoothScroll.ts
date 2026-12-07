import type Lenis from 'lenis'

let instance: Lenis | null = null
let wakeLoop: (() => void) | null = null

export function registerSmoothScroll(
  next: Lenis | null,
  wake?: () => void,
) {
  instance = next
  wakeLoop = next ? wake ?? null : null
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
    wakeLoop?.()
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
    wakeLoop?.()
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
