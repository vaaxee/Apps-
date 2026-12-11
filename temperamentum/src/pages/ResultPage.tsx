import { useMemo, useState } from 'react'
import { bank, combos, texts } from '../data'
import { score } from '../engine/score'
import { TEMPERAMENTS, type Answers, type Reason, type Result, type Temperament } from '../engine/types'

interface Props {
  answers: Answers
  onRestart: () => void
  onResume: () => void
}

const REASONS: Record<Reason, string> = {
  reponses_insuffisantes: "Trop de questions sont restées sans réponse ou marquées « je ne sais pas » pour que le profil soit établi.",
  reponses_uniformes: 'Presque toutes les réponses sont identiques : le questionnaire ne permet alors de rien distinguer.',
  incoherence: 'Plusieurs réponses se contredisent entre elles (questions reprises sous deux formes).',
  profil_plat: "Les quatre indices sont trop proches : aucun tempérament ne se détache de l'ensemble.",
  trois_proches: 'Trois tempéraments arrivent à des indices voisins : la dominante ne peut être désignée.',
}

function title(r: Result): string {
  if (!r.dominant) return 'Résultat indéterminé'
  const d = texts[r.dominant].name
  if (!r.secondary) return d
  return `${d}-${texts[r.secondary].adjective}`
}

function subtitle(r: Result): string {
  if (!r.dominant) return 'Les réponses ne permettent pas de désigner un tempérament dominant.'
  const d = texts[r.dominant].adjective
  if (r.balanced && r.secondary)
    return `Deux tempéraments de force égale : ${d} et ${texts[r.secondary].adjective} — l'ordre entre eux n'est pas établi`
  if (!r.secondary) return `Dominante ${d === 'bilieux' ? 'bilieuse' : d}${r.clarity === 'nette' ? ' nette' : ''}, sans composante secondaire marquée`
  const fem = (t: Temperament) => (t === 'C' ? 'bilieuse' : t === 'S' ? 'sanguine' : texts[t].adjective)
  const level = r.secondaryLevel === 'importante' ? 'importante' : 'secondaire'
  return `Dominante ${fem(r.dominant)} · Composante ${fem(r.secondary)} ${level}`
}

function Bars({ r }: { r: Result }) {
  return (
    <div className="bars">
      {r.ranking.map((t) => (
        <div className="bar" key={t}>
          <div className="bar-head">
            <span>{texts[t].name}</span>
            <span className="num">{Math.round(r.scores[t])}</span>
          </div>
          <div className="track" role="img" aria-label={`${texts[t].name} : indice ${Math.round(r.scores[t])} sur 100`}>
            <div className={t === r.dominant || (r.balanced && t === r.secondary) ? 'fill main' : 'fill'} style={{ width: `${r.scores[t]}%` }} />
          </div>
        </div>
      ))}
      <p className="note">
        Indices de 0 à 100, relatifs à la grille : 50 correspond à des réponses neutres. Ce ne sont ni des pourcentages de la personnalité,
        ni des probabilités.
      </p>
    </div>
  )
}

function Axis({ label, low, high, value }: { label: string; low: string; high: string; value: number }) {
  return (
    <div className="axis">
      <div className="axis-label">{label}</div>
      <div className="axis-track" role="img" aria-label={`${label} : ${Math.round(value)} sur 100, entre « ${low} » et « ${high} »`}>
        <div className="axis-mid" />
        <div className="axis-dot" style={{ left: `${value}%` }} />
      </div>
      <div className="axis-ends">
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  )
}

function Cautions({ r }: { r: Result }) {
  const notes: string[] = []
  if (r.coherence.level === 'acceptable')
    notes.push(
      `Cohérence des réponses : acceptable. ${r.coherence.contradictions.length} paire(s) de questions sur ${r.coherence.evaluated} ont reçu des réponses qui s'accordent mal ; le résultat reste lisible, avec réserve.`,
    )
  if (r.coherence.level === 'bonne')
    notes.push(`Cohérence des réponses : bonne (${r.coherence.evaluated - r.coherence.contradictions.length} paires de contrôle concordantes sur ${r.coherence.evaluated}).`)
  if (r.coherence.level === 'non_evaluable') notes.push("Cohérence des réponses : non évaluable (trop peu de paires de contrôle renseignées).")
  if (r.axesAgree === false && r.axesTemperament)
    notes.push(
      `Les deux critères fondamentaux pris seuls désigneraient plutôt le tempérament ${texts[r.axesTemperament].adjective}, alors que l'ensemble des traits désigne le ${texts[r.dominant!].adjective}. Hock recommande de se fier d'abord aux critères de réaction : relisez les deux portraits.`,
    )
  if (r.opposedTrace && r.dominant)
    notes.push(
      `Chez un ${texts[r.dominant].adjective} franc, les traits du tempérament opposé — le ${texts[r.opposedTrace].adjective} — sont d'ordinaire presque absents ; ils ne le sont pas dans vos réponses. Deux lectures sont possibles : une composante ${texts[r.opposedTrace].adjective} tempère votre dominante sans apparaître comme telle, parce que deux tempéraments opposés s'atténuent l'un l'autre au lieu de s'additionner (Hock le note du mélancolique-sanguin) ; ou bien l'éducation et l'effort ont corrigé votre pente naturelle. Relisez le portrait du ${texts[r.opposedTrace].adjective} pour en juger.`,
    )
  if (r.flags.atypicalPair)
    notes.push(
      "Les deux tempéraments retenus s'opposent sur les deux critères fondamentaux. Une telle combinaison est rare ; elle peut signaler qu'un caractère acquis recouvre le tempérament natif.",
    )
  if (r.flags.acquiredCharacter)
    notes.push(
      "Vous indiquez avoir beaucoup corrigé vos premières réactions ou vous comporter autrement que votre pente naturelle. Vos réponses peuvent alors décrire votre caractère acquis plus que votre tempérament : Hock cite saint Ignace, bilieux de nature, que l'on prenait pour un flegmatique.",
    )
  if (r.flags.transientState)
    notes.push(
      "Vous signalez une période de fatigue, de tension ou d'épreuve. Hock avertit que la nervosité obscurcit les signes du tempérament : il sera utile de refaire l'examen dans un temps plus calme.",
    )
  if (r.flags.lowSelfKnowledge)
    notes.push("Vous dites vous connaître mal sur ces points. Le résultat gagnera à être confronté à l'avis d'une personne qui vous connaît depuis longtemps.")
  if (r.flags.notHabitual)
    notes.push("Vous indiquez avoir répondu d'après votre humeur présente plutôt que d'après votre manière habituelle : le résultat n'est alors pas fiable. Refaites l'examen en pensant aux années passées.")
  if (r.coverage.ratio < 0.9 && r.coverage.ratio >= 0.7)
    notes.push(`${r.coverage.scorable - r.coverage.answered} questions notées sont restées sans réponse exploitable ; les indices reposent sur les ${r.coverage.answered} autres.`)
  if (!notes.length) return null
  return (
    <section>
      <h2>Fiabilité de cette lecture</h2>
      <ul className="cautions">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  )
}

function Portrait({ t, brief }: { t: Temperament; brief?: boolean }) {
  const x = texts[t]
  return (
    <>
      <p className="lede">{x.summary}</p>
      {!brief &&
        x.portrait.map((p) => (
          <div key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
    </>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

export default function ResultPage({ answers, onRestart, onResume }: Props) {
  const r = useMemo(() => score(bank, answers), [answers])
  const answeredAny = Object.keys(answers).length > 0
  const [date] = useState(() => new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }))

  if (!answeredAny)
    return (
      <article className="prose">
        <h1>Pas encore de résultat</h1>
        <p>Vous n'avez pas encore répondu à l'examen.</p>
        <div className="actions">
          <button className="primary" onClick={onResume}>
            Commencer l'examen
          </button>
        </div>
      </article>
    )

  const d = r.dominant
  const s = r.secondary
  const shown: Temperament[] = d ? (s ? [d, s] : [d]) : []

  return (
    <article className="prose report">
      <p className="rubric">Temperamentum · rapport du {date}</p>
      <h1>{title(r)}</h1>
      <p className="subtitle">{subtitle(r)}</p>

      <section>
        <h2>Répartition indicative</h2>
        <Bars r={r} />
        <div className="axes">
          <Axis label="Promptitude de la réaction" low="lente" high="prompte" value={r.axes.promptitude} />
          <Axis label="Persistance de l'impression" low="passagère" high="durable" value={r.axes.persistance} />
        </div>
      </section>

      {!d && (
        <section>
          <h2>Pourquoi le résultat n'est pas tranché</h2>
          <List items={r.reasons.map((x) => REASONS[x])} />
          <p>
            Plutôt que de forcer une étiquette, l'examen s'arrête ici. Hock note que le tempérament est difficile à reconnaître chez qui se
            connaît encore peu, chez qui traverse un état de grande nervosité, et lorsque deux tempéraments sont à peu près d'égale force.
            Lisez les quatre portraits de la page d'accueil, interrogez un proche, et refaites l'examen plus tard.
          </p>
          <div className="actions no-print">
            <button className="primary" onClick={onResume}>
              Revoir mes réponses
            </button>
          </div>
        </section>
      )}

      {d && (
        <>
          <section>
            <h2>Le portrait</h2>
            <Portrait t={d} />
            {s && (
              <>
                <h3>
                  La composante {texts[s].adjective}
                  {r.balanced ? '' : r.secondaryLevel === 'importante' ? ' (importante)' : ' (secondaire)'}
                </h3>
                <p>{texts[s].summary}</p>
                <p>{combos[d + s]}</p>
                {r.balanced && (
                  <p>
                    Les deux indices étant équivalents, lisez aussi la combinaison dans l'ordre inverse : {combos[s + d]} Hock remarque que,
                    dans ce cas, l'épreuve ou la difficulté finit d'ordinaire par montrer lequel des deux l'emporte.
                  </p>
                )}
                {r.tertiary && (
                  <p>
                    Une tendance {texts[r.tertiary].adjective} apparaît aussi, plus en retrait ({Math.round(r.scores[r.tertiary])}).
                  </p>
                )}
              </>
            )}
          </section>

          <section>
            <h2>Les qualités naturelles</h2>
            <p>
              Ce sont des dispositions heureuses, non encore des vertus : elles viennent du tempérament et demandent à être cultivées et
              rapportées à une fin plus haute.
            </p>
            {shown.map((t) => (
              <div key={t}>
                {shown.length > 1 && <h3>Du côté {texts[t].adjective}</h3>}
                <List items={texts[t].qualities} />
              </div>
            ))}
            <h3>Un trait de tempérament n'est pas une vertu</h3>
            <p>
              Le naturel peut contrefaire la vertu. Faber, après Scaramelli, montre que chaque tempérament se mêle même aux meilleures
              actions : les vertus gardent le goût du naturel de celui en qui elles habitent (<em>Progrès de l'âme</em>, ch. XII). Rodriguez
              le dit à qui est né d'humeur facile : « Ce n'est point une vertu que vous ayez acquise, c'est un tempérament avec lequel vous
              êtes né » (<em>Pratique de la perfection chrétienne</em>, II<sup>e</sup> partie, traité I, ch. XVII).
            </p>
            {shown.map((t) => (
              <p key={t}>{texts[t].counterfeit}</p>
            ))}
          </section>

          <section>
            <h2>Les inclinations à surveiller</h2>
            <p>
              Ce sont des pentes auxquelles ce tempérament prédispose, non des fautes que vous auriez commises. Avoir la pente n'est pas y
              céder : « l'âme gouverne le corps et résiste aux passions qui suivent le tempérament » (saint Thomas, cité par Tanquerey).
            </p>
            {shown.map((t) => (
              <div key={t}>
                {shown.length > 1 && <h3>Du côté {texts[t].adjective}</h3>}
                <List items={texts[t].inclinations} />
              </div>
            ))}
          </section>

          <section>
            <h2>Tempérament et caractère</h2>
            <p>
              Le tempérament est l'ensemble des inclinations reçues avec la constitution et l'hérédité ; le caractère est ce même fonds tel
              que l'éducation, les circonstances et l'effort personnel l'ont modifié et fixé par l'habitude (Tanquerey, <em>Synopsis</em>,
              II, §116). Le premier ne se change pas pour un autre ; le second se forme. Garrigou-Lagrange le dit ainsi : « il ne
              faut pas subir son tempérament, il faut le transformer en gardant de lui ce qu'il a de bon », et le caractère doit être en lui
              l'empreinte des vertus (<em>Les Trois Âges</em>, II<sup>e</sup> partie, ch. V).
            </p>
            <p>
              La sensibilité au regard d'autrui demande une prudence particulière. Faber tient la « susceptibilité au sujet de notre
              réputation » pour un mal commun à tous les tempéraments, qui ôte la paix intérieure (<em>Progrès de l'âme</em>, ch. XIII) ;
              Rodriguez remarque qu'une tristesse née d'un échec ou d'un manque de reconnaissance vient souvent de l'amour-propre, non de
              l'humeur (<em>Pratique de la perfection chrétienne</em>, II<sup>e</sup> partie, traité III, ch. XXII). Hock distingue trois
              formes de cet amour-propre : l'ambition du bilieux, la vanité du sanguin, la crainte de l'humiliation chez le mélancolique. Ce
              que l'on souffre du jugement des autres renseigne donc moins sur le tempérament que sur la forme qu'y prend l'amour-propre.
            </p>
            <p>
              Ce rapport décrit donc un point de départ, non une sentence. Deux personnes du même tempérament peuvent être l'une un saint,
              l'autre le contraire : tout dépend de ce que chacune en fait.
            </p>
          </section>

          <section>
            <h2>La formation</h2>
            {shown.map((t, k) => (
              <div key={t}>
                {shown.length > 1 && <h3>{k === 0 ? 'Pour la dominante' : 'Pour la composante'} {texts[t].adjective}</h3>}
                <p>{texts[t].formation.principle}</p>
                <p className="virtues">
                  <strong>Vertus à cultiver :</strong> {texts[t].formation.virtues.join(' · ')}
                </p>
                <p>
                  <strong>Conseil d'un maître ancien.</strong> {texts[t].director} (<em>Guide ascétique</em>, t. III, n° 42-45.)
                </p>
                {k === 0 ? (
                  <>
                    <p>
                      <strong>Exercices pratiques</strong>
                    </p>
                    <ol>
                      {texts[t].formation.exercises.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <List items={texts[t].formation.exercises.slice(0, 4)} />
                )}
              </div>
            ))}
            <h3>Chercher sa passion dominante</h3>
            <p>
              Garrigou-Lagrange rattache au tempérament le <em>défaut dominant</em> — la pente qui tend à l'emporter sur les autres et qui
              compromet souvent notre meilleure qualité naturelle. Faber le dit de la passion dominante : c'est celle qui est « la plus
              conforme à tout notre tempérament naturel » et qui exprime le plus notre caractère (<em>Progrès de l'âme</em>, ch. VII). Elle se
              cache : elle fait passer le vice pour une vertu, et quand on nous en accuse, nous répondons volontiers que c'est le seul défaut
              que nous n'ayons pas. Faber propose trois moyens de la découvrir :
            </p>
            <ol>
              <li>
                L'examen de chaque jour, poursuivi longtemps et vérifié dans des circonstances différentes ; et la matière de la confession,
                qui revient toujours sur trois ou quatre fautes dont il faut chercher la racine commune.
              </li>
              <li>
                Les joies et les tristesses sans cause suffisante : quand elles sont hors de proportion avec ce qui les provoque, elles tiennent
                souvent à une satisfaction ou à une contrariété de la passion dominante.
              </li>
              <li>
                Les points sensibles : les sujets sur lesquels on se défend toujours, à froid comme à chaud. « La plaie révèle la passion
                dominante » — à condition de recouper plusieurs signes, car un même symptôme peut venir de passions différentes.
              </li>
            </ol>
            <p>
              Faber ajoute qu'on est aveugle sur soi : un directeur voit souvent cette passion avant celui qui la porte. La reconnaître, puis la
              combattre par l'examen particulier et la prière, est le premier usage à faire de ce portrait. Ces conseils sont généraux : ils ne
              remplacent pas un directeur spirituel qui vous connaît.
            </p>
            <div className="actions no-print">
              <a className="primary button" href="#/passion">
                Chercher ma passion dominante
              </a>
              <a className="secondary button" href="#/examen-particulier">
                Commencer un examen particulier
              </a>
            </div>
          </section>
        </>
      )}

      <Cautions r={r} />

      <section className="small">
        <h2>Sources de ce rapport</h2>
        <ul>
          {(shown.length ? shown : TEMPERAMENTS).map((t) => (
            <li key={t}>
              {texts[t].name} : {texts[t].sources}
            </li>
          ))}
        </ul>
        <p>
          Grille version {r.version} · {r.coverage.answered} réponses notées sur {r.coverage.scorable}. Typologie traditionnelle : ce rapport
          n'est ni un diagnostic, ni un test psychologique validé.
        </p>
      </section>

      <div className="actions no-print">
        <button className="primary" onClick={() => window.print()}>
          Imprimer ou enregistrer en PDF
        </button>
        <button className="secondary" onClick={onResume}>
          Revoir mes réponses
        </button>
        <button
          className="secondary"
          onClick={() => {
            if (window.confirm('Effacer toutes vos réponses et recommencer ?')) onRestart()
          }}
        >
          Recommencer
        </button>
      </div>
    </article>
  )
}
