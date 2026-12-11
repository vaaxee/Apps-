import { bank, texts } from '../data'
import { TEMPERAMENTS } from '../engine/types'

interface Props {
  started: boolean
  done: boolean
  onStart: () => void
  onResult: () => void
}

export default function Home({ started, done, onStart, onResult }: Props) {
  const n = bank.items.length
  return (
    <article className="prose">
      <p className="rubric">Examen des quatre tempéraments</p>
      <h1>Connaître son tempérament pour mieux se conduire</h1>
      <p className="lede">
        Devant le même événement, les hommes ne réagissent pas de la même manière : l'un s'enflamme et n'oublie pas, l'autre s'enflamme et
        oublie ; celui-ci est lent à s'émouvoir mais garde tout, celui-là s'émeut peu et ne garde rien. Cette manière native de réagir, la
        tradition l'appelle <em>tempérament</em>.
      </p>

      <div className="actions">
        <button className="primary" onClick={onStart}>
          {started && !done ? "Reprendre l'examen" : done ? "Revoir l'examen" : "Commencer l'examen"}
        </button>
        {done && (
          <button className="secondary" onClick={onResult}>
            Voir mon résultat
          </button>
        )}
      </div>
      <p className="note">
        {n} questions, environ vingt minutes. Vous pouvez interrompre et reprendre : vos réponses sont gardées dans ce navigateur, et nulle
        part ailleurs.
      </p>

      <h2>Les quatre tempéraments</h2>
      <p>
        Deux questions suffisent à les distinguer : l'impression est-elle <strong>prompte</strong> ou <strong>lente</strong> ? Est-elle{' '}
        <strong>durable</strong> ou <strong>passagère</strong> ?
      </p>
      <div className="quad" role="table" aria-label="Les quatre tempéraments selon la promptitude et la durée de l'impression">
        <div role="row" className="quad-head">
          <span role="columnheader" />
          <span role="columnheader">Impression durable</span>
          <span role="columnheader">Impression passagère</span>
        </div>
        <div role="row">
          <span role="rowheader">Réaction prompte</span>
          <span role="cell">
            <strong>{texts.C.name}</strong>
          </span>
          <span role="cell">
            <strong>{texts.S.name}</strong>
          </span>
        </div>
        <div role="row">
          <span role="rowheader">Réaction lente</span>
          <span role="cell">
            <strong>{texts.M.name}</strong>
          </span>
          <span role="cell">
            <strong>{texts.P.name}</strong>
          </span>
        </div>
      </div>

      <dl className="four">
        {TEMPERAMENTS.map((t) => (
          <div key={t}>
            <dt>
              {texts[t].name}
              {texts[t].alt && <span className="alt"> ou {texts[t].alt}</span>}
            </dt>
            <dd>{texts[t].summary}</dd>
          </div>
        ))}
      </dl>
      <p>
        Presque personne n'a un tempérament pur : le plus souvent l'un domine et un autre le nuance. L'examen cherche la dominante, la
        composante secondaire, et dit franchement quand les réponses ne permettent pas de trancher.
      </p>

      <h2>Comment répondre</h2>
      <ol>
        <li>
          Chaque phrase décrit une manière d'être : dites si elle <strong>vous ressemble</strong>, de « pas du tout » à « tout à fait ».
        </li>
        <li>
          Répondez d'après votre <strong>premier mouvement naturel</strong>, tel que vous le connaissez depuis des années — non d'après ce
          que vous avez appris à faire par effort, ni d'après votre humeur de cette semaine.
        </li>
        <li>
          Pensez à ce que vous êtes <strong>d'ordinaire</strong>, dans la famille, au travail, seul. En cas de doute, demandez-vous ce
          qu'en diraient ceux qui vous connaissent depuis longtemps.
        </li>
        <li>
          Il n'y a pas de bonne réponse. Tout tempérament est bon et chacun a ses pentes ; un portrait flatté ne vous apprendrait rien.
        </li>
        <li>
          Si vous ne savez vraiment pas, choisissez <em>« Je ne sais pas »</em> : la question ne sera pas comptée.
        </li>
      </ol>

      <h2>Ce que cet examen n'est pas</h2>
      <p>
        Le tempérament n'est pas le caractère. Le premier est une disposition reçue ; le second est ce que l'éducation, l'habitude et la
        volonté en ont fait. L'examen ne mesure ni votre vertu ni vos fautes, et ses indices ne sont pas des probabilités : ils situent vos
        réponses dans une grille tirée d'auteurs spirituels, qui n'a pas la validation d'un test psychologique moderne.
      </p>

      <h2>Après l'examen</h2>
      <p>
        Le tempérament dit d'où l'on part. Deux pages aident à aller plus loin : <a href="#/passion">chercher sa passion dominante</a>, avec
        les indices de Faber et l'examen des affections de saint François de Sales ; puis la combattre par{' '}
        <a href="#/examen-particulier">l'examen particulier</a> de saint Ignace, avec un carnet de deux comptes par jour.
      </p>
      <div className="actions">
        <button className="primary" onClick={onStart}>
          {started && !done ? "Reprendre l'examen" : "Commencer l'examen"}
        </button>
      </div>
    </article>
  )
}
