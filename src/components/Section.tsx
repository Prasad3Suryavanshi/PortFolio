import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  label: string
  title: string
  children: ReactNode
}

export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {label}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
