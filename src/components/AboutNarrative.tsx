import { profile, sectionCopy } from '../content'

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
      </div>

      <dl className="grid gap-5">
        <AboutFact label="Focus" value={profile.focusAreas} />
        <AboutFact label="Based" value={profile.location} />
        <AboutFact label="Languages" value={profile.languages} />
        <AboutFact label="Status" value={profile.graduation} />
      </dl>
    </div>
  )
}
