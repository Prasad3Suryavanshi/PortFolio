import type { ReactNode } from 'react'

export const BENTO_TILE =
  'relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/40 sm:p-9'

type BentoCardProps = {
  id: string
  label: string
  title: string
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function BentoCard({
  id,
  label,
  title,
  children,
  className = '',
  contentClassName = 'max-w-[72ch]',
}: BentoCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${BENTO_TILE} ${className}`}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 max-w-[20ch] text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-4xl"
      >
        {title}
      </h2>
      <div className={`mt-5 text-base leading-7 text-pretty text-muted sm:text-[1.05rem] sm:leading-8 ${contentClassName}`.trim()}>
        {children}
      </div>
    </section>
  )
}
