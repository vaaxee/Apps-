# État du projet

Mis à jour le 6 décembre 2026.

- Site : <https://temperamentum.vercel.app>
- Dépôt : `vaaxee/Apps-`, branche `main`, dossier `temperamentum/` (le dépôt `vaaxee/Thomasaquinas`, branche `claude/nifty-tesla-gj6kdm`, garde l'historique de la construction)
- Vercel : équipe « Gabriel », projet `temperamentum`, dossier racine `temperamentum`. Le site en ligne a été déployé depuis `main` de `vaaxee/Apps-`, mais la connexion Git du projet pointe encore sur `vaaxee/Thomasaquinas` : tant qu'elle n'est pas changée (Vercel → projet → Settings → Git), les mises à jour se déploient à la demande, pas automatiquement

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
4. **Connexion Git de Vercel** à basculer sur `vaaxee/Apps-` pour le déploiement automatique (réglage du tableau de bord, hors de portée des outils de la session).

## Points levés le 6 décembre 2026

- Bruehl : troisième partie retrouvée et lue (*HPR*, septembre 1927).
- Tanquerey, *Synopsis* §116-118 : traduction confrontée au latin.
- Garrigou-Lagrange : passages relus en français ; citations et numéros de chapitre corrigés.
- Mixtes de tempéraments opposés : le moteur signale la trace de l'opposé (`SCORING.md` §5).
- Production : le code est sur `main` du dépôt `vaaxee/Apps-`, d'où le site est déployé.

## Reprendre le travail

Lire `CLAUDE.md`, puis ce fichier. Toute modification d'une question passe par `scripts/build-questions.py` (voir les règles dans `CLAUDE.md`).
