import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { THEME_STORAGE_KEY, type Theme } from '../theme'

const THEME_TRANSITION_MS = 250

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => void
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function getInitialTheme(): Theme {
  return readStoredTheme() ?? 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const transitionTimer = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the
      // in-memory theme still applies for this visit.
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current)
      }
    }
  }, [])

  function toggleTheme() {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    const doc = document as ViewTransitionDocument
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // A single composited cross-fade of the page is much cheaper than
    // transitioning every coloured element individually.
    if (typeof doc.startViewTransition === 'function' && !reduced) {
      doc.startViewTransition(() => {
        document.documentElement.dataset.theme = nextTheme
        flushSync(() => setTheme(nextTheme))
      })
      return
    }

    // Fallback for browsers without View Transitions: a short, scoped
    // background/border/text-colour fade (see index.css).
    const root = document.documentElement
    root.dataset.themeTransition = ''
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current)
    }
    transitionTimer.current = window.setTimeout(() => {
      delete root.dataset.themeTransition
      transitionTimer.current = null
    }, THEME_TRANSITION_MS)

    setTheme(nextTheme)
  }

  return { theme, toggleTheme }
}
