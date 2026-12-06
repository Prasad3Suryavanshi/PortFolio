import type { SimpleIcon } from 'simple-icons'
import {
  siC,
  siCplusplus,
  siCss,
  siGit,
  siGnubash,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siPython,
} from 'simple-icons'

type Skill = {
  label: string
  icon: SimpleIcon
  area?: string
}

const skills: Skill[] = [
  { label: 'JavaScript', icon: siJavascript, area: '[grid-area:1/1/3/3]' },
  { label: 'HTML5', icon: siHtml5 },
  { label: 'CSS', icon: siCss },
  { label: 'C++', icon: siCplusplus },
  { label: 'C', icon: siC },
  { label: 'SQL', icon: siMysql },
  { label: 'Bash', icon: siGnubash },
  { label: 'Git', icon: siGit },
  { label: 'Python', icon: siPython, area: '[grid-area:3/3/5/5]' },
  { label: 'Linux', icon: siLinux },
]

export function SkillsProof() {
  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
      {skills.map((skill) => {
        const featured = Boolean(skill.area)

        return (
          <span
            key={skill.label}
            role="img"
            aria-label={skill.label}
            title={skill.label}
            className={`grid place-items-center rounded-xl border border-line bg-background/40 text-ink/70 transition-colors hover:border-accent/50 hover:text-accent ${
              featured ? skill.area : 'aspect-square'
            }`}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              className={`fill-current ${featured ? 'size-9' : 'size-5'}`}
            >
              <path d={skill.icon.path} />
            </svg>
          </span>
        )
      })}
    </div>
  )
}
