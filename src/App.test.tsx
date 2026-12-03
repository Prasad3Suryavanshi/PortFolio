import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { THEME_STORAGE_KEY } from './theme'

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('App landing view', () => {
  it('shows the name, security-led positioning, and availability status', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Prasad Suryavanshi',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/^Security-led hybrid: cybersecurity work leads/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Open to 2027 security roles'),
    ).toBeInTheDocument()
  })

  it('uses a main landmark and a footer', () => {
    renderApp()

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('links every navigation item to a section on the page', () => {
    renderApp()

    for (const label of [
      'Projects',
      'About',
      'Experience',
      'Skills',
      'Contact',
    ]) {
      const link = screen.getByRole('link', {
        name: new RegExp(`^${label}$`, 'i'),
      })
      const href = link.getAttribute('href')

      expect(href).toMatch(/^#.+/)
      expect(
        document.getElementById(href!.slice(1)),
        `section for ${label}`,
      ).not.toBeNull()
    }
  })

  it('offers a skip link straight to the main content', async () => {
    const user = userEvent.setup()
    renderApp()

    const skipLink = screen.getByRole('link', { name: /skip to content/i })

    expect(skipLink).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')

    await user.click(skipLink)

    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('gives every main-page section its own heading', () => {
    renderApp()

    for (const heading of [
      'Featured projects',
      'A security-led hybrid',
      'Where the work happened',
      'Skills and proof',
      'Start a conversation',
    ]) {
      expect(
        screen.getByRole('heading', { level: 2, name: heading }),
      ).toBeInTheDocument()
    }
  })

  it('renders when the visitor prefers reduced motion', () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia

    try {
      renderApp()

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Prasad Suryavanshi',
        }),
      ).toBeInTheDocument()
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('keeps hash routing intact when jumping to a section', async () => {
    window.location.hash = '#/'
    const user = userEvent.setup()

    render(
      <HashRouter>
        <App />
      </HashRouter>,
    )

    await user.click(
      screen.getByRole('link', { name: /^projects$/i }),
    )

    expect(window.location.hash).toBe('#/')
    expect(
      screen.getByRole('heading', { level: 2, name: 'Featured projects' }),
    ).toBeInTheDocument()

    window.location.hash = ''
  })

  it('remembers the chosen theme across visits', async () => {
    const user = userEvent.setup()
    const firstVisit = renderApp()

    expect(document.documentElement.dataset.theme).toBe('dark')

    await user.click(
      screen.getByRole('button', { name: /switch to light theme/i }),
    )

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')

    firstVisit.unmount()
    renderApp()

    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
