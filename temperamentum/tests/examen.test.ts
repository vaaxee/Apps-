import { describe, expect, it } from 'vitest'
import { DEFAUTS, suggestions } from '../src/data/defauts'
import { TEMPERAMENTS } from '../src/engine/types'
import { CARNET_VIDE, cleJour, commencer, decaler, ecart, jourPrecedent, noter, semaines, tendance, terminer, total, valider } from '../src/examen/journal'

describe('défauts', () => {
  it('chaque défaut est complet et sourcé', () => {
    const ids = new Set<string>()
    for (const d of DEFAUTS) {
      expect(ids.has(d.id)).toBe(false)
      ids.add(d.id)
      expect(d.parties.length).toBeGreaterThanOrEqual(3)
      expect(new Set(d.parties.map((p) => p.id)).size).toBe(d.parties.length)
      expect(d.questions.length).toBeGreaterThanOrEqual(4)
      expect(d.moyens.length).toBeGreaterThanOrEqual(3)
      expect(d.sources.length).toBeGreaterThan(10)
      for (const t of d.temperaments) expect(TEMPERAMENTS).toContain(t)
    }
  })

  it('une pente rattachée à un tempérament cite Hock', () => {
    for (const d of DEFAUTS) if (d.temperaments.length) expect(d.sources).toMatch(/Hock/)
  })

  it('la liste courte compte au plus six défauts, dominante en tête', () => {
    for (const a of TEMPERAMENTS)
      for (const b of [null, ...TEMPERAMENTS.filter((x) => x !== a)]) {
        const s = suggestions(a, b)
        expect(s.length).toBeGreaterThan(0)
        expect(s.length).toBeLessThanOrEqual(6)
        expect(s[0].temperaments[0]).toBe(a)
        expect(new Set(s).size).toBe(s.length)
      }
    expect(suggestions(null, null)).toEqual([])
  })
})

describe('carnet', () => {
  it('dates locales', () => {
    expect(cleJour(new Date(2026, 0, 5))).toBe('2026-01-05')
    expect(decaler('2026-02-28', 1)).toBe('2026-03-01')
    expect(decaler('2026-03-01', -1)).toBe('2026-02-28')
    expect(ecart('2026-03-28', '2026-04-02')).toBe(5)
  })

  it('note, borne et totalise', () => {
    let c = commencer(CARNET_VIDE, 'colere', 'ton', 'Je veillerai sur le ton.', [], '2026-12-01').actuel!
    expect(total(c.jours['2026-12-01'])).toBeNull()
    c = noter(c, '2026-12-01', 'midi', 3)
    expect(total(c.jours['2026-12-01'])).toBe(3)
    c = noter(c, '2026-12-01', 'soir', -2)
    expect(c.jours['2026-12-01'].soir).toBe(0)
    c = noter(c, '2026-12-01', 'midi', null)
    expect(total(c.jours['2026-12-01'])).toBe(0)
    c = noter(c, '2026-12-01', 'soir', null)
    expect(total(c.jours['2026-12-01'])).toBeNull()
  })

  it('compare au dernier jour noté et par semaine', () => {
    let c = commencer(CARNET_VIDE, 'colere', 'ton', 'r', [], '2026-12-01').actuel!
    c = noter(c, '2026-12-01', 'midi', 4)
    c = noter(c, '2026-12-03', 'midi', 2)
    c = noter(c, '2026-12-09', 'soir', 1)
    expect(jourPrecedent(c, '2026-12-03')).toBe('2026-12-01')
    expect(jourPrecedent(c, '2026-12-01')).toBeNull()
    const s = semaines(c, '2026-12-10')
    expect(s.map((x) => [x.du, x.total, x.joursNotes])).toEqual([
      ['2026-12-01', 6, 2],
      ['2026-12-08', 1, 1],
    ])
    expect(s[0].moyenne).toBe(3)
    expect(tendance(s[0].moyenne, s[1].moyenne)).toBe('baisse')
    expect(tendance(2, 2)).toBe('stable')
    expect(tendance(null, 2)).toBeNull()
  })

  it('archive le combat précédent', () => {
    let k = commencer(CARNET_VIDE, 'colere', 'ton', 'r', [], '2026-12-01')
    k = commencer(k, 'colere', 'paroles', 'r2', [], '2026-12-15')
    expect(k.actuel?.partieId).toBe('paroles')
    expect(k.archives[0]).toMatchObject({ partieId: 'ton', fin: '2026-12-15' })
    k = terminer(k, '2026-12-20')
    expect(k.actuel).toBeNull()
    expect(k.archives).toHaveLength(2)
  })

  it('rejette un stockage illisible', () => {
    expect(valider(null)).toBe(CARNET_VIDE)
    expect(valider({ version: 2 })).toBe(CARNET_VIDE)
    expect(valider({ version: 1, actuel: { defautId: 3 }, archives: [] })).toBe(CARNET_VIDE)
    const ok = commencer(CARNET_VIDE, 'colere', 'ton', 'r', [], '2026-12-01')
    expect(valider(JSON.parse(JSON.stringify(ok)))).toEqual(ok)
  })
})
