import {
  NSP,
  TEMPERAMENTS,
  type Answers,
  type Axes,
  type Clarity,
  type CoherenceLevel,
  type QuestionBank,
  type Reason,
  type Result,
  type SecondaryLevel,
  type Status,
  type Temperament,
} from './types'

/**
 * Seuils du modèle. Ce sont des conventions de lecture de la grille, non des
 * constantes établies empiriquement ; chacune est justifiée dans docs/SCORING.md.
 */
export const THRESHOLDS = {
  /** Part minimale des items notés ayant reçu une réponse exploitable. */
  minCoverage: 0.7,
  /** Part des réponses identiques au-delà de laquelle le questionnaire est jugé rempli mécaniquement. */
  maxUniform: 0.85,
  /** Part minimale de paires de contrôle non contradictoires. */
  minCoherence: 0.7,
  goodCoherence: 0.85,
  /** Nombre minimal de paires évaluables pour juger la cohérence. */
  minPairs: 8,
  /** Écart minimal entre le premier et le dernier indice : en dessous, profil plat. */
  flatSpread: 12,
  /** Écart en dessous duquel deux indices sont tenus pour équivalents. */
  tie: 6,
  /** Écart 1er–2e à partir duquel la dominante est dite nette. */
  clearLead: 15,
  /** Indice à partir duquel un tempérament non dominant est une composante. */
  component: 52,
  /** Écart minimal entre le 2e et le 3e indice pour que le 2e soit retenu comme composante. */
  detached: 4,
  /** Composante relative : indice plancher et écart maximal à la dominante. */
  relativeFloor: 45,
  relativeLead: 25,
  /** Indice à partir duquel la composante est dite importante (si elle suit de près la dominante). */
  strongComponent: 55,
  /**
   * Trace du tempérament opposé : chez un type franc, l'indice de l'opposé tombe nettement sous
   * la moyenne des deux autres ; s'il s'en approche à moins de cet écart, la trace est signalée.
   */
  opposedGap: 3,
  /** Poids de la magnitude 2 d'une situation choisie. */
  situationWeight: 2,
  /** Moyenne (de -2 à 2) à partir de laquelle un groupe de questions de contexte lève un avertissement. */
  contextFlag: 1,
} as const

/** Les deux critères fondamentaux de Hock (I.II) : promptitude de la réaction, persistance de l'impression. */
const AXIS_SIGN: Record<Temperament, { promptitude: 1 | -1; persistance: 1 | -1 }> = {
  C: { promptitude: 1, persistance: 1 },
  S: { promptitude: 1, persistance: -1 },
  M: { promptitude: -1, persistance: 1 },
  P: { promptitude: -1, persistance: -1 },
}

/** Paires opposées sur les deux critères à la fois. */
const OPPOSITE: Record<Temperament, Temperament> = { C: 'P', P: 'C', S: 'M', M: 'S' }

const round1 = (x: number) => Math.round(x * 10) / 10

function isNumber(a: unknown): a is number {
  return typeof a === 'number' && Number.isFinite(a)
}

export function score(bank: QuestionBank, answers: Answers): Result {
  const raw: Record<Temperament, number> = { C: 0, S: 0, M: 0, P: 0 }
  const min: Record<Temperament, number> = { C: 0, S: 0, M: 0, P: 0 }
  const max: Record<Temperament, number> = { C: 0, S: 0, M: 0, P: 0 }

  let scorable = 0
  let answered = 0
  const likertValues: number[] = []

  for (const item of bank.items) {
    if (item.type === 'context') continue
    scorable++
    const a = answers[item.id]
    if (a === undefined || a === NSP) continue

    if (item.type === 'likert') {
      if (!isNumber(a) || a < -2 || a > 2) continue
      answered++
      likertValues.push(a)
      for (const t of TEMPERAMENTS) {
        const w = item.weights[t]
        raw[t] += a * w
        min[t] -= 2 * Math.abs(w)
        max[t] += 2 * Math.abs(w)
      }
    } else {
      const opt = item.options.find((o) => o.id === a)
      if (!opt) continue
      answered++
      raw[opt.temperament] += THRESHOLDS.situationWeight
      for (const t of TEMPERAMENTS) max[t] += THRESHOLDS.situationWeight
    }
  }

  const scores = {} as Record<Temperament, number>
  for (const t of TEMPERAMENTS) {
    const range = max[t] - min[t]
    scores[t] = range > 0 ? round1((100 * (raw[t] - min[t])) / range) : 50
  }

  // Classement stable : à égalité stricte, l'ordre conventionnel C, S, M, P est conservé.
  const ranking = [...TEMPERAMENTS].sort((x, y) => scores[y] - scores[x])
  const [t1, t2, t3, t4] = ranking
  const s1 = scores[t1]
  const s2 = scores[t2]
  const s3 = scores[t3]
  const s4 = scores[t4]

  // Critères fondamentaux, dérivés des quatre indices.
  const axes: Axes = {
    promptitude: round1((scores.C + scores.S - scores.M - scores.P) / 4 + 50),
    persistance: round1((scores.C + scores.M - scores.S - scores.P) / 4 + 50),
  }
  const axisMargin = 3
  let axesTemperament: Temperament | null = null
  if (Math.abs(axes.promptitude - 50) >= axisMargin && Math.abs(axes.persistance - 50) >= axisMargin) {
    axesTemperament =
      TEMPERAMENTS.find(
        (t) =>
          AXIS_SIGN[t].promptitude === Math.sign(axes.promptitude - 50) &&
          AXIS_SIGN[t].persistance === Math.sign(axes.persistance - 50),
      ) ?? null
  }

  // Cohérence : paires de contrôle.
  const contradictions: { a: string; b: string }[] = []
  let evaluated = 0
  for (const p of bank.pairs) {
    const a = answers[p.a]
    const b = answers[p.b]
    if (!isNumber(a) || !isNumber(b)) continue
    evaluated++
    const bad = p.relation === 'meme' ? Math.abs(a - b) >= 3 : a + b >= 3
    if (bad) contradictions.push({ a: p.a, b: p.b })
  }
  let coherenceLevel: CoherenceLevel = 'non_evaluable'
  let coherenceRatio: number | null = null
  if (evaluated >= THRESHOLDS.minPairs) {
    coherenceRatio = round1((1 - contradictions.length / evaluated) * 100) / 100
    coherenceLevel =
      coherenceRatio >= THRESHOLDS.goodCoherence
        ? 'bonne'
        : coherenceRatio >= THRESHOLDS.minCoherence
          ? 'acceptable'
          : 'insuffisante'
  }

  // Réponses uniformes.
  let uniform = false
  if (likertValues.length >= 20) {
    const counts = new Map<number, number>()
    for (const v of likertValues) counts.set(v, (counts.get(v) ?? 0) + 1)
    uniform = Math.max(...counts.values()) / likertValues.length > THRESHOLDS.maxUniform
  }

  const coverageRatio = scorable > 0 ? answered / scorable : 0

  const reasons: Reason[] = []
  if (coverageRatio < THRESHOLDS.minCoverage) reasons.push('reponses_insuffisantes')
  if (uniform) reasons.push('reponses_uniformes')
  if (coherenceLevel === 'insuffisante') reasons.push('incoherence')
  if (s1 - s4 < THRESHOLDS.flatSpread) reasons.push('profil_plat')
  else if (s1 - s3 < THRESHOLDS.tie) reasons.push('trois_proches')

  let status: Status = 'determine'
  let dominant: Temperament | null = t1
  let secondary: Temperament | null = null
  let secondaryLevel: SecondaryLevel = 'aucune'
  let tertiary: Temperament | null = null
  let balanced = false
  let clarity: Clarity | null = null

  if (reasons.length > 0) {
    status = 'indetermine'
    dominant = null
  } else {
    const lead = s1 - s2
    if (lead < THRESHOLDS.tie) {
      // Deux tempéraments équivalents : l'ordre n'est pas établi.
      status = 'mixte'
      balanced = true
      secondary = t2
      secondaryLevel = 'importante'
      clarity = 'faible'
    } else {
      const detached = s2 - s3
      if (s2 >= THRESHOLDS.strongComponent && lead < THRESHOLDS.clearLead) {
        secondary = t2
        secondaryLevel = 'importante'
      } else if (
        (s2 >= THRESHOLDS.component && detached >= THRESHOLDS.detached) ||
        (s2 >= THRESHOLDS.relativeFloor && lead < THRESHOLDS.relativeLead && detached >= THRESHOLDS.detached)
      ) {
        secondary = t2
        secondaryLevel = 'secondaire'
      }
      status = secondary ? 'mixte' : 'determine'
      clarity = lead >= THRESHOLDS.clearLead ? 'nette' : 'moyenne'
    }
    if (secondary && s3 >= THRESHOLDS.component) tertiary = t3
  }

  // Dominante seule, mais tempérament opposé non effacé : composante possible que la somme des traits annule.
  let opposedTrace: Temperament | null = null
  if (status === 'determine' && dominant) {
    const opp = OPPOSITE[dominant]
    const others = TEMPERAMENTS.filter((t) => t !== dominant && t !== opp)
    const mean = (scores[others[0]] + scores[others[1]]) / 2
    if (scores[opp] >= mean - THRESHOLDS.opposedGap) opposedTrace = opp
  }

  const ctx = (kind: string): number | null => {
    const vals = bank.items
      .filter((i) => i.type === 'context' && i.kind === kind)
      .map((i) => answers[i.id])
      .filter(isNumber)
    return vals.length ? vals.reduce((x, y) => x + y, 0) / vals.length : null
  }
  const acquis = ctx('acquis')
  const etat = ctx('etat')
  const connaissance = ctx('connaissance')
  const habituel = ctx('habituel')

  return {
    version: bank.version,
    scores,
    ranking,
    status,
    reasons,
    dominant,
    secondary,
    secondaryLevel,
    tertiary,
    balanced,
    clarity,
    axes,
    axesTemperament,
    axesAgree: dominant && axesTemperament ? dominant === axesTemperament || (balanced && secondary === axesTemperament) : null,
    coverage: { answered, scorable, ratio: Math.round(coverageRatio * 100) / 100 },
    coherence: { level: coherenceLevel, ratio: coherenceRatio, evaluated, contradictions },
    opposedTrace,
    flags: {
      atypicalPair: !!dominant && !!secondary && OPPOSITE[dominant] === secondary,
      acquiredCharacter: acquis !== null && acquis >= THRESHOLDS.contextFlag,
      transientState: etat !== null && etat >= THRESHOLDS.contextFlag,
      lowSelfKnowledge: connaissance !== null && connaissance >= THRESHOLDS.contextFlag,
      notHabitual: habituel !== null && habituel <= -THRESHOLDS.contextFlag,
    },
  }
}
