import type { Theme } from '../hooks/useTheme'
import { SiteNav } from './SiteNav'

type SiteHeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className="size-4"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  )
}

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3 md:h-16 md:flex-nowrap md:gap-6 md:py-0">
        <a
          href="#top"
          className="mr-auto font-display text-xl leading-none tracking-tight text-ink"
        >
          Prasad Suryavanshi
        </a>
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          <span className="sr-only">Switch to {nextTheme} theme</span>
        </button>
        <SiteNav />
      </div>
    </header>
  )
}
