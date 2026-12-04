import { education, profile, sectionCopy } from '../content'

function AboutFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-6 text-ink sm:text-base">{value}</dd>
    </div>
  )
}

export function AboutNarrative() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
      <div>
        <p>{sectionCopy.about.body}</p>

        <div className="mt-6 border-l-2 border-accent pl-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
            Goal
          </p>
          <p className="mt-1 text-ink">{profile.japanGoal}</p>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <AboutFact label="Focus" value={profile.focusAreas} />
          <AboutFact label="Based" value={profile.location} />
          <AboutFact label="Languages" value={profile.languages} />
          <AboutFact label="Status" value={profile.graduation} />
        </dl>
      </div>

      <div>
        <h3 className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          Education
        </h3>
        <ol className="mt-4 space-y-5">
          {education.map((entry) => (
            <li
              key={entry.institution}
              className="border-l border-line pl-4"
            >
              <h4 className="text-lg leading-snug text-ink">
                {entry.institution}
              </h4>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                {entry.period} · {entry.location}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                {entry.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
