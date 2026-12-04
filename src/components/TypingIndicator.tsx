export default function TypingIndicator() {
  return (
    <div className="glass animate-rise flex w-fit items-center gap-3 rounded-2xl rounded-bl-md px-4 py-3" role="status">
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-dot h-2 w-2 rounded-full bg-violet"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </span>
      <span className="text-sm italic text-bone/70">BooBot is conjuring ideas...</span>
    </div>
  )
}
