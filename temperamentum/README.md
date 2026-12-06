# Temperamentum

Examen des quatre tempéraments classiques — sanguin, bilieux, mélancolique, flegmatique — d'après Conrad Hock, Charles Bruehl, Adolphe Tanquerey, Jordan Aumann et Réginald Garrigou-Lagrange.

Un site statique : on arrive, on répond à 98 questions, on obtient un portrait détaillé (dominante, composante secondaire, qualités, inclinations, formation), imprimable en PDF. Les réponses sont traitées et gardées dans le navigateur ; rien n'est transmis.

Ce n'est pas un test psychologique validé : la typologie est traditionnelle et les indices situent des réponses dans une grille tirée d'auteurs spirituels.

## Développement

```
npm install
npm run dev      # serveur local
npm test         # tests du moteur
npm run build    # build de production (dist/)
```

React 19, TypeScript, Vite. Aucun backend.

## Organisation

| Chemin | Contenu |
|---|---|
| `src/engine/` | Moteur de calcul déterministe, indépendant de l'interface |
| `src/data/questions.json` | Banque de questions (générée par `scripts/build-questions.py`) |
| `src/data/temperaments.json` | Portraits, qualités, inclinations, formation, combinaisons |
| `src/pages/` | Accueil, examen, résultat, méthode |
| `tests/` | Tests de la banque et du moteur |
| `docs/` | Sources, matrice doctrinale, méthodologie, questionnaire, calcul, QA, état |

## Site en ligne

<https://temperamentum.vercel.app> (Vercel, projet `temperamentum`).

## Documentation

- [`docs/SOURCES.md`](docs/SOURCES.md) — ce qui a été lu, où, avec quelles réserves
- [`docs/DOCTRINAL_MATRIX.md`](docs/DOCTRINAL_MATRIX.md) — comparaison des auteurs, critères, divergences
- [`docs/METHODOLOGY.md`](docs/METHODOLOGY.md) — construction du questionnaire
- [`docs/QUESTIONNAIRE.md`](docs/QUESTIONNAIRE.md) — fiche de chaque question
- [`docs/SCORING.md`](docs/SCORING.md) — modèle de calcul et seuils
- [`docs/QA.md`](docs/QA.md) — essais réalisés et limites
- [`docs/PROJECT_STATE.md`](docs/PROJECT_STATE.md) — état du projet
