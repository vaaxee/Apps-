import { useEffect, useMemo, useState } from 'react'
import { texts } from '../data'
import { DEFAUTS, DEFAUTS_PAR_ID, suggestions, type Defaut } from '../data/defauts'
import type { Temperament } from '../engine/types'
import {
  cleJour,
  commencer,
  decaler,
  jourPrecedent,
  noter,
  semaines,
  tendance,
  terminer,
  total,
  valider,
  type Carnet,
  type Combat,
  type Tendance,
} from '../examen/journal'
import { KEY_EXAMEN, loadKey, saveKey } from '../storage'

interface Props {
  dominant: Temperament | null
  secondary: Temperament | null
  preselect: string | null
}

const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']

function dateCourte(cle: string): string {
  const [a, m, j] = cle.split('-').map(Number)
  const d = new Date(a, m - 1, j)
  return `${JOURS[d.getDay()]} ${j}/${String(m).padStart(2, '0')}`
}

const TENDANCE: Record<Exclude<Tendance, null>, string> = {
  baisse: 'moins de chutes notées',
  stable: 'autant de chutes notées',
  hausse: 'plus de chutes notées',
}

function DefautButton({ d, on, onPick }: { d: Defaut; on: boolean; onPick: (id: string) => void }) {
  return (
    <button type="button" className={on ? 'pick on' : 'pick'} aria-pressed={on} onClick={() => onPick(d.id)}>
      <strong>{d.nom}</strong>
      <span>Vertu à acquérir : {d.vertu.toLowerCase()}</span>
    </button>
  )
}

function Choix({
  dominant,
  secondary,
  initial,
  onStart,
  onCancel,
}: {
  dominant: Temperament | null
  secondary: Temperament | null
  initial: string | null
  onStart: (defautId: string, partieId: string, resolution: string, moyens: string[]) => void
  onCancel: (() => void) | null
}) {
  const sugg = useMemo(() => suggestions(dominant, secondary), [dominant, secondary])
  const [defautId, setDefautId] = useState<string | null>(initial)
  const [showAll, setShowAll] = useState(initial !== null && !sugg.some((d) => d.id === initial))
  const d = defautId ? DEFAUTS_PAR_ID[defautId] : null
  const [partieId, setPartieId] = useState<string | null>(null)
  const [resolution, setResolution] = useState('')
  const [moyens, setMoyens] = useState<string[]>([])

  const choisirPartie = (p: { id: string; label: string }) => {
    setPartieId(p.id)
    setResolution(`Je veillerai sur ce point : ${p.label.charAt(0).toLowerCase()}${p.label.slice(1)}.`)
  }

  const pick = (id: string) => {
    setDefautId(id)
    setPartieId(null)
    setMoyens([])
    requestAnimationFrame(() => document.getElementById('detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const groupes: { titre: string; liste: Defaut[] }[] = [
    { titre: `Pentes que Hock signale chez le ${texts.C.adjective}`, liste: DEFAUTS.filter((x) => x.temperaments[0] === 'C') },
    { titre: `… chez le ${texts.S.adjective}`, liste: DEFAUTS.filter((x) => x.temperaments[0] === 'S') },
    { titre: `… chez le ${texts.M.adjective}`, liste: DEFAUTS.filter((x) => x.temperaments[0] === 'M') },
    { titre: `… chez le ${texts.P.adjective}`, liste: DEFAUTS.filter((x) => x.temperaments[0] === 'P') },
    { titre: 'Défauts communs à tous', liste: DEFAUTS.filter((x) => x.temperaments.length === 0) },
  ]

  return (
    <>
      <section>
        <h2>1. Choisir un seul défaut</h2>
        {sugg.length > 0 ? (
          <>
            <p>
              Selon votre résultat, voici les pentes que Hock décrit pour votre tempérament. Ce ne sont pas des fautes qu'on vous attribue : un
              tempérament incline, il ne fait pas pécher. Vous seul pouvez dire laquelle vous reconnaissez, ou si une autre vous gêne davantage.
            </p>
            <div className="picks">
              {sugg.map((x) => (
                <DefautButton key={x.id} d={x} on={x.id === defautId} onPick={pick} />
              ))}
            </div>
          </>
        ) : (
          <p>
            Choisissez le défaut qui vous fait tomber le plus souvent, ou celui qui entraîne les autres. Si vous avez fait l'examen des
            tempéraments, des suggestions apparaissent ici ; la page <a href="#/passion">Passion dominante</a> peut aussi vous aider à choisir.
          </p>
        )}
        <p>
          <button type="button" className="link" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Masquer la liste complète' : `Voir la liste complète (${DEFAUTS.length} défauts)`}
          </button>
        </p>
        {showAll &&
          groupes.map((g) => (
            <div key={g.titre}>
              <h3>{g.titre}</h3>
              <div className="picks">
                {g.liste.map((x) => (
                  <DefautButton key={x.id} d={x} on={x.id === defautId} onPick={pick} />
                ))}
              </div>
            </div>
          ))}
      </section>

      {d && (
        <section id="detail">
          <h2>2. {d.nom} : en prendre une seule partie</h2>
          <p>{d.resume}</p>
          <p>
            <strong>Vertu à acquérir :</strong> {d.vertu}.
          </p>
          <p>
            On n'attaque pas un vice tout entier : on le divise, et l'on combat une manifestation précise, puis la suivante (La Palma, ch.
            XI-XIII). Commencez par celle qui revient le plus souvent ou qui fait le plus de mal.
          </p>
          <fieldset className="q">
            <legend>Le point à surveiller</legend>
            <div className="options">
              {d.parties.map((p) => (
                <label key={p.id} className={partieId === p.id ? 'on' : undefined}>
                  <input type="radio" name="partie" value={p.id} checked={partieId === p.id} onChange={() => choisirPartie(p)} />
                  {p.label}
                </label>
              ))}
            </div>
          </fieldset>

          {partieId && (
            <>
              <h2>3. La résolution du matin</h2>
              <label className="field">
                <span>Votre résolution, en une phrase (modifiable)</span>
                <textarea rows={2} value={resolution} onChange={(e) => setResolution(e.target.value)} />
              </label>
              <fieldset className="q">
                <legend>Un ou deux moyens positifs (facultatif)</legend>
                <div className="options">
                  {d.moyens.map((m) => {
                    const on = moyens.includes(m)
                    return (
                      <label key={m} className={on ? 'on' : undefined}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => setMoyens((ms) => (on ? ms.filter((x) => x !== m) : [...ms, m]))}
                        />
                        {m}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
              <div className="actions">
                <button type="button" className="primary" disabled={!resolution.trim()} onClick={() => onStart(d.id, partieId, resolution.trim(), moyens)}>
                  Commencer l'examen particulier
                </button>
                {onCancel && (
                  <button type="button" className="secondary" onClick={onCancel}>
                    Annuler
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      )}
      {(!d || !partieId) && onCancel && (
        <div className="actions">
          <button type="button" className="secondary" onClick={onCancel}>
            Revenir au carnet en cours
          </button>
        </div>
      )}
    </>
  )
}

function Compteur({ label, aide, value, onChange }: { label: string; aide: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <div className="counter">
      <div className="counter-head">
        <strong>{label}</strong>
        <span>{aide}</span>
      </div>
      <div className="counter-row">
        <button type="button" className="secondary" aria-label={`${label} : une chute de moins`} disabled={!value} onClick={() => onChange((value ?? 0) - 1)}>
          −
        </button>
        <output aria-live="polite" aria-label={`${label} : chutes notées`}>
          {value === null ? '—' : value}
        </output>
        <button type="button" className="secondary" aria-label={`${label} : une chute de plus`} onClick={() => onChange((value ?? 0) + 1)}>
          +
        </button>
        {value === null ? (
          <button type="button" className="link" onClick={() => onChange(0)}>
            aucune chute
          </button>
        ) : (
          <button type="button" className="link" onClick={() => onChange(null)}>
            effacer
          </button>
        )}
      </div>
    </div>
  )
}

function Carnet_({ c, aujourdhui, onChange }: { c: Combat; aujourdhui: string; onChange: (c: Combat) => void }) {
  const d = DEFAUTS_PAR_ID[c.defautId]
  const partie = d?.parties.find((p) => p.id === c.partieId)
  const [cle, setCle] = useState(aujourdhui)
  const jour = c.jours[cle] ?? { midi: null, soir: null }
  const prec = jourPrecedent(c, cle)
  const t = tendance(prec ? total(c.jours[prec]) : null, total(jour))
  const sem = semaines(c, aujourdhui)
  const derniers = Array.from({ length: 14 }, (_, i) => decaler(aujourdhui, -i)).filter((k) => k >= c.debut)
  const max = Math.max(1, ...derniers.map((k) => total(c.jours[k]) ?? 0))
  const choixJours = Array.from({ length: 7 }, (_, i) => decaler(aujourdhui, -i)).filter((k) => k >= c.debut)

  if (!d) return <p>Ce défaut n'existe plus dans la liste ; terminez ce carnet pour en commencer un autre.</p>

  return (
    <>
      <section className="card">
        <p className="rubric">Combat en cours depuis le {dateCourte(c.debut)}</p>
        <h2 className="flush">{d.nom}</h2>
        {partie && (
          <p>
            <strong>Point surveillé :</strong> {partie.label}.
          </p>
        )}
        <p>
          <strong>Résolution :</strong> {c.resolution}
        </p>
        {c.moyens.length > 0 && (
          <>
            <p>
              <strong>Moyens :</strong>
            </p>
            <ul>
              {c.moyens.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section>
        <h2>Les deux comptes</h2>
        <p>
          À midi, demandez la grâce de vous souvenir, puis comptez les fois où vous êtes tombé sur ce point depuis le lever. Le soir, faites de
          même pour l'après-midi (Exercices, n° 25-26). À chaque chute, un simple regret intérieur suffit : saint Ignace conseille de porter la
          main à la poitrine, discrètement (n° 27).
        </p>
        <div className="days" role="group" aria-label="Jour à noter">
          {choixJours.map((k) => (
            <button key={k} type="button" className={k === cle ? 'day on' : 'day'} aria-pressed={k === cle} onClick={() => setCle(k)}>
              {k === aujourdhui ? "Aujourd'hui" : k === decaler(aujourdhui, -1) ? 'Hier' : dateCourte(k)}
            </button>
          ))}
        </div>
        <Compteur label="Midi" aide="la matinée" value={jour.midi} onChange={(v) => onChange(noter(c, cle, 'midi', v))} />
        <Compteur label="Soir" aide="l'après-midi et la soirée" value={jour.soir} onChange={(v) => onChange(noter(c, cle, 'soir', v))} />
        {t && prec && (
          <p className="note">
            Par rapport au {dateCourte(prec)} ({total(c.jours[prec])}) : {TENDANCE[t]} ({total(jour)}).
          </p>
        )}
      </section>

      {derniers.some((k) => total(c.jours[k]) !== null) && (
        <section>
          <h2>Jour après jour</h2>
          <table className="log">
            <thead>
              <tr>
                <th scope="col">Jour</th>
                <th scope="col">Midi</th>
                <th scope="col">Soir</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {derniers.map((k) => {
                const j = c.jours[k]
                const tt = total(j)
                return (
                  <tr key={k}>
                    <th scope="row">{dateCourte(k)}</th>
                    <td>{j?.midi ?? '—'}</td>
                    <td>{j?.soir ?? '—'}</td>
                    <td>
                      <span className="mini" aria-hidden="true" style={{ width: `${tt === null ? 0 : Math.max(4, (tt / max) * 100)}%` }} />
                      {tt ?? '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      )}

      {sem.length > 1 && (
        <section>
          <h2>Semaine après semaine</h2>
          <table className="log">
            <thead>
              <tr>
                <th scope="col">Semaine</th>
                <th scope="col">Jours notés</th>
                <th scope="col">Total</th>
                <th scope="col">Par jour</th>
              </tr>
            </thead>
            <tbody>
              {sem.map((s, i) => {
                const tw = i > 0 ? tendance(sem[i - 1].moyenne, s.moyenne) : null
                return (
                  <tr key={s.index}>
                    <th scope="row">
                      {s.index} <span className="note">({dateCourte(s.du)})</span>
                    </th>
                    <td>{s.joursNotes}/7</td>
                    <td>{s.total}</td>
                    <td>
                      {s.moyenne === null ? '—' : s.moyenne.toFixed(1)}
                      {tw && <span className="note"> · {tw === 'baisse' ? 'en baisse' : tw === 'hausse' ? 'en hausse' : 'stable'}</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="note">La moyenne par jour noté permet de comparer une semaine incomplète à une semaine pleine.</p>
        </section>
      )}

      <section>
        <h2>Pour la revue du soir</h2>
        <p>
          Ces questions passent en revue tout le défaut, au-delà du seul point compté. Ne les parcourez pas toutes chaque soir : arrêtez-vous à
          celles qui vous parlent.
        </p>
        <ol>
          {d.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
        <p className="note">Sources : {d.sources}</p>
      </section>

      <section>
        <h2>Garde-fous</h2>
        <ul>
          <li>
            Il est fréquent que le nombre monte les premiers jours : on remarque mieux ce qu'on ne voyait pas. Ce n'est pas un recul.
          </li>
          <li>
            Ces chiffres servent à voir, non à se juger. Une chute comptée n'est pas forcément un péché, et le compte ne remplace ni la
            confession ni le conseil d'un prêtre.
          </li>
          <li>
            Si l'examen vous angoisse, ou si vous revenez sans fin sur les mêmes doutes, abrégez-le et parlez-en à votre confesseur : pour une
            conscience scrupuleuse, la minutie est un piège (Scaramelli ; Faber, ch. XVII).
          </li>
          <li>
            Quand le point est vaincu, ou après quelques semaines, passez au point suivant du même défaut, puis à un autre défaut (Rodriguez, Ire
            p., tr. VII).
          </li>
        </ul>
      </section>
    </>
  )
}

export default function ExamenParticulier({ dominant, secondary, preselect }: Props) {
  const [carnet, setCarnet] = useState<Carnet>(() => valider(loadKey(KEY_EXAMEN)))
  const [choisir, setChoisir] = useState<{ defaut: string | null } | null>(
    preselect ? { defaut: preselect } : null,
  )
  const [aujourdhui] = useState(() => cleJour(new Date()))

  useEffect(() => saveKey(KEY_EXAMEN, carnet), [carnet])

  const enChoix = choisir !== null || carnet.actuel === null
  const archives = carnet.archives

  return (
    <article>
      <p className="rubric">Après l'examen des tempéraments</p>
      <h1 tabIndex={-1}>L'examen particulier</h1>
      <p className="lede">
        Un seul défaut, une seule de ses manifestations, deux comptes par jour. C'est la méthode que saint Ignace propose à tous, et que les
        maîtres spirituels ont recommandée aux fidèles comme le moyen le plus sûr de se corriger.
      </p>

      {enChoix ? (
        <Choix
          key={choisir?.defaut ?? ''}
          dominant={dominant}
          secondary={secondary}
          initial={choisir?.defaut ?? null}
          onCancel={carnet.actuel ? () => setChoisir(null) : null}
          onStart={(defautId, partieId, resolution, moyens) => {
            setCarnet((c) => commencer(c, defautId, partieId, resolution, moyens, aujourdhui))
            setChoisir(null)
            window.scrollTo(0, 0)
          }}
        />
      ) : (
        carnet.actuel && (
          <>
            <Carnet_ c={carnet.actuel} aujourdhui={aujourdhui} onChange={(c) => setCarnet((k) => ({ ...k, actuel: c }))} />
            <div className="actions no-print">
              <button type="button" className="secondary" onClick={() => setChoisir({ defaut: carnet.actuel!.defautId })}>
                Passer à un autre point de ce défaut
              </button>
              <button type="button" className="secondary" onClick={() => setChoisir({ defaut: null })}>
                Changer de défaut
              </button>
              <button
                type="button"
                className="link"
                onClick={() => {
                  if (window.confirm('Terminer ce combat ? Il sera rangé dans vos archives.')) setCarnet((c) => terminer(c, aujourdhui))
                }}
              >
                Terminer ce combat
              </button>
            </div>
          </>
        )
      )}

      {archives.length > 0 && (
        <section className="small">
          <h2>Combats précédents</h2>
          <ul>
            {archives.map((a) => {
              const d = DEFAUTS_PAR_ID[a.defautId]
              const p = d?.parties.find((x) => x.id === a.partieId)
              const s = semaines(a, aujourdhui)
              const first = s.find((x) => x.moyenne !== null)?.moyenne ?? null
              const last = [...s].reverse().find((x) => x.moyenne !== null)?.moyenne ?? null
              return (
                <li key={`${a.debut}-${a.defautId}-${a.partieId}`}>
                  {d?.nom ?? a.defautId}
                  {p ? ` — ${p.label.toLowerCase()}` : ''} : du {dateCourte(a.debut)} au {a.fin ? dateCourte(a.fin) : '…'}
                  {first !== null && last !== null && s.length > 1
                    ? ` ; de ${first.toFixed(1)} à ${last.toFixed(1)} chutes par jour noté`
                    : ''}
                </li>
              )
            })}
          </ul>
          <p>
            <button
              type="button"
              className="link"
              onClick={() => {
                if (window.confirm('Effacer définitivement tous vos carnets (en cours et archives) ?')) {
                  setCarnet({ version: 1, actuel: null, archives: [] })
                  setChoisir(null)
                }
              }}
            >
              Tout effacer
            </button>
          </p>
        </section>
      )}

      <section className="small">
        <h2>Sources</h2>
        <p>
          Méthode : saint Ignace, <em>Exercices spirituels</em>, n° 24-31 ; Luis de La Palma, <em>Traité de l'examen particulier</em>, ch.
          XI-XIII (division du vice) ; Rodriguez, <em>Pratique de la perfection chrétienne</em>, Ire p., tr. VII ; Beaudenom,{' '}
          <em>Pratique progressive de la confession</em>, sujets d'examen particulier (moyens positifs) ; <em>Manuel du chrétien</em> (1793),
          remèdes généraux. Questions : d'après Tronson, <em>Examens particuliers</em>, t. II ; Louis de Grenade, <em>Guide des pécheurs</em>, l.
          II ; le <em>Manuel du chrétien</em> ; saint François de Sales. Questions et moyens sont rédigés pour ce site : ce sont des résumés, non
          des citations. Liens vers ces livres dans la page <a href="#/methode">Méthode</a>.
        </p>
        <p>Votre carnet reste dans ce navigateur. Rien n'est envoyé.</p>
      </section>
    </article>
  )
}
