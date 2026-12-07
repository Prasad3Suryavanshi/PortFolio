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
import { type MouseEvent } from 'react'
import { skillGroups } from '../content'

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
  const handleMouseMove = (e: MouseEvent<HTMLSpanElement>, card: HTMLSpanElement) => {
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12
    // Track the pointer 1:1 while moving; the easing transition only runs on
    // leave, so the tilt no longer lags behind the cursor.
    card.style.transition = 'none'
    card.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px) scale(1.02)`
  }

  const handleMouseLeave = (card: HTMLSpanElement) => {
    card.style.transition = 'transform 220ms cubic-bezier(0.2, 0, 0, 1)'
    card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'
  }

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
            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            style={{ transition: 'transform 220ms cubic-bezier(0.2, 0, 0, 1)' }}
            className={`grid place-items-center rounded-2xl border border-line bg-background/55 text-ink shadow-sm transition-colors hover:border-accent/60 hover:text-accent ${
              featured ? skill.area : 'aspect-square'
            }`}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              className="fill-current h-[68%] w-[68%]"
            >
              <path d={skill.icon.path} />
            </svg>
          </span>
        )
      })}
    </div>
  )
}

export function SkillsZoomContent() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.label} className="border-t border-line pt-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent">
            {group.label}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-background/40 px-3 py-1.5 text-sm text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
