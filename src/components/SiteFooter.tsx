import { useEffect, useRef, useState } from 'react'
import { profile } from '../content'

export function SiteFooter() {
  const initialsRef = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = initialsRef.current
    if (!element) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="px-6 pt-14 text-center md:px-8">
        <p
          ref={initialsRef}
          aria-hidden="true"
          className={`initials-fade font-display text-[clamp(8rem,30vw,20rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-accent/15 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {profile.initials}
        </p>
      </div>
      <div className="mx-auto flex max-w-6xl justify-center px-6 pt-2 pb-12 text-center md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {profile.name}
        </p>
      </div>
    </footer>
  )
}
