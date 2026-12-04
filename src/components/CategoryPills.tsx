import { CATEGORIES } from '../data/costumes'
import type { CategoryId } from '../types'

interface Props {
  active: CategoryId | null
  disabled: boolean
  onSelect: (id: CategoryId) => void
}

export default function CategoryPills({ active, disabled, onSelect }: Props) {
  return (
    // Mobile/tablet: one swipeable row that stays inside its container. Desktop: wraps, no scrolling.
    <div className="no-scrollbar -mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
      {CATEGORIES.map((cat) => {
        const on = active === cat.id
        return (
          <button
            key={cat.id}
            disabled={disabled}
            onClick={() => onSelect(cat.id)}
            className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet disabled:cursor-wait disabled:opacity-60 ${
              on
                ? 'border-violet bg-violet/20 text-white shadow-[0_0_18px_rgba(139,92,246,0.5)]'
                : 'border-white/10 bg-card/80 text-bone/70 hover:border-violet/50 hover:text-white'
            }`}
          >
            <span aria-hidden>{cat.emoji}</span>
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
