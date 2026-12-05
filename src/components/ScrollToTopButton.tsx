import { useEffect, useState } from 'react'

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => {
        const reduced =
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      }}
      aria-label="Scroll to top of page"
      className="fixed right-5 bottom-6 z-50 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/95 text-muted shadow-[var(--shadow)] backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  )
}
