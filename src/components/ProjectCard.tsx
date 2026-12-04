import type { Project } from '../content'

type ProjectCardProps = {
  project: Project
  focused: boolean
  dimmed: boolean
  onToggle: () => void
}

export function ProjectCard({
  project,
  focused,
  dimmed,
  onToggle,
}: ProjectCardProps) {
  const titleId = `project-${project.slug}-title`
  const focusLabel = focused
    ? `Unfocus ${project.title} card`
    : `Focus ${project.title} card`

  return (
    <article
      aria-labelledby={titleId}
      data-project-card
      data-dimmed={dimmed ? 'true' : 'false'}
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border transition-[filter,opacity,transform,border-color,background-color] duration-300 ease-out ${
        focused ? 'border-accent bg-surface' : 'border-line bg-background'
      } ${
        dimmed
          ? 'scale-[0.985] blur-[2.5px] opacity-35'
          : 'scale-100 blur-none opacity-100'
      }`.trim()}
    >
      <button
        type="button"
        aria-label={focusLabel}
        aria-pressed={focused}
        onClick={onToggle}
        className="absolute inset-0 z-0 cursor-pointer rounded-xl"
      />
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3
            id={titleId}
            className="text-lg leading-tight tracking-[-0.02em] text-ink"
          >
            {project.title}
          </h3>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
            {project.year}
          </span>
        </div>
        <p className="text-[0.82rem] leading-6 text-muted">{project.summary}</p>
        <p className="font-mono text-[0.62rem] uppercase leading-5 tracking-[0.12em] text-muted/80">
          {project.stack.join(' / ')}
        </p>
        <div className="mt-auto flex flex-wrap gap-3 pt-1">
          {project.links.map((link) => (
            <a
              key={`${link.kind}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent underline decoration-accent/40 underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
