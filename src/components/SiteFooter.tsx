import { useEffect, useRef, useState } from 'react'
import { footer, profile } from '../content'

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
      <p
        ref={initialsRef}
        aria-hidden="true"
        className={`pointer-events-none px-6 pt-14 text-center font-display text-[clamp(8rem,30vw,20rem)] leading-[0.75] font-semibold tracking-[-0.07em] text-accent/15 transition-opacity duration-1000 ease-out md:px-8 [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)] ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {profile.initials}
      </p>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-12 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>{footer.note}</p>
        <p className="font-mono text-xs tracking-wide">Security-led hybrid</p>
      </div>
    </footer>
  )
}
