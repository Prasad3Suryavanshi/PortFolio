import { useState, type FormEvent } from 'react'
import { inquiryTypes } from '../content'
import { StatusButton, type SubmitStatus } from './StatusButton'

const fieldClass =
  'mt-2 w-full rounded-lg border border-line bg-background px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none'

const configError =
  'Contact form isn’t configured yet. Email me directly instead.'

function alertClass(status: SubmitStatus): string {
  if (status === 'error' || status === 'unconfigured') {
    return 'border-alert/40 bg-alert/5 text-alert'
  }
  if (status === 'success') {
    return 'border-accent/40 bg-accent-soft text-ink'
  }
  return 'border-line bg-background text-muted'
}

export function ContactForm() {
  const endpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiry, setInquiry] = useState<string>(inquiryTypes[0].value)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>(
    endpoint ? 'idle' : 'unconfigured',
  )
  const [feedback, setFeedback] = useState(endpoint ? '' : configError)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error')
      setFeedback('Please add your name, email, and message.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setFeedback('Please enter a valid email address.')
      return
    }

    if (!endpoint) {
      setStatus('unconfigured')
      setFeedback(configError)
      return
    }

    setStatus('loading')
    setFeedback('Sending your message…')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          inquiry_type: inquiry,
          _gotcha: '',
        }),
      })

      if (!response.ok) throw new Error('Submission failed')

      setStatus('success')
      setFeedback('Thank you! Your message has been sent — I’ll get back to you.')
      setName('')
      setEmail('')
      setMessage('')
      setInquiry(inquiryTypes[0].value)
    } catch {
      setStatus('error')
      setFeedback('Couldn’t send your message. Please try again or email me directly.')
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mt-4 grid gap-4 sm:grid-cols-2"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. John Doe"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent"
        >
          Your email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="hello@example.com"
          className={fieldClass}
        />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
          I&apos;m interested in
        </legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {inquiryTypes.map((type) => (
            <label
              key={type.value}
              className="flex items-center gap-2 text-sm text-muted"
            >
              <input
                type="radio"
                name="inquiry_type"
                value={type.value}
                checked={inquiry === type.value}
                onChange={() => setInquiry(type.value)}
                className="accent-[var(--accent)]"
              />
              {type.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label
          htmlFor="contact-message"
          className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent"
        >
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="How can we work together?"
          className={fieldClass}
        />
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        defaultValue=""
      />

      {feedback ? (
        <p
          aria-live="polite"
          role={
            status === 'error' || status === 'unconfigured'
              ? 'alert'
              : status === 'success'
                ? 'status'
                : undefined
          }
          className={`rounded-lg border px-4 py-3 text-center text-sm sm:col-span-2 ${alertClass(status)}`}
        >
          {feedback}
        </p>
      ) : null}

      <div className="flex justify-center sm:col-span-2">
        <StatusButton status={status} />
      </div>
    </form>
  )
}
