interface Props {
  onStart: () => void
}

export default function WelcomeScreen({ onStart }: Props) {
  return (
    <main className="relative z-10 flex min-h-full flex-col items-center justify-center px-6 text-center">
      <div className="animate-float text-7xl drop-shadow-[0_0_30px_rgba(139,92,246,0.7)] sm:text-8xl" aria-hidden>
        👻
      </div>

      <h1 className="animate-rise mt-6 bg-gradient-to-b from-white via-violet/90 to-violet bg-clip-text text-6xl font-black tracking-tight text-transparent drop-shadow-[0_0_28px_rgba(139,92,246,0.5)] sm:text-8xl">
        Boo<span className="bg-gradient-to-b from-[#ef4444] to-[#b91c1c] bg-clip-text">Bot</span>
      </h1>

      <div className="animate-rise mt-5 flex max-w-xs flex-col items-center sm:max-w-lg" style={{ animationDelay: '120ms' }}>
        <div className="flex items-center gap-3 text-blood" aria-hidden>
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-blood/80 sm:w-16" />
          <span className="text-sm [text-shadow:0_0_10px_rgba(220,38,38,0.9)]">✦</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-blood/80 sm:w-16" />
        </div>
        <p className="font-spooky mt-3 text-2xl font-semibold italic leading-snug tracking-wide text-bone [text-shadow:0_0_14px_rgba(220,38,38,0.65),0_2px_8px_rgba(0,0,0,0.9)] sm:text-3xl">
          Whisper your wishes to the dark.
        </p>
        <p className="font-spooky mt-1 text-lg italic tracking-[0.04em] text-bone/85 [text-shadow:0_0_12px_rgba(220,38,38,0.45)] sm:text-xl">
          I'll conjure the perfect costume to haunt this Halloween.
        </p>
      </div>

      <button
        onClick={onStart}
        className="animate-rise animate-pulse-glow group relative mt-10 cursor-pointer overflow-hidden rounded-full bg-gradient-to-r from-violet to-blood px-9 py-4 text-lg font-semibold text-white transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:scale-95"
        style={{ animationDelay: '240ms' }}
      >
        <span className="relative z-10">Start Chatting</span>
        <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
      </button>

      <p className="font-gothic mt-6 text-xs font-medium uppercase tracking-[0.35em] text-bone/50 [text-shadow:0_0_10px_rgba(220,38,38,0.5)]">
        Costume ideas from beyond
      </p>
    </main>
  )
}
