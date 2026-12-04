export default function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet/25 blur-[120px] sm:h-[40rem] sm:w-[40rem]" />
      <div className="absolute -bottom-48 -right-32 h-[26rem] w-[26rem] rounded-full bg-blood/20 blur-[120px]" />
      <div className="absolute -left-40 top-1/2 h-80 w-80 rounded-full bg-violet/10 blur-[110px]" />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.12), transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.08), transparent 55%)',
        }}
      />
    </div>
  )
}
