export type CategoryId =
  | 'spooky'
  | 'cute'
  | 'horror'
  | 'anime'
  | 'couples'
  | 'kids'
  | 'diy'

export interface CostumeDetails {
  styling: string
  props: string
  budget: string
}

export interface Costume {
  id: string
  name: string
  vibe: string
  pieces: string[]
  diyTip: string
  /** Optional. AI cards may include it; otherwise it is derived when shown. */
  details?: CostumeDetails
}

export type Message =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'bot'; text: string; costumes?: Costume[] }
