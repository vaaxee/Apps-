import { useCallback, useEffect, useState } from 'react'
import { bank } from './data'
import type { Answer, Answers } from './engine/types'
import Home from './pages/Home'
import Method from './pages/Method'
import Quiz from './pages/Quiz'
import ResultPage from './pages/ResultPage'
import { clear, load, save } from './storage'

type Route = 'accueil' | 'examen' | 'resultat' | 'methode'
const ROUTES: Route[] = ['accueil', 'examen', 'resultat', 'methode']

function readRoute(): Route {
  const h = window.location.hash.replace(/^#\/?/, '') as Route
  return ROUTES.includes(h) ? h : 'accueil'
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const [state, setState] = useState(() => load(bank.version) ?? { bankVersion: bank.version, answers: {} as Answers, step: 0, done: false })

  useEffect(() => {
    const on = () => {
      setRoute(readRoute())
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
