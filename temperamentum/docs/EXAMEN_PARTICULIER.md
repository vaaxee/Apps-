# Pages « Passion dominante » et « Examen particulier »

Ajoutées le 11 décembre 2026. Ce sont les pages qui viennent après le test. Les ouvrages consultés sont décrits dans `docs/EXAMENS_SOURCES.md`.

## Principes

- **Aucun critère du questionnaire** n'en dépend ; la grille et le moteur sont inchangés (pas de changement de version).
- Les défauts suggérés d'après le résultat sont les **pentes que Hock décrit** pour chaque tempérament (ch. II-V), reprises dans `temperaments.json` (`inclinations`). C'est une suggestion de lecture, **jamais l'attribution d'une faute**. Le texte de la page le dit.
- La liste courte compte quatre défauts pour la dominante et deux pour la composante, soit six au plus. La liste complète (23 défauts) reste accessible.
- Questions et moyens sont **rédigés pour le site** d'après les sources : ce sont des résumés, pas des citations. Aucune reproduction d'examen entier.
- Tout reste dans `localStorage` : clés `temperamentum.examen-particulier.v1` et `temperamentum.passion.v1`. Aucune requête réseau.
- Garde-fous affichés :
  - le compte monte souvent au début ;
  - une chute comptée n'est pas forcément un péché ;
  - contre les scrupules, abréger et obéir au confesseur (Scaramelli, Faber ch. XVII) ;
  - rien ne remplace la confession ni la direction.

## Ce que fait chaque page

### Examen particulier (`src/pages/ExamenParticulier.tsx`)

| Étape | Source |
|---|---|
| Choisir **un** défaut | Rodriguez, Ire p., tr. VII ; La Palma, ch. XI-XII |
| Le **diviser** et n'en combattre qu'une partie | La Palma, ch. XIII ; Rodriguez, ibid. |
| Résolution du matin | Exercices, n° 24 |
| Moyens positifs « je prendrai le moyen de… » | Beaudenom, *Pratique progressive*, sujets d'examen particulier |
| Deux comptes par jour : midi et soir | Exercices, n° 25-26 |
| Geste discret de regret à chaque chute | Exercices, n° 27 (1re addition) |
| Comparaison de jour en jour et de semaine en semaine | Exercices, n° 28-31 |
| Pénitence conditionnelle (un moyen proposé) | *Manuel du chrétien*, 7e remède général |
| Questions de revue pour le défaut entier | Tronson t. II ; Grenade l. II ; *Manuel du chrétien* ; François de Sales |
| Passer au point suivant, puis à un autre défaut | Rodriguez, Ire p., tr. VII |

La logique du carnet est pure et testée : `src/examen/journal.ts`, tests dans `tests/examen.test.ts`. La semaine est comptée sur sept jours depuis le début du combat. La moyenne par jour noté permet de comparer des semaines incomplètes.

### Passion dominante (`src/pages/Passion.tsx`)

1. **Les trois indices de Faber** (*Progrès de l'âme*, ch. VII, p. 95-107), reformulés en questions :
   - fautes qui reviennent ;
   - joies et tristesses disproportionnées ;
   - points sensibles.
2. **L'examen des affections** de saint François de Sales (*Introduction*, Ve p., ch. VII) : amour, haine, désir, crainte, espérance, tristesse, joie. C'est l'image du luth qu'on accorde corde par corde.
3. **Choix libre** de la passion qui semble dominer, ou « pas encore clair ». Un bouton envoie vers l'examen particulier avec ce défaut présélectionné.

## Défauts et sources (`src/data/defauts.ts`)

Chaque défaut a :
- au moins trois parties ;
- au moins quatre questions ;
- trois moyens ou plus ;
- une ligne de sources.

Un test vérifie que les défauts rattachés à un tempérament citent Hock.

| Groupe | Défauts | Sources principales |
|---|---|---|
| Bilieux (Hock II) | orgueil, colère, obstination, impatience et mépris, dureté, précipitation | Tronson (orgueil, présomption, jugement et volonté propres, charité) ; Grenade ch. IV, IX ; Manuel (colère) |
| Sanguin (Hock III) | vanité, inconstance, dissipation, recherche du plaisir, jugements hâtifs | Tronson (vanité, mortification des sens) ; Beaudenom ; Scaramelli n° 44 |
| Mélancolique (Hock IV) | tristesse, irrésolution, susceptibilité, ressentiment, rumination, scrupule | Faber ch. XIII, XVII ; Rodriguez IIe p. tr. III ch. XXII ; Scaramelli ; Tronson (charité, amour des ennemis, paix intérieure) |
| Flegmatique (Hock V) | paresse, tiédeur, indifférence, faiblesse devant l'occasion | Tronson (oisiveté, tiédeur) ; Grenade ch. X ; Manuel (paresse, respect humain) ; Scaramelli n° 43 |
| Communs | médisance, envie, intempérance | Grenade ch. VII, VIII, XI ; Manuel ; François de Sales Ve p. ch. VI |

La tristesse porte une mention : si elle est profonde et durable, elle demande un médecin.
