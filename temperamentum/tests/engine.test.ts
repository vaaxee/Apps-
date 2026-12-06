import { describe, expect, it } from 'vitest'
import bankJson from '../src/data/questions.json'
import { score, THRESHOLDS } from '../src/engine/score'
import { NSP, TEMPERAMENTS, type Answers, type QuestionBank, type Temperament } from '../src/engine/types'

const bank = bankJson as unknown as QuestionBank

/** Répondant idéal : accord proportionnel au poids du (ou des) tempérament(s) visé(s). */
function persona(mix: Partial<Record<Temperament, number>>, noise = 0): Answers {
  const a: Answers = {}
  let k = 0
  for (const item of bank.items) {
    if (item.type === 'likert') {
      let v = 0
      for (const t of TEMPERAMENTS) v += (mix[t] ?? 0) * item.weights[t]
      // bruit déterministe
      const n = noise ? (((k++ * 7919) % 5) - 2) * noise : 0
      a[item.id] = Math.max(-2, Math.min(2, Math.round(v + n)))
    } else if (item.type === 'situation') {
      const best = [...TEMPERAMENTS].sort((x, y) => (mix[y] ?? 0) - (mix[x] ?? 0))[0]
      a[item.id] = item.options.find((o) => o.temperament === best)!.id
    }
  }
  return a
}

describe('banque de questions', () => {
  it('a des identifiants uniques et des paires valides', () => {
    const ids = bank.items.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const p of bank.pairs) {
      expect(ids).toContain(p.a)
      expect(ids).toContain(p.b)
    }
  })

  it('documente chaque question (critère, source, justification)', () => {
    for (const i of bank.items) {
      expect(i.criterion.length, i.id).toBeGreaterThan(3)
      expect(i.source.length, i.id).toBeGreaterThan(3)
      expect(i.rationale.length, i.id).toBeGreaterThan(10)
    }
  })

  it('contient entre 80 et 100 questions et couvre les huit domaines', () => {
    expect(bank.items.length).toBeGreaterThanOrEqual(80)
    expect(bank.items.length).toBeLessThanOrEqual(100)
    const domains = new Set(bank.items.filter((i) => i.type !== 'context').map((i) => i.domain))
    expect(domains.size).toBe(8)
  })

  it('donne à chaque tempérament des items directs et des items inversés', () => {
    for (const t of TEMPERAMENTS) {
      const likert = bank.items.filter((i) => i.type === 'likert')
      const pos = likert.filter((i) => i.type === 'likert' && i.weights[t] > 0).length
      const neg = likert.filter((i) => i.type === 'likert' && i.weights[t] < 0).length
      expect(pos, t).toBeGreaterThanOrEqual(15)
      expect(neg, t).toBeGreaterThanOrEqual(15)
    }
  })

  it('propose les quatre tempéraments dans chaque situation, dans un ordre variable', () => {
    const orders = new Set<string>()
    for (const i of bank.items) {
      if (i.type !== 'situation') continue
      expect(new Set(i.options.map((o) => o.temperament)).size).toBe(4)
      orders.add(i.options.map((o) => o.temperament).join(''))
    }
    expect(orders.size).toBeGreaterThanOrEqual(6)
  })
})

describe('moteur de calcul', () => {
  it('est déterministe', () => {
    const a = persona({ C: 1, M: 0.5 }, 0.5)
    expect(score(bank, a)).toEqual(score(bank, a))
  })

  it.each(TEMPERAMENTS)('reconnaît un profil pur %s', (t) => {
    const r = score(bank, persona({ [t]: 1 }))
    expect(r.status).not.toBe('indetermine')
    expect(r.dominant).toBe(t)
    expect(r.scores[t]).toBeGreaterThan(85)
    expect(r.axesTemperament).toBe(t)
    expect(r.axesAgree).toBe(true)
    expect(r.coherence.level).toBe('bonne')
  })

  it.each(TEMPERAMENTS)('ne signale aucune trace du tempérament opposé chez un %s franc, même atténué ou bruité', (t) => {
    for (const [k, noise] of [[1, 0], [0.7, 0], [0.5, 0], [0.8, 0.6]] as const) {
      expect(score(bank, persona({ [t]: k }, noise)).opposedTrace).toBeNull()
    }
  })

  const opposedBlends: [Temperament, Temperament][] = [['M', 'S'], ['S', 'M'], ['C', 'P'], ['P', 'C']]
  it.each(opposedBlends)('signale la trace de %s tempéré par son opposé %s sans le classer', (a, b) => {
    const r = score(bank, persona({ [a]: 0.9, [b]: 0.45 }))
    expect(r.dominant).toBe(a)
    if (r.secondary === null) expect(r.opposedTrace).toBe(b)
    else expect(r.secondary).toBe(b)
  })

  it.each(TEMPERAMENTS)('reste stable pour %s malgré un bruit modéré', (t) => {
    const r = score(bank, persona({ [t]: 0.8 }, 0.6))
    expect(r.dominant).toBe(t)
  })

  const mixes: [Temperament, Temperament][] = [
    ['C', 'S'], ['S', 'C'], ['C', 'M'], ['M', 'C'], ['M', 'P'], ['P', 'M'], ['S', 'P'], ['P', 'S'],
  ]
  it.each(mixes)('reconnaît le mixte %s-%s', (a, b) => {
    const r = score(bank, persona({ [a]: 0.9, [b]: 0.45 }))
    expect(r.status).toBe('mixte')
    expect(r.dominant).toBe(a)
    expect(r.secondary).toBe(b)
  })

  // Deux tempéraments opposés sur les deux critères ne se combinent pas trait pour trait :
  // la composante secondaire se manifeste par domaines (Hock VI, mélancolique-sanguin).
  const opposites: [Temperament, Temperament, string[]][] = [
    ['M', 'S', ['joie', 'relations', 'quotidien']],
    ['S', 'M', ['interieur', 'colere', 'decisions']],
    ['C', 'P', ['quotidien', 'joie', 'relations']],
  ]
  it.each(opposites)('reconnaît le mixte %s-%s lorsqu’il se manifeste par domaines', (a, b, domains) => {
    const main = persona({ [a]: 1 })
    const other = persona({ [b]: 1 })
    const answers: Answers = {}
    for (const i of bank.items) {
      if (i.type === 'context') continue
      answers[i.id] = (domains.includes(i.domain) ? other : main)[i.id]
    }
    const r = score(bank, answers)
    expect(r.status).toBe('mixte')
    expect(r.dominant).toBe(a)
    expect(r.secondary).toBe(b)
    expect(r.flags.atypicalPair).toBe(true)
  })

  it('signale un mixte équilibré sans imposer d’ordre', () => {
    const r = score(bank, persona({ C: 0.7, M: 0.7 }))
    expect(r.status).toBe('mixte')
    expect(r.balanced).toBe(true)
    expect([r.dominant, r.secondary].sort()).toEqual(['C', 'M'])
  })

  it('ne force pas de résultat pour des réponses neutres', () => {
    const a: Answers = {}
    for (const i of bank.items) if (i.type === 'likert') a[i.id] = 0
    const r = score(bank, a)
    expect(r.status).toBe('indetermine')
    expect(r.dominant).toBeNull()
  })

  it('déclare indéterminé un questionnaire rempli uniformément', () => {
    const a: Answers = {}
    for (const i of bank.items) if (i.type === 'likert') a[i.id] = 2
    const r = score(bank, a)
    expect(r.status).toBe('indetermine')
    expect(r.reasons).toContain('reponses_uniformes')
    expect(r.reasons).toContain('incoherence')
  })

  it('déclare indéterminé un questionnaire trop incomplet', () => {
    const full = persona({ S: 1 })
    const a: Answers = {}
    Object.keys(full).slice(0, 30).forEach((k) => (a[k] = full[k]))
    const r = score(bank, a)
    expect(r.status).toBe('indetermine')
    expect(r.reasons).toContain('reponses_insuffisantes')
  })

  it('ne note pas « je ne sais pas » et le compte comme non-réponse', () => {
    const a = persona({ P: 1 })
    const before = score(bank, a)
    const ids = Object.keys(a).slice(0, 10)
    for (const id of ids) a[id] = NSP
    const after = score(bank, a)
    expect(after.coverage.answered).toBe(before.coverage.answered - 10)
    expect(after.dominant).toBe('P')
  })

  it('détecte des réponses contradictoires', () => {
    const a = persona({ C: 1 })
    for (const p of bank.pairs) {
      if (p.relation === 'oppose') {
        a[p.a] = 2
        a[p.b] = 2
      } else {
        a[p.a] = 2
        a[p.b] = -2
      }
    }
    const r = score(bank, a)
    expect(r.coherence.level).toBe('insuffisante')
    expect(r.status).toBe('indetermine')
  })

  it('signale la combinaison de deux tempéraments opposés', () => {
    const r = score(bank, persona({ C: 0.9, P: 0.5 }))
    if (r.secondary === 'P') expect(r.flags.atypicalPair).toBe(true)
    else expect(r.flags.atypicalPair).toBe(false)
  })

  it('lève les avertissements de contexte sans modifier les indices', () => {
    const a = persona({ M: 1 })
    const base = score(bank, a)
    const b = { ...a, m01: 2, m02: 2, m03: 1, m04: 2, m05: 1, m06: 2, m07: -2 }
    const r = score(bank, b)
    expect(r.scores).toEqual(base.scores)
    expect(r.flags).toMatchObject({ acquiredCharacter: true, transientState: true, lowSelfKnowledge: true, notHabitual: true })
  })

  it('borne les indices entre 0 et 100', () => {
    for (const t of TEMPERAMENTS) {
      const r = score(bank, persona({ [t]: 5 }))
      for (const u of TEMPERAMENTS) {
        expect(r.scores[u]).toBeGreaterThanOrEqual(0)
        expect(r.scores[u]).toBeLessThanOrEqual(100)
      }
    }
    expect(THRESHOLDS.tie).toBeLessThan(THRESHOLDS.clearLead)
  })
})
