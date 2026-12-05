import { achievements, sectionCopy } from '../content'

export function AchievementList() {
  return (
    <div>
      <p>{sectionCopy.achievements.body}</p>
      <ol className="mt-6 space-y-5">
        {achievements.map((achievement) => (
          <li key={achievement.title} className="border-l border-line pl-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-base leading-snug text-ink">
                {achievement.title}
              </h3>
              {achievement.placement ? (
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                  {achievement.placement}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm leading-6 text-muted">
              {achievement.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
