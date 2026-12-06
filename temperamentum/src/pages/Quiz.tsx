import { useEffect, useMemo, useRef } from 'react'
import { bank } from '../data'
import { NSP, type Answer, type Answers, type Item } from '../engine/types'

interface Props {
  answers: Answers
  step: number
  onAnswer: (id: string, a: Answer) => void
  onStep: (n: number) => void
  onFinish: () => void
  onRestart: () => void
}

function Likert({ item, value, onAnswer }: { item: Item; value: Answer | undefined; onAnswer: Props['onAnswer'] }) {
  return (
    <fieldset className="q">
      <legend>{item.text}</legend>
      <div className="scale">
        {bank.scale.map((s) => (
          <label key={s.value} className={value === s.value ? 'on' : ''}>
            <input type="radio" name={item.id} checked={value === s.value} onChange={() => onAnswer(item.id, s.value)} />
            <span>{s.label}</span>
          </label>
        ))}
      </div>
      <label className={`nsp ${value === NSP ? 'on' : ''}`}>
        <input type="radio" name={item.id} checked={value === NSP} onChange={() => onAnswer(item.id, NSP)} />
        <span>Je ne sais pas / cela dépend réellement</span>
      </label>
    </fieldset>
  )
}

function Situation({ item, value, onAnswer }: { item: Extract<Item, { type: 'situation' }>; value: Answer | undefined; onAnswer: Props['onAnswer'] }) {
  return (
    <fieldset className="q situation">
      <legend>{item.text}</legend>
      <div className="options">
        {item.options.map((o) => (
          <label key={o.id} className={value === o.id ? 'on' : ''}>
            <input type="radio" name={item.id} checked={value === o.id} onChange={() => onAnswer(item.id, o.id)} />
            <span>{o.text}</span>
          </label>
        ))}
        <label className={`nsp ${value === NSP ? 'on' : ''}`}>
          <input type="radio" name={item.id} checked={value === NSP} onChange={() => onAnswer(item.id, NSP)} />
          <span>Aucune de ces réponses / cela dépend réellement</span>
        </label>
      </div>
    </fieldset>
  )
}

export default function Quiz({ answers, step, onAnswer, onStep, onFinish, onRestart }: Props) {
  const blocks = useMemo(
    () => bank.domains.map((d) => ({ ...d, items: bank.items.filter((i) => i.domain === d.id) })).filter((b) => b.items.length > 0),
    [],
  )
  const current = Math.min(Math.max(step, 0), blocks.length - 1)
  const block = blocks[current]
  const total = bank.items.length
  const answered = bank.items.filter((i) => answers[i.id] !== undefined).length
  const missing = block.items.filter((i) => answers[i.id] === undefined)
  const last = current === blocks.length - 1
  const allMissing = bank.items.filter((i) => answers[i.id] === undefined).length

  const top = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    top.current?.focus()
  }, [current])

  const jumpToMissing = () => {
    const el = document.querySelector<HTMLInputElement>(`input[name="${missing[0].id}"]`)
    el?.closest('fieldset')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el?.focus({ preventScroll: true })
  }

  return (
    <section className="quiz">
      <div className="progress" aria-hidden="true">
        <div style={{ width: `${(100 * answered) / total}%` }} />
      </div>
      <p className="rubric">
        Partie {current + 1} sur {blocks.length} · {answered} réponses sur {total}
      </p>
      <h1 ref={top} tabIndex={-1}>
        {block.label}
      </h1>
      {block.id === 'contexte' ? (
        <p className="note">
          Ces dernières questions n'entrent pas dans le calcul. Elles servent à dire avec quelle prudence lire le résultat.
        </p>
      ) : (
        current === 0 && (
          <p className="note">
            Pour chaque phrase, dites si elle vous ressemble, de « pas du tout » à « tout à fait ». Répondez d'après votre premier
            mouvement naturel et ce que vous êtes d'ordinaire depuis des années, non d'après votre humeur du moment ni d'après ce que
            vous avez corrigé par effort.
          </p>
        )
      )}

      {block.items.map((item) =>
        item.type === 'situation' ? (
          <Situation key={item.id} item={item} value={answers[item.id]} onAnswer={onAnswer} />
        ) : (
          <Likert key={item.id} item={item} value={answers[item.id]} onAnswer={onAnswer} />
        ),
      )}

      {missing.length > 0 && (
        <p className="note" role="status">
          {missing.length === 1 ? 'Une question reste' : `${missing.length} questions restent`} sans réponse dans cette partie.{' '}
          <button className="link" onClick={jumpToMissing}>
            Y aller
          </button>
        </p>
      )}

      <div className="actions spread">
        <button className="secondary" onClick={() => onStep(current - 1)} disabled={current === 0}>
          Précédent
        </button>
        {last ? (
          <button className="primary" onClick={onFinish}>
            Voir le résultat
          </button>
        ) : (
          <button className="primary" onClick={() => onStep(current + 1)}>
            Suivant
          </button>
        )}
      </div>
      {last && allMissing > 0 && (
        <p className="note">
          {allMissing} question{allMissing > 1 ? 's' : ''} sans réponse au total. Vous pouvez voir le résultat ; s'il manque trop de réponses,
          il sera déclaré indéterminé.
        </p>
      )}
      <p className="note">
        <button
          className="link"
          onClick={() => {
            if (window.confirm('Effacer toutes vos réponses et recommencer ?')) onRestart()
          }}
        >
          Effacer mes réponses et recommencer
        </button>
      </p>
    </section>
  )
}
