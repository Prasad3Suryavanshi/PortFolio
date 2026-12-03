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
        <div className="mx-auto h-[clamp(3rem,11vw,7.2rem)] max-w-6xl overflow-hidden">
          <p
            ref={initialsRef}
            aria-hidden="true"
            className={`font-display text-[clamp(8rem,30vw,20rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-accent/15 transition-opacity duration-1000 ease-out [mask-image:linear-gradient(to_bottom,black_0%,black_15%,transparent_52%)] ${
              visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {profile.initials}
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl justify-center px-6 pt-4 pb-12 text-center md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {profile.name}
        </p>
      </div>
    </footer>
  )
}
