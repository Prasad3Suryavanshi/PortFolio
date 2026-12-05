import { useMemo, useState, type PointerEvent } from 'react'
import QRCode from 'qrcode'

type QrVCardProps = {
  vcard: string
  href: string
}

export function QrVCard({ vcard, href }: QrVCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const modules = useMemo(() => {
    try {
      return QRCode.create(vcard, { errorCorrectionLevel: 'M' }).modules
    } catch {
      return null
    }
  }, [vcard])

  if (!modules) return null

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

  return (
    <a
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
        viewBox={`-4 -4 ${modules.size + 8} ${modules.size + 8}`}
        className="size-32 sm:size-36"
        shapeRendering="crispEdges"
      >
        <rect
          x={-4}
          y={-4}
          width={modules.size + 8}
          height={modules.size + 8}
          fill="#ffffff"
        />
        {Array.from({ length: modules.size }, (_, row) =>
          Array.from({ length: modules.size }, (_, col) =>
            modules.get(row, col) === 1 ? (
              <rect
                key={`${row}-${col}`}
                x={col}
                y={row}
                width="1"
                height="1"
                fill="#14181F"
              />
            ) : null,
          ),
        )}
      </svg>
    </a>
  )
}
