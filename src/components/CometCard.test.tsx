import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CometCard } from './CometCard'

function mockMatchMedia(matches: (query: string) => boolean) {
  const original = window.matchMedia

  window.matchMedia = ((query: string) => ({
    matches: matches(query),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia

  return () => {
    window.matchMedia = original
  }
}

function renderCard() {
  render(
    <CometCard>
      <article>Project card</article>
    </CometCard>,
  )

  const card = screen.getByText('Project card').parentElement as HTMLElement
  card.getBoundingClientRect = () =>
    ({
      width: 200,
      height: 100,
      left: 0,
      top: 0,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON: () => {},
    }) as DOMRect

  return card
}

describe('CometCard', () => {
  it('tilts and moves the spotlight for fine pointers', () => {
    const restore = mockMatchMedia(
      (query) => query.includes('pointer: fine') && !query.includes('reduced'),
    )

    try {
      const card = renderCard()
      fireEvent.pointerMove(card, { clientX: 200, clientY: 0 })

      expect(card.style.transform).toContain('rotateX(4deg)')
      expect(card.style.transform).toContain('rotateY(5deg)')

      const spotlight = card.querySelector<HTMLElement>('.comet-card__spotlight')
      expect(spotlight?.style.left).toBe('100%')
      expect(spotlight?.style.top).toBe('0%')
      expect(spotlight?.style.opacity).toBe('1')
    } finally {
      restore()
    }
  })

  it('stays still for coarse pointers', () => {
    const restore = mockMatchMedia(() => false)

    try {
      const card = renderCard()
      fireEvent.pointerMove(card, { clientX: 200, clientY: 0 })

      expect(card.style.transform).toBe('')
      expect(card.querySelector('.comet-card__spotlight')).toBeNull()
    } finally {
      restore()
    }
  })

  it('stays still when motion is reduced', () => {
    const restore = mockMatchMedia(
      (query) => query.includes('pointer: fine') || query.includes('reduced'),
    )

    try {
      const card = renderCard()
      fireEvent.pointerMove(card, { clientX: 200, clientY: 0 })

      expect(card.style.transform).toBe('')
      expect(card.querySelector('.comet-card__spotlight')).toBeNull()
    } finally {
      restore()
    }
  })
})
