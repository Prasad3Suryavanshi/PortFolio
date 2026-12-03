import type { ReactNode } from 'react'

export const BENTO_TILE =
  'group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8'

type BentoCardProps = {
  id: string
  label: string
  title: string
  children: ReactNode
  className?: string
}

export function BentoCard({
  id,
  label,
  title,
  children,
  className = '',
}: BentoCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${BENTO_TILE} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <span className="circuit-flash block h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-4 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  )
}
