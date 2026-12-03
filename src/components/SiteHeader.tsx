import { profile } from '../content'
import type { Theme } from '../theme'
import { onSectionLinkClick } from '../lib/sectionNavigation'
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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3 md:h-16 md:flex-nowrap md:gap-6 md:py-0">
        <a
          href="#top"
          onClick={(event) => onSectionLinkClick(event, 'top')}
          className="mr-auto font-display text-xl leading-none tracking-tight text-ink"
        >
          {profile.name}
        </a>
        <button
          type="button"
          onClick={onToggleTheme}
          className="order-2 inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent md:order-3"
        >
          <ThemeIcon theme={theme} />
          <span className="sr-only">Switch to {nextTheme} theme</span>
        </button>
        <SiteNav />
      </div>
    </header>
  )
}
