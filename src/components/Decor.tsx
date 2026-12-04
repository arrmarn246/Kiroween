import type { CSSProperties } from 'react'
import HauntedMummy from './HauntedMummy'

/**
 * Purely decorative haunted layer: cobwebs, blood drips and handprints, string lights, lantern,
 * spider, a swaying mummy, drifting ghosts, swooping bats, jack-o'-lanterns, embers and dust.
 * It sits behind the content and never takes pointer events. With prefers-reduced-motion the
 * moving pieces are hidden or frozen (see the global rule in index.css), and the static accents stay.
 *
 * Colour rule: blood is always deep pure red (#990000 to #b80000) with no glow or drop-shadow. Amber and
 * orange are used only for the pumpkins, string lights and lantern.
 */

// ---------- cobwebs ----------

// Quarter-web (spokes + sagging rings) in a 200x200 box anchored at the top-left corner.
function buildWeb(): string {
  const spokes = 6
  const angles = Array.from({ length: spokes }, (_, i) => ((i * 90) / (spokes - 1)) * (Math.PI / 180))
  const rings = [38, 76, 114, 152, 190]
  const f = (n: number) => n.toFixed(1)
  let d = ''
  for (const a of angles) d += `M0 0 L${f(Math.cos(a) * 190)} ${f(Math.sin(a) * 190)} `
  for (const r of rings) {
    for (let i = 0; i < angles.length - 1; i++) {
      const a1 = angles[i]
      const a2 = angles[i + 1]
      const mid = (a1 + a2) / 2
      d += `M${f(Math.cos(a1) * r)} ${f(Math.sin(a1) * r)} `
      d += `Q${f(Math.cos(mid) * r * 0.86)} ${f(Math.sin(mid) * r * 0.86)} ${f(Math.cos(a2) * r)} ${f(Math.sin(a2) * r)} `
    }
  }
  return d
}
const WEB_D = buildWeb()

function Web({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`absolute ${className}`} fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
      <path d={WEB_D} />
    </svg>
  )
}

// ---------- blood: top-edge drips, handprints, splatter ----------

const TOP_DRIPS = Array.from({ length: 22 }, (_, i) => ({
  x: 20 + ((i * 57 + 23) % 1160),
  len: 12 + ((i * 29) % 32),
  w: 2.2 + (i % 3) * 0.7,
  delay: (i * 0.7) % 5,
}))

function dripPath(x: number, len: number, w: number) {
  return `M${x - w} 0H${x + w}V${len - w * 1.2}a${w} ${w * 1.2} 0 0 1 ${-2 * w} 0Z`
}

function HandPrint({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 88" className={`absolute ${className}`} fill="currentColor" stroke="currentColor">
      <ellipse cx="31" cy="54" rx="16" ry="18" stroke="none" />
      <g strokeWidth="6.5" strokeLinecap="round" fill="none">
        <path d="M21 42 15 16" />
        <path d="M28 38 26 8" />
        <path d="M36 38 38 10" />
        <path d="M43 43 49 20" />
        <path d="M17 56 5 44" />
      </g>
      <g strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M24 70 23 84" />
        <path d="M33 72 34 80" />
        <path d="M40 68 41 77" />
      </g>
    </svg>
  )
}

function Splatter({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`absolute ${className}`} fill="currentColor">
      <path d="M50 38c8-6 18-2 20 7 2 8 10 10 8 18-2 9-12 8-16 15-5 8-16 8-22 1-6-6-16-4-17-13-1-8 8-10 8-17 1-9 11-16 19-11Z" />
      <circle cx="82" cy="28" r="4" />
      <circle cx="90" cy="50" r="2.5" />
      <circle cx="18" cy="26" r="3" />
      <circle cx="10" cy="60" r="2" />
      <circle cx="70" cy="88" r="3.5" />
      <circle cx="30" cy="92" r="2.2" />
      <circle cx="90" cy="78" r="2" />
      <path d="M70 40 90 30 72 46Z" />
      <path d="M30 60 8 66 30 66Z" />
    </svg>
  )
}

// ---------- string lights (amber is fine here) ----------

const SAGS = 12
const WIRE_D = `M0 2 ${Array.from({ length: SAGS }, (_, i) => `Q${i * 100 + 50} 22 ${(i + 1) * 100} 2`).join(' ')}`
const BULB_COLORS = ['#fbbf24', '#f59e0b', '#fcd34d', '#f59e0b', '#dc2626']

// ---------- bats ----------

const BAT_D =
  'M32 10C30 4 27 6 26 10C20 4 10 4 2 12C8 12 11 15 12 20C16 16 20 16 24 20C27 17 29 17 32 22C35 17 37 17 40 20C44 16 48 16 52 20C53 15 56 12 62 12C54 4 44 4 38 10C37 6 34 4 32 10Z'

// Each bat swoops on a curved path (outer), bobs gently (middle) and flaps in bursts (inner).
const BATS = [
  { top: '10%', size: 40, path: 'a', duration: 24, delay: 1, flap: 1.5 },
  { top: '30%', size: 30, path: 'b', duration: 32, delay: 9, flap: 1.8 },
  { top: '18%', size: 24, path: 'a', duration: 40, delay: 20, flap: 1.3 },
  { top: '46%', size: 34, path: 'b', duration: 50, delay: 31, flap: 2 },
] as const

// ---------- ghosts ----------

const GHOST_D = 'M24 2C12 2 4 12 4 26v32l6-5 7 6 7-6 7 6 7-6 6 5V26C44 12 36 2 24 2Z'

function Ghost({ size, className = '' }: { size: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      width={size}
      height={size * (64 / 48)}
      className={className}
      style={{ filter: 'drop-shadow(0 0 8px rgba(196,181,253,0.55))' }}
    >
      <path d={GHOST_D} fill="#e9e5ff" />
      <ellipse cx="17" cy="26" rx="3.2" ry="4.6" fill="#0a0a0f" />
      <ellipse cx="31" cy="26" rx="3.2" ry="4.6" fill="#0a0a0f" />
      <ellipse cx="24" cy="38" rx="3.6" ry="5" fill="#0a0a0f" />
    </svg>
  )
}

const CROSSING_GHOSTS = [
  { top: '18%', size: 44, duration: 70, delay: 6 },
  { top: '62%', size: 34, duration: 90, delay: 30 },
]

// ---------- jack-o'-lantern (amber/orange is fine here) ----------

function Pumpkin({ className }: { className: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className="animate-candle absolute inset-0 -m-6 rounded-full bg-amber-400/25 blur-2xl" />
      <svg viewBox="0 0 80 70" className="relative h-full w-full" style={{ filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.45))' }}>
        <defs>
          <radialGradient id="pk-body" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="70%" stopColor="#c2410c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
        </defs>
        <path d="M36 14c0-6 2-10 7-12 0 4-1 8-1 12z" fill="#4d7c0f" />
        <ellipse cx="24" cy="40" rx="16" ry="24" fill="url(#pk-body)" stroke="#7c2d12" strokeWidth="1" />
        <ellipse cx="56" cy="40" rx="16" ry="24" fill="url(#pk-body)" stroke="#7c2d12" strokeWidth="1" />
        <ellipse cx="40" cy="40" rx="18" ry="26" fill="url(#pk-body)" stroke="#7c2d12" strokeWidth="1" />
        <g className="animate-candle" style={{ transformOrigin: '40px 44px', filter: 'drop-shadow(0 0 5px #fbbf24)' }} fill="#fde047">
          <path d="M24 36 34 32 32 43Z" />
          <path d="M56 36 46 32 48 43Z" />
          <path d="M40 42 36.5 49h7Z" />
          <path d="M24 51Q40 66 56 51L52.5 53 48 59 43 53H37L32 59 27.5 53Z" />
        </g>
      </svg>
    </div>
  )
}

// ---------- embers & dust (red embers so nothing tints the blood orange) ----------

const EMBERS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 73 + 11) % 100,
  size: 2 + (i % 3),
  duration: 9 + ((i * 7) % 9),
  delay: (i * 1.7) % 12,
  drift: (i % 2 ? 1 : -1) * (15 + ((i * 13) % 40)),
}))

const DUST = Array.from({ length: 10 }, (_, i) => ({
  left: (i * 53 + 7) % 100,
  top: (i * 29 + 10) % 80,
  size: 2 + (i % 2),
  duration: 12 + (i % 5) * 3,
  delay: (i * 2.3) % 10,
}))

// ---------- main ----------

export default function Decor({ view }: { view: 'welcome' | 'chat' }) {
  // Pumpkins sit in the bottom corners. In chat they are hidden on small screens so they never sit behind the input bar.
  const pumpkinSize = view === 'welcome' ? 'h-16 w-[4.5rem] sm:h-24 sm:w-28' : 'hidden h-20 w-24 lg:block'
  // The mummy hovers in the right margin: dramatic on the welcome page, much fainter behind the chat feed
  // so it never competes with text, cards or buttons. It shrinks and fades on narrow screens.
  const mummyPlacement =
    view === 'welcome'
      ? 'bottom-0 right-[-0.5rem] h-[15rem] opacity-40 sm:bottom-auto sm:right-3 sm:top-[22%] sm:h-[20rem] sm:opacity-55 lg:right-[2%] lg:h-[30rem] lg:opacity-85 xl:h-[38rem] xl:opacity-100'
      : 'bottom-0 right-0 h-[14rem] opacity-15 sm:h-[20rem] sm:opacity-20 lg:top-[20%] lg:bottom-auto lg:h-[28rem] lg:opacity-30 xl:opacity-40'

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] select-none overflow-hidden">
      {/* Cobwebs */}
      <Web className="left-0 top-0 h-36 w-36 text-bone/15 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
      <Web className="right-0 top-0 h-36 w-36 -scale-x-100 text-bone/15 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
      <Web className="bottom-0 left-0 h-24 w-24 -scale-y-100 text-bone/10 sm:h-40 sm:w-40" />
      <Web className="bottom-0 right-0 h-24 w-24 -scale-100 text-bone/10 sm:h-40 sm:w-40" />

      {/* Haunted mummy hovering on the right side */}
      <HauntedMummy className={`w-auto ${mummyPlacement}`} />

      {/* Blood: faint handprints and splatter in the background */}
      <HandPrint className="right-[5%] top-[16%] h-20 w-14 rotate-[18deg] text-[#b80000]/60 sm:h-28 sm:w-20" />
      <HandPrint className="bottom-[26%] left-[4%] h-16 w-12 -rotate-[14deg] text-[#990000]/65 sm:h-24 sm:w-[4.5rem]" />
      <HandPrint className="left-[9%] top-[34%] h-14 w-10 rotate-[8deg] text-[#990000]/55 sm:h-20 sm:w-14" />
      <Splatter className="left-[2%] top-[46%] h-24 w-24 text-[#990000]/60" />
      <Splatter className="bottom-[18%] right-[3%] h-28 w-28 rotate-[40deg] text-[#b80000]/60" />

      {/* Warm string lights (drawn first so the blood below stays pure red) */}
      <svg viewBox="0 0 1200 28" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-7 w-full opacity-70">
        <path d={WIRE_D} fill="none" stroke="#3b2f22" strokeWidth="1.5" />
        {Array.from({ length: SAGS }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length]
          return (
            <g
              key={i}
              className="animate-twinkle"
              style={{ animationDelay: `${(i % 5) * 0.6}s`, filter: `drop-shadow(0 0 3px ${color})` }}
            >
              <rect x={i * 100 + 47} y="11" width="6" height="3" rx="1" fill="#3b2f22" />
              <circle cx={i * 100 + 50} cy="16.5" r="3.5" fill={color} />
            </g>
          )
        })}
      </svg>

      {/* Blood dripping from the top edge, painted over the lights */}
      <svg viewBox="0 0 1200 70" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-12 w-full sm:h-16">
        <defs>
          <linearGradient id="top-blood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#990000" />
            <stop offset="100%" stopColor="#b80000" />
          </linearGradient>
        </defs>
        <g fill="url(#top-blood)">
          <rect x="0" y="0" width="1200" height="4" />
          {TOP_DRIPS.map((d, i) => (
            <path
              key={i}
              className="animate-drip"
              style={{ transformBox: 'fill-box', transformOrigin: 'top', animationDelay: `${d.delay}s` }}
              d={dripPath(d.x, d.len, d.w)}
            />
          ))}
        </g>
      </svg>

      {/* Hanging lantern (sm and up) */}
      <svg viewBox="0 0 40 90" className="animate-sway absolute right-16 top-0 hidden h-20 w-9 origin-top opacity-80 sm:block lg:right-28">
        <line x1="20" y1="0" x2="20" y2="22" stroke="#3b2f22" strokeWidth="1.5" />
        <path d="M12 26h16l-3-6h-10z" fill="#2a2118" />
        <rect
          x="11" y="26" width="18" height="34" rx="3" fill="#f59e0b" fillOpacity="0.55" stroke="#4a3622" strokeWidth="1.5"
          className="animate-candle"
          style={{ transformBox: 'fill-box', transformOrigin: 'center', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.8))' }}
        />
        <line x1="20" y1="26" x2="20" y2="60" stroke="#4a3622" strokeWidth="1" />
        <path d="M11 60h18l-2 5H13z" fill="#2a2118" />
      </svg>

      {/* Dangling spider */}
      <svg viewBox="0 0 24 90" className="animate-sway absolute left-24 top-0 h-16 w-5 origin-top opacity-60 sm:left-40 sm:h-20">
        <line x1="12" y1="0" x2="12" y2="62" stroke="currentColor" strokeWidth="0.7" className="text-bone/30" />
        <path d="M12 68 5 62M12 70 3 70M12 72 4 80M12 74 7 86M12 68l7-6M12 70l9 0M12 72l8 8M12 74l5 12" fill="none" stroke="#1d1d28" strokeWidth="1" strokeLinecap="round" />
        <ellipse cx="12" cy="72" rx="4.5" ry="5.5" fill="#1d1d28" stroke="#3a3a4a" strokeWidth="0.6" />
        <circle cx="12" cy="65" r="3" fill="#1d1d28" stroke="#3a3a4a" strokeWidth="0.6" />
        <circle cx="11" cy="64.5" r="0.6" fill="#dc2626" />
        <circle cx="13" cy="64.5" r="0.6" fill="#dc2626" />
      </svg>

      {/* Ghosts: two slow crossers, two edge floaters (floaters stay as static accents with reduced motion) */}
      {CROSSING_GHOSTS.map((g, i) => (
        <div
          key={`gc-${i}`}
          className="animate-ghost-drift absolute left-0 opacity-0 motion-reduce:hidden"
          style={{ top: g.top, animationDuration: `${g.duration}s`, animationDelay: `${g.delay}s` }}
        >
          <Ghost size={g.size} className="animate-ghost-bob opacity-[0.22]" />
        </div>
      ))}
      <div className="animate-ghost-float absolute left-2 top-[58%] opacity-[0.16] sm:left-6">
        <Ghost size={30} />
      </div>
      <div className="animate-ghost-float absolute right-3 top-[22%] opacity-[0.14] sm:right-8" style={{ animationDelay: '-3s' }}>
        <Ghost size={24} />
      </div>

      {/* Bats: curved swooping flight, gentle bobbing and burst wing flaps */}
      {BATS.map((b, i) => (
        <div
          key={`bat-${i}`}
          className={`absolute left-0 opacity-0 motion-reduce:hidden ${b.path === 'a' ? 'animate-bat-swoop-a' : 'animate-bat-swoop-b'}`}
          style={{ top: b.top, animationDuration: `${b.duration}s`, animationDelay: `${b.delay}s` }}
        >
          <div className="animate-bat-bob" style={{ animationDelay: `${i * 0.4}s` }}>
            <svg
              viewBox="0 0 64 32"
              width={b.size * 1.6}
              height={b.size * 0.8}
              className="animate-bat-flap"
              style={{ animationDuration: `${b.flap}s`, filter: 'drop-shadow(0 0 5px rgba(167,139,250,0.7))' }}
              fill="#0b0912"
              stroke="rgba(196,181,253,0.7)"
              strokeWidth="1"
              strokeLinejoin="round"
            >
              <path d={BAT_D} />
            </svg>
          </div>
        </div>
      ))}

      {/* Rising red embers and floating dust */}
      {EMBERS.map((e, i) => (
        <span
          key={`ember-${i}`}
          className="animate-ember absolute -bottom-2 rounded-full bg-[#ef4444] opacity-0 motion-reduce:hidden"
          style={
            {
              left: `${e.left}%`,
              width: e.size,
              height: e.size,
              boxShadow: '0 0 6px 1px rgba(220,38,38,0.8)',
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
              '--drift': `${e.drift}px`,
            } as CSSProperties
          }
        />
      ))}
      {DUST.map((d, i) => (
        <span
          key={`dust-${i}`}
          className="animate-dust absolute rounded-full bg-bone/40 opacity-0 motion-reduce:hidden"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, animationDuration: `${d.duration}s`, animationDelay: `${d.delay}s` }}
        />
      ))}

      {/* Jack-o'-lanterns */}
      <Pumpkin className={`bottom-3 left-3 sm:left-6 ${pumpkinSize}`} />
      <Pumpkin className={`bottom-3 right-3 sm:right-6 ${pumpkinSize}`} />

      {/* Crimson caution trim and lantern glow along the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-1 opacity-30"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #dc2626 0 10px, #0a0a0f 10px 20px)' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blood/10 to-transparent" />
      <div className="animate-candle absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-amber-500/10 blur-[90px]" />
    </div>
  )
}
