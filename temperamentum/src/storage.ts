import type { Answers } from './engine/types'

const KEY = 'temperamentum.v1'

export interface Saved {
  bankVersion: string
  answers: Answers
  step: number
  done: boolean
}

/** Les réponses ne quittent jamais le navigateur : elles sont gardées ici, et nulle part ailleurs. */
export function load(bankVersion: string): Saved | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const s = JSON.parse(raw) as Saved
    if (s.bankVersion !== bankVersion || typeof s.answers !== 'object') return null
    return s
  } catch {
    return null
  }
}

export function save(s: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // stockage indisponible (navigation privée, quota) : l'examen reste utilisable sans reprise
  }
}

export function clear(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // rien à effacer
  }
}
