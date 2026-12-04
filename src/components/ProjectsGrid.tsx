import { useState } from 'react'
import { projects } from '../content'
import { ProjectCard } from './ProjectCard'

export function ProjectsGrid() {
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null)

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
