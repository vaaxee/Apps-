# Temperamentum

Site statique d'examen des quatre tempéraments classiques. Cahier des charges : `docs/PROJECT_BRIEF.md`. État : `docs/PROJECT_STATE.md`.

## Commandes

- `npm run dev` — serveur local
- `npm test` — tests du moteur et de la banque (Vitest)
- `npm run build` — vérification de types + build de production dans `dist/`
- `npm run lint` — oxlint
- `python3 scripts/build-questions.py` — régénère `src/data/questions.json`
- `npm run docs` — régénère `docs/QUESTIONNAIRE.md`

## Règles du projet

- **Les questions se rédigent dans `scripts/build-questions.py`**, jamais dans le JSON. Après toute modification : régénérer le JSON, `npm run docs`, `npm test`, et incrémenter `version` si le sens d'une question ou un poids change (les réponses enregistrées d'une autre version sont ignorées).
- Chaque question porte critère, source précise et justification. Pas de question sans passage à l'appui dans `docs/DOCTRINAL_MATRIX.md`.
- Le moteur (`src/engine/`) ne dépend ni de React ni du DOM. Les seuils vivent dans `THRESHOLDS` et sont expliqués dans `docs/SCORING.md` : modifier les deux ensemble.
- Ne jamais forcer un résultat ; ne jamais présenter les indices comme des probabilités ; ne jamais déduire une faute d'un tempérament.
- Aucune requête réseau à l'exécution, aucune police ni script tiers, aucun traçage. Les réponses restent dans `localStorage`.
- Ne reproduire aucun texte des sources au-delà de courtes citations référencées.
- Textes de l'interface en français. Vocabulaire : « bilieux » (colérique), « flegmatique » (lymphatique).
- Hiérarchie des sources : Hock et Bruehl d'abord ; Aumann seulement en complément ; Massmann non consulté (`docs/SOURCES.md`).
