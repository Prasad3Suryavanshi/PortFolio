import { Route, Routes } from 'react-router-dom'
import { ScrollToTopButton } from './components/ScrollToTopButton'
import { SiteFooter } from './components/SiteFooter'
import { SmoothScroll } from './components/SmoothScroll'
import { ThemeToggle } from './components/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import { onSectionLinkClick } from './lib/sectionNavigation'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div id="top" className="min-h-screen bg-background text-ink">
      <a
        href="#main"
        onClick={(event) => onSectionLinkClick(event, 'main')}
        className="sr-only rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <SmoothScroll />
      <ScrollToTopButton />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
