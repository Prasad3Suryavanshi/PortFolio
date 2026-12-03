import { useState } from 'react'
import { navigation } from '../content'
import { useActiveSection } from '../hooks/useActiveSection'
import { onSectionLinkClick } from '../lib/sectionNavigation'

const SECTION_IDS = navigation.map((item) => item.sectionId)

export function SiteNav() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <nav
      aria-label="Primary"
      className="relative min-w-0 flex-1 overflow-x-auto md:flex-none"
      onMouseLeave={() => setHoveredId(null)}
    >
      <ul className="mx-auto flex w-max items-center gap-1.5">
        {navigation.map((item) => {
          const isHovered = hoveredId === item.sectionId
          const isDimmed = hoveredId !== null && !isHovered
          const isActive = activeId === item.sectionId

          return (
            <li key={item.sectionId} className="shrink-0">
              <a
                href={`#${item.sectionId}`}
                onClick={(event) =>
                  onSectionLinkClick(event, item.sectionId)
                }
                onMouseEnter={() => setHoveredId(item.sectionId)}
                onFocus={() => setHoveredId(item.sectionId)}
                onBlur={() => setHoveredId(null)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex rounded-lg border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all duration-300 ${
                  isActive
                    ? 'border-accent/40 bg-accent-soft text-accent'
                    : 'border-line/70 bg-surface text-muted hover:border-accent/40 hover:text-ink'
                } ${isDimmed ? 'opacity-30 blur-[1.5px]' : ''}`}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
