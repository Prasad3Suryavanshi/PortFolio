import { useRef, useState } from 'react'
import { navigation } from '../content'
import { useActiveSection } from '../hooks/useActiveSection'
import { onSectionLinkClick } from '../lib/sectionNavigation'

const SECTION_IDS = navigation.map((item) => item.sectionId)

type PillPosition = {
  left: number
  width: number
}

export function SiteNav() {
  const listRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<PillPosition | null>(null)
  const activeId = useActiveSection(SECTION_IDS)

  function movePillTo(target: HTMLElement) {
    const list = listRef.current
    if (!list) return

    const listRect = list.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()

    setPill({
      left: targetRect.left - listRect.left,
      width: targetRect.width,
    })
  }

  function hidePill() {
    setPill(null)
  }

  return (
    <nav
      aria-label="Primary"
      className="relative order-3 w-full md:order-2 md:w-auto"
      onMouseLeave={hidePill}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 rounded-full border border-accent/30 bg-accent-soft transition-[left,width,opacity] duration-300 ease-out"
        style={
          pill
            ? { left: pill.left, width: pill.width, opacity: 1 }
            : { left: 0, width: 0, opacity: 0 }
        }
      />
      <ul
        ref={listRef}
        className="relative flex items-center gap-1 overflow-x-auto md:overflow-visible"
      >
        {navigation.map((item) => (
          <li key={item.sectionId} className="shrink-0">
            <a
              href={`#${item.sectionId}`}
              onClick={(event) =>
                onSectionLinkClick(event, item.sectionId)
              }
              onMouseEnter={(event) => movePillTo(event.currentTarget)}
              onFocus={(event) => movePillTo(event.currentTarget)}
              onBlur={hidePill}
              aria-current={
                activeId === item.sectionId ? 'location' : undefined
              }
              className={`relative z-10 inline-flex rounded-full px-3 py-1.5 text-sm transition-colors hover:text-ink ${
                activeId === item.sectionId ? 'text-accent' : 'text-muted'
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
