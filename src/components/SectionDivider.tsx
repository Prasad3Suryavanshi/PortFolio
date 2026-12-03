export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-3 px-6"
    >
      <span className="h-px flex-1 bg-line" />
      <span className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
