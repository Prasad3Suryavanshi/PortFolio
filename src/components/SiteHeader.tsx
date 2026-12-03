import type { Theme } from '../theme'
import { SiteNav } from './SiteNav'
import { ThemeIcon } from './ThemeIcon'

type SiteHeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center gap-3 px-6 py-3 md:h-16 md:justify-center md:px-8 md:py-0">
        <SiteNav />
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent md:absolute md:right-8 md:top-1/2 md:-translate-y-1/2"
        >
          <ThemeIcon theme={theme} />
          <span className="sr-only">Switch to {nextTheme} theme</span>
        </button>
      </div>
    </header>
  )
}
