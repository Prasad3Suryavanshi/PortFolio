/** Static concentric rings behind the contact tile. Decorative only. */
export function ContactRipple() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 600 200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {[40, 80, 120, 160, 200].map((radius) => (
          <circle
            key={radius}
            cx="300"
            cy="100"
            r={radius}
            stroke="var(--accent)"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  )
}
