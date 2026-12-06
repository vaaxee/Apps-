export type Temperament = 'C' | 'S' | 'M' | 'P'
export const TEMPERAMENTS: Temperament[] = ['C', 'S', 'M', 'P']

export type Weights = Record<Temperament, number>

interface ItemBase {
  id: string
  domain: string
  text: string
  criterion: string
  source: string
  rationale: string
}
export interface LikertItem extends ItemBase {
  type: 'likert'
  weights: Weights
}
export interface SituationItem extends ItemBase {
  type: 'situation'
  options: { id: string; text: string; temperament: Temperament }[]
}
export interface ContextItem extends ItemBase {
  type: 'context'
  kind: 'acquis' | 'etat' | 'connaissance' | 'habituel'
}
export type Item = LikertItem | SituationItem | ContextItem

export interface Pair {
  a: string
  b: string
  relation: 'meme' | 'oppose'
}

export interface QuestionBank {
  version: string
  domains: { id: string; label: string }[]
  scale: { value: number; label: string }[]
  items: Item[]
  pairs: Pair[]
}

/**
 * Réponse à un item :
 *  - énoncé ou contexte : nombre de -2 à 2 ;
 *  - situation : identifiant de l'option choisie ;
 *  - 'nsp' : « je ne sais pas / cela dépend réellement » (jamais noté).
 * Un item absent du dictionnaire est simplement non répondu.
 */
export type Answer = number | string
export type Answers = Record<string, Answer>
export const NSP = 'nsp'

export type Status = 'determine' | 'mixte' | 'indetermine'

export type Reason =
  | 'reponses_insuffisantes'
  | 'reponses_uniformes'
  | 'incoherence'
  | 'profil_plat'
  | 'trois_proches'

export type Clarity = 'nette' | 'moyenne' | 'faible'
export type SecondaryLevel = 'importante' | 'secondaire' | 'aucune'
export type CoherenceLevel = 'bonne' | 'acceptable' | 'insuffisante' | 'non_evaluable'

export interface Axes {
  /** Promptitude de la réaction : 0 = lente, 100 = prompte. */
  promptitude: number
  /** Persistance de l'impression : 0 = fugitive, 100 = durable. */
  persistance: number
}

export interface Result {
  version: string
  scores: Record<Temperament, number>
  ranking: Temperament[]
  status: Status
  reasons: Reason[]
  dominant: Temperament | null
  secondary: Temperament | null
  secondaryLevel: SecondaryLevel
  tertiary: Temperament | null
  /** Vrai si les deux premiers tempéraments sont trop proches pour être ordonnés. */
  balanced: boolean
  clarity: Clarity | null
  axes: Axes
  /** Tempérament désigné par les deux seuls critères fondamentaux de réaction. */
  axesTemperament: Temperament | null
  /** Vrai si les critères fondamentaux et le profil d'ensemble désignent le même tempérament. */
  axesAgree: boolean | null
  coverage: { answered: number; scorable: number; ratio: number }
  coherence: {
    level: CoherenceLevel
    ratio: number | null
    evaluated: number
    contradictions: { a: string; b: string }[]
  }
  /**
   * Tempérament opposé à la dominante dont l'indice n'est pas effacé comme il l'est chez un type franc,
   * alors qu'aucune composante n'a été retenue. Simple indication de prudence, non un classement.
   */
  opposedTrace: Temperament | null
  flags: {
    /** Combinaison de deux tempéraments opposés sur les deux critères (bilieux/flegmatique, sanguin/mélancolique). */
    atypicalPair: boolean
    acquiredCharacter: boolean
    transientState: boolean
    lowSelfKnowledge: boolean
    notHabitual: boolean
  }
}
