import { useEffect, useRef, useState, type PointerEvent } from 'react'

type QrVCardProps = {
  vcard: string
  href: string
}

type QrGeometry = {
  path: string
  size: number
}

/**
 * Collapse every run of dark modules into one SVG path. A typical vCard QR is
 * ~33×33, which would otherwise be ~500 `<rect>` nodes; a single path paints
 * and hit-tests far faster.
 */
function modulesToPath(modules: {
  size: number
  get(row: number, col: number): number
}): QrGeometry {
  const { size } = modules
  const parts: string[] = []

  for (let row = 0; row < size; row++) {
    let col = 0
    while (col < size) {
      if (modules.get(row, col) !== 1) {
        col++
        continue
      }

      let run = 1
      while (col + run < size && modules.get(row, col + run) === 1) run++
      parts.push(`M${col} ${row}h${run}v1h-${run}z`)
      col += run
    }
  }

  return { path: parts.join(''), size }
}

export function QrVCard({ vcard, href }: QrVCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const anchorRef = useRef<HTMLAnchorElement>(null)
  // Only build the code once the card is near the viewport; it sits at the
  // very bottom of the page. No IntersectionObserver (tests) → build eagerly.
  const [nearViewport, setNearViewport] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const [geometry, setGeometry] = useState<QrGeometry | null>(null)

  useEffect(() => {
    if (nearViewport) return
    const element = anchorRef.current
    if (!element) return
    if (typeof IntersectionObserver === 'undefined') {
      setNearViewport(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true)
          observer.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [nearViewport])

  useEffect(() => {
    if (!nearViewport || geometry) return

    let cancelled = false
    // `qrcode` is a sizeable encoder; it loads on demand instead of in the
    // first paint bundle.
    import('qrcode')
      .then(({ default: QRCode }) => {
        if (cancelled) return
        const { modules } = QRCode.create(vcard, { errorCorrectionLevel: 'M' })
        setGeometry(modulesToPath(modules))
      })
      .catch(() => {
        // Without the encoder the card still links to the contact page.
      })

    return () => {
      cancelled = true
    }
  }, [geometry, nearViewport, vcard])

  function handlePointerMove(e: PointerEvent<HTMLAnchorElement>) {
    // Tilt only for a real mouse and never when motion is reduced.
    if (
      e.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Max 15 degree tilt
    const rotateX = ((y - centerY) / centerY) * -15
    const rotateY = ((x - centerX) / centerX) * 15

    setRotate({ x: rotateX, y: rotateY })
  }

  function handlePointerLeave() {
    setRotate({ x: 0, y: 0 })
  }

  const size = geometry?.size ?? 25
  const padding = 4

  return (
    <a
      ref={anchorRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open contact card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative block cursor-none rounded-lg border border-line bg-white p-2.5 shadow-[var(--shadow)] transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox={`${-padding} ${-padding} ${size + padding * 2} ${size + padding * 2}`}
        className="size-32 sm:size-36"
        shapeRendering="crispEdges"
      >
        <rect
          x={-padding}
          y={-padding}
          width={size + padding * 2}
          height={size + padding * 2}
          fill="#ffffff"
        />
        {geometry ? <path d={geometry.path} fill="#14181F" /> : null}
      </svg>
    </a>
  )
}
