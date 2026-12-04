import { useId, useState } from 'react'
import type { Costume } from '../types'
import { getDetails } from '../data/details'
import BloodDrips from './BloodDrips'

interface Props {
  costume: Costume
  saved: boolean
  onToggle: (c: Costume) => void
  index?: number
}

export default function CostumeCard({ costume, saved, onToggle, index = 0 }: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const details = getDetails(costume)
  const sections = [
    { label: 'Styling & Hair/Makeup', icon: '💄', text: details.styling },
    { label: 'Props & Accessories', icon: '🪄', text: details.props },
    { label: 'Budget / DIY Notes', icon: '💸', text: details.budget },
  ]

  return (
    <article
      className="glass animate-rise relative flex min-w-0 flex-col break-words rounded-2xl p-4 transition-colors hover:border-violet/40 sm:p-5 [overflow-wrap:anywhere]"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <BloodDrips className="left-4 top-0 h-4 w-28 sm:left-6" />
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h3 className="min-w-0 flex-1 basis-40 text-lg font-bold leading-tight text-white">{costume.name}</h3>
        <span className="max-w-full rounded-full border border-blood/40 bg-blood/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-red-300">
          {costume.vibe}
        </span>
      </div>

      <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-violet">Key pieces</p>
      <ul className="mt-1.5 flex flex-wrap gap-1.5">
        {costume.pieces.map((p) => (
          <li key={p} className="rounded-md bg-white/5 px-2 py-1 text-xs text-bone/80">
            {p}
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-violet">Quick DIY tip</p>
      <p className="mt-1 text-sm leading-relaxed text-bone/70">{costume.diyTip}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <button
          onClick={() => onToggle(costume)}
          aria-pressed={saved}
          className={`min-w-0 flex-[2_1_8rem] cursor-pointer whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet active:scale-[0.98] ${
            saved
              ? 'border border-violet/50 bg-violet/15 text-violet'
              : 'bg-gradient-to-r from-violet to-blood text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'
          }`}
        >
          {saved ? '✓ Saved' : '🖤 Save Idea'}
        </button>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className={`min-w-0 flex-[1_1_6rem] cursor-pointer whitespace-nowrap rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet active:scale-[0.98] ${
            open
              ? 'border-violet/60 bg-violet/15 text-white'
              : 'border-white/15 bg-white/5 text-bone/80 hover:border-violet/50 hover:text-white'
          }`}
        >
          Details <span aria-hidden className={`inline-block transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
        </button>
      </div>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="mt-3 space-y-3 border-t border-white/10 pt-3">
            {sections.map((s) => (
              <section key={s.label}>
                <h4 className="text-[11px] font-semibold uppercase tracking-widest text-violet">
                  <span aria-hidden>{s.icon}</span> {s.label}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-bone/70">{s.text}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
