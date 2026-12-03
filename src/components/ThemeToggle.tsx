import type { Theme } from '../theme'
import { ThemeIcon } from './ThemeIcon'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} theme`}
      className="fixed top-5 right-5 z-50 inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/95 text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <ThemeIcon theme={theme} />
    </button>
  )
}
