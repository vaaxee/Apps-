# Cahier des charges (résumé de travail)

Résumé du cahier des charges « Temperamentum » transmis le 6 décembre 2026. Il fait foi pour les arbitrages.

## Produit

Un **site web statique**, consultable par URL sur iPhone et ordinateur, sans installation. Pas d'application, pas de PWA, pas de compte, pas de serveur, pas de base de données, pas de mesure d'audience.

Une seule fonction : identifier avec le plus de finesse possible le tempérament dominant et les composantes secondaires d'une personne selon la typologie traditionnelle (sanguin, bilieux/colérique, mélancolique, flegmatique).

Parcours : accueil → questionnaire → résultat → formation ; une page de méthode et de bibliographie.

## Exigences

- **Sources** : Hock et Bruehl (corpus central) ; Tanquerey, *Synopsis* II §116-118 (tempérament / caractère) ; Aumann (complément) ; Garrigou-Lagrange et Tanquerey, *Précis* (formation) ; Massmann (tempérament nerveux, sans en faire un modèle concurrent). Références précises ; contradictions signalées ; aucun texte protégé republié.
- **Questionnaire** : 80 à 100 questions originales sur huit domaines ; dimensions rapidité, intensité, profondeur, durée, persistance, mobilité ; distinction intérieur / extérieur et spontané / corrigé ; items inversés, reprises, situations, contrôles de cohérence, réponse d'incertitude non notée ; réponses non transparentes ; une fiche par question.
- **Calcul** : TypeScript déterministe, sans IA, indépendant de l'interface ; quatre indices, dominante, secondaire, tertiaire, mixtes, indéterminés ; appréciation de la cohérence ; pondérations documentées ; jamais de résultat forcé ; pas de probabilités.
- **Rapport** : identification, portrait, qualités, inclinations (jamais de faute déduite), tempérament et caractère, formation et vertus ; impression en PDF.
- **Technique** : React, TypeScript, Vite, JSON versionné, LocalStorage, Vercel.
- **Identité** : fond ivoire, texte brun foncé, rouge rubriqué, empattements, mobile d'abord ; ni décor médiéval ni tableau de bord.
- **Ordre** : sources → matrice → questionnaire → calcul → site → essais → publication. Pas de code avant le référentiel.

## Critères de réception

Ouvrages documentés et rôles distingués ; passages référencés ; chaque question justifiée ; tempéraments différenciés sur critères explicites ; mixtes reconnus ; aucun résultat forcé ; traitement dans le navigateur ; rapport avec portrait et volet ascétique ; accessible iPhone et ordinateur ; impression PDF ; déploiement réalisé et testé.
