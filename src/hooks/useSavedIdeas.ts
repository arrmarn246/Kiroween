import { useCallback, useEffect, useState } from 'react'
import type { Costume } from '../types'

const KEY = 'boobot:saved-ideas'

function load(): Costume[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useSavedIdeas() {
  const [saved, setSaved] = useState<Costume[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      /* storage unavailable */
    }
  }, [saved])

  const isSaved = useCallback((id: string) => saved.some((s) => s.id === id), [saved])

  const toggle = useCallback((costume: Costume) => {
    setSaved((prev) =>
      prev.some((s) => s.id === costume.id)
        ? prev.filter((s) => s.id !== costume.id)
        : [costume, ...prev],
    )
  }, [])

  const remove = useCallback((id: string) => {
    setSaved((prev) => prev.filter((s) => s.id !== id))
  }, [])

  return { saved, isSaved, toggle, remove }
}
