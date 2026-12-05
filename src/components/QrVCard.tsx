import { useMemo } from 'react'
import QRCode from 'qrcode'

type QrVCardProps = {
  vcard: string
  href: string
}

export function QrVCard({ vcard, href }: QrVCardProps) {
  const modules = useMemo(() => {
    try {
      return QRCode.create(vcard, { errorCorrectionLevel: 'M' }).modules
    } catch {
      return null
    }
  }, [vcard])

  if (!modules) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open contact card"
      className="rounded-lg border border-line bg-white p-3 shadow-[var(--shadow)]"
    >
      <svg
        aria-hidden="true"
        viewBox={`-4 -4 ${modules.size + 8} ${modules.size + 8}`}
        className="size-48 sm:size-56"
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
