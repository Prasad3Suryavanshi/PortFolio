import { Route, Routes } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { useTheme } from './hooks/useTheme'
import { onSectionLinkClick } from './lib/sectionNavigation'
import { HomePage } from './pages/HomePage'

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
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
