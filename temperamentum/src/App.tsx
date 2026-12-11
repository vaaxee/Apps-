import { useCallback, useEffect, useMemo, useState } from 'react'
import { bank } from './data'
import { score } from './engine/score'
import type { Answer, Answers } from './engine/types'
import ExamenParticulier from './pages/ExamenParticulier'
import Home from './pages/Home'
import Method from './pages/Method'
import Passion from './pages/Passion'
import Quiz from './pages/Quiz'
import ResultPage from './pages/ResultPage'
import { clear, load, save } from './storage'

type Route = 'accueil' | 'examen' | 'resultat' | 'passion' | 'examen-particulier' | 'methode'
const ROUTES: Route[] = ['accueil', 'examen', 'resultat', 'passion', 'examen-particulier', 'methode']

function readRoute(): Route {
  const h = window.location.hash.replace(/^#\/?/, '') as Route
  return ROUTES.includes(h) ? h : 'accueil'
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const [state, setState] = useState(() => load(bank.version) ?? { bankVersion: bank.version, answers: {} as Answers, step: 0, done: false })

  const [preselect, setPreselect] = useState<string | null>(null)
  useEffect(() => {
    const on = () => {
      const r = readRoute()
      setRoute(r)
      if (r !== 'examen-particulier') setPreselect(null)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => save(state), [state])

  const go = useCallback((r: Route) => {
    window.location.hash = `/${r}`
  }, [])

  const answer = useCallback((id: string, a: Answer) => {
    setState((s) => ({ ...s, answers: { ...s.answers, [id]: a } }))
  }, [])
  const setStep = useCallback((step: number) => setState((s) => ({ ...s, step })), [])
  const finish = useCallback(() => {
    setState((s) => ({ ...s, done: true }))
    go('resultat')
  }, [go])
  const restart = useCallback(() => {
    clear()
    setState({ bankVersion: bank.version, answers: {}, step: 0, done: false })
    go('examen')
  }, [go])

  const started = Object.keys(state.answers).length > 0
  const result = useMemo(() => (state.done ? score(bank, state.answers) : null), [state.done, state.answers])
  const combat = useCallback(
    (id: string) => {
      setPreselect(id)
      go('examen-particulier')
    },
    [go],
  )

  return (
    <div className="page">
      <header className="masthead no-print">
        <a className="brand" href="#/accueil">
          Temperamentum
        </a>
        <nav aria-label="Navigation principale">
          <a href="#/examen" aria-current={route === 'examen' ? 'page' : undefined}>
            Examen
          </a>
          {state.done && (
            <a href="#/resultat" aria-current={route === 'resultat' ? 'page' : undefined}>
              Résultat
            </a>
          )}
          <a href="#/passion" aria-current={route === 'passion' ? 'page' : undefined}>
            Passion dominante
          </a>
          <a href="#/examen-particulier" aria-current={route === 'examen-particulier' ? 'page' : undefined}>
            Examen particulier
          </a>
          <a href="#/methode" aria-current={route === 'methode' ? 'page' : undefined}>
            Méthode
          </a>
        </nav>
      </header>

      <main>
        {route === 'accueil' && <Home started={started} done={state.done} onStart={() => go('examen')} onResult={() => go('resultat')} />}
        {route === 'examen' && (
          <Quiz answers={state.answers} step={state.step} onAnswer={answer} onStep={setStep} onFinish={finish} onRestart={restart} />
        )}
        {route === 'resultat' && <ResultPage answers={state.answers} onRestart={restart} onResume={() => go('examen')} />}
        {route === 'passion' && <Passion onCombat={combat} />}
        {route === 'examen-particulier' && (
          <ExamenParticulier
            key={preselect ?? ''}
            dominant={result?.dominant ?? null}
            secondary={result?.secondary ?? null}
            preselect={preselect}
          />
        )}
        {route === 'methode' && <Method />}
      </main>

      <footer className="colophon no-print">
        <p>
          Vos réponses restent dans ce navigateur : rien n'est envoyé, aucun compte, aucun traçage.
          <br />
          Typologie traditionnelle — non un instrument psychométrique validé. <a href="#/methode">Méthode et sources</a>
        </p>
      </footer>
    </div>
  )
}
