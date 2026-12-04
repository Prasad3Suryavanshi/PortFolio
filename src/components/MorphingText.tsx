import { useEffect, useState } from 'react'

type MorphingTextProps = {
  texts: readonly string[]
  /** Time each word stays visible, in milliseconds. */
  interval?: number
  className?: string
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window.matchMedia !== 'function') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}

/**
 * Cycles through short role labels. Renders a stable label when the visitor
 * prefers reduced motion, and always exposes the full list to screen readers.
 */
export function MorphingText({
  texts,
  interval = 2400,
  className = '',
}: MorphingTextProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const current = texts[index] ?? texts[0] ?? ''

  useEffect(() => {
    if (reduceMotion || texts.length <= 1) return

    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % texts.length)
    }, interval)

    return () => window.clearInterval(timer)
  }, [interval, reduceMotion, texts])

  return (
    <span className={`inline-grid ${className}`}>
      <span className="sr-only">{texts.join(', ')}</span>
      <span
        key={current}
        data-testid="hero-role"
        aria-hidden="true"
        className="inline-flex flex-wrap justify-center"
      >
        {Array.from(current).map((char, index) => (
          <span
            key={`${current}-${index}`}
            className={reduceMotion ? undefined : 'animate-morph-in'}
            style={
              reduceMotion
                ? undefined
                : {
                    animationDelay: `${index * 28}ms`,
                    animationFillMode: 'both',
                  }
            }
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  )
}
