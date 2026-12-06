import type { ReactNode } from 'react'

export const BENTO_TILE =
  'relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/40'

type BentoCardProps = {
  id: string
  label: string
  title: string
  children: ReactNode
  className?: string
  compact?: boolean
  onOpen?: () => void
  expandLabel?: string
}

export function BentoCard({
  id,
  label,
  title,
  children,
  className = '',
  compact = false,
  onOpen,
  expandLabel = 'Expand section',
}: BentoCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      onClick={onOpen}
      className={`${BENTO_TILE} ${compact ? 'p-5 sm:p-6' : 'p-7 sm:p-9'} ${onOpen ? 'cursor-zoom-in' : ''} ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`font-mono font-medium uppercase tracking-[0.14em] text-accent ${
            compact ? 'text-[0.65rem]' : 'text-xs'
          }`}
        >
          {label}
        </p>
        {onOpen ? (
          <button
            type="button"
            aria-label={expandLabel}
            title={expandLabel}
            onClick={(event) => {
              event.stopPropagation()
              onOpen()
            }}
            className="-mr-2 -mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-line font-mono text-sm leading-none text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            +
          </button>
        ) : null}
      </div>
      <h2
        id={`${id}-title`}
        className={`text-ink ${
          compact
            ? 'mt-3 max-w-[20ch] text-xl leading-[1.1] tracking-[-0.02em] sm:text-2xl'
            : 'mt-4 max-w-[20ch] text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl'
        }`}
      >
        {title}
      </h2>
      <div
        className={`text-pretty text-muted ${
          compact
            ? 'mt-4 text-sm leading-6'
            : 'mt-5 text-base leading-7 sm:text-[1.05rem] sm:leading-8'
        }`}
      >
        {children}
      </div>
    </section>
  )
}
