/**
 * A haunted, hovering mummy drawn in a 340x620 box (viewBox starts at x=-20 so the reaching hand fits).
 *
 * Craft notes:
 *  - Linen bandages are layered, overlapping strips in three tones, each with a shadow line where it
 *    overlaps the next and a faint highlight edge. Every body part wraps at its own angle.
 *  - Crossed chest straps, torn gaps showing darkness, a wrapped waist, and two separate wrapped legs
 *    with banded knees, ankles and feet.
 *  - Loose cloth strips float off the elbows, shoulder, hood and legs and wave at different speeds.
 *  - A dark draped hood with a shadowed brow hides the upper face. Two ruby eyes burn from the shadow.
 *  - Dark-crimson light on the left edge and violet on the right, plus a soft violet aura.
 *  - The whole figure hovers and sways, and the head tilts. Decorative only (no pointer events).
 */

// ---- silhouettes (shared by the clip paths, the rim outline and the shading) ----
const FACE_D = 'M124 92C136 82 184 82 196 92 204 112 196 140 160 146 124 140 116 112 124 92Z'
const TORSO_D = 'M92 170C118 150 202 150 228 170L238 270C232 330 214 370 206 420L114 420C106 370 88 330 82 270Z'
const LARM_D = 'M98 172C70 176 44 196 24 232L8 262 36 276 56 248C76 226 94 214 112 210Z'
const RARM_D = 'M222 176C244 200 246 240 226 276L188 300 176 280 208 256C216 236 212 214 204 200Z'
// Two separate wrapped legs (left, then right) with ankles and feet; a small gap at the crotch.
const LOWER_D =
  'M114 416 156 416 154 480 150 548 150 570 154 586 92 586 90 572 118 560 120 548 116 480Z' +
  'M206 416 164 416 166 480 170 548 170 570 166 586 228 586 230 572 202 560 200 548 204 480Z'
const HOOD_D = 'M104 116C98 50 132 18 160 18 190 18 224 50 216 116 212 140 204 154 196 164L124 164C116 154 108 140 104 116Z'

const TONES = ['#d6cdb2', '#c0b698', '#aa9f82']

/** Overlapping bandage strips rotated about (cx, cy) and clipped to one body part. */
function Wraps({
  clip, angle, cx, cy, radius, step = 13,
}: {
  clip: string
  angle: number
  cx: number
  cy: number
  radius: number
  step?: number
}) {
  const rows = []
  for (let y = cy - radius, i = 0; y < cy + radius; y += step, i++) {
    // small per-strip tilt so the bands do not look machine-made
    const tilt = ((i * 7) % 5) - 2
    rows.push(
      <g key={i} transform={`rotate(${angle + tilt} ${cx} ${cy})`}>
        <rect x={-120} y={y} width={560} height={step + 3} fill={TONES[i % 3]} />
        <rect x={-120} y={y + step - 1} width={560} height="3" fill="rgba(20,12,6,0.5)" />
        <rect x={-120} y={y} width={560} height="1.2" fill="rgba(255,255,255,0.2)" />
      </g>,
    )
  }
  return <g clipPath={`url(#${clip})`}>{rows}</g>
}

export default function HauntedMummy({ className }: { className: string }) {
  return (
    <svg
      viewBox="-20 0 340 620"
      className={`animate-mummy-sway absolute ${className}`}
      style={{ transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 16px rgba(139,92,246,0.35))' }}
    >
      <defs>
        <clipPath id="mm-face"><path d={FACE_D} /></clipPath>
        <clipPath id="mm-torso"><path d={TORSO_D} /></clipPath>
        <clipPath id="mm-larm"><path d={LARM_D} /></clipPath>
        <clipPath id="mm-rarm"><path d={RARM_D} /></clipPath>
        <clipPath id="mm-lower"><path d={LOWER_D} /></clipPath>
        <clipPath id="mm-all">
          <path d={FACE_D} />
          <path d={TORSO_D} />
          <path d={LARM_D} />
          <path d={RARM_D} />
          <path d={LOWER_D} />
        </clipPath>

        {/* crimson light from the left, violet from the right */}
        <linearGradient id="mm-rim" x1="-20" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(153,0,0,0.5)" />
          <stop offset="30%" stopColor="rgba(0,0,0,0)" />
          <stop offset="62%" stopColor="rgba(0,0,0,0.15)" />
          <stop offset="100%" stopColor="rgba(40,16,90,0.75)" />
        </linearGradient>
        <linearGradient id="mm-vfade" x1="0" y1="140" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(8,5,14,0)" />
          <stop offset="70%" stopColor="rgba(8,5,14,0.45)" />
          <stop offset="100%" stopColor="rgba(8,5,14,0.85)" />
        </linearGradient>
        <linearGradient id="mm-rimstroke" x1="-20" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#990000" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="mm-hood" x1="0" y1="18" x2="0" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2a1d38" />
          <stop offset="100%" stopColor="#0b0812" />
        </linearGradient>
        <linearGradient id="mm-brow" x1="0" y1="82" x2="0" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(4,2,8,0.98)" />
          <stop offset="55%" stopColor="rgba(4,2,8,0.85)" />
          <stop offset="100%" stopColor="rgba(4,2,8,0.3)" />
        </linearGradient>
        <radialGradient id="mm-eye" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fff1f2" />
          <stop offset="30%" stopColor="#f87171" />
          <stop offset="65%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f0000" />
        </radialGradient>
        <radialGradient id="mm-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.24)" />
          <stop offset="60%" stopColor="rgba(120,0,40,0.10)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* aura and ground mist: the figure hovers, so there is no floor shadow */}
      <ellipse cx="160" cy="320" rx="190" ry="310" fill="url(#mm-aura)" />
      <ellipse cx="160" cy="606" rx="110" ry="14" fill="rgba(139,92,246,0.18)" style={{ filter: 'blur(6px)' }} />

      {/* far strips drifting behind the body */}
      <g fill="#a89e82" stroke="rgba(0,0,0,0.45)" strokeWidth="0.8" opacity="0.85">
        <path className="animate-cloth" style={{ transformOrigin: '52px 226px' }} d="M52 226C30 250 40 290 14 330 36 326 54 300 62 270 66 252 60 238 52 226Z" />
        <path className="animate-cloth" style={{ transformOrigin: '230px 190px', animationDelay: '-1.5s' }} d="M230 190C264 210 268 252 296 276 266 272 246 252 238 226Z" />
        <path className="animate-cloth" style={{ transformOrigin: '200px 80px', animationDelay: '-0.8s' }} d="M204 72C234 60 256 80 280 66 266 94 232 102 206 94Z" />
      </g>

      {/* wrapped limbs, torso and shroud: each part wraps at its own angle */}
      <Wraps clip="mm-lower" angle={14} cx={160} cy={500} radius={110} step={12} />
      {/* thicker bands at the knees and ankles, plus toe wraps, so the legs read clearly */}
      <g clipPath="url(#mm-lower)" stroke="rgba(20,12,6,0.55)" strokeWidth="1">
        <rect x="90" y="470" width="150" height="14" fill="#dcd3b8" />
        <rect x="90" y="540" width="150" height="14" fill="#cdc3a4" />
        <rect x="90" y="470" width="150" height="3" fill="rgba(0,0,0,0.25)" stroke="none" />
        <rect x="90" y="540" width="150" height="3" fill="rgba(0,0,0,0.25)" stroke="none" />
        <path d="M96 574 120 568M224 574 200 568" fill="none" strokeWidth="2" />
      </g>
      <Wraps clip="mm-torso" angle={-16} cx={160} cy={290} radius={170} />
      <Wraps clip="mm-larm" angle={-55} cx={60} cy={225} radius={110} step={11} />
      <Wraps clip="mm-rarm" angle={50} cx={210} cy={240} radius={110} step={11} />

      {/* crossed chest straps, torn gaps and blood stains, all clipped to the torso */}
      <g clipPath="url(#mm-torso)">
        <rect x="100" y="396" width="130" height="24" fill="#cdc3a4" stroke="rgba(20,12,6,0.55)" strokeWidth="1" />
        <path d="M92 188 232 262 226 284 86 210Z" fill="#dcd3b8" stroke="rgba(20,12,6,0.55)" strokeWidth="1" />
        <path d="M228 184 96 262 102 284 234 206Z" fill="#cdc3a4" stroke="rgba(20,12,6,0.55)" strokeWidth="1" />
        <path d="M92 210 232 284M96 262 228 206" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <path d="M128 318 146 306 156 326 142 340 124 336Z" fill="rgba(5,3,10,0.85)" stroke="rgba(0,0,0,0.6)" />
        <path d="M184 340 200 332 206 352 190 362Z" fill="rgba(5,3,10,0.85)" stroke="rgba(0,0,0,0.6)" />
        <path d="M112 232 126 226 130 244 114 250Z" fill="rgba(5,3,10,0.8)" />
        <g fill="#990000" opacity="0.75">
          <ellipse cx="146" cy="218" rx="10" ry="15" />
          <path d="M141 230q4 22 0 38 8-10 6-38Z" />
          <ellipse cx="190" cy="372" rx="8" ry="12" />
        </g>
      </g>

      {/* limb details: reaching hand with wrapped fingers, and the hand on the chest */}
      <g fill="none" strokeLinecap="round">
        <g stroke="#2a2216" strokeWidth="9">
          <path d="M12 268 -6 292M22 272 10 302M34 275 28 304M45 272 50 298" />
        </g>
        <g stroke="#c0b698" strokeWidth="6.5">
          <path d="M12 268 -6 292M22 272 10 302M34 275 28 304M45 272 50 298" />
        </g>
      </g>
      <circle cx="182" cy="292" r="14" fill="#c0b698" stroke="rgba(20,12,6,0.6)" strokeWidth="1.2" />
      <path d="M170 288 194 296M171 296 193 288" stroke="rgba(20,12,6,0.5)" strokeWidth="1.2" />

      {/* lighting and depth over every wrapped part */}
      <g clipPath="url(#mm-all)">
        <rect x="-20" y="0" width="340" height="620" fill="url(#mm-rim)" />
        <rect x="-20" y="0" width="340" height="620" fill="url(#mm-vfade)" />
        <ellipse cx="160" cy="166" rx="48" ry="14" fill="rgba(0,0,0,0.5)" style={{ filter: 'blur(3px)' }} />
        <ellipse cx="108" cy="214" rx="14" ry="20" fill="rgba(0,0,0,0.4)" style={{ filter: 'blur(4px)' }} />
      </g>

      {/* loose bandage ends hanging off a knee and an ankle */}
      <g fill="#b7ad90" stroke="rgba(0,0,0,0.45)" strokeWidth="0.8">
        <path className="animate-cloth" style={{ transformOrigin: '118px 478px' }} d="M118 478C102 500 110 530 92 554 114 546 128 520 124 494Z" />
        <path className="animate-cloth" style={{ transformOrigin: '203px 546px', animationDelay: '-2s' }} d="M203 546C220 560 214 582 234 598 208 594 198 576 200 558Z" />
      </g>

      {/* head tilts around the neck: wrapped face in shadow, draped hood, ruby eyes */}
      <g className="animate-mummy-head" style={{ transformOrigin: '160px 150px' }}>
        {/* cloak draped over the shoulders */}
        <g fill="url(#mm-hood)" stroke="rgba(139,92,246,0.35)" strokeWidth="1">
          <path d="M104 116C88 140 78 162 84 190L106 176Z" />
          <path d="M216 116C232 140 242 162 236 190L214 176Z" />
        </g>
        <path d={HOOD_D} fill="url(#mm-hood)" />
        {/* hood folds */}
        <g fill="none" strokeLinecap="round">
          <path d="M132 30C124 68 120 108 126 156M188 30C196 68 200 108 194 156M160 22C158 50 158 70 160 84" stroke="rgba(0,0,0,0.55)" strokeWidth="2" />
          <path d="M142 30C136 64 134 100 138 150M180 34C186 66 188 100 184 148" stroke="rgba(139,92,246,0.28)" strokeWidth="1.2" />
        </g>

        {/* wrapped face inside the opening, drowned in a shadowed brow */}
        <path d={FACE_D} fill="#c9bfa2" />
        <Wraps clip="mm-face" angle={-24} cx={160} cy={116} radius={60} step={10} />
        <path d={FACE_D} fill="url(#mm-brow)" />
        <path d={FACE_D} fill="url(#mm-rim)" opacity="0.7" />

        {/* piercing ruby eyes */}
        <g className="animate-eye-glow" style={{ filter: 'drop-shadow(0 0 5px #dc2626) drop-shadow(0 0 14px rgba(220,38,38,0.85))' }}>
          <g className="animate-blink" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <ellipse cx="143" cy="108" rx="12" ry="5" fill="url(#mm-eye)" transform="rotate(14 143 108)" />
            <ellipse cx="177" cy="108" rx="12" ry="5" fill="url(#mm-eye)" transform="rotate(-14 177 108)" />
            <ellipse cx="143" cy="108" rx="4.5" ry="1.6" fill="#fff5f5" transform="rotate(14 143 108)" />
            <ellipse cx="177" cy="108" rx="4.5" ry="1.6" fill="#fff5f5" transform="rotate(-14 177 108)" />
          </g>
        </g>

        {/* brow ridge shadow line and hood rim */}
        <path d="M122 96C138 84 182 84 198 96" fill="none" stroke="rgba(0,0,0,0.8)" strokeWidth="4" strokeLinecap="round" />
        <path d={HOOD_D} fill="none" stroke="url(#mm-rimstroke)" strokeWidth="1.6" />
      </g>

      {/* rim outline: dark crimson on the left, violet on the right */}
      <g fill="none" stroke="url(#mm-rimstroke)" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9">
        <path d={TORSO_D} />
        <path d={LARM_D} />
        <path d={RARM_D} />
        <path d={LOWER_D} />
      </g>
    </svg>
  )
}
