/**
 * Front-facing, symmetrical, full-body anatomical skeleton in a 300x580 box. (The file and component
 * keep their old "HauntedMummy" name so existing imports do not change.)
 *
 * Anatomy, top to bottom: skull with hollow orbits, inverted-heart nasal cavity, cheekbones and
 * straight teeth rows; cervical spine; collarbones; sternum with five pairs of curved ribs;
 * lumbar vertebrae; pelvis with hip sockets; humerus, radius and ulna, hands with fingers and thumb
 * hanging at the sides; femurs, kneecaps, tibia and fibula; ankles and feet with toes.
 *
 * How the linework stays clean: every bone is a simple shape described once. The whole skeleton is
 * painted in two passes: first all shapes grown by 3px in dark ink (one merged silhouette), then all
 * shapes in bone colour on top. Bones that touch therefore merge with no crossing or doubled lines.
 * Shading is a third pass clipped to the bones with a mask, so it never leaves a bone.
 *
 * Palette: bone #E8D5B7, shade #CBB18C, outline #2A1F1D.
 * Motion: the figure floats (parent animation) and breathes (a tiny uniform scale, defined below).
 * Decorative only: pointer events are disabled by the parent layer.
 */

const BONE = '#E8D5B7'
const SHADE = '#CBB18C'
const INK = '#2A1F1D'
const OUTLINE = 3

type Part =
  | { k: 'line'; d: string; w: number }
  | { k: 'dot'; x: number; y: number; r: number }
  | { k: 'ell'; x: number; y: number; rx: number; ry: number; rot?: number }
  | { k: 'rect'; x: number; y: number; w: number; h: number; r: number }

/** Every bone in the skeleton. Left and right sides are generated from one description (mirrored). */
function buildParts(): Part[] {
  const p: Part[] = []

  // skull: cranium, cheeks with cheekbone bumps, upper jaw, lower jaw
  p.push(
    { k: 'ell', x: 150, y: 44, rx: 34, ry: 34 },
    { k: 'ell', x: 150, y: 62, rx: 31, ry: 18 },
    { k: 'dot', x: 121, y: 64, r: 6 },
    { k: 'dot', x: 179, y: 64, r: 6 },
    { k: 'rect', x: 128, y: 68, w: 44, h: 16, r: 5 },
    { k: 'rect', x: 126, y: 82, w: 48, h: 24, r: 9 },
  )

  // cervical spine: three small vertebrae with even gaps
  for (const c of [118, 129, 140]) p.push({ k: 'rect', x: 144, y: c - 3.5, w: 12, h: 7, r: 3 })

  // collarbones, sternum, shoulder joints
  p.push(
    { k: 'line', d: 'M150 156Q126 146 100 152', w: 7 },
    { k: 'line', d: 'M150 156Q174 146 200 152', w: 7 },
    { k: 'line', d: 'M150 160V244', w: 12 },
    { k: 'dot', x: 92, y: 152, r: 8 },
    { k: 'dot', x: 208, y: 152, r: 8 },
  )

  // ribs: five evenly spaced pairs, shorter at the top and bottom
  const ribs = [
    { y: 166, R: 34 },
    { y: 185, R: 46 },
    { y: 204, R: 46 },
    { y: 223, R: 46 },
    { y: 242, R: 34 },
  ]
  for (const { y, R } of ribs) {
    p.push(
      { k: 'line', d: `M156 ${y}Q${150 + R + 5} ${y - 6} ${150 + R} ${y + 16}`, w: 7 },
      { k: 'line', d: `M144 ${y}Q${150 - R - 5} ${y - 6} ${150 - R} ${y + 16}`, w: 7 },
    )
  }

  // lumbar vertebrae: five blocks, slightly wider going down
  ;[264, 276, 288, 300, 312].forEach((c, i) => {
    const w = 16 + i
    p.push({ k: 'rect', x: 150 - w / 2, y: c - 4.5, w, h: 9, r: 3 })
  })

  // pelvis: iliac wings, sacrum, pubic arch, ischium
  p.push(
    { k: 'ell', x: 120, y: 330, rx: 28, ry: 22, rot: 25 },
    { k: 'ell', x: 180, y: 330, rx: 28, ry: 22, rot: -25 },
    { k: 'ell', x: 150, y: 336, rx: 13, ry: 24 },
    { k: 'ell', x: 150, y: 368, rx: 24, ry: 8 },
    { k: 'ell', x: 130, y: 358, rx: 8, ry: 15, rot: -20 },
    { k: 'ell', x: 170, y: 358, rx: 8, ry: 15, rot: 20 },
  )

  // arms and legs, mirrored
  for (const s of [1, -1]) {
    const X = (x: number) => (s === 1 ? x : 300 - x)

    // arm: humerus, elbow, radius and ulna, wrist, palm, four fingers, thumb (palm forward, thumb out)
    p.push(
      { k: 'line', d: `M${X(92)} 158L${X(78)} 226`, w: 11 },
      { k: 'dot', x: X(77), y: 230, r: 8 },
      { k: 'line', d: `M${X(73)} 236L${X(66)} 296`, w: 4 },
      { k: 'line', d: `M${X(81)} 236L${X(74)} 296`, w: 4 },
      { k: 'ell', x: X(70), y: 302, rx: 10, ry: 5 },
      { k: 'ell', x: X(70), y: 313, rx: 11, ry: 8 },
      { k: 'line', d: `M${X(63)} 320V344`, w: 3.5 },
      { k: 'line', d: `M${X(69)} 320V347`, w: 3.5 },
      { k: 'line', d: `M${X(75)} 320V345`, w: 3.5 },
      { k: 'line', d: `M${X(81)} 320V339`, w: 3.5 },
      { k: 'line', d: `M${X(58)} 308L${X(50)} 326`, w: 4.5 },
    )

    // leg: femoral head and trochanter, femur, condyles, tibial plateau, tibia (medial), fibula (lateral),
    // ankle bones, foot and toes (big toe on the inside)
    p.push(
      { k: 'dot', x: X(118), y: 380, r: 9 },
      { k: 'dot', x: X(108), y: 390, r: 6 },
      { k: 'line', d: `M${X(118)} 386L${X(126)} 448`, w: 11 },
      { k: 'dot', x: X(126), y: 452, r: 10 },
      { k: 'dot', x: X(126), y: 466, r: 9 },
      { k: 'line', d: `M${X(130)} 470L${X(131)} 538`, w: 9 },
      { k: 'line', d: `M${X(119)} 468L${X(120)} 534`, w: 5 },
      { k: 'dot', x: X(131), y: 541, r: 6 },
      { k: 'dot', x: X(120), y: 538, r: 4 },
      { k: 'ell', x: X(126), y: 555, rx: 12, ry: 9 },
      { k: 'dot', x: X(137), y: 571, r: 4 },
      { k: 'dot', x: X(129), y: 571, r: 3 },
      { k: 'dot', x: X(122), y: 570, r: 3 },
      { k: 'dot', x: X(115), y: 569, r: 3 },
    )
  }

  return p
}

const PARTS = buildParts()

type Pass = 'ink' | 'bone' | 'white'

/** Draw one bone. The ink pass grows every shape by OUTLINE px so the outline is one merged silhouette. */
function Shape({ p, pass }: { p: Part; pass: Pass }) {
  const e = pass === 'ink' ? OUTLINE : 0
  const color = pass === 'ink' ? INK : pass === 'bone' ? BONE : '#ffffff'
  switch (p.k) {
    case 'line':
      return <path d={p.d} fill="none" stroke={color} strokeWidth={p.w + e * 2} strokeLinecap="round" strokeLinejoin="round" />
    case 'dot':
      return <circle cx={p.x} cy={p.y} r={p.r + e} fill={color} />
    case 'ell':
      return (
        <ellipse
          cx={p.x}
          cy={p.y}
          rx={p.rx + e}
          ry={p.ry + e}
          fill={color}
          transform={p.rot ? `rotate(${p.rot} ${p.x} ${p.y})` : undefined}
        />
      )
    case 'rect':
      return <rect x={p.x - e} y={p.y - e} width={p.w + e * 2} height={p.h + e * 2} rx={p.r + e} fill={color} />
    default:
      return null
  }
}

/** A narrow shade shape pushed toward the outer edge of its bone. It is masked to the bone, so it never spills. */
function ShadeShape({ p }: { p: Part }) {
  switch (p.k) {
    case 'line': {
      const m = /M\s*(-?\d+(?:\.\d+)?)/.exec(p.d)
      const dir = m && Number(m[1]) < 150 ? -1 : 1
      return <path d={p.d} transform={`translate(${dir * p.w * 0.22} 0)`} fill="none" stroke={SHADE} strokeWidth={p.w * 0.5} strokeLinecap="round" strokeLinejoin="round" />
    }
    case 'dot': {
      const dir = p.x < 150 ? -1 : 1
      return <circle cx={p.x + dir * p.r * 0.3} cy={p.y} r={p.r * 0.7} fill={SHADE} />
    }
    case 'ell': {
      const dir = p.x < 150 ? -1 : 1
      return (
        <ellipse
          cx={p.x + dir * p.rx * 0.3}
          cy={p.y}
          rx={p.rx * 0.7}
          ry={p.ry * 0.9}
          fill={SHADE}
          transform={p.rot ? `rotate(${p.rot} ${p.x} ${p.y})` : undefined}
        />
      )
    }
    case 'rect': {
      const dir = p.x + p.w / 2 < 150 ? -1 : 1
      return <rect x={dir > 0 ? p.x + p.w * 0.5 : p.x} y={p.y} width={p.w * 0.5} height={p.h} rx={p.r} fill={SHADE} />
    }
    default:
      return null
  }
}

// tooth boundaries inside the teeth block (x 134..166)
const TOOTH_X = [139, 145, 150, 155, 161]

export default function HauntedMummy({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 300 580"
      className={`animate-mummy-sway absolute ${className}`}
      style={{ transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 12px rgba(139,92,246,0.3))' }}
    >
      <defs>
        {/* gentle breathing: a tiny uniform scale, so no line is ever distorted */}
        <style>{`@keyframes hm-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.012); } }`}</style>
        <radialGradient id="hm-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.2)" />
          <stop offset="100%" stopColor="rgba(139,92,246,0)" />
        </radialGradient>
        <mask id="hm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="580">
          {PARTS.map((p, i) => (
            <Shape key={i} p={p} pass="white" />
          ))}
        </mask>
      </defs>

      {/* soft aura and mist; the skeleton floats, so there is no floor shadow */}
      <ellipse cx="150" cy="290" rx="150" ry="280" fill="url(#hm-aura)" />
      <ellipse cx="150" cy="570" rx="90" ry="8" fill="rgba(139,92,246,0.18)" style={{ filter: 'blur(6px)' }} />

      <g style={{ transformOrigin: '150px 580px', animation: 'hm-breathe 5s ease-in-out infinite' }}>
        {/* dark chest cavity behind the ribs, so the spaces between them read clearly */}
        <ellipse cx="150" cy="206" rx="50" ry="58" fill={INK} />

        {/* outline pass: every bone grown by 3px in ink (one merged silhouette) */}
        <g>
          {PARTS.map((p, i) => (
            <Shape key={i} p={p} pass="ink" />
          ))}
        </g>
        {/* bone pass */}
        <g>
          {PARTS.map((p, i) => (
            <Shape key={i} p={p} pass="bone" />
          ))}
        </g>
        {/* subtle shading, clipped to the bones */}
        <g mask="url(#hm-mask)">
          {PARTS.map((p, i) => (
            <ShadeShape key={i} p={p} />
          ))}
        </g>

        {/* hip sockets and kneecaps */}
        <circle cx="124" cy="350" r="6" fill={INK} />
        <circle cx="176" cy="350" r="6" fill={INK} />
        <g fill={SHADE} stroke={INK} strokeOpacity="0.55" strokeWidth="1.2">
          <ellipse cx="126" cy="457" rx="7" ry="8" />
          <ellipse cx="174" cy="457" rx="7" ry="8" />
        </g>

        {/* skull features: hollow orbits, nasal cavity, cheekbone lines, teeth */}
        <ellipse cx="137" cy="50" rx="9" ry="10" fill={INK} />
        <ellipse cx="163" cy="50" rx="9" ry="10" fill={INK} />
        <path d="M150 58Q144 67 144 72Q147 71 150 73Q153 71 156 72Q156 67 150 58Z" fill={INK} />
        <g fill="none" stroke={INK} strokeLinecap="round">
          <path d="M123 62Q127 71 135 72M177 62Q173 71 165 72" strokeWidth="2" />
          {/* teeth block: neutral straight mouth line with vertical tooth lines above and below */}
          <rect x="134" y="78" width="32" height="16" strokeWidth="1.5" />
          <path d="M134 86H166" strokeWidth="2.5" />
          {/* upper teeth hang from the mouth line; lower teeth are offset half a tooth so no line crosses it */}
          {TOOTH_X.map((x) => (
            <path key={x} d={`M${x} 78V86M${x + 2.5} 86V94`} strokeWidth="1.5" />
          ))}
        </g>
      </g>
    </svg>
  )
}
