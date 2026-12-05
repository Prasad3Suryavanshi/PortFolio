import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('Contact form', () => {
  it('shows the inquiry options and validates required fields', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/test-id')
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    renderApp()

    const region = screen.getByRole('region', { name: 'Start a conversation' })
    expect(within(region).getByLabelText(/your name/i)).toBeInTheDocument()
    expect(within(region).getByLabelText(/your email/i)).toBeInTheDocument()
    expect(within(region).getByLabelText(/your message/i)).toBeInTheDocument()

    for (const name of [
      /hiring \/ job opportunity/i,
      /collaborating on a project/i,
      /just saying hi \/ simple contact/i,
    ]) {
      expect(within(region).getByRole('radio', { name })).toBeInTheDocument()
    }

    await user.click(
      within(region).getByRole('button', { name: /send message/i }),
    )

    expect(fetchMock).not.toHaveBeenCalled()
    expect(within(region).getByRole('alert')).toHaveTextContent(
      /please add your name, email, and message/i,
    )
  })

  it('posts JSON to Formspree and clears the form on success', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/test-id')
    let finishFetch: (value: { ok: boolean }) => void = () => {}
    const fetchMock = vi.fn(
      (
        _url: string,
        _options: {
          method?: string
          headers?: Record<string, string>
          body?: string
        },
      ) =>
        new Promise<{ ok: boolean }>((resolve) => {
          finishFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderApp()

    const region = screen.getByRole('region', { name: 'Start a conversation' })
    await user.type(within(region).getByLabelText(/your name/i), 'Ada Lovelace')
    await user.type(
      within(region).getByLabelText(/your email/i),
      'ada@example.com',
    )
    await user.click(
      within(region).getByRole('radio', {
        name: /collaborating on a project/i,
      }),
    )
    await user.type(
      within(region).getByLabelText(/your message/i),
      'Hello there',
    )
    await user.click(
      within(region).getByRole('button', { name: /send message/i }),
    )

    expect(
      within(region).getByText(/sending your message/i),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('https://formspree.io/f/test-id')
    expect(options.method).toBe('POST')
    expect(options.headers?.Accept).toBe('application/json')
    expect(JSON.parse(options.body ?? '{}')).toEqual({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      message: 'Hello there',
      inquiry_type: 'collab',
      _gotcha: '',
    })

    finishFetch({ ok: true })
    expect(
      await within(region).findByText(/message sent\. thanks/i),
    ).toBeInTheDocument()
    expect(within(region).getByLabelText(/your name/i)).toHaveValue('')
    expect(within(region).getByLabelText(/your message/i)).toHaveValue('')
  })

  it('shows an error when the submission fails', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/test-id')
    const fetchMock = vi.fn().mockResolvedValue({ ok: false })
    vi.stubGlobal('fetch', fetchMock)

    renderApp()

    const region = screen.getByRole('region', { name: 'Start a conversation' })
    await user.type(within(region).getByLabelText(/your name/i), 'Ada Lovelace')
    await user.type(
      within(region).getByLabelText(/your email/i),
      'ada@example.com',
    )
    await user.type(
      within(region).getByLabelText(/your message/i),
      'Hello there',
    )
    await user.click(
      within(region).getByRole('button', { name: /send message/i }),
    )

    expect(await within(region).findByRole('alert')).toHaveTextContent(
      /couldn.t send/i,
    )
    expect(
      within(region).getByRole('button', { name: /try again/i }),
    ).toBeInTheDocument()
  })

  it('shows a configuration error when no endpoint is set', () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', '')

    renderApp()

    const region = screen.getByRole('region', { name: 'Start a conversation' })
    expect(within(region).getByRole('alert')).toHaveTextContent(
      /isn.t configured/i,
    )
    expect(
      within(region).getByRole('button', { name: /form unavailable/i }),
    ).toBeDisabled()
  })
})
