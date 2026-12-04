import type { Project } from '../content'

export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}-title`

  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-background transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/50 hover:bg-surface"
    >
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3
            id={titleId}
            className="text-lg leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-accent"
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
              className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
