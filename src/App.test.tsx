import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { THEME_STORAGE_KEY } from './theme'

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
}

function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia

  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia

  return () => {
    window.matchMedia = original
  }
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
      screen.getByText(/^Cybersecurity leads the work/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Open to 2027 security roles'),
    ).toBeInTheDocument()
  })

  it('offers hero calls to action for the work and contact', () => {
    renderApp()

    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute(
      'href',
      '#projects',
    )
    expect(screen.getByRole('link', { name: /contact me/i })).toHaveAttribute(
      'href',
      '#contact',
    )
  })

  it('cycles the hero role line while exposing the roles to screen readers', async () => {
    vi.useFakeTimers()
    const restoreMatchMedia = mockReducedMotion(false)

    try {
      renderApp()

      expect(
        screen.getByText(/security-led hybrid, ctf player, full-stack builder/i),
      ).toBeInTheDocument()

      await act(async () => {
        vi.advanceTimersByTime(3600)
      })

      expect(
        screen.queryByText('Security-led hybrid'),
      ).not.toBeInTheDocument()
    } finally {
      restoreMatchMedia()
      vi.useRealTimers()
    }
  })

  it('keeps the role line still when motion is reduced', async () => {
    vi.useFakeTimers()
    const restoreMatchMedia = mockReducedMotion(true)

    try {
      renderApp()

      expect(screen.getByText('Security-led hybrid')).toBeInTheDocument()

      await act(async () => {
        vi.advanceTimersByTime(3600)
      })

      expect(screen.getByText('Security-led hybrid')).toBeInTheDocument()
    } finally {
      restoreMatchMedia()
      vi.useRealTimers()
    }
  })

  it('renders the glyph background as a decorative layer', () => {
    const { container } = renderApp()
    const canvas = container.querySelector('canvas')

    expect(canvas).not.toBeNull()
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('glyph-matrix', 'pointer-events-none')
  })

  it('uses a main landmark and a footer', () => {
    renderApp()

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the bento tiles with stable section ids', () => {
    renderApp()

    for (const id of [
      'about',
      'projects',
      'experience',
      'skills',
      'contact',
    ]) {
      expect(document.getElementById(id), `section ${id}`).not.toBeNull()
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

  it('keeps hash routing intact when using the skip link', async () => {
    window.location.hash = '#/'
    const user = userEvent.setup()

    render(
      <HashRouter>
        <App />
      </HashRouter>,
    )

    await user.click(screen.getByRole('link', { name: /skip to content/i }))

    expect(window.location.hash).toBe('#/')
    expect(screen.getByRole('main')).toHaveFocus()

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
