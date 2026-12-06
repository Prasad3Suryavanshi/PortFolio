import { useEffect, type ReactNode } from 'react'

type ZoomDialogProps = {
  open: boolean
  onClose: () => void
  label: string
  title: string
  children: ReactNode
}

export function ZoomDialog({
  open,
  onClose,
  label,
  title,
  children,
}: ZoomDialogProps) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="skills-zoom relative max-h-[85vh] w-full max-w-4xl overflow-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
              {label}
            </p>
            <h3 className="mt-3 text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-4xl">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center rounded-full border border-line px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            Close
          </button>
        </div>

        <div className="mt-8">{children}</div>
      </div>
    </div>
  )
}
