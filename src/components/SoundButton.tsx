import type { SoundControls } from '../hooks/useSoundscape'

export default function SoundButton({ active, supported, toggle }: SoundControls) {
  if (!supported) return null

  return (
    <button
      data-sound-toggle
      onClick={toggle}
      aria-pressed={active}
      aria-label={active ? 'Close sound' : 'Turn sound on'}
      title={active ? 'Close sound (M)' : 'Turn sound on'}
      className={`glass flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet min-[380px]:text-sm ${
        active
          ? 'border-amber-400/50 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.35)]'
          : 'border-violet/50 text-bone shadow-[0_0_16px_rgba(139,92,246,0.35)]'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" fillOpacity="0.2" />
        {active ? (
          <>
            <path d="M15.5 9a4 4 0 0 1 0 6" />
            <path d="M18.5 6.5a8 8 0 0 1 0 11" />
          </>
        ) : (
          <>
            <path d="m16 9 5 6" />
            <path d="m21 9-5 6" />
          </>
        )}
      </svg>
      <span className="hidden min-[380px]:inline">{active ? 'Close Sound' : 'Sound On'}</span>
    </button>
  )
}
