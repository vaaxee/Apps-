// Diagnostic : indices obtenus par des répondants types. Lancer : npx vitest run scripts/profiles.test.ts
import fs from 'node:fs'
import { it } from 'vitest'
import bankJson from '../src/data/questions.json'
import { score } from '../src/engine/score'
import { TEMPERAMENTS, type Answers, type QuestionBank, type Temperament } from '../src/engine/types'

const bank = bankJson as unknown as QuestionBank
type Mix = Partial<Record<Temperament, number>>

function persona(mix: Mix): Answers {
  const a: Answers = {}
  for (const item of bank.items) {
    if (item.type === 'likert') {
      let v = 0
      for (const t of TEMPERAMENTS) v += (mix[t] ?? 0) * item.weights[t]
      a[item.id] = Math.max(-2, Math.min(2, Math.round(v)))
    } else if (item.type === 'situation') {
      const best = [...TEMPERAMENTS].sort((x, y) => (mix[y] ?? 0) - (mix[x] ?? 0))[0]
      a[item.id] = item.options.find((o) => o.temperament === best)!.id
    }
  }
  return a
}

it('profils types', () => {
  const out: string[] = []
  const mixes: Mix[] = [
    { C: 1 }, { S: 1 }, { M: 1 }, { P: 1 },
    { C: 0.9, S: 0.45 }, { S: 0.9, C: 0.45 }, { C: 0.9, M: 0.45 }, { M: 0.9, C: 0.45 },
    { M: 0.9, S: 0.45 }, { S: 0.9, M: 0.45 }, { M: 0.9, P: 0.45 }, { P: 0.9, M: 0.45 },
    { S: 0.9, P: 0.45 }, { P: 0.9, S: 0.45 }, { C: 0.9, P: 0.45 }, { P: 0.9, C: 0.45 },
    { C: 0.7, M: 0.7 }, { S: 0.6, P: 0.6 }, { C: 0.5, S: 0.5, M: 0.5 },
  ]
  for (const m of mixes) {
    const r = score(bank, persona(m))
    out.push([JSON.stringify(m), JSON.stringify(r.scores), r.status, r.dominant, r.secondary, r.secondaryLevel, r.clarity, JSON.stringify(r.axes), r.reasons.join('+')].join(' | '))
  }
  const L = bank.items.filter((i) => i.type === 'likert')
  out.push('corrélations des poids')
  for (const a of TEMPERAMENTS) {
    out.push(a + ' ' + TEMPERAMENTS.map((b) => {
      let s = 0, na = 0, nb = 0
      for (const i of L) if (i.type === 'likert') { s += i.weights[a] * i.weights[b]; na += i.weights[a] ** 2; nb += i.weights[b] ** 2 }
      return (s / Math.sqrt(na * nb)).toFixed(2)
    }).join(' '))
  }
  fs.mkdirSync('node_modules/.tmp', { recursive: true })
  fs.writeFileSync('node_modules/.tmp/profiles.txt', out.join('\n') + '\n')
})
