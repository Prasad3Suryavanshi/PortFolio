import { act, fireEvent, render, screen, within } from '@testing-library/react'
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
      expect(screen.getByTestId('hero-role')).toHaveTextContent(
        'Security-led hybrid',
      )

      await act(async () => {
        vi.advanceTimersByTime(3600)
      })

      expect(screen.getByTestId('hero-role')).toHaveTextContent('CTF player')
      expect(screen.getByTestId('hero-role')).not.toHaveTextContent(
        'Security-led hybrid',
      )
    } finally {
      restoreMatchMedia()
      vi.useRealTimers()
    }
  })

  it('staggers the role letters when motion is allowed', () => {
    const restoreMatchMedia = mockReducedMotion(false)

    try {
      renderApp()

      const letters = Array.from(
        screen.getByTestId('hero-role').querySelectorAll('span'),
      ) as HTMLElement[]
      const delays = letters.map((letter) =>
        Number.parseFloat(letter.style.animationDelay || '0'),
      )

      expect(letters.length).toBeGreaterThan(1)
      expect(delays[0]).toBe(0)
      expect(delays.at(-1)).toBeGreaterThan(0)
    } finally {
      restoreMatchMedia()
    }
  })

  it('keeps the role line still when motion is reduced', async () => {
    vi.useFakeTimers()
    const restoreMatchMedia = mockReducedMotion(true)

    try {
      renderApp()

      expect(screen.getByTestId('hero-role')).toHaveTextContent(
        'Security-led hybrid',
      )

      const letters = Array.from(
        screen.getByTestId('hero-role').querySelectorAll('span'),
      ) as HTMLElement[]

      expect(letters.every((letter) => letter.style.animationDelay === '')).toBe(
        true,
      )

      await act(async () => {
        vi.advanceTimersByTime(3600)
      })

      expect(screen.getByTestId('hero-role')).toHaveTextContent(
        'Security-led hybrid',
      )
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
      'achievements',
      'certifications',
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
      'Skills',
      'CTF and achievements',
      'Certifications',
      'Start a conversation',
    ]) {
      expect(
        screen.getByRole('heading', { level: 2, name: heading }),
      ).toBeInTheDocument()
    }
  })

  it('tells the about story with focus areas, goal, and profile facts', () => {
    renderApp()

    expect(
      screen.getByText(/threat analysis and data systems/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Full-stack engineering, applied security'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/build a career in Japan/i),
    ).toBeInTheDocument()
    expect(screen.getByText('Hyderabad, India')).toBeInTheDocument()
    expect(
      screen.getByText('English (C1), Hindi, Marathi'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('B.Tech student, graduating May 2027'),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', { name: /JNTUH/i }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/8\.58 CGPA/)).not.toBeInTheDocument()
  })

  it('lists all four experience entries with dates, locations, and bullets', () => {
    renderApp()

    for (const role of [
      /Data Analysis Intern/i,
      /Security Analyst Job Simulation/i,
      /Data Analysis Job Simulation/i,
      /Excel Skills Job Simulation/i,
    ]) {
      expect(
        screen.getByRole('heading', { level: 3, name: role }),
      ).toBeInTheDocument()
    }

    expect(screen.getByText('Vodafone Idea')).toBeInTheDocument()
    expect(screen.getByText('Deloitte Australia (Forage)')).toBeInTheDocument()
    expect(screen.getByText('JPMorgan Chase')).toBeInTheDocument()
    expect(screen.getAllByText('Forage').length).toBeGreaterThan(0)

    expect(screen.getByText(/Sep – Oct 2025/)).toBeInTheDocument()
    expect(screen.getByText(/Remote, India/)).toBeInTheDocument()
    expect(screen.getByText(/Feb 2025/)).toBeInTheDocument()
    expect(screen.getAllByText(/Jun 2024/).length).toBeGreaterThan(0)

    expect(
      screen.getByText(/Built SQL and Python tools to validate and explore data/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Analyzed incident logs and drafted response plans/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Built financial dashboards and automated recurring reports/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Used MS Excel for data analysis and planning/i),
    ).toBeInTheDocument()
  })

  it('renders the three proof sections with their content', () => {
    renderApp()

    const skills = screen.getByRole('region', { name: 'Skills' })
    for (const skill of [
      'JavaScript',
      'HTML5',
      'CSS',
      'Python',
      'C++',
      'C',
      'SQL',
      'Bash',
      'Git',
      'Linux',
    ]) {
      expect(
        within(skills).getByRole('img', { name: skill }),
        `skill icon ${skill}`,
      ).toBeInTheDocument()
    }

    const achievements = screen.getByRole('region', {
      name: 'CTF and achievements',
    })
    expect(within(achievements).getAllByRole('listitem')).toHaveLength(4)
    expect(
      within(achievements).getByRole('heading', {
        level: 3,
        name: /jailCTF 2026/,
      }),
    ).toBeInTheDocument()
    expect(within(achievements).getByText('#62 globally')).toBeInTheDocument()
    expect(
      within(achievements).getByRole('heading', {
        level: 3,
        name: /GDG \/ IIT Hyderabad AI Workshop/,
      }),
    ).toBeInTheDocument()

    const certifications = screen.getByRole('region', {
      name: 'Certifications',
    })
    expect(within(certifications).getAllByRole('listitem')).toHaveLength(10)
    expect(
      within(certifications).getAllByText('Fortinet NSE 1 Certified').length,
    ).toBeGreaterThan(0)
    expect(
      within(certifications).getAllByText('Generative AI').length,
    ).toBeGreaterThan(0)
    expect(
      within(certifications).getAllByText('IIT Hyderabad').length,
    ).toBeGreaterThan(0)
  })

  it('zooms the skills tile into the grouped skill list', async () => {
    const user = userEvent.setup()
    renderApp()

    const skills = screen.getByRole('region', { name: 'Skills' })
    await user.click(within(skills).getByRole('img', { name: 'JavaScript' }))

    const dialog = screen.getByRole('dialog', { name: 'Skills' })
    expect(within(dialog).getByText('Frontend')).toBeInTheDocument()
    expect(within(dialog).getByText('agentic SDD')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: /close/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('zooms the certifications tile into the full credential list', async () => {
    const user = userEvent.setup()
    renderApp()

    const certifications = screen.getByRole('region', {
      name: 'Certifications',
    })
    await user.click(
      within(certifications).getByRole('heading', { name: 'Certifications' }),
    )

    const dialog = screen.getByRole('dialog', { name: 'Certifications' })
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(10)

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows all six featured projects with their links', () => {
    renderApp()

    for (const title of [
      'FocusCode',
      'chotu',
      'newsposter & otter',
      'saucypass',
      'FTP secure transfer',
      'terminal clock',
    ]) {
      expect(
        screen.getByRole('heading', { level: 3, name: title }),
      ).toBeInTheDocument()
    }

    expect(
      screen.getByRole('link', { name: /focuscode repository/i }),
    ).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi/FocusCode')
    expect(
      screen.getByRole('link', { name: /chotu repository/i }),
    ).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi/CHOTU')
    expect(screen.getByRole('link', { name: /chotu live site/i })).toHaveAttribute(
      'href',
      'https://chotu-eight.vercel.app',
    )
    expect(
      screen.getByRole('link', { name: /newsposter repository/i }),
    ).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi/NewsPoster')
    expect(
      screen.getByRole('link', { name: /newsposter on jsdelivr/i }),
    ).toHaveAttribute('href', 'https://www.jsdelivr.com/package/npm/newsposter')
    expect(screen.getByRole('link', { name: /otter repository/i })).toHaveAttribute(
      'href',
      'https://github.com/Prasad3Suryavanshi/Otter',
    )
    expect(
      screen.getByRole('link', { name: /saucypass repository/i }),
    ).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi/SaucyPass')
    expect(
      screen.getByRole('link', { name: /saucypass on pypi/i }),
    ).toHaveAttribute('href', 'https://pypi.org/project/SaucyPass/')
    expect(
      screen.getByRole('link', { name: /ftp secure transfer repository/i }),
    ).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi/FTP_App')
    expect(
      screen.getByRole('link', { name: /terminal clock repository/i }),
    ).toHaveAttribute(
      'href',
      'https://github.com/Prasad3Suryavanshi/Terminal-Clock-ASDFGH',
    )
    expect(
      screen.getByRole('link', { name: /terminal clock on pypi/i }),
    ).toHaveAttribute('href', 'https://pypi.org/project/ASDFGH/')
  })

  it('blurs the other project cards when one is toggled and clears again', async () => {
    const user = userEvent.setup()

    renderApp()

    const chotu = screen.getByRole('article', { name: 'chotu' })
    expect(chotu).toHaveAttribute('data-dimmed', 'false')

    await user.click(screen.getByRole('button', { name: /focus focuscode card/i }))

    expect(chotu).toHaveAttribute('data-dimmed', 'true')
    expect(
      screen.getByRole('button', { name: /unfocus focuscode card/i }),
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      screen.getByRole('button', { name: /unfocus focuscode card/i }),
    )

    expect(chotu).toHaveAttribute('data-dimmed', 'false')
  })

  it('clears the project focus when clicking outside or scrolling', async () => {
    const user = userEvent.setup()

    renderApp()

    const chotu = screen.getByRole('article', { name: 'chotu' })

    await user.click(screen.getByRole('button', { name: /focus focuscode card/i }))
    expect(chotu).toHaveAttribute('data-dimmed', 'true')

    await user.click(
      screen.getByRole('heading', { name: 'A security-led hybrid' }),
    )
    expect(chotu).toHaveAttribute('data-dimmed', 'false')

    await user.click(screen.getByRole('button', { name: /focus focuscode card/i }))
    expect(chotu).toHaveAttribute('data-dimmed', 'true')

    fireEvent.scroll(window)
    expect(chotu).toHaveAttribute('data-dimmed', 'false')
  })

  it('shows contact details with safe links and a QR vCard', () => {
    renderApp()

    const region = screen.getByRole('region', { name: 'Start a conversation' })

    expect(
      within(region).getByText(
        'prasadsuryavanshi [dot] 110306 [at] gmail [dot] com',
      ),
    ).toBeInTheDocument()
    expect(
      within(region).queryByText('prasadsuryavanshi.110306@gmail.com'),
    ).not.toBeInTheDocument()

    const github = within(region).getByRole('link', { name: /github/i })
    expect(github).toHaveAttribute('href', 'https://github.com/Prasad3Suryavanshi')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    const linkedin = within(region).getByRole('link', { name: /linkedin/i })
    expect(linkedin).toHaveAttribute(
      'href',
      'https://in.linkedin.com/in/prasad-suryavanshi',
    )
    expect(linkedin).toHaveAttribute('target', '_blank')

    const qr = within(region).getByRole('link', { name: /open contact card/i })
    expect(qr).toHaveAttribute(
      'href',
      'https://prasad3suryavanshi.github.io/ContactCard/',
    )
    expect(qr.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(within(region).getByText(/scan/i)).toBeInTheDocument()
  })

  it('shows a scroll-to-top button after scrolling and returns to the top', async () => {
    const user = userEvent.setup()
    renderApp()
    expect(
      screen.queryByRole('button', { name: /scroll to top of page/i }),
    ).not.toBeInTheDocument()

    const originalScrollY = window.scrollY
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    try {
      Object.defineProperty(window, 'scrollY', { value: 600, configurable: true })
      fireEvent.scroll(window)

      const button = screen.getByRole('button', { name: /scroll to top of page/i })
      await user.click(button)

      expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
    } finally {
      scrollTo.mockRestore()
      Object.defineProperty(window, 'scrollY', { value: originalScrollY, configurable: true })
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

  it('shows a not-found view for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/missing']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /doesn.t exist/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /back to home/i }),
    ).toBeInTheDocument()
    expect(document.title).toMatch(/page not found/i)
  })
})
