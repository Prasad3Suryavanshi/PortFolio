import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
}

describe('App landing view', () => {
  it('shows the name, security-led positioning, and availability status', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Prasad Suryavanshi',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/security-led hybrid/i)).toBeInTheDocument()
    expect(
      screen.getByText('Open to 2027 security roles'),
    ).toBeInTheDocument()
  })

  it('uses a main landmark and a footer', () => {
    renderApp()

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
