# Contrôle qualité

État au 6 décembre 2026.

## 1. Vérifications automatiques

| Commande | Résultat |
|---|---|
| `npm test` | 43 tests sur 43 (moteur, banque de questions, profils simulés) |
| `npm run lint` | aucun avertissement |
| `npm run build` | types et build de production sans erreur |

Les tests portent sur : l'intégrité de la banque (identifiants uniques, source et justification pour chaque question, paires de cohérence valides, items directs et inversés pour chaque tempérament) ; les quatre profils purs ; la résistance au bruit ; les mixtes ; les cas indéterminés ; « je ne sais pas » ; les questions de contexte.

## 2. Profils simulés

Un répondant fictif répond à chaque question selon la somme pondérée des tempéraments qu'on lui attribue (`scripts/profiles.test.ts`). Indices obtenus :

| Profil simulé | Bilieux | Sanguin | Mélanc. | Flegm. | Statut rendu |
|---|---|---|---|---|---|
| Bilieux pur | 94 | 43 | 39 | 31 | déterminé, dominante nette |
| Sanguin pur | 42 | 96 | 17 | 38 | déterminé, dominante nette |
| Mélancolique pur | 38 | 20 | 96 | 46 | déterminé, dominante nette |
| Flegmatique pur | 32 | 41 | 47 | 91 | déterminé, dominante nette |
| Bilieux 0,9 + sanguin 0,45 | 85 | 63 | 29 | 29 | mixte, sanguin secondaire |
| Sanguin 0,9 + bilieux 0,45 | 60 | 87 | 19 | 32 | mixte, bilieux secondaire |
| Bilieux 0,9 + mélancolique 0,45 | 84 | 32 | 58 | 33 | mixte, mélancolique secondaire |
| Mélancolique 0,9 + bilieux 0,45 | 57 | 22 | 85 | 40 | mixte, bilieux secondaire |
| Mélancolique 0,9 + flegmatique 0,45 | 33 | 23 | 86 | 63 | mixte, flegmatique secondaire |
| Flegmatique 0,9 + mélancolique 0,45 | 30 | 30 | 65 | 84 | mixte, mélancolique secondaire |
| Sanguin 0,9 + flegmatique 0,45 | 36 | 84 | 23 | 56 | mixte, flegmatique secondaire |
| Flegmatique 0,9 + sanguin 0,45 | 31 | 60 | 34 | 81 | mixte, sanguin secondaire |
| Bilieux 0,7 + mélancolique 0,7 | 70 | 27 | 70 | 36 | mixte équilibré, ordre non affirmé |
| Sanguin 0,6 + flegmatique 0,6 | 34 | 75 | 28 | 64 | mixte, composante importante |
| Trois tempéraments à 0,5 | 64 | 53 | 50 | 32 | déterminé (bilieux), netteté moyenne |
| Réponses toutes neutres, toutes identiques, incomplètes (< 70 %), contradictoires | — | — | — | — | indéterminé, avec le motif |

**Mixtes de tempéraments opposés.** Un répondant simulé comme mélange *linéaire* de deux tempéraments opposés sur les deux axes (mélancolique + sanguin, bilieux + flegmatique) ressort avec la seule dominante : les traits de la composante s'annulent contre ceux de la dominante. Deux réponses :

- si la composante s'exprime dans des domaines distincts (mélancolique dans la vie intérieure, sanguin dans les relations), le moteur la retient comme composante ;
- sinon, il relève la **trace du tempérament opposé** (`SCORING.md` §5) : l'indice de l'opposé n'est pas effacé comme chez un type franc. Le rapport ajoute alors une note de prudence, sans changer le titre. Vérifié sur les quatre mélanges opposés ; aucun faux signal sur les types francs, y compris atténués (×0,5) ou bruités.

La note reste une indication : elle ne distingue pas une composante opposée d'un caractère corrigé par l'effort, et le dit.

## 3. Essai dans le navigateur

Script Playwright (Chromium), joué en local puis sur le site déployé <https://temperamentum.vercel.app> :

| Vérification | Résultat |
|---|---|
| Gabarit iPhone 13 et bureau : pas de défilement horizontal (accueil, examen, rapport, méthode) | conforme |
| Parcours complet des 9 parties jusqu'au rapport | conforme |
| Reprise après rechargement en cours d'examen (réponses et partie conservées) | conforme |
| Rapport : titre, indices, axes, portrait, formation, réserves, sources | conforme |
| Requêtes réseau : uniquement vers le domaine du site | conforme |
| Stockage : une seule clé `temperamentum.v1` dans `localStorage` | conforme |
| Erreurs dans la console | aucune |
| Impression du rapport en PDF (5 pages A4, navigation masquée) | conforme |

## 4. Ce qui n'a pas été vérifié, et comment le lever

| Réserve | Ce qu'il faut | Qui |
|---|---|---|
| Aucune validation par des personnes réelles | Cinq à dix personnes dont le tempérament est déjà bien connu (d'elles-mêmes, d'un proche de longue date ou d'un directeur) passent l'examen ; on note pour chacune le résultat attendu, le résultat rendu, la durée, les questions mal comprises. Un écart sur deux personnes ou plus pour un même tempérament désigne les questions à reprendre. | Vous, avec des volontaires |
| Stabilité dans le temps | Les mêmes personnes repassent l'examen trois à quatre semaines plus tard : même dominante attendue, indices à une dizaine de points près. | Idem |
| Appareil réel | L'environnement de travail n'a que Chromium. Sur un iPhone (Safari) : accueil lisible, boutons de réponse faciles à toucher, reprise après fermeture de l'onglet, rapport complet, « Imprimer » → PDF. Cinq minutes. | Vous |
| Lecteur d'écran | Parcourir une partie de l'examen avec VoiceOver. La structure est sémantique (fieldset, legend, boutons radio), mais rien n'a été essayé. | Vous ou un tiers |
| Relecture doctrinale | Faire lire `DOCTRINAL_MATRIX.md` et les portraits à un prêtre ou à un lecteur familier de Hock. | Un tiers compétent |
| Validation psychométrique | Hors de portée du projet tel qu'il est : il y faudrait un échantillon de plusieurs centaines de répondants. Le site le dit et ne prétend à rien de tel. | — |

Les retours de la première ligne suffisent pour une révision des questions : il suffit de me transmettre le tableau.
