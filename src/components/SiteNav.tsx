import { useRef, useState } from 'react'

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

type PillPosition = {
  left: number
  width: number
}

export function SiteNav() {
  const listRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<PillPosition | null>(null)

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
    <nav aria-label="Primary" className="w-full md:w-auto">
      <ul
        ref={listRef}
        onMouseLeave={hidePill}
        className="relative flex items-center gap-1 overflow-x-auto md:overflow-visible"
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
        {NAV_ITEMS.map((item) => (
          <li key={item.href} className="shrink-0">
            <a
              href={item.href}
              onMouseEnter={(event) => movePillTo(event.currentTarget)}
              onFocus={(event) => movePillTo(event.currentTarget)}
              onBlur={hidePill}
              className="relative z-10 inline-flex rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
