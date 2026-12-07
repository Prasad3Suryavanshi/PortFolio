import { useState, type FormEvent } from 'react'
import { inquiryTypes } from '../content'
import { StatusButton, type SubmitStatus } from './StatusButton'

type PulseTone = 'success' | 'error'

const fieldClass = (invalid: boolean) =>
  `mt-2 w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:outline-none ${
    invalid
      ? 'border-alert focus:border-alert'
      : 'border-line focus:border-accent'
  }`

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const configError =
  'Contact form isn’t configured yet. Email me directly instead.'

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
  // Red borders flag *mistakes*, not emptiness: an empty required field is
  // reported by the form message, while a malformed value (e.g. a broken
  // email) is worth pointing at directly.
  const [emailTouched, setEmailTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  // Each outcome bumps a sequence number so the pulse animation restarts even
  // when two failures happen back to back.
  const [pulse, setPulse] = useState<{ tone: PulseTone; seq: number } | null>(
    null,
  )

  const pulseClass = pulse
    ? ` contact-form is-pulse-${pulse.tone} pulse-${pulse.seq % 2 ? 'b' : 'a'}`
    : ''

  function startPulse(tone: PulseTone) {
    setPulse((current) => ({ tone, seq: (current?.seq ?? 0) + 1 }))
  }

  const emailInvalid =
    email.trim().length > 0 &&
    (submitted || emailTouched) &&
    !emailPattern.test(email.trim())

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
      startPulse('error')
      if (!name.trim()) document.getElementById('contact-name')?.focus()
      else if (invalidEmail) document.getElementById('contact-email')?.focus()
      else document.getElementById('contact-message')?.focus()
      return
    }

    if (!endpoint) {
      setStatus('unconfigured')
      setFeedback(configError)
      startPulse('error')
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
      startPulse('success')
      setName('')
      setEmail('')
      setMessage('')
      setInquiry(inquiryTypes[0].value)
      setSubmitted(false)
      setEmailTouched(false)
    } catch {
      setStatus('error')
      setFeedback('Couldn’t send your message. Please try again or email me directly.')
      startPulse('error')
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPulse(null)
      }}
      className={`mt-4 grid gap-4 sm:grid-cols-2${pulseClass}`}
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
          className={fieldClass(false)}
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
          onBlur={() => setEmailTouched(true)}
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
          placeholder="How can we work together?"
          className={fieldClass(false)}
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

      <p
        aria-live="polite"
        role={
          status === 'error' || status === 'unconfigured'
            ? 'alert'
            : status === 'success'
              ? 'status'
              : undefined
        }
        className="sr-only"
      >
        {feedback}
      </p>

      <div className="flex justify-center sm:col-span-2">
        <StatusButton status={status} />
      </div>
    </form>
  )
}
