import { useEffect, useState } from 'react'
import { projects } from '../content'
import { ProjectCard } from './ProjectCard'

export function ProjectsGrid() {
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null)

  useEffect(() => {
    if (focusedSlug === null) return

    const clearFocus = () => setFocusedSlug(null)
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-project-card]')) {
        return
      }
      clearFocus()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clearFocus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('scroll', clearFocus, true)
    window.addEventListener('scroll', clearFocus, { passive: true })

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('scroll', clearFocus, true)
      window.removeEventListener('scroll', clearFocus)
    }
  }, [focusedSlug])

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
          focused={focusedSlug === project.slug}
          dimmed={focusedSlug !== null && focusedSlug !== project.slug}
          onToggle={() =>
            setFocusedSlug((current) =>
              current === project.slug ? null : project.slug,
            )
          }
        />
      ))}
    </div>
  )
}
