import { experience, sectionCopy } from '../content'

export function ExperienceList() {
  return (
    <div>
      <p>{sectionCopy.experience.body}</p>
      <ol className="mt-6 grid gap-6 lg:grid-cols-2">
        {experience.map((entry) => (
          <li
            key={`${entry.organisation}-${entry.role}`}
            className="border-l border-line pl-4"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <h3 className="text-lg leading-snug text-ink">{entry.role}</h3>
            </div>
            <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent">
              {entry.organisation}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {entry.period} · {entry.location}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
