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
import { useEffect, useState, type MouseEvent } from 'react'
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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleMouseMove = (e: MouseEvent<HTMLSpanElement>, card: HTMLSpanElement) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12
    card.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px) scale(1.02)`
  }

  const handleMouseLeave = (card: HTMLSpanElement) => {
    card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open skills details"
        onClick={() => setOpen(true)}
        className="block w-full cursor-zoom-in text-left"
      >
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
                style={{ transition: 'transform 160ms cubic-bezier(0.2, 0, 0, 1)' }}
                className={`grid place-items-center rounded-2xl border border-line bg-background/55 text-ink transition-colors hover:border-accent/60 hover:text-accent shadow-sm ${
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
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/55 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Skills"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="skills-zoom relative max-h-[85vh] w-full max-w-4xl overflow-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  04 / Toolkit
                </p>
                <h3 className="mt-3 text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-4xl">
                  Skills
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex shrink-0 items-center rounded-full border border-line px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                Close
              </button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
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
          </div>
        </div>
      ) : null}
    </>
  )
}
