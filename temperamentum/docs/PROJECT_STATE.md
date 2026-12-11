# État du projet

Mis à jour le 6 décembre 2026.

- Site : <https://temperamentum.vercel.app>
- Dépôt : `vaaxee/Apps-`, branche `main`, dossier `temperamentum/` (le dépôt `vaaxee/Thomasaquinas`, branche `claude/nifty-tesla-gj6kdm`, garde l'historique de la construction)
- Vercel : équipe « Gabriel », projet `temperamentum`, relié à `vaaxee/Apps-` (dossier racine `temperamentum`) : tout commit sur `main` met le site à jour

## Phases

| Phase | État | Livrable |
|---|---|---|
| 0. Initialisation | faite | `CLAUDE.md`, `README.md`, `docs/PROJECT_BRIEF.md` |
| 1. Étude des sources | faite, avec réserves | `docs/SOURCES.md` |
| 2. Matrice doctrinale | faite | `docs/DOCTRINAL_MATRIX.md` |
| 3. Questionnaire | fait : 98 questions (83 énoncés, 8 situations, 7 de contexte) | `scripts/build-questions.py`, `docs/QUESTIONNAIRE.md`, `docs/METHODOLOGY.md` |
| 4. Modèle de calcul | fait | `src/engine/`, `docs/SCORING.md` |
| 5. Site | fait | `src/` |
| 6. Contrôle qualité | fait, limites consignées | `docs/QA.md` |
| 7. Déploiement | fait et vérifié | URL ci-dessus |

## Points ouverts

1. **Massmann non consulté.** Sous droits, aucune édition numérique légale : il faut un exemplaire papier (`SOURCES.md` §7).
2. **Précis de Tanquerey, appendice sur les caractères** : lu en anglais seulement ; les transcriptions françaises libres l'omettent.
3. **Essais réels** : répondants, iPhone, lecteur d'écran, relecture doctrinale — protocole dans `QA.md` §4.

## Points levés le 6 décembre 2026

- Bruehl : troisième partie retrouvée et lue (*HPR*, septembre 1927).
- Tanquerey, *Synopsis* §116-118 : traduction confrontée au latin.
- Garrigou-Lagrange : passages relus en français ; citations et numéros de chapitre corrigés.
- Mixtes de tempéraments opposés : le moteur signale la trace de l'opposé (`SCORING.md` §5).
- Production : le code est sur `main` du dépôt `vaaxee/Apps-`, d'où le site est déployé.

## Ajouts du 7 décembre 2026

- Traités ascétiques du catalogue Saint-Rémi et classiques voisins (31 ouvrages) parcourus en OCR ; passages utiles au test relevés et traduits dans `LECTURES_ASCETIQUES.md`. Rang : complément (`SOURCES.md` §6 bis). Intégrés au rapport : passion dominante (Faber), conseils de Scaramelli, « un trait de tempérament n'est pas une vertu », estime et susceptibilité (`LECTURES_ASCETIQUES.md` §8).

## Reprendre le travail

Lire `CLAUDE.md`, puis ce fichier. Toute modification d'une question passe par `scripts/build-questions.py` (voir les règles dans `CLAUDE.md`).


## Ajouts du 11 décembre 2026

- Nouvelles pages **Passion dominante** (`#/passion`) et **Examen particulier** (`#/examen-particulier`), liées depuis l'accueil, le rapport et la navigation. Détails et sources : `docs/EXAMEN_PARTICULIER.md` ; recherche des livres : `docs/EXAMENS_SOURCES.md`.
- Carnet d'examen particulier à la manière de saint Ignace : un défaut, une partie, deux comptes par jour, comparaison jour par jour et semaine par semaine, archives. Stocké dans `localStorage`.
- 23 défauts (`src/data/defauts.ts`) : questions et moyens résumés d'après Tronson, La Palma, Beaudenom, le *Manuel du chrétien*, Grenade et François de Sales ; suggestions d'après les pentes de Hock.
- Pas de mode « regard d'un proche » (écarté par l'utilisateur).
- Grille et moteur inchangés (version 1.1.0). Tests : 51.
