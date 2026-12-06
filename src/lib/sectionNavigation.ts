import type { MouseEvent } from 'react'
import { scrollToElement } from './smoothScroll'

/**
 * Keeps in-page anchors working under HashRouter. Without this, clicking
 * `#projects` replaces the router hash and renders the wrong route.
 */
export function onSectionLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  const target = document.getElementById(sectionId)
  if (!target) return

  event.preventDefault()
  scrollToElement(target)

  if (sectionId === 'main') {
    target.focus({ preventScroll: true })
  }
}
