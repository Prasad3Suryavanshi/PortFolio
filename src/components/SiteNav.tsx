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
  const navRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<PillPosition | null>(null)
  const activeId = useActiveSection(SECTION_IDS)

  function movePillTo(target: HTMLElement) {
    const list = listRef.current
    if (!list) return

    // Offset maths stay correct when the nav scrolls on narrow screens.
    setPill({
      left: list.offsetLeft + target.offsetLeft,
      width: target.offsetWidth,
    })
  }

  function hidePill() {
    setPill(null)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="relative min-w-0 flex-1 overflow-x-auto md:flex-none"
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
        className="relative mx-auto flex w-max items-center gap-1"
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
