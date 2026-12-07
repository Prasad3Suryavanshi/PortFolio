export type SubmitStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error'
  | 'unconfigured'

const labels: Record<SubmitStatus, string> = {
  idle: 'Send message',
  loading: 'Sending…',
  success: 'Message sent',
  error: 'Try again',
  unconfigured: 'Form unavailable',
}

export function StatusButton({ status }: { status: SubmitStatus }) {
  const disabled = status === 'loading' || status === 'unconfigured'

  return (
    <button
      type="submit"
      disabled={disabled}
      aria-busy={status === 'loading'}
      data-status={status}
      className="status-button inline-flex min-w-44 items-center justify-center rounded-full border border-accent bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent-ink transition-colors hover:bg-transparent hover:text-accent disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-muted"
    >
      <span key={status} className="status-button-label">
        {labels[status]}
      </span>
    </button>
  )
}
