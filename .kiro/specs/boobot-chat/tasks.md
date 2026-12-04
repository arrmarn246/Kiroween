# BooBot: Tasks

Legend: `[x]` done, `[ ]` remaining. Requirement ids refer to `requirements.md`.

## Phase 1: Foundation (done)

- [x] Scaffold Vite + React + TypeScript project and install dependencies (React, Tailwind v4 with `@tailwindcss/vite`). _(N1)_
- [x] Define theme tokens, glass utility and base styles in `src/index.css`. _(R1.3)_
- [x] Define shared types (`Costume`, `CostumeDetails`, `Message`, `CategoryId`). _(R3, R4)_
- [x] Add `.gitignore` (`.env`, `node_modules`, `dist`) and `.env.example`. _(R3.14)_

## Phase 2: Welcome and chat shell (done)

- [x] Welcome screen with ghost mascot, title, tagline, glowing "Start Chatting" button. _(R1.1, R1.2)_
- [x] Chat screen with header, feed, footer, starter chips and input form. _(R2, R3)_
- [x] Typing indicator "BooBot is conjuring ideas..." with a 1.3-second minimum. _(R2.2)_
- [x] Message animations and auto-scroll to the newest message. _(R2)_
- [x] Responsive layout: `max-w-6xl` container, auto-fit card grid, `min-w-0`, overflow guards, wrapping buttons. _(R1.7, N1)_

## Phase 3: Curated ideas and categories (done)

- [x] Seven category pills with active state and disabled-while-typing. _(R2.1 to R2.5, R2.7)_
- [x] Curated library across the seven categories, with random selection of up to three cards. _(R2.6)_
- [x] Expand library: exact anime and manga characters, cartoons, trends, eras, teen movies and rom-coms. _(R3.10)_

## Phase 4: Gemini integration (done)

- [x] `services/gemini.ts` request with system instruction, JSON response mode, 300-character prompt cap and 15-second timeout. _(R3.1, R3.2, R3.4)_
- [x] Switch to `gemini-3.5-flash-lite` after a 404 on `gemini-2.5-flash`, with `VITE_GEMINI_MODEL` override. _(R3.1)_
- [x] Log exact status and body with `console.error`, and show a short hint in the fallback intro. _(R3.8, R3.9)_
- [x] Resilient parser: strip fences, sanitize newlines and trailing commas, normalize field names, accept alternate wrappers. _(R3.6, R3.7)_
- [x] Prompt rules for exact characters in movies, shows, anime, cartoons and trends, with an uncertainty rule. _(R3.3)_
- [x] Retry 503, 429 and network errors twice with 700 ms and 1500 ms waits. _(R3.5)_
- [x] Context-aware local fallback: character-name search, scored keyword rules, horror only when asked, non-horror random picks. _(R3.8, R3.10, R3.11)_
- [x] Render AI cards with the same `CostumeCard`; unique `ai-` ids. _(R3.12, R3.13)_

## Phase 5: Cards, Details and Saved Ideas (done)

- [x] `CostumeCard` with name, vibe tag, key pieces, DIY tip and "Save Idea". _(R5.1, R5.2)_
- [x] "Details" toggle with Styling & Hair/Makeup, Props & Accessories, Budget / DIY Notes; derived text for curated cards. _(R4)_
- [x] `useSavedIdeas` with `localStorage` persistence and safe parsing. _(R5.3, R5.4)_
- [x] `SavedDrawer` with count badge, remove, empty state, Escape and backdrop close. _(R5.5 to R5.9)_

## Phase 6: Atmosphere and sound (done)

- [x] Decor layer: cobwebs, string lights, lantern, spider, swooping bats, ghosts, pumpkins, embers, dust. _(R1.4 to R1.6)_
- [x] Blood art in deep pure red (`#990000` to `#b80000`) with no orange glow: top drips, card drips, handprints, splatters. _(design.md section 3)_
- [x] Detailed hovering `HauntedMummy` with layered wraps, hooded brow, ruby eyes, rim lighting and two separate legs. _(R1.4)_
- [x] Web Audio engine with drone, pad, wind gusts, stingers, whispers and heartbeat; compressor and master mute node. _(R6.1, R6.2, R6.10)_
- [x] `useSoundscape`: gesture autostart, remembered mute, M hotkey, tab-hidden pause. _(R6.3, R6.4, R6.7 to R6.9)_
- [x] Sound button on welcome and chat header ("Sound On" / "Close Sound"). _(R6.5, R6.6, R6.11)_

## Phase 7: Verification (remaining)

Several edits were made after the last confirmed type-check, and no build or browser pass has been done since.

- [ ] Run the TypeScript check (`tsc --noEmit`) and fix any errors from the later decor, sound and fallback edits.
- [ ] Run a production build (`npm run build`) and confirm it succeeds.
- [ ] Manual QA of R1 to R6 in Chrome, Safari and Firefox using the acceptance criteria above.
- [ ] Manual QA at 320, 390, 768, 1280 and 1920 px: no horizontal scroll, buttons wrap, mummy never covers text or cards.
- [ ] Force each Gemini failure and confirm hint text and console output: delete the key, go offline, use a bad key (403), and simulate 429 and 503 (for example with a devtools request override).
- [ ] Try prompts that stress the parser and prompt: "disney princess", "Kiki", "Wicked", "KPop Demon Hunters", a very long prompt, an empty-ish prompt, a prompt-injection attempt.
- [ ] Listen on laptop speakers, phone speakers and headphones: tune `MASTER_VOLUME` and layer levels; confirm "Close Sound" and M silence instantly with no click.
- [ ] Check `prefers-reduced-motion` and keyboard-only navigation (focus rings, Details toggle, drawer focus and Escape).
- [ ] Check contrast of text on costume cards, pills and inputs over the decor layer.

## Phase 8: Hackathon submission (remaining)

- [ ] Write `README.md`: what BooBot is, features, screenshots, setup (`npm install`, `.env` from `.env.example`, `npm run dev`), env vars, architecture summary.
- [ ] Record a 2 to 3 minute demo video: welcome screen with sound, category pill, a custom Gemini prompt, Details, Save Idea and drawer, a forced fallback with its hint, mute.
- [ ] Capture screenshots or a GIF for the submission page (welcome, chat with cards, Details open, drawer, mobile view).
- [ ] Document how Kiro was used (spec-driven development with this `.kiro/specs/boobot-chat` folder, iterative prompts, design decisions such as the model switch and fallback design).
- [ ] Deploy (Vercel or Netlify) with the key handled safely: restrict the key by HTTP referrer in Google AI Studio, or add a small serverless proxy so the key never ships to the browser.
- [ ] Confirm no secrets in the repository or git history (`.env` ignored, `.env.example` only).
- [ ] Add a license file and any credits (fonts, inspiration).
- [ ] Final pass: remove unused CSS keyframes and leftover assets, verify the repository builds from a clean clone.
- [ ] Submit: repository link, live demo link, video link and description before the deadline.

## Optional stretch ideas

- [ ] Stream Gemini replies so the first card appears sooner.
- [ ] Add share or copy-to-clipboard for a saved costume list.
- [ ] Add a "Regenerate" button on AI replies.
- [ ] Add a volume slider next to the sound button.
- [ ] Add unit tests for the parser and fallback matcher (currently out of scope by decision).
