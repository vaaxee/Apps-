# Modèle de calcul

Implémentation : `src/engine/score.ts` (TypeScript pur, sans dépendance, sans accès réseau). Entrées : la banque `src/data/questions.json` et un dictionnaire de réponses. Sortie : un objet `Result`. Mêmes entrées, même sortie.

## 1. Notation

**Énoncé.** La réponse vaut v ∈ {−2, −1, 0, 1, 2} (presque jamais … presque toujours). Chaque énoncé porte un poids w par tempérament (C bilieux, S sanguin, M mélancolique, P flegmatique), entier de −2 à 2. Contribution au tempérament T : v × w_T.

- |w| = 2 : critère fondamental de réaction, ou trait que la source donne comme caractéristique du tempérament ;
- |w| = 1 : trait d'appoint, partagé ou moins marqué ;
- w = 0 : l'énoncé ne dit rien de ce tempérament ;
- w < 0 : la source attribue au tempérament la conduite contraire.

Les poids et leur justification sont listés dans `QUESTIONNAIRE.md`.

**Situation.** L'option choisie ajoute 2 points au tempérament qu'elle décrit ; les autres ne reçoivent rien.

**Non noté.** « Je ne sais pas », question sans réponse, questions de contexte.

## 2. Indices

Pour chaque tempérament T, sur les seules questions répondues :

```
indice_T = 100 × (total_T − min_T) / (max_T − min_T)
```

où min_T et max_T sont le plus petit et le plus grand total possibles (énoncé : ∓2|w_T| ; situation : 0 et 2). L'indice va de 0 à 100 ; des réponses toutes « parfois » donnent 50 sur les énoncés. La normalisation par l'étendue possible rend les quatre indices comparables bien que les tempéraments n'aient pas le même nombre d'items, et reste juste quand des questions manquent.

Les indices sont **indépendants** : ils ne somment pas à 100. Ce ne sont ni des parts de la personnalité ni des probabilités.

## 3. Critères fondamentaux

```
promptitude = 50 + (C + S − M − P) / 4
persistance = 50 + (C + M − S − P) / 4
```

Ce sont les deux critères de Hock I.II, lus sur les quatre indices. Si chacun s'écarte de 50 d'au moins 3 points, ils désignent un tempérament ; le moteur indique s'il coïncide avec la dominante (`axesAgree`). En cas de désaccord, le rapport le dit et rappelle que Hock donne priorité aux critères de réaction.

## 4. Conditions préalables (résultat indéterminé)

Le résultat est `indetermine`, sans dominante, si l'une de ces conditions est remplie :

| Motif | Règle | Raison |
|---|---|---|
| Réponses insuffisantes | moins de 70 % des 91 questions notées ont une réponse exploitable | En deçà, plusieurs critères ne sont plus couverts dans plusieurs contextes |
| Réponses uniformes | plus de 85 % des énoncés ont la même réponse (sur 20 au moins) | Remplissage mécanique |
| Incohérence | moins de 70 % des paires de contrôle évaluables sont concordantes (8 paires au moins) | Hock I.III.3 : réponses fausses sans mauvaise foi |
| Profil plat | écart entre le premier et le dernier indice inférieur à 12 | Rien ne se détache |
| Trois proches | écart entre le premier et le troisième inférieur à 6 | Ni dominante ni couple identifiable |

Paire **de même sens** contradictoire : écart d'au moins 3 degrés entre les deux réponses. Paire **de sens opposés** contradictoire : somme des deux réponses ≥ 3 (accord marqué avec deux énoncés contraires). Un double désaccord n'est pas compté : on peut n'être ni très bavard ni très bref. Cohérence « bonne » à partir de 85 %, « acceptable » de 70 à 85 %.

## 5. Dominante, composante, mixte

Soient s1 ≥ s2 ≥ s3 ≥ s4 les indices classés.

| Cas | Règle | Sortie |
|---|---|---|
| Mixte équilibré | s1 − s2 < 6 | `mixte`, `balanced` ; les deux tempéraments sont donnés sans ordre affirmé |
| Composante importante | s2 ≥ 55 et s1 − s2 < 15 | `mixte`, composante « importante » |
| Composante secondaire (absolue) | s2 ≥ 52 et s2 − s3 ≥ 4 | `mixte`, composante « secondaire » |
| Composante secondaire (relative) | s2 ≥ 45, s1 − s2 < 25 et s2 − s3 ≥ 4 | idem |
| Dominante seule | sinon | `determine` |

Clarté de la dominante : « nette » si s1 − s2 ≥ 15, « moyenne » entre 6 et 15, « faible » pour un mixte équilibré. Tendance tertiaire : mentionnée si une composante existe et s3 ≥ 52.

**Pourquoi une règle relative.** Les poids du sanguin et du mélancolique sont fortement opposés (corrélation −0,68), ceux du bilieux et du flegmatique aussi (−0,42) : c'est la doctrine même. Une personne mélancolique-sanguine ne peut donc pas obtenir deux indices élevés ; sa composante se voit à ce qu'elle se détache nettement du troisième tout en restant assez proche de la dominante. Sans cette règle, le mélancolique-sanguin que décrit Hock (VI.4) serait invisible.

**Pourquoi 52 et non 50.** Un répondant purement mélancolique obtient environ 46 en flegmatique, et inversement, parce que les deux partagent la lenteur. Le seuil laisse une marge au-dessus de cette contamination structurelle.

**Combinaison atypique.** Si dominante et composante sont opposées sur les deux critères (bilieux/flegmatique, sanguin/mélancolique), le drapeau `atypicalPair` est levé et le rapport invite à vérifier qu'un caractère acquis ne recouvre pas le tempérament.

**Trace du tempérament opposé.** Deux tempéraments opposés sur les deux critères ne s'additionnent pas trait pour trait : ce que l'un affirme, l'autre le nie, et la composante disparaît de la somme. Elle laisse pourtant une marque. Chez un type franc, l'indice de l'opposé tombe nettement sous la moyenne des deux autres (de 10 à 23 points dans les profils simulés, encore 5 à 11 points pour un type deux fois moins marqué). Lorsque le résultat est « déterminé » sans composante et que l'indice de l'opposé atteint cette moyenne à `opposedGap` = 3 points près, le moteur renseigne `opposedTrace`. Ce n'est pas un classement : le titre du rapport ne change pas ; une note de prudence propose les deux lectures possibles (composante opposée, ou caractère acquis) et renvoie au portrait.

## 6. Questions de contexte

Moyenne des réponses par groupe ; avertissement si elle atteint 1 (« souvent ») : caractère acquis (m01-m03), état passager (m04-m05), connaissance de soi (m06) ; et si m07 ≤ −1 (consigne non suivie). Ces avertissements **ne modifient pas** les indices : ils qualifient la lecture.

## 7. Statut des seuils

Tous les seuils sont dans `THRESHOLDS` (`score.ts`). Ce sont des conventions raisonnées, calées sur des répondants simulés (`scripts/profiles.test.ts`, `QA.md`), non sur des données réelles. Ils devront être révisés si une passation réelle est organisée.

## 8. Propriétés vérifiées par les tests

Déterminisme ; indices bornés à [0, 100] ; chaque tempérament pur reconnu, y compris avec bruit ; huit mixtes adjacents et trois mixtes opposés reconnus ; trace du tempérament opposé signalée pour les mélanges que la somme annule, jamais pour un type franc ; mixte équilibré sans ordre imposé ; réponses neutres, uniformes, incomplètes ou contradictoires → indéterminé ; « je ne sais pas » non noté ; contexte sans effet sur les indices.
