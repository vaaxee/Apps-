import type { QuestionBank, Temperament } from '../engine/types'
import questions from './questions.json'
import temperaments from './temperaments.json'

export const bank = questions as unknown as QuestionBank

export interface TemperamentText {
  name: string
  alt: string
  adjective: string
  reaction: string
  summary: string
  portrait: { title: string; text: string }[]
  qualities: string[]
  inclinations: string[]
  formation: { principle: string; virtues: string[]; exercises: string[] }
  counterfeit: string
  director: string
  sources: string
}

const { combinations, ...rest } = temperaments
export const texts = rest as Record<Temperament, TemperamentText>
export const combos = combinations as Record<string, string>
