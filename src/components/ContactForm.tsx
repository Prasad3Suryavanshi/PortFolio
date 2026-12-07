import { useState, type FormEvent } from 'react'
import { inquiryTypes } from '../content'
import { StatusButton, type SubmitStatus } from './StatusButton'

const fieldClass = (invalid: boolean) =>
  `mt-2 w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:outline-none ${
    invalid
      ? 'border-alert bg-alert/5 focus:border-alert'
      : 'border-line focus:border-accent'
  }`

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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
  // Which fields have been left (or attempted) — used to decide when to show
  // a field as invalid instead of shouting red before the visitor types.
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const nameInvalid = (submitted || touched.name) && !name.trim()
  const emailInvalid =
    (submitted || touched.email) && !emailPattern.test(email.trim())
  const messageInvalid = (submitted || touched.message) && !message.trim()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)

    const missingRequired = !name.trim() || !message.trim() || !email.trim()
    const invalidEmail = !emailPattern.test(email.trim())

    if (missingRequired || invalidEmail) {
      setStatus('error')
      setFeedback(
        missingRequired
          ? 'Please add your name, email, and message.'
          : 'Please enter a valid email address.',
      )
      if (!name.trim()) document.getElementById('contact-name')?.focus()
      else if (invalidEmail) document.getElementById('contact-email')?.focus()
      else document.getElementById('contact-message')?.focus()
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
      setSubmitted(false)
      setTouched({ name: false, email: false, message: false })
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
          onBlur={() => setTouched((value) => ({ ...value, name: true }))}
          aria-invalid={nameInvalid || undefined}
          placeholder="e.g. John Doe"
          className={fieldClass(nameInvalid)}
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
          onBlur={() => setTouched((value) => ({ ...value, email: true }))}
          aria-invalid={emailInvalid || undefined}
          placeholder="hello@example.com"
          className={fieldClass(emailInvalid)}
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
          onBlur={() => setTouched((value) => ({ ...value, message: true }))}
          aria-invalid={messageInvalid || undefined}
          placeholder="How can we work together?"
          className={fieldClass(messageInvalid)}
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
