import type { ReactNode } from 'react'

type LiquidGlassPillProps = {
  children: ReactNode
  className?: string
}

/**
 * A small glassy status pill. Uses translucency and blur (not gradients) so it
 * sits over the hero glyph field without fighting the flat palette.
 */
export function LiquidGlassPill({
  children,
  className = '',
}: LiquidGlassPillProps) {
  return (
    <p
      className={`inline-flex items-center gap-3 rounded-full border border-accent/35 bg-surface/55 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md ${className}`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft)]"
      />
      <span>{children}</span>
    </p>
  )
}
