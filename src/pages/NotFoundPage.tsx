import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found — Prasad Suryavanshi'
  }, [])

  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        404
      </p>
      <h1 className="text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-4xl">
        This page doesn’t exist.
      </h1>
      <p className="max-w-md text-pretty text-muted">
        The link may be outdated — head back to the portfolio.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-full border border-accent bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
      >
        Back to home
      </Link>
    </section>
  )
}
