import type { SubmitStatus } from './StatusButton'

type FormStatusProps = {
  status: SubmitStatus
  message: string
}

type Tone = 'success' | 'error' | 'pending'

function toneFor(status: SubmitStatus): Tone {
  if (status === 'success') return 'success'
  if (status === 'loading') return 'pending'
  return 'error'
}

const toneClass: Record<Tone, string> = {
  success: 'border-accent/40 bg-accent-soft text-ink',
  error: 'border-alert/40 bg-alert/5 text-alert',
  pending: 'border-line bg-background text-muted',
}

function StatusIcon({ tone }: { tone: Tone }) {
  if (tone === 'pending') {
    return (
      <span aria-hidden="true" className="flex items-center gap-1">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="form-dot size-1 rounded-full bg-current"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </span>
    )
  }

  if (tone === 'success') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        className="size-3.5"
      >
        <path
          className="form-check"
          d="M1.75 6.5 4.5 9.25 10.25 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      className="size-3.5"
    >
      <path
        d="M6 1.9 10.6 10.1H1.4L6 1.9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6 4.9v2.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="6" cy="8.9" r="0.7" fill="currentColor" />
    </svg>
  )
}

/**
 * Animated form feedback: the result slides in with an icon (a check that
 * draws itself on success, a warning that shakes on error, pulsing dots while
 * sending). The message text stays in the DOM for assistive technology.
 */
export function FormStatus({ status, message }: FormStatusProps) {
  if (!message) return null

  const tone = toneFor(status)
  const role =
    tone === 'success' ? 'status' : tone === 'error' ? 'alert' : undefined

  return (
    <div
      role={role}
      aria-live="polite"
      data-tone={tone}
      className={`form-status flex items-center justify-center gap-3 rounded-lg border px-4 py-3 text-sm sm:col-span-2 ${toneClass[tone]}`}
    >
      <StatusIcon tone={tone} />
      <p className="text-center leading-5">{message}</p>
    </div>
  )
}
