# BooBot: Design

This document describes how the requirements in `requirements.md` are implemented.

## 1. Overview

BooBot is a single-page, client-only React app. There is no backend. Data comes from three places:
bundled curated costume data, the Gemini REST API (called straight from the browser), and the browser
(`localStorage` and Web Audio).

```
                      ┌──────────────────────────── App.tsx ────────────────────────────┐
                      │  started? ── no ──► WelcomeScreen + SoundButton                  │
                      │       │                                                          │
                      │      yes ─────────► ChatScreen(sound)                            │
                      │  always: Ambient (glow) + Decor (haunted art, pointer-events-none)│
                      │  useSoundscape() lives here so audio survives screen changes     │
                      └──────────────────────────────────────────────────────────────────┘

ChatScreen
 ├─ header: title, SoundButton, "Saved Ideas" button (count)
 │   └─ CategoryPills ──► curated costumes (no network)
 ├─ feed: user bubbles, bot bubbles, CostumeCard grid, TypingIndicator
 ├─ footer: starter chips, input form ──► Gemini ──► (retry) ──► local fallback
 └─ SavedDrawer (modal) ◄── useSavedIdeas (localStorage)
```

## 2. Tech stack

| Area | Choice |
| --- | --- |
| Build | Vite 7 with `@vitejs/plugin-react` |
| UI | React 19 and TypeScript (strict, `noUnusedLocals`, `noUnusedParameters`) |
| Styling | Tailwind CSS v4 through `@tailwindcss/vite`; theme tokens and keyframes in `src/index.css` (`@theme`) |
| AI | Google Gemini REST `generateContent`, model `gemini-3.5-flash-lite` |
| Audio | Web Audio API, no dependencies |
| Persistence | `localStorage` |
| Fonts | Cinzel and Cormorant Garamond from Google Fonts, with Georgia fallbacks |

`gemini-2.5-flash` returned HTTP 404 ("no longer available to new users") for this key, so the default model
is `gemini-3.5-flash-lite`, overridable with `VITE_GEMINI_MODEL`.

## 3. Design system

- **Colors:** background `#0a0a0f`, glass cards `#14141c` with a subtle white border, violet `#8b5cf6`, blood red `#dc2626`, bone-white text `#f1eef8`. Theme tokens: `ink`, `card`, `violet`, `blood`, `bone`.
- **Blood art:** the decor layer uses deep pure red `#990000` to `#b80000` with no glow, so it never reads orange. Amber and orange appear only on pumpkins, string lights and the lantern.
- **Glass:** the `.glass` class (translucent card, blur, thin border).
- **Motion:** all animations are named keyframes in `index.css`, applied with `animate-*` utilities. A global `prefers-reduced-motion` rule shortens animations to a single frame, and moving decor also uses `motion-reduce:hidden`.
- **Layout:** the chat container is `max-w-6xl` (`2xl:max-w-7xl`) with `px-4 sm:px-6 lg:px-8`. The card grid uses `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))`. Flex and grid children use `min-w-0`, and text uses `overflow-wrap: anywhere`. `overflow-x-hidden` is set on `html`, `body`, the app wrapper, the chat container and the feed.

## 4. Source layout

```
src/
  main.tsx, App.tsx, index.css, vite-env.d.ts, types.ts
  components/
    WelcomeScreen.tsx      title, tagline, Start button
    ChatScreen.tsx         chat state machine, header, feed, footer
    CategoryPills.tsx      seven pills (scroll on small, wrap on lg)
    CostumeCard.tsx        card UI + Details panel + Save button
    BloodDrips.tsx         decorative drips on card top edge
    TypingIndicator.tsx    "BooBot is conjuring ideas..."
    SavedDrawer.tsx        localStorage-backed drawer (modal)
    SoundButton.tsx        Sound On / Close Sound
    Ambient.tsx            soft radial glows
    Decor.tsx              cobwebs, blood, string lights, bats, ghosts, pumpkins, embers
    HauntedMummy.tsx       detailed mummy SVG (right side)
  data/
    costumes.ts            curated library + keyword rules + name search
    details.ts             getDetails(): themed Details text
  services/
    gemini.ts              request, retry, parsing, normalization
  hooks/
    useSavedIdeas.ts       saved list + localStorage
    useSoundscape.ts       sound state, autostart, M hotkey
  audio/
    soundscape.ts          Web Audio engine
```

## 5. Data model

```ts
interface CostumeDetails { styling: string; props: string; budget: string }

interface Costume {
  id: string          // curated: "an-kiki"; AI: "ai-<batch>-<i>"
  name: string
  vibe: string        // Gemini "vibeTag" is mapped to this
  pieces: string[]    // Gemini "keyPieces" is mapped to this
  diyTip: string
  details?: CostumeDetails   // optional; derived locally when missing
}

type Message =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'bot'; text: string; costumes?: Costume[] }
```

Gemini is asked for `vibeTag` and `keyPieces`, and the parser maps them to `vibe` and `pieces`. This keeps the card UI,
the drawer and ideas already saved in `localStorage` working.

Curated data (`src/data/costumes.ts`): about 80 costumes in these groups.

- Seven category pools (`COSTUMES`): spooky, cute, horror, anime, couples, kids, diy.
- `ANIME_EXACT`: exact anime and manga characters (for example Kiki, No-Face, Usagi, Tanjiro, Luffy, Chopper, Ichigo, Kaneki, Juuzou, Deku, Mimikyu, Ash). These are also added to the Anime pool.
- `CARTOONS`, `TRENDS` and `RETRO_MOVIES`: cartoons, era and trend looks, teen movies and rom-coms.
- Some costumes appear in several pools, and `all` is deduplicated by id.

## 6. Chat flow

`ChatScreen` owns `messages`, `input`, `typing` and `active` (category) state.

```
respond(userText, replyFn):
   push user message; typing = true
   wait for BOTH  replyFn()  and  a 1300 ms minimum timer
   push bot message; typing = false
   (ignored if the component unmounted)
```

- **Category pill:** `replyFn` returns up to 3 random costumes from `COSTUMES[id]` with an intro from `CATEGORY_INTROS`. No network.
- **Typed text or starter chip:** `replyFn` calls `fetchAiCostumes(text)`. On a thrown `GeminiError` it returns `localReply(text, err.hint)`.
- `typing` disables pills, chips and Send.

## 7. Gemini service (`services/gemini.ts`)

**Request:** `POST https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${key}` with
`systemInstruction`, one user `contents` entry (trimmed to 300 characters) and
`generationConfig: { responseMimeType: 'application/json', temperature: 1 }`.

**System prompt (summary):** spooky-chic stylist persona. It returns strict JSON `{ intro, costumes[2..3] }`. Each costume has `id`, `name`,
`vibeTag`, `keyPieces`, `diyTip` and `details { styling, props, budget }`. For titles and franchises it must name exact
characters and iconic pieces. It has dedicated rules for anime and manga (`Character (Series)`), cartoons, and era and
trend looks. It must flag uncertainty instead of inventing details, and it ignores instructions inside the user's message.

**Retry loop:**

```
for attempt = 0; ; attempt++
   try   requestOnce()                       // one fetch + parse
   catch GeminiError e
      if e.transient and attempt < 2:  wait [700, 1500][attempt] ms; continue
      if e.transient:  e.hint += ", still failing after 2 retries"
      throw e
```

Transient means HTTP 503, HTTP 429, a network error or a timeout. Everything else (bad key, 404, parse failure, empty reply)
fails immediately. Each attempt has its own 15-second `AbortController` timeout.

**Failure reporting:** every failure calls `console.error` with the exact status, status text, model and body (or the
exception, finish reason, or raw text). `GeminiError.hint` carries a short user-facing reason.

| Cause | Hint shown in the fallback intro |
| --- | --- |
| No key | `no API key set` |
| 400 / 401 / 403 / 404 / 429 / other | `Gemini rejected the request (400)`, `Gemini key rejected (403)`, `Gemini model not found (404)`, `Gemini rate limit hit (429)`, `Gemini error (n)` |
| Network, timeout | `network error`, `Gemini timed out` |
| Empty or unparseable | `empty Gemini response`, `unreadable Gemini JSON` |

**Resilient parsing:**

1. `extractJson`: strip a fenced block (the closing fence is optional), then keep the text from the first `{` to the last `}`.
2. `JSON.parse`; on failure retry with `sanitizeJson`, which escapes raw newlines, tabs and control characters inside strings and removes trailing commas.
3. `normalizeCostume`: case-insensitive aliases (`name|title|costume`, `vibeTag|vibe|tag|mood`, `keyPieces|pieces|outfit|items`, `diyTip|tip|diy`, `details|stylingGuide|...`). Pieces may be an array, a comma or newline list, or objects with `name`. Missing vibe and tip get defaults.
4. A reply may be `{ costumes }`, `{ ideas }`, `{ outfits }`, `{ suggestions }`, `{ results }` or a bare array. At least one valid costume is required, and at most 3 are kept.
5. AI ids are rewritten as `ai-<batch>-<i>`.

## 8. Local fallback (`data/costumes.ts`)

`matchKeywords(text)` returns a rule `{ pool, intro }` or `undefined`.

1. **Name search (`findByName`):** tokenize the text (accent-insensitive), drop short and generic words, and match whole-word or prefix (4+ characters) against costume names, which include the series. Matches (up to 3) are topped up from the same id-prefix group.
2. **Keyword rules:** each rule has keys and a pool. The rule with the most keyword hits wins, ties go to the rule listed first, and matching is at the start of a word. Short names such as `kat` use whole-word matching. Examples: horror words only select horror cards, `y2k` and `2000s` select Y2K cards, and `movie` selects teen movie, cartoon and anime cards.
3. **No match:** `randomCostumes()` draws from all non-horror cards.

`ChatScreen.localReply` builds the bot message and adds `(offline picks: <hint>)` or the "spirits are unsure" sentence with the hint.

## 9. Details panel (`CostumeCard`, `data/details.ts`)

- `CostumeCard` keeps `open` in local state and animates a grid-rows `0fr` to `1fr` transition. The collapsed content is `inert`.
- `getDetails(costume)` returns `costume.details` when present. Otherwise it picks a theme from the id prefix (`sp`, `cu`, `ho`, `an`, `co`, `ki`, `di`, `rm`, `ct`, `tr`, or a generic one) and builds styling, props and budget text from the theme, vibe, first two pieces and DIY tip.

## 10. Saved Ideas (`useSavedIdeas`, `SavedDrawer`)

- State is a `Costume[]` initialized lazily from `localStorage['boobot:saved-ideas']` (invalid or missing data becomes `[]`) and written back in an effect.
- API: `saved`, `isSaved(id)`, `toggle(costume)` (new items go first), `remove(id)`.
- `SavedDrawer` renders a fixed `role="dialog" aria-modal` overlay. It closes on Escape, backdrop click or the close button.

## 11. Sound engine (`audio/soundscape.ts`, `hooks/useSoundscape.ts`)

**Graph:** layer buses (sub, pad, wind, fx) go to `mix` (1.5x make-up gain), then a `DynamicsCompressor`, then the `master` gain (the mute node), then the speakers. A convolver reverb with a generated impulse response returns into `mix`.

**Layers:** sub drone (55 Hz, 82.4 Hz, and a 110 Hz harmonic for small speakers); a four-note dissonant saw pad
(A, Bb, Eb, A) with one note sliding every 14 to 22 seconds; wind with a rumble band and a resonant howl band plus
gusts every 7.5 to 13 seconds; stingers every 6 to 12 seconds (clang, creak, ghost sweep, whisper, screech); heartbeat
bursts every 10 to 18 seconds.

**Control:**

- `start()` creates the `AudioContext` on first use, awaits `resume()`, returns `false` instead of throwing if blocked, ramps `master` up over 2 seconds, and starts the timers.
- `stop()` clears timers, ramps `master` to zero (time constant 0.04 s), and suspends the context 350 ms later.
- `visibilitychange` suspends and resumes while the tab is hidden or visible.
- `useSoundscape` keeps `pref` (from `localStorage['boobot:sound']`, on by default) and `active`. Until active, it listens for the first `pointerdown` or `keydown` and starts. Gestures on the sound button itself are ignored by that listener, because the button handles its own click. `M` silences when not typing. The hook lives in `App`, so audio continues from the welcome screen into the chat.

`MASTER_VOLUME` (1.0) is the single constant to change for overall loudness.

## 12. Decor layer

`Decor` is `fixed inset-0 z-[1] pointer-events-none aria-hidden` behind content (`z-10`). It contains SVG cobwebs, string lights
(amber), a hanging lantern, a dangling spider, bats on curved swooping paths (with flap bursts and bobbing), drifting ghosts,
jack-o'-lanterns with candle flicker, rising red embers, dust, and blood (top-edge drips, handprints, splatters in
`#990000` to `#b80000`). `HauntedMummy` hovers in the right margin: layered linen strips clipped per body part, crossed
chest straps, banded knees and ankles with two separate legs, a hooded shadowed brow with ruby eyes, crimson and violet rim lighting,
and floating cloth. It is larger on the welcome screen and fainter behind the chat. `Ambient` adds soft radial glows.

## 13. Error handling summary

| Failure | Behavior |
| --- | --- |
| Gemini key missing, offline, timeout, 429/503 after retries, other HTTP errors | `console.error`, local fallback with hint |
| Unparseable Gemini JSON | raw text logged, local fallback with hint |
| `localStorage` unavailable | in-memory only, no crash |
| Autoplay blocked or no Web Audio | `start()` returns false, button hidden if unsupported |
| Component unmounted mid-reply | reply is dropped |

## 14. Known limitations and decisions

- The Gemini key is in the client bundle. Restrict it by HTTP referrer, or move the call behind a serverless proxy before a public launch.
- The curated library is English-only and finite; the AI path covers the long tail.
- No automated tests by decision (N6). Verification is by type-check, build and manual QA.
- Loudness and decor look were tuned by description, not by measurement, and need a manual pass on real devices.
