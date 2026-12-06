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
}

export function BentoCard({
  id,
  label,
  title,
  children,
  className = '',
  compact = false,
}: BentoCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${BENTO_TILE} ${compact ? 'p-5 sm:p-6' : 'p-7 sm:p-9'} ${className}`}
    >
      <p
        className={`font-mono font-medium uppercase tracking-[0.14em] text-accent ${
          compact ? 'text-[0.65rem]' : 'text-xs'
        }`}
      >
        {label}
      </p>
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
