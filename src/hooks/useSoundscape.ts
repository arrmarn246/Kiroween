import { useCallback, useEffect, useRef, useState } from 'react'
import { Soundscape, soundSupported } from '../audio/soundscape'

const KEY = 'boobot:sound'

export interface SoundControls {
  /** True while the soundscape is actually playing. */
  active: boolean
  supported: boolean
  toggle: () => void
}

function readPref(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

function writePref(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* storage unavailable */
  }
}

const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))

/**
 * Soundscape on/off state. Browsers block audio until the user interacts, so unless the user
 * muted it earlier, it starts gently on the first click, tap or key press. Press "M" to silence.
 */
export function useSoundscape(): SoundControls {
  const supported = soundSupported()
  const engine = useRef<Soundscape | null>(null)
  const [pref, setPref] = useState(readPref)
  const [active, setActive] = useState(false)

  const getEngine = () => (engine.current ??= new Soundscape())

  // Auto-start on the first user gesture (unless muted by the user).
  useEffect(() => {
    if (!supported || !pref || active) return

    const onGesture = async (e: Event) => {
      // The sound button handles its own clicks.
      if (e.target instanceof Element && e.target.closest('[data-sound-toggle]')) return
      if (await getEngine().start()) setActive(true)
    }
    window.addEventListener('pointerdown', onGesture)
    window.addEventListener('keydown', onGesture)
    return () => {
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
  }, [supported, pref, active])

  const silence = useCallback(() => {
    engine.current?.stop()
    setActive(false)
    setPref(false)
    writePref(false)
  }, [])

  const toggle = useCallback(async () => {
    if (!supported) return
    if (active) {
      silence()
      return
    }
    setPref(true)
    writePref(true)
    setActive(await getEngine().start())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supported, active, silence])

  // Quick silence: press "M" (when not typing in a field).
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'm' || e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return
      silence()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, silence])

  // Stop everything if the app unmounts.
  useEffect(() => () => engine.current?.stop(), [])

  return { active, supported, toggle: () => void toggle() }
}
