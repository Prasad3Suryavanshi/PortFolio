export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-3 px-6"
    >
      <span className="h-px flex-1 bg-line" />
      <span className="size-1 rotate-45 bg-accent/60" />
      <span className="relative h-px w-32 overflow-hidden bg-line sm:w-48">
        <span className="circuit-flash absolute inset-0" />
      </span>
      <span className="size-1 rotate-45 bg-accent/60" />
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
