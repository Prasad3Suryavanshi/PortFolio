import { useEffect, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'

type CometCardProps = {
  children: ReactNode
  className?: string
}

type MotionState = {
  rotateX: number
  rotateY: number
  spotlightX: number
  spotlightY: number
  spotlightVisible: boolean
}

const REST_STATE: MotionState = {
  rotateX: 0,
  rotateY: 0,
  spotlightX: 50,
  spotlightY: 50,
  spotlightVisible: false,
}

/**
 * Adds a subtle pointer tilt and a flat spotlight to project cards. Motion is
 * enabled only for fine pointers when the visitor has not asked for reduced
 * motion.
 */
export function CometCard({ children, className = '' }: CometCardProps) {
  const [enabled, setEnabled] = useState(false)
  const [motion, setMotion] = useState(REST_STATE)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(finePointer.matches && !reducedMotion.matches)

    sync()
    reducedMotion.addEventListener?.('change', sync)
    finePointer.addEventListener?.('change', sync)

    return () => {
      reducedMotion.removeEventListener?.('change', sync)
      finePointer.removeEventListener?.('change', sync)
    }
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return

    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))

    setMotion({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 10,
      spotlightX: x * 100,
      spotlightY: y * 100,
      spotlightVisible: true,
    })
  }

  const handlePointerLeave = () => {
    if (!enabled) return
    setMotion(REST_STATE)
  }

  return (
    <div
      className={`comet-card ${enabled ? 'comet-card--interactive' : ''} ${className}`.trim()}
      style={{
        transform: enabled
          ? `perspective(900px) rotateX(${motion.rotateX}deg) rotateY(${motion.rotateY}deg)`
          : undefined,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {enabled ? (
        <span
          aria-hidden="true"
          className="comet-card__spotlight"
          style={{
            left: `${motion.spotlightX}%`,
            top: `${motion.spotlightY}%`,
            opacity: motion.spotlightVisible ? 1 : 0,
          }}
        />
      ) : null}
      {children}
    </div>
  )
}
