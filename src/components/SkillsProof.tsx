import { sectionCopy, skillGroups } from '../content'

export function SkillsProof() {
  return (
    <div>
      <p>{sectionCopy.skills.body}</p>
      <dl className="mt-6 space-y-5">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
              {group.label}
            </dt>
            <dd className="mt-1 text-sm leading-6 text-muted">
              {group.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
