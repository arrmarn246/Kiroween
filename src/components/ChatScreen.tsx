import { useCallback, useEffect, useRef, useState } from 'react'
import type { CategoryId, Message } from '../types'
import {
  CATEGORIES,
  CATEGORY_INTROS,
  COSTUMES,
  STARTERS,
  matchKeywords,
  pick,
  randomCostumes,
} from '../data/costumes'
import { useSavedIdeas } from '../hooks/useSavedIdeas'
import { GeminiError, fetchAiCostumes } from '../services/gemini'
import type { SoundControls } from '../hooks/useSoundscape'
import SoundButton from './SoundButton'
import CategoryPills from './CategoryPills'
import CostumeCard from './CostumeCard'
import TypingIndicator from './TypingIndicator'
import SavedDrawer from './SavedDrawer'

const uid = () => Math.random().toString(36).slice(2, 10)

const GREETING: Message = {
  id: 'greeting',
  role: 'bot',
  text: "Greetings, mortal. 🦇 Pick a category or tell me your vibe (budget, couple, anime, scary, cute, DIY, vampire, witch) and I'll conjure costume ideas.",
}

export default function ChatScreen({ sound }: { sound: SoundControls }) {
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [active, setActive] = useState<CategoryId | null>(null)
  const [drawer, setDrawer] = useState(false)
  const { saved, isSaved, toggle, remove } = useSavedIdeas()

  const endRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  const respond = useCallback((userText: string, reply: () => Message | Promise<Message>) => {
    setMessages((m) => [...m, { id: uid(), role: 'user', text: userText }])
    setTyping(true)
    // Keep the typing indicator visible for at least 1.3s, even for instant replies.
    const minDelay = new Promise<void>((resolve) => {
      timer.current = window.setTimeout(resolve, 1300)
    })
    Promise.all([Promise.resolve().then(reply), minDelay]).then(([msg]) => {
      if (!mounted.current) return
      setMessages((m) => [...m, msg])
      setTyping(false)
    })
  }, [])

  const handleCategory = (id: CategoryId) => {
    if (typing) return
    const cat = CATEGORIES.find((c) => c.id === id)!
    setActive(id)
    respond(`${cat.emoji} ${cat.label}`, () => ({
      id: uid(),
      role: 'bot',
      text: CATEGORY_INTROS[id],
      costumes: pick(COSTUMES[id], 3),
    }))
  }

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    setInput('')
    setActive(null)
    respond(text, async (): Promise<Message> => {
      try {
        const ai = await fetchAiCostumes(text)
        return { id: uid(), role: 'bot', text: ai.intro, costumes: ai.costumes }
      } catch (err) {
        const hint = err instanceof GeminiError ? err.hint : 'unexpected error'
        return localReply(text, hint)
      }
    })
  }

  /** Offline / no-key / error fallback using the local keyword matcher. */
  const localReply = (text: string, hint: string): Message => {
    const rule = matchKeywords(text)
    return rule
      ? { id: uid(), role: 'bot', text: `${rule.intro} (offline picks: ${hint})`, costumes: pick(rule.pool, 3) }
      : {
          id: uid(),
          role: 'bot',
          text: `The spirits are unsure what that means (${hint}), but here are a few wild picks. Try words like budget, couple, anime, scary, cute, DIY, vampire or witch.`,
          costumes: randomCostumes(3),
        }
  }

  return (
    <div className="relative z-10 mx-auto flex h-full w-full min-w-0 max-w-6xl flex-col overflow-x-hidden 2xl:max-w-7xl">
      <header className="shrink-0 space-y-3 px-4 pb-2 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-2xl" aria-hidden>👻</span>
            <h1 className="truncate bg-gradient-to-r from-white to-violet bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
              BooBot
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <SoundButton {...sound} />
            <button
              onClick={() => setDrawer(true)}
              className="glass flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium sm:px-4 text-bone/90 transition hover:border-violet/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              🖤 Saved Ideas
              {saved.length > 0 && (
                <span className="rounded-full bg-blood px-1.5 text-xs font-bold text-white">{saved.length}</span>
              )}
            </button>
          </div>
        </div>
        <CategoryPills active={active} disabled={typing} onSelect={handleCategory} />
      </header>

      <section
        className="thin-scroll min-h-0 min-w-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
        aria-live="polite"
      >
        {messages.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className="animate-rise flex min-w-0 justify-end">
              <p className="max-w-[85%] break-words rounded-2xl rounded-br-md bg-gradient-to-br from-violet to-violet/70 px-4 py-2.5 text-sm text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] sm:max-w-xl sm:text-base [overflow-wrap:anywhere]">
                {m.text}
              </p>
            </div>
          ) : (
            <div key={m.id} className="animate-rise min-w-0 space-y-3">
              <p className="glass w-fit max-w-[92%] break-words rounded-2xl rounded-bl-md px-4 py-2.5 text-sm text-bone/90 sm:max-w-2xl sm:text-base [overflow-wrap:anywhere]">
                {m.text}
              </p>
              {m.costumes && (
                <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3 lg:gap-4">
                  {m.costumes.map((c, i) => (
                    <CostumeCard key={c.id} costume={c} index={i} saved={isSaved(c.id)} onToggle={toggle} />
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        {typing && <TypingIndicator />}
        <div ref={endRef} />
      </section>

      <footer className="shrink-0 space-y-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-6 lg:px-8 lg:pb-6">
        <div className="flex min-w-0 flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button
              key={s}
              disabled={typing}
              onClick={() => send(s)}
              className="max-w-full cursor-pointer rounded-full border border-blood/40 bg-blood/10 px-3 py-1.5 text-xs text-red-200 transition hover:bg-blood/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blood disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="glass flex min-w-0 items-center gap-2 rounded-2xl p-1.5 focus-within:border-violet/60"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your costume vibe…"
            aria-label="Message BooBot"
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-base text-white placeholder:text-bone/35 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send"
            className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-r from-violet to-blood px-4 py-2 text-sm sm:px-6 font-semibold text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </footer>

      <SavedDrawer open={drawer} saved={saved} onClose={() => setDrawer(false)} onRemove={remove} />
    </div>
  )
}
