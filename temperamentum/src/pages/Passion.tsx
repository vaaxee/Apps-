import { useEffect, useState } from 'react'
import { DEFAUTS, DEFAUTS_PAR_ID } from '../data/defauts'
import { KEY_PASSION, loadKey, saveKey } from '../storage'

interface Props {
  onCombat: (defautId: string) => void
}

interface Notes {
  version: 1
  reponses: Record<string, string>
  choix: string | null
}

const VIDE: Notes = { version: 1, reponses: {}, choix: null }

function lire(): Notes {
  const x = loadKey(KEY_PASSION) as Notes | null
  if (!x || x.version !== 1 || typeof x.reponses !== 'object') return VIDE
  return { version: 1, reponses: x.reponses, choix: typeof x.choix === 'string' ? x.choix : null }
}

/** Trois indices de Faber (Progrès de l'âme, ch. VII), reformulés en questions. */
const FABER = [
  {
    id: 'f1',
    titre: 'Les fautes qui reviennent',
    texte:
      "Faber : la matière de nos confessions roule presque toujours sur trois ou quatre fautes. Il faut en chercher la racine commune, et vérifier dans le temps, en des circonstances différentes.",
    question: "Quelles sont les trois ou quatre fautes que vous retrouvez presque à chaque examen ou chaque confession ? Qu'ont-elles en commun ?",
  },
  {
    id: 'f2',
    titre: 'Les joies et les tristesses disproportionnées',
    texte:
      "Une joie ou une tristesse hors de proportion avec ce qui la cause tient souvent à une satisfaction ou à une contrariété de la passion dominante.",
    question: "Récemment, qu'est-ce qui vous a réjoui ou attristé bien plus que cela ne le méritait ? Qu'est-ce qui, en vous, était flatté ou contrarié ?",
  },
  {
    id: 'f3',
    titre: 'Les points sensibles',
    texte:
      "« La plaie révèle la passion dominante » : il y a des sujets sur lesquels on se défend toujours, à froid comme à chaud. Un même symptôme peut venir de passions différentes : il faut recouper.",
    question: "Sur quoi vous défendez-vous toujours ? Quel reproche supportez-vous le moins, même juste ? Quel est le défaut dont vous diriez volontiers « celui-là, je ne l'ai pas » ?",
  },
]

/** Les sept mouvements que saint François de Sales fait « tâter » un à un (Introduction, Ve p., ch. VII). */
const AFFECTIONS = [
  { id: 'amour', nom: "L'amour", question: "Qu'aimez-vous le plus, en fait ? À quoi votre cœur revient-il de lui-même : Dieu, le prochain, vous-même, un bien, une personne ?" },
  { id: 'haine', nom: 'La haine', question: "Que détestez-vous ? Est-ce le péché, en vous et chez les autres, ou des personnes, des contrariétés, ce qui vous dérange ?" },
  { id: 'desir', nom: 'Le désir', question: 'Que désirez-vous le plus : des biens, des plaisirs, des honneurs, la paix, la sainteté ?' },
  { id: 'crainte', nom: 'La crainte', question: "De quoi avez-vous peur ? Craignez-vous davantage de pécher, ou de perdre un bien, l'estime, le confort ?" },
  { id: 'esperance', nom: "L'espérance", question: 'En qui, en quoi mettez-vous votre espérance ? Un peu trop dans les créatures, un peu trop peu en Dieu ?' },
  { id: 'tristesse', nom: 'La tristesse', question: "Qu'est-ce qui vous attriste ? Cette tristesse est-elle mesurée, et pour des choses qui en valent la peine ?" },
  { id: 'joie', nom: 'La joie', question: 'De quoi vous réjouissez-vous ? Votre joie est-elle mesurée, et pour des choses dignes ?' },
]

export default function Passion({ onCombat }: Props) {
  const [notes, setNotes] = useState<Notes>(lire)
  useEffect(() => saveKey(KEY_PASSION, notes), [notes])

  const set = (id: string, v: string) => setNotes((n) => ({ ...n, reponses: { ...n.reponses, [id]: v } }))
  const field = (id: string, label: string) => (
    <label className="field">
      <span>{label}</span>
      <textarea rows={3} value={notes.reponses[id] ?? ''} onChange={(e) => set(id, e.target.value)} />
    </label>
  )
  const choisi = notes.choix ? DEFAUTS_PAR_ID[notes.choix] : null

  return (
    <article>
      <p className="rubric">Après l'examen des tempéraments</p>
      <h1 tabIndex={-1}>Chercher sa passion dominante</h1>
      <p className="lede">
        Le tempérament donne la pente ; la passion dominante est ce qui, sur cette pente, a pris le dessus. Faber la décrit comme la passion « la
        plus conforme à tout notre tempérament naturel », et Garrigou-Lagrange comme le défaut qui tend à l'emporter sur les autres. Elle se
        cache volontiers sous l'apparence d'une qualité.
      </p>
      <p>
        Ces questions ne donnent pas de résultat : elles aident à regarder. Écrivez ce qui vous vient, revenez-y après quelques jours
        d'examen, et comparez. Vos notes restent dans ce navigateur. Un directeur qui vous connaît voit souvent cette passion avant vous :
        montrez-lui ce que vous avez trouvé.
      </p>

      <section>
        <h2>1. Les trois indices de Faber</h2>
        {FABER.map((f) => (
          <div key={f.id}>
            <h3>{f.titre}</h3>
            <p>{f.texte}</p>
            {field(f.id, f.question)}
          </div>
        ))}
      </section>

      <section>
        <h2>2. Accorder le luth</h2>
        <p>
          Saint François de Sales propose de réduire l'examen « à la recherche de nos passions ». Comme le joueur de luth pince les cordes une à
          une pour accorder celles qui sonnent faux, on « tâte » successivement chacun de ces mouvements de l'âme (<em>Introduction à la vie
          dévote</em>, Ve partie, ch. VII).
        </p>
        {AFFECTIONS.map((a) => (
          <div key={a.id}>
            <h3>{a.nom}</h3>
            {field(a.id, a.question)}
          </div>
        ))}
      </section>

      <section>
        <h2>3. Ce qui ressort</h2>
        <p>
          En relisant vos réponses, une même racine revient-elle ? Si oui, nommez-la. Si rien ne se dégage encore, ce n'est pas un échec :
          faites quelques semaines d'examen sur le défaut le plus visible, puis revenez ici.
        </p>
        <label className="field">
          <span>La passion qui me semble dominer</span>
          <select value={notes.choix ?? ''} onChange={(e) => setNotes((n) => ({ ...n, choix: e.target.value || null }))}>
            <option value="">Pas encore clair</option>
            {DEFAUTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nom}
              </option>
            ))}
          </select>
        </label>
        {field('racine', 'En vos propres mots (facultatif)')}
        {choisi && (
          <div className="actions">
            <button type="button" className="primary" onClick={() => onCombat(choisi.id)}>
              Combattre « {choisi.nom.toLowerCase()} » par l'examen particulier
            </button>
          </div>
        )}
        <p>
          <button
            type="button"
            className="link"
            onClick={() => {
              if (window.confirm('Effacer toutes vos notes de cette page ?')) setNotes(VIDE)
            }}
          >
            Effacer mes notes
          </button>
        </p>
      </section>

      <section className="small">
        <h2>Sources</h2>
        <p>
          Faber, <em>Progrès de l'âme dans la vie spirituelle</em> (<em>Growth in Holiness</em>, 1855), ch. VII, « De la passion dominante »,
          p. 95-107 ; Garrigou-Lagrange, <em>Les Trois Âges de la vie intérieure</em>, IIe partie ; saint François de Sales,{' '}
          <em>Introduction à la vie dévote</em>, Ve partie, ch. III-VII. Questions rédigées pour ce site d'après ces passages.
        </p>
      </section>
    </article>
  )
}
