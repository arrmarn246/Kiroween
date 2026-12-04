/**
 * A short row of blood drips for hanging off the top edge of a card or panel.
 * Decorative only: pointer-events-none and aria-hidden.
 */
const DRIPS = [
  { x: 14, len: 12, w: 2.6 },
  { x: 38, len: 7, w: 2 },
  { x: 74, len: 15, w: 3 },
  { x: 118, len: 9, w: 2.2 },
]

export default function BloodDrips({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 20"
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      preserveAspectRatio="xMinYMin meet"
    >
      <defs>
        <linearGradient id="card-blood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#990000" />
          <stop offset="100%" stopColor="#b80000" />
        </linearGradient>
      </defs>
      <g fill="url(#card-blood)">
        <rect x="0" y="0" width="140" height="2" opacity="0.7" />
        {DRIPS.map((d, i) => (
          <path
            key={i}
            className="animate-drip"
            style={{ transformBox: 'fill-box', transformOrigin: 'top', animationDelay: `${i * 0.9}s` }}
            d={`M${d.x - d.w} 0H${d.x + d.w}V${d.len - d.w * 1.2}a${d.w} ${d.w * 1.2} 0 0 1 ${-2 * d.w} 0Z`}
          />
        ))}
      </g>
    </svg>
  )
}
