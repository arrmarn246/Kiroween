import { useEffect } from 'react'
import type { Costume } from '../types'

interface Props {
  open: boolean
  saved: Costume[]
  onClose: () => void
  onRemove: (id: string) => void
}

export default function SavedDrawer({ open, saved, onClose, onRemove }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Saved ideas">
      <div className="animate-fade absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <aside className="glass animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-ink/95">
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-bold">🖤 Saved Ideas <span className="text-bone/40">({saved.length})</span></h2>
          <button
            onClick={onClose}
            aria-label="Close saved ideas"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-xl text-bone/70 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            ×
          </button>
        </header>

        <div className="thin-scroll flex-1 space-y-3 overflow-y-auto p-4">
          {saved.length === 0 ? (
            <div className="mt-16 text-center text-bone/50">
              <div className="text-5xl" aria-hidden>🕸️</div>
              <p className="mt-3 text-sm">Nothing here yet. Save a costume and it will haunt this drawer.</p>
            </div>
          ) : (
            saved.map((c) => (
              <div key={c.id} className="animate-rise rounded-xl border border-white/10 bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">{c.name}</h3>
                    <span className="mt-1 inline-block rounded-full border border-blood/40 bg-blood/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-300">
                      {c.vibe}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemove(c.id)}
                    className="shrink-0 cursor-pointer text-xs text-bone/50 underline-offset-2 hover:text-blood hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                  >
                    Remove
                  </button>
                </div>
                <p className="mt-2 text-xs text-bone/60">{c.pieces.join(' · ')}</p>
                <p className="mt-2 text-sm text-bone/70">💡 {c.diyTip}</p>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  )
}
