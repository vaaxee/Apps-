/**
 * Carnet de l'examen particulier, à la manière de saint Ignace (Exercices, n° 24-31).
 *
 * - Le matin, on prend la résolution.
 * - On fait deux comptes : à midi, pour la matinée ; le soir, pour l'après-midi.
 * - On compare chaque jour au précédent, puis chaque semaine à la précédente.
 *
 * Module pur : ni React ni DOM. La persistance est dans storage.ts.
 */

export interface Jour {
  midi: number | null
  soir: number | null
}

export interface Combat {
  defautId: string
  partieId: string
  resolution: string
  moyens: string[]
  debut: string // AAAA-MM-JJ
  fin?: string
  jours: Record<string, Jour>
}

export interface Carnet {
  version: 1
  actuel: Combat | null
  archives: Combat[]
}

export const CARNET_VIDE: Carnet = { version: 1, actuel: null, archives: [] }

/** Date locale au format AAAA-MM-JJ (pas d'UTC : le « jour » est celui de la personne). */
export function cleJour(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const j = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${j}`
}

export function decaler(cle: string, n: number): string {
  const [a, m, j] = cle.split('-').map(Number)
  return cleJour(new Date(a, m - 1, j + n))
}

/** Nombre de jours entre deux clés (b - a). */
export function ecart(a: string, b: string): number {
  const [a1, m1, j1] = a.split('-').map(Number)
  const [a2, m2, j2] = b.split('-').map(Number)
  return Math.round((Date.UTC(a2, m2 - 1, j2) - Date.UTC(a1, m1 - 1, j1)) / 86400000)
}

/** Total d'un jour, ou null si aucun compte n'a été noté. */
export function total(j: Jour | undefined): number | null {
  if (!j || (j.midi === null && j.soir === null)) return null
  return (j.midi ?? 0) + (j.soir ?? 0)
}

export function noter(c: Combat, cle: string, moment: 'midi' | 'soir', valeur: number | null): Combat {
  const v = valeur === null ? null : Math.max(0, Math.min(99, Math.round(valeur)))
  const j = c.jours[cle] ?? { midi: null, soir: null }
  return { ...c, jours: { ...c.jours, [cle]: { ...j, [moment]: v } } }
}

export interface Semaine {
  index: number // 1 = première semaine du combat
  du: string
  au: string
  total: number
  joursNotes: number
  moyenne: number | null
}

/**
 * Semaines de sept jours comptées depuis le début du combat, jusqu'à `aujourdhui` inclus.
 * La moyenne par jour noté permet de comparer des semaines incomplètes.
 */
export function semaines(c: Combat, aujourdhui: string): Semaine[] {
  const fin = c.fin ?? aujourdhui
  const n = Math.max(0, ecart(c.debut, fin))
  const out: Semaine[] = []
  for (let w = 0; w * 7 <= n; w++) {
    const du = decaler(c.debut, w * 7)
    let totalS = 0
    let notes = 0
    for (let k = 0; k < 7 && w * 7 + k <= n; k++) {
      const t = total(c.jours[decaler(du, k)])
      if (t !== null) {
        totalS += t
        notes++
      }
    }
    out.push({ index: w + 1, du, au: decaler(du, 6), total: totalS, joursNotes: notes, moyenne: notes ? totalS / notes : null })
  }
  return out
}

export type Tendance = 'baisse' | 'stable' | 'hausse' | null

/** Compare deux valeurs : moins de chutes = « baisse », ce qui est le progrès recherché. */
export function tendance(avant: number | null, apres: number | null): Tendance {
  if (avant === null || apres === null) return null
  if (apres < avant) return 'baisse'
  if (apres > avant) return 'hausse'
  return 'stable'
}

/** Dernier jour noté strictement avant `cle`, pour la comparaison d'un jour au précédent. */
export function jourPrecedent(c: Combat, cle: string): string | null {
  const cles = Object.keys(c.jours)
    .filter((k) => k < cle && total(c.jours[k]) !== null)
    .sort()
  return cles.length ? cles[cles.length - 1] : null
}

export function commencer(
  carnet: Carnet,
  defautId: string,
  partieId: string,
  resolution: string,
  moyens: string[],
  aujourdhui: string,
): Carnet {
  const archives = carnet.actuel ? [{ ...carnet.actuel, fin: aujourdhui }, ...carnet.archives] : carnet.archives
  return { version: 1, actuel: { defautId, partieId, resolution, moyens, debut: aujourdhui, jours: {} }, archives }
}

export function terminer(carnet: Carnet, aujourdhui: string): Carnet {
  if (!carnet.actuel) return carnet
  return { version: 1, actuel: null, archives: [{ ...carnet.actuel, fin: aujourdhui }, ...carnet.archives] }
}

/** Vérifie la forme d'un carnet relu du stockage ; renvoie un carnet vide s'il est illisible. */
export function valider(x: unknown): Carnet {
  if (!x || typeof x !== 'object') return CARNET_VIDE
  const c = x as Carnet
  if (c.version !== 1 || !Array.isArray(c.archives)) return CARNET_VIDE
  const ok = (k: Combat | null) =>
    k === null || (typeof k === 'object' && typeof k.defautId === 'string' && typeof k.debut === 'string' && typeof k.jours === 'object')
  if (!ok(c.actuel) || !c.archives.every(ok)) return CARNET_VIDE
  return c
}
