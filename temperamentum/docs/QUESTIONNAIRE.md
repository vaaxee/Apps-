# Banque de questions

> Fichier généré par `npm run docs` à partir de `src/data/questions.json` (version 1.1.0). Ne pas modifier à la main : éditer `scripts/build-questions.py`.

98 questions : 83 énoncés notés sur une échelle de ressemblance, 8 situations à choix unique, 7 questions de contexte non notées.

Échelle des énoncés : Pas du tout (-2), Plutôt non (-1), Plus ou moins (0), Plutôt oui (1), Tout à fait (2) ; « Je ne sais pas / cela dépend réellement » n'est pas noté.

Règle de notation d'un énoncé : la valeur de la réponse est multipliée par le poids de chaque tempérament (C bilieux, S sanguin, M mélancolique, P flegmatique). Un poids négatif fait de l'énoncé un item inversé pour ce tempérament. Règle d'une situation : l'option choisie ajoute 2 points au tempérament indiqué. Voir `SCORING.md`.

## Réactions spontanées

### r01 — Quand une nouvelle me touche, je réagis sur-le-champ, avant d'avoir réfléchi.

- **Critère** : rapidité
- **Source** : Hock I.II-III (question 1-2) ; Bruehl I (quick/slow)
- **Notation** : C +2 · S +2 · M -2 · P -2
- **Justification** : Critère fondamental : promptitude de la réaction. Sépare les tempéraments prompts (bilieux, sanguin) des lents (mélancolique, flegmatique).

### r02 — Il me faut du temps pour sentir pleinement ce qu'un événement me fait ; l'effet vient après coup, parfois le lendemain.

- **Critère** : rapidité / profondeur
- **Source** : Hock I.III (offense ressentie « quelques heures plus tard ») ; IV.I
- **Notation** : C -1 · S -1 · M +2 · P -1
- **Justification** : Réaction différée mais réelle : marque propre du mélancolique, à distinguer de l'absence de réaction du flegmatique.

### r03 — Une forte émotion d'hier est encore vive en moi aujourd'hui dès que j'y repense.

- **Critère** : durée
- **Source** : Hock I.II (question 3) ; Aumann, ch. 6 (durée de l'impression)
- **Notation** : C +2 · S -2 · M +2 · P -2
- **Justification** : Critère fondamental : durée de l'impression. Sépare bilieux et mélancolique (impression durable) de sanguin et flegmatique (impression fugitive).

### r04 — Peu de choses parviennent réellement à m'émouvoir.

- **Critère** : intensité
- **Source** : Hock V.I ; Aumann (flegmatique « rarement ému ») ; Tanquerey, Précis, app. II (« sang-froid »)
- **Notation** : C -1 · S -1 · M -1 · P +2
- **Justification** : Faible excitabilité générale. Le mélancolique, dont la première impression est faible mais la suite profonde, est noté en sens contraire.

### r05 — Mes émotions se lisent aussitôt sur mon visage ou dans mes paroles.

- **Critère** : expression extérieure
- **Source** : Hock VII (traits : sanguin « emotions readily expressed » ; bilieux « not freely expressed, except anger »)
- **Notation** : C 0 · S +2 · M -2 · P -1
- **Justification** : Mesure l'expression et non l'intensité : évite de confondre émotion vive et émotion visible.

### r06 — Il m'arrive d'être profondément remué intérieurement sans que personne autour de moi ne s'en aperçoive.

- **Critère** : intérieur / extérieur
- **Source** : Hock IV.II.1 ; Snowden cité par Bruehl II (« outward passivity but inward intensity »)
- **Notation** : C 0 · S -1 · M +2 · P -1
- **Justification** : Contre-épreuve de r05 : intensité intérieure sans manifestation, trait mélancolique.

### r07 — Je passe facilement du rire à la contrariété, ou l'inverse, dans la même heure.

- **Critère** : mobilité
- **Source** : Hock III.II.2 ; Tanquerey, Synopsis II §117 a ; Précis app. II (« volatile »)
- **Notation** : C -1 · S +2 · M -1 · P -2
- **Justification** : Mobilité affective : trait distinctif du sanguin.

### r08 — Mon humeur reste à peu près égale d'un jour à l'autre, quoi qu'il arrive.

- **Critère** : mobilité (inversée)
- **Source** : Hock VII (flegmatique : « constancy of mood ») ; Snowden cité par Bruehl II
- **Notation** : C 0 · S -2 · M -1 · P +2
- **Justification** : Item inversé de r07 ; constance d'humeur du flegmatique.

### r09 — Une impression nouvelle chasse vite la précédente.

- **Critère** : durée / mobilité
- **Source** : Hock III.II.1-2 (« new impressions have already captured his attention »)
- **Notation** : C -2 · S +2 · M -2 · P 0
- **Justification** : Brièveté de l'impression par remplacement : sanguin. Le flegmatique reçoit peu d'impressions nouvelles (poids nul).

### r10 — Une impression répétée s'enfonce en moi un peu plus à chaque fois, jusqu'à devenir difficile à déloger.

- **Critère** : profondeur
- **Source** : Hock IV.I (image du pieu enfoncé à coups répétés) ; Aumann (« after repeated impressions »)
- **Notation** : C +1 · S -1 · M +2 · P -1
- **Justification** : Approfondissement par répétition : mécanisme que Hock donne comme clef du mélancolique.

### r11 — Devant un événement inattendu, mon premier mouvement est d'attendre et d'observer.

- **Critère** : rapidité (inversée)
- **Source** : Hock I.II (question 2 : « remain calm and wait »)
- **Notation** : C -2 · S -2 · M +2 · P +2
- **Justification** : Item inversé de r01 ; sert aussi de contrôle de cohérence.

## Colère et contrariétés

### k01 — Lorsqu'on me blesse, je riposte aussitôt, par un mot ou par un geste.

- **Critère** : rapidité de la riposte
- **Source** : Hock I.III (« oppose an insult immediately ») ; II.II.2
- **Notation** : C +2 · S +1 · M -2 · P -2
- **Justification** : Épreuve de l'offense, que Hock tient pour le moyen le plus pratique de discernement.

### k02 — Une offense me laisse d'abord sans voix ; les mots justes ne me viennent que plus tard.

- **Critère** : réaction intérieure différée
- **Source** : Hock I.III (« do not find the right words nor the courage for a reply »)
- **Notation** : C -2 · S -1 · M +2 · P -1
- **Justification** : Distingue le mélancolique du bilieux parmi ceux qui gardent l'offense.

### k03 — Je ne parviens pas à rester fâché plus d'une heure ou deux, même si je l'ai décidé.

- **Critère** : durée
- **Source** : Hock I.III (« at most an hour or two ») ; III.IV.1 f
- **Notation** : C -2 · S +2 · M -2 · P +1
- **Justification** : Brièveté du ressentiment : sanguin, et secondairement flegmatique.

### k04 — Longtemps après une offense sérieuse, y repenser me remet dans le même état.

- **Critère** : durée / reviviscence
- **Source** : Hock I.II question 3, I.III ; IV.V.3 c
- **Notation** : C +2 · S -2 · M +2 · P -2
- **Justification** : Reviviscence de l'impression au souvenir. Reprise de r03 dans un autre contexte (contrôle).

### s01 — Devant témoins, quelqu'un vous adresse un reproche injuste. Votre mouvement le plus naturel :

- **Critère** : rapidité × durée (offense)
- **Source** : Hock I.III
- **Options** (dans l'ordre d'affichage) :
  - « Je me tais, troublé ; c'est plus tard que j'en ressens toute la morsure. » → mélancolique +2
  - « Je m'emporte un instant, puis l'incident est clos pour moi avant la fin de la journée. » → sanguin +2
  - « Je laisse dire ; cela ne me trouble guère, ni sur le moment ni après. » → flegmatique +2
  - « Je réponds sur-le-champ, fermement, et l'affaire me reste longtemps sur le cœur. » → bilieux +2
- **Justification** : Transpose en une seule situation l'arbre de questions de Hock sur l'offense.

### k05 — Une remarque désobligeante me laisse à peu près indifférent.

- **Critère** : intensité
- **Source** : Hock V.III.2 ; Aumann (« not easily irritated by insults »)
- **Notation** : C -2 · S -1 · M -2 · P +2
- **Justification** : Faible réaction à l'offense : flegmatique.

### k06 — Je passe sans difficulté sur une première offense ; ce sont les offenses répétées qui finissent par me marquer profondément.

- **Critère** : profondeur par répétition
- **Source** : Hock IV.V.3 c (« the first offense he ignores quite easily »)
- **Notation** : C -1 · S -1 · M +2 · P -1
- **Justification** : Application à l'offense du mécanisme de r10.

### k07 — Quand on me contredit, je sens monter en moi le besoin d'avoir le dernier mot.

- **Critère** : réaction à l'opposition
- **Source** : Hock II.II.1 b ; Bruehl I (« brook no interference »)
- **Notation** : C +2 · S 0 · M -1 · P -2
- **Justification** : Réaction énergique à la résistance : bilieux.

### k08 — Après avoir éclaté, je redeviens vite aimable, sans arrière-pensée.

- **Critère** : durée (après éclat)
- **Source** : Hock III.IV.1 f ; McIntyre cité par Bruehl II (« quick to anger, equally quick to regret »)
- **Notation** : C -1 · S +2 · M -2 · P 0
- **Justification** : Sépare la colère sanguine (feu de paille) de la colère bilieuse (durable).

### k09 — J'évite durablement les personnes qui m'ont fait du tort.

- **Critère** : persistance de l'aversion
- **Source** : Hock I.III ; IV.V.3 c
- **Notation** : C +1 · S -2 · M +2 · P -1
- **Justification** : Persistance de l'aversion, surtout mélancolique ; présente aussi chez le bilieux.

## Joie et enthousiasme

### j01 — Je m'enthousiasme vite pour une idée ou un projet nouveau.

- **Critère** : excitabilité (joie)
- **Source** : Hock III.III.5 c ; Bruehl II ; Hock II.I
- **Notation** : C +1 · S +2 · M -1 · P -2
- **Justification** : Promptitude de l'enthousiasme ; commun au sanguin et, à un moindre degré ici, au bilieux.

### j02 — Mes enthousiasmes retombent aussi vite qu'ils sont venus.

- **Critère** : durée (joie)
- **Source** : Hock III.III.5 b-c ; Tanquerey, Synopsis II §117 a
- **Notation** : C -2 · S +2 · M -1 · P 0
- **Justification** : Sépare l'enthousiasme sanguin de l'enthousiasme bilieux par la durée.

### j03 — Je vois spontanément le bon côté d'une situation et je compte que tout s'arrangera.

- **Critère** : tonalité affective
- **Source** : Hock III.II.4 ; Snowden cité par Bruehl II
- **Notation** : C +1 · S +2 · M -2 · P 0
- **Justification** : Optimisme natif du sanguin ; assurance du bilieux.

### j04 — Dans une affaire, je remarque d'abord ce qui risque de mal tourner.

- **Critère** : tonalité affective (inversée)
- **Source** : Hock IV.V.3 e ; Tanquerey, Précis app. II ; Bruehl II
- **Notation** : C -1 · S -2 · M +2 · P 0
- **Justification** : Item inversé de j03 ; pente mélancolique à voir le côté sombre.

### s06 — Vous recevez une très bonne nouvelle.

- **Critère** : intensité, expression et durée (joie)
- **Source** : Hock I.II ; III.II ; IV.II.1
- **Options** (dans l'ordre d'affichage) :
  - « J'en suis content, sans agitation ; ma journée continue comme avant. » → flegmatique +2
  - « Ma joie éclate : j'ai besoin de la partager tout de suite. » → sanguin +2
  - « Je m'en réjouis fortement et je pense déjà à ce que je vais en faire. » → bilieux +2
  - « Je la savoure en silence ; elle m'occupe intérieurement longtemps. » → mélancolique +2
- **Justification** : Applique les critères de réaction à une impression agréable, non à l'offense seule.

### j05 — Les plaisirs simples et tranquilles me suffisent ; je ne demande pas beaucoup à la vie.

- **Critère** : aspiration
- **Source** : Hock V.III.3 ; V.IV.2
- **Notation** : C -2 · S 0 · M -1 · P +2
- **Justification** : Absence d'ambition du flegmatique, opposée à l'aspiration bilieuse.

### j06 — Je ne me contente pas de l'ordinaire : il me faut viser quelque chose de grand.

- **Critère** : aspiration
- **Source** : Hock II.I ; Tanquerey, Synopsis II §117 c ; Bruehl II (sanguin « satisfied with moderate successes »)
- **Notation** : C +2 · S -1 · M 0 · P -2
- **Justification** : Item inversé de j05 ; aspiration aux grandes choses du bilieux.

### j07 — La variété m'est nécessaire : la répétition m'ennuie rapidement.

- **Critère** : mobilité des intérêts
- **Source** : Hock III.II.2 (« loves variety in everything ») ; Snowden cité par Bruehl II (flegmatique)
- **Notation** : C 0 · S +2 · M -1 · P -2
- **Justification** : Mobilité des intérêts : sanguin ; contraire du flegmatique.

### j08 — Il y a au fond de moi une note de gravité, voire de tristesse, même quand tout va bien.

- **Critère** : tonalité de fond
- **Source** : Hock IV.II.3 (« a weeping of the heart ») ; Snowden cité par Bruehl II
- **Notation** : C -1 · S -2 · M +2 · P -1
- **Justification** : Fond de gravité du mélancolique, indépendant des circonstances.

### j09 — J'aime plaisanter, taquiner et amuser la compagnie.

- **Critère** : expansion
- **Source** : Hock III.II.4 ; III.IV.1 b
- **Notation** : C 0 · S +2 · M -1 · P -1
- **Justification** : Vivacité expansive du sanguin.

## Relations et attachements

### l01 — Je lie conversation sans effort avec des inconnus.

- **Critère** : ouverture
- **Source** : Hock III.IV.1 a ; IV.III.1 ; VII
- **Notation** : C +1 · S +2 · M -2 · P -1
- **Justification** : Facilité de contact : sanguin ; contraire du mélancolique.

### l02 — Je préfère un petit nombre d'amis éprouvés à un large cercle de connaissances.

- **Critère** : sélectivité des attachements
- **Source** : Hock VII (mélancolique : « narrow range of friends » ; sanguin : « not selective »)
- **Notation** : C 0 · S -2 · M +2 · P 0
- **Justification** : Profondeur contre étendue des attachements.

### l03 — Dans un groupe, je prends naturellement la direction des choses.

- **Critère** : initiative / ascendant
- **Source** : Hock II.I.4 ; VII (sanguin : « is a follower ») ; Aumann
- **Notation** : C +2 · S -1 · M -1 · P -2
- **Justification** : Ascendant spontané du bilieux.

### l04 — Je me range volontiers à l'avis des autres plutôt que de défendre le mien.

- **Critère** : initiative (inversée)
- **Source** : Hock VII (sanguin et mélancolique : « compliant and yielding ») ; IV.III.2
- **Notation** : C -2 · S +1 · M +1 · P +1
- **Justification** : Item inversé de l03 ; isole le bilieux des trois autres.

### l05 — Je confie difficilement ce que j'ai sur le cœur, même quand j'en éprouve le besoin.

- **Critère** : réserve
- **Source** : Hock IV.III.1 (« wants to manifest himself, but cannot »)
- **Notation** : C 0 · S -2 · M +2 · P -1
- **Justification** : Réserve subie du mélancolique, opposée à la candeur du sanguin.

### l06 — Les marques de tendresse et les effusions me mettent mal à l'aise.

- **Critère** : sensibilité tendre
- **Source** : Hock II.II.4 ; Bruehl I (« little use for sentiment »)
- **Notation** : C +2 · S -2 · M -1 · P 0
- **Justification** : Peu de goût du bilieux pour le sentiment.

### s04 — Vous arrivez dans une assemblée où vous ne connaissez presque personne.

- **Critère** : ouverture / réserve
- **Source** : Hock III.IV.1 a, IV.III.1, VII
- **Options** (dans l'ordre d'affichage) :
  - « Je repère qui je dois voir ou ce qui m'intéresse, et j'y vais directement. » → bilieux +2
  - « Je reste en retrait et j'observe ; je préférerais une conversation à deux. » → mélancolique +2
  - « Je vais vers les gens et, en un quart d'heure, je cause avec plusieurs. » → sanguin +2
  - « Je m'installe tranquillement ; qu'on vienne à moi ou non m'est assez égal. » → flegmatique +2
- **Justification** : Quatre attitudes en société, sans vocabulaire évaluatif.

### l07 — Le chagrin d'autrui me touche vivement et je cherche aussitôt à consoler.

- **Critère** : compassion
- **Source** : Hock IV.IV.3 ; III.IV.1 d ; Aumann
- **Notation** : C -2 · S +1 · M +2 · P -1
- **Justification** : Compassion vive : mélancolique (profonde) et sanguin (prompte).

### l08 — Je me méfie facilement : un mot sec suffit à me rendre réservé envers quelqu'un.

- **Critère** : susceptibilité
- **Source** : Hock I.IV ; IV.V.3 a, d ; Bruehl II
- **Notation** : C 0 · S -1 · M +2 · P -1
- **Justification** : Défiance et susceptibilité du mélancolique.

### l09 — Je supporte mal qu'on fasse les choses moins bien ou moins vite que moi.

- **Critère** : impatience envers autrui
- **Source** : Hock II.II.1 d ; Aumann (« impatience with persons who are less talented »)
- **Notation** : C +2 · S 0 · M 0 · P -2
- **Justification** : Impatience du bilieux ; indifférence du flegmatique.

### l10 — On me dit facile à vivre : je m'accommode de presque tout le monde.

- **Critère** : accommodement
- **Source** : Hock I.IV ; III.IV.4 ; V.III.2
- **Notation** : C -2 · S +1 · M -1 · P +2
- **Justification** : Bonne nature du flegmatique, souplesse du sanguin.

### l11 — Reprendre quelqu'un me coûte : ou bien je me tais trop longtemps, ou bien je le fais maladroitement.

- **Critère** : correction d'autrui
- **Source** : Hock IV.V.3 f ; III.IV.1 e
- **Notation** : C -2 · S -1 · M +2 · P 0
- **Justification** : Difficulté propre au mélancolique ; le sanguin et le bilieux reprennent sans peine.

### l12 — Je suis sensible aux compliments et j'aime qu'on me remarque.

- **Critère** : rapport à l'estime
- **Source** : Hock III.III.1 ; IV.III.5
- **Notation** : C 0 · S +2 · M -1 · P -1
- **Justification** : Complaisance du sanguin ; le mélancolique redoute plutôt d'être mis en avant.

### l13 — Je redoute beaucoup plus l'humiliation que je ne recherche les honneurs.

- **Critère** : rapport à l'estime
- **Source** : Hock IV.III.5 ; III.III.1 (trois formes de l'amour-propre)
- **Notation** : C -1 · S -1 · M +2 · P -1
- **Justification** : Forme mélancolique de l'amour-propre, distincte de l'ambition bilieuse et de la vanité sanguine.

## Travail et persévérance

### t01 — L'inaction me pèse : il me faut toujours une tâche en cours.

- **Critère** : besoin d'activité
- **Source** : Hock II.III ; Aumann (« inactivity is repugnant to them »)
- **Notation** : C +2 · S 0 · M -1 · P -2
- **Justification** : Tempérament actif du bilieux ; passivité du flegmatique.

### t02 — Je commence volontiers beaucoup de choses, mais j'en termine peu.

- **Critère** : persistance (inversée)
- **Source** : Hock III.III.5 b ; VII (« little perseverance ») ; MacCunn cité par Bruehl II
- **Notation** : C -2 · S +2 · M 0 · P -1
- **Justification** : Inconstance dans l'effort : sanguin.

### t03 — Une fois lancé, je vais jusqu'au bout, même quand l'intérêt est retombé.

- **Critère** : persistance
- **Source** : Hock II.I.2 ; VII (bilieux et flegmatique : « marked tendency to persevere »)
- **Notation** : C +2 · S -2 · M 0 · P +1
- **Justification** : Item inversé de t02. La persistance n'est pas confondue avec l'intensité : le flegmatique persévère sans ardeur.

### t04 — Je travaille lentement, mais avec soin et régularité.

- **Critère** : rythme de l'action
- **Source** : Hock V.III.1 ; IV.III.4 ; Aumann ; Tanquerey, Synopsis II §117 d
- **Notation** : C -1 · S -2 · M +1 · P +2
- **Justification** : Lenteur appliquée : flegmatique, et mélancolique à un moindre degré.

### t05 — Je travaille vite ; la lenteur des choses m'impatiente.

- **Critère** : rythme de l'action
- **Source** : Hock II.III (« works quickly and diligently ») ; VII
- **Notation** : C +2 · S +1 · M -2 · P -2
- **Justification** : Item inversé de t04 ; reprise du critère de rapidité dans le travail.

### s02 — On vous confie un travail long et difficile, sans échéance pressante.

- **Critère** : rapidité × persistance (travail)
- **Source** : Hock II.III, III.III.5, IV.III.2-4, V.III.1
- **Options** (dans l'ordre d'affichage) :
  - « Je démarre avec entrain, mais j'ai besoin de nouveauté pour ne pas me lasser. » → sanguin +2
  - « Je m'y mets sans hâte et j'avance un peu chaque jour, du même pas. » → flegmatique +2
  - « Je m'y attaque aussitôt et je n'aime pas m'arrêter avant d'en voir le bout. » → bilieux +2
  - « Je réfléchis longuement à la manière de m'y prendre et tarde à commencer, par crainte de mal faire. » → mélancolique +2
- **Justification** : Sépare quatre rapports à l'effort long.

### t06 — Sans y être obligé, je choisis d'ordinaire le repos plutôt que l'effort.

- **Critère** : inclination au repos
- **Source** : Hock V.II.2 ; V.IV.1
- **Notation** : C -2 · S 0 · M 0 · P +2
- **Justification** : Disposition fondamentale du flegmatique selon Hock.

### t07 — Un travail de longue patience, sans éclat, ne me rebute pas.

- **Critère** : patience
- **Source** : Aumann (flegmatique : recherche longue et patiente) ; Hock III.II.1
- **Notation** : C 0 · S -2 · M +1 · P +2
- **Justification** : Patience méthodique, opposée au goût sanguin du travail léger et remarqué.

### t08 — Je préfère les tâches variées et vivantes à celles qui demandent une longue réflexion.

- **Critère** : profondeur de l'application
- **Source** : Hock III.II.1 ; IV.II.1
- **Notation** : C 0 · S +2 · M -2 · P 0
- **Justification** : Superficialité sanguine contre réflexion mélancolique.

### t09 — Les détails pratiques m'échappent : je suis souvent absorbé dans mes pensées.

- **Critère** : attention au dehors
- **Source** : Hock IV.II.2 ; III.II.3 (le sanguin « has an eye for details »)
- **Notation** : C -1 · S -2 · M +2 · P -1
- **Justification** : Absorption intérieure du mélancolique.

### t10 — On peut compter sur moi pour un effort bref et vif plus que pour un effort prolongé.

- **Critère** : persistance (inversée)
- **Source** : Hock III.III.5 b-c ; Bruehl II
- **Notation** : C -1 · S +2 · M -1 · P -1
- **Justification** : Reprise de t02 sous une autre forme (contrôle).

### t11 — Quand je travaille seul, j'avance mieux qu'en équipe.

- **Critère** : sociabilité dans l'action
- **Source** : Hock VII (mélancolique : « prefers to work alone ») ; II.II.1 c ; VII (sanguin : « prefers group activities »)
- **Notation** : C +1 · S -2 · M +2 · P 0
- **Justification** : Goût du travail solitaire : mélancolique ; aussi bilieux, par confiance en soi.

## Décisions et obstacles

### d01 — Je me décide vite, quitte à corriger ensuite.

- **Critère** : rapidité de décision
- **Source** : Hock VII (« impetuous and impulsive ») ; IV.III.2 ; Garrigou-Lagrange, Trois Âges II, ch. 23 (précipitation)
- **Notation** : C +2 · S +2 · M -2 · P -1
- **Justification** : Promptitude de décision : tempéraments actifs.

### d02 — Je pèse si longtemps le pour et le contre que l'occasion passe parfois.

- **Critère** : irrésolution
- **Source** : Hock IV.III.2 (« a man of missed opportunities ») ; Aumann (flegmatique)
- **Notation** : C -2 · S -1 · M +2 · P +1
- **Justification** : Item inversé de d01 ; irrésolution du mélancolique.

### d03 — Un obstacle me stimule : il redouble mon énergie.

- **Critère** : réaction à l'obstacle
- **Source** : Hock II.I.2 ; Aumann
- **Notation** : C +2 · S -1 · M -2 · P -1
- **Justification** : Marque la plus nette du bilieux.

### d04 — Devant une difficulté, je suis tenté d'abandonner.

- **Critère** : réaction à l'obstacle (inversée)
- **Source** : Hock IV.III.3 ; questionnaire n° 24 (rapporté au sanguin et au mélancolique)
- **Notation** : C -2 · S +1 · M +2 · P 0
- **Justification** : Item inversé de d03.

### d05 — Je contourne les difficultés plutôt que de les affronter de front.

- **Critère** : réaction à l'obstacle
- **Source** : Aumann (« avoid difficulties rather than attacking them »)
- **Notation** : C -2 · S 0 · M 0 · P +2
- **Justification** : Manière flegmatique devant l'obstacle : ni l'assaut ni le découragement.

### s03 — Un projet qui vous tenait à cœur échoue.

- **Critère** : réaction à l'échec
- **Source** : Hock II.I.2, III.II.4, IV.III.3, V.III.2
- **Options** (dans l'ordre d'affichage) :
  - « Je prends la chose calmement ; ce n'était peut-être pas si important. » → flegmatique +2
  - « Je cherche tout de suite un autre moyen d'arriver au même but. » → bilieux +2
  - « J'y repense longtemps et j'en tire une conclusion plutôt sombre. » → mélancolique +2
  - « Je suis déçu sur le moment, puis je passe à autre chose sans trop y penser. » → sanguin +2
- **Justification** : Réaction à l'échec : énergie, oubli, abattement, calme.

### d06 — Quand j'ai arrêté un parti, il est très difficile de m'en faire changer.

- **Critère** : fixité de la résolution
- **Source** : Hock II.II.1 b ; Bruehl II (le flegmatique « will do things his own way »)
- **Notation** : C +2 · S -2 · M 0 · P +1
- **Justification** : Ténacité de la résolution.

### d07 — Un argument nouveau ou un avis convaincant me fait aisément changer de projet.

- **Critère** : fixité (inversée)
- **Source** : Hock III.II.2 (« may readily upset the plans »)
- **Notation** : C -2 · S +2 · M 0 · P -1
- **Justification** : Item inversé de d06 (contrôle de cohérence).

### d08 — Je me lance sans trop mesurer les difficultés, persuadé que cela réussira.

- **Critère** : prévision des obstacles
- **Source** : Hock III.III.5 b ; II.I (« imprudent haste »)
- **Notation** : C +1 · S +2 · M -2 · P -1
- **Justification** : Confiance irréfléchie : sanguin, et bilieux par précipitation.

### d09 — Avant une démarche nouvelle ou désagréable, je me sens pris de crainte et je la retarde.

- **Critère** : appréhension
- **Source** : Hock IV.III.3 (« pusillanimous and timid »)
- **Notation** : C -2 · S -1 · M +2 · P -1
- **Justification** : Retard par crainte : mélancolique.

### d10 — Je remets à plus tard par simple inertie, sans inquiétude particulière.

- **Critère** : inertie
- **Source** : Hock V.II ; Bruehl II (« native inertia »)
- **Notation** : C -2 · S 0 · M -1 · P +2
- **Justification** : Retard par inertie : flegmatique. Posé à côté de d09 pour ne pas confondre les deux lenteurs.

### d11 — Dans le danger ou l'urgence, je garde mon sang-froid.

- **Critère** : maîtrise dans l'urgence
- **Source** : Hock V.III.2 ; J. Müller cité par Bruehl I, n. 8 ; Bruehl I (bilieux : « mental poise »)
- **Notation** : C +1 · S -1 · M -2 · P +2
- **Justification** : Calme du flegmatique ; assurance du bilieux ; trouble du mélancolique.

### s05 — Il faut prendre rapidement une décision importante.

- **Critère** : rapidité × fixité (décision)
- **Source** : Hock II.I, III.II.2, IV.III.2 ; Aumann
- **Options** (dans l'ordre d'affichage) :
  - « Je voudrais plus de temps ; je crains de me tromper et j'hésite jusqu'au bout. » → mélancolique +2
  - « Je ne vois pas de raison de me presser ; j'attends volontiers que les choses se précisent. » → flegmatique +2
  - « Je me décide vite, selon l'impression du moment — quitte à changer d'avis. » → sanguin +2
  - « Je tranche, et je m'y tiens. » → bilieux +2
- **Justification** : Croise promptitude et tenue de la décision.

## Vie intérieure, mémoire, imagination

### v01 — Je reviens souvent, en pensée, sur des événements anciens.

- **Critère** : mémoire affective
- **Source** : Hock IV.II.1 (« dwells with pleasure upon the past »)
- **Notation** : C 0 · S -2 · M +2 · P -1
- **Justification** : Tournure rétrospective du mélancolique.

### v02 — Je rumine longtemps ce qui m'a contrarié.

- **Critère** : persistance de la préoccupation
- **Source** : Hock IV.II.1, IV.V.3 e ; I.III
- **Notation** : C +1 · S -2 · M +2 · P -2
- **Justification** : Persistance intérieure ; reprise de k04 dans la vie intérieure.

### v03 — J'oublie vite les mauvais moments ; ils ne me laissent guère de trace.

- **Critère** : durée (inversée)
- **Source** : Hock III.IV.4 ; V.I
- **Notation** : C -1 · S +2 · M -2 · P +1
- **Justification** : Item inversé de v02.

### v04 — Mon imagination grossit les difficultés ou les torts qu'on m'a faits.

- **Critère** : imagination
- **Source** : Hock IV.V.3 e ; Bruehl II (« his imagination magnifies everything »)
- **Notation** : C 0 · S -1 · M +2 · P -2
- **Justification** : Rôle de l'imagination chez le mélancolique.

### v05 — Mon attention se laisse facilement distraire par ce qui se passe autour de moi.

- **Critère** : attention
- **Source** : Hock III.II.3 ; III.III.5 e
- **Notation** : C -1 · S +2 · M -2 · P -1
- **Justification** : Activité des sens et distraction du sanguin.

### s07 — Vous croisez par hasard quelqu'un qui vous a gravement manqué il y a des années.

- **Critère** : reviviscence de l'impression
- **Source** : Hock I.II question 3 ; IV.V.3 c
- **Options** (dans l'ordre d'affichage) :
  - « Je l'aborde sans gêne : pour moi, c'est de l'histoire ancienne. » → sanguin +2
  - « Le grief se rallume d'un coup, et j'aurais envie de régler la question. » → bilieux +2
  - « Cela ne me fait ni chaud ni froid. » → flegmatique +2
  - « Un malaise ancien remonte ; je préfère l'éviter. » → mélancolique +2
- **Justification** : Reviviscence au souvenir : troisième question de Hock.

### v06 — Je me concentre aisément et longtemps sur un seul objet.

- **Critère** : attention (inversée)
- **Source** : Hock II.III (« concentrate his attention upon one point ») ; Aumann
- **Notation** : C +2 · S -2 · M +1 · P 0
- **Justification** : Item inversé de v05 ; puissance de concentration du bilieux.

### v07 — Je m'inquiète à l'avance de malheurs possibles.

- **Critère** : anticipation anxieuse
- **Source** : Hock VII (« crosses bridges before coming to them ») ; IV.V.3 d
- **Notation** : C -1 · S -2 · M +2 · P -1
- **Justification** : Inquiétude d'anticipation du mélancolique.

### v08 — Je m'examine peu : rentrer en moi-même ne m'est pas naturel.

- **Critère** : intériorité (inversée)
- **Source** : Hock III.II.3 ; III.III.5 d
- **Notation** : C 0 · S +2 · M -2 · P +1
- **Justification** : Tendance du sanguin vers l'extérieur ; contraire du mélancolique.

### v09 — Ce qui se passe autour de moi m'intéresse médiocrement.

- **Critère** : intérêt pour le dehors
- **Source** : Hock V.II.1 ; VII (« indifferent to external affairs »)
- **Notation** : C -1 · S -2 · M 0 · P +2
- **Justification** : Première disposition fondamentale du flegmatique selon Hock.

### v10 — L'apparence — la mienne et celle des autres, la tenue, l'élégance — retient mon attention.

- **Critère** : tendance à l'extérieur
- **Source** : Hock III.II.3 ; III.III.1
- **Notation** : C 0 · S +2 · M -1 · P -1
- **Justification** : Attrait du sanguin pour l'extérieur.

## Habitudes et vie quotidienne

### h01 — Mes gestes et ma démarche sont vifs et décidés.

- **Critère** : rapidité (motricité)
- **Source** : Hock I.III (démarche) ; VII (« quick and decisive in movements »)
- **Notation** : C +2 · S +2 · M -2 · P -2
- **Justification** : Indice extérieur que Hock retient (la démarche), à l'exclusion des signes physiques qu'il rejette.

### h02 — On me dit lent à me mettre en train.

- **Critère** : rapidité (inversée)
- **Source** : Hock I.III ; IV.II.4 ; V.II.2
- **Notation** : C -2 · S -2 · M +2 · P +2
- **Justification** : Item inversé de h01, appuyé sur le regard d'autrui.

### h03 — Je parle beaucoup et de tout.

- **Critère** : parole
- **Source** : Hock III.II.3 (« talks about everything ») ; I.IV
- **Notation** : C -1 · S +2 · M -2 · P -1
- **Justification** : Loquacité du sanguin.

### h04 — Je parle peu, brièvement, et je vais droit au fait.

- **Critère** : parole (inversée)
- **Source** : Hock II.III (« brief and definite ») ; Aumann (flegmatique : parole mesurée)
- **Notation** : C +2 · S -2 · M 0 · P +1
- **Justification** : Item inversé de h03 ; brièveté du bilieux.

### s08 — Une journée entièrement libre s'offre à vous.

- **Critère** : pente spontanée de l'activité
- **Source** : Hock II.III, III.III.3, IV.II.2, V.II.2
- **Options** (dans l'ordre d'affichage) :
  - « Je la passe volontiers seul, à lire, réfléchir ou me promener. » → mélancolique +2
  - « J'en profite pour avancer un projet ; je n'aime pas perdre mon temps. » → bilieux +2
  - « Je me repose, sans programme. » → flegmatique +2
  - « Je cherche de la compagnie, une sortie, quelque chose d'animé. » → sanguin +2
- **Justification** : Inclination laissée à elle-même, hors de toute obligation.

### h05 — Je cherche parfois mes mots et laisse des phrases inachevées, surtout si l'on me presse.

- **Critère** : parole
- **Source** : Hock IV.III.4 b
- **Notation** : C -2 · S -2 · M +2 · P 0
- **Justification** : Lenteur de parole du mélancolique, distincte du simple silence.

### h06 — Une vie réglée, aux habitudes fixes, me convient parfaitement.

- **Critère** : régularité
- **Source** : Snowden cité par Bruehl II (« jogs along in traditional grooves ») ; Hock III.V.3
- **Notation** : C 0 · S -2 · M 0 · P +2
- **Justification** : Régularité native du flegmatique ; le sanguin en a besoin mais n'y est pas porté.

### h07 — Me priver d'un plaisir de table ou d'un confort me coûte beaucoup.

- **Critère** : rapport aux aises
- **Source** : Hock III.III.4 ; V.IV.1 ; II.III
- **Notation** : C -2 · S +2 · M 0 · P +2
- **Justification** : Attachement aux aises : sanguin et flegmatique ; le bilieux s'en prive aisément.

### h08 — Je supporte assez bien la douleur physique ou l'inconfort sans me plaindre.

- **Critère** : endurance
- **Source** : Hock II.III (« patient and firm in endurance of physical pains ») ; V.III.2 ; IV.II.4
- **Notation** : C +2 · S -2 · M -1 · P +1
- **Justification** : Endurance du bilieux ; crainte de la souffrance chez le mélancolique.

### h09 — Je m'adapte sans peine aux changements de lieu, d'horaire ou d'entourage.

- **Critère** : adaptabilité
- **Source** : Hock VII (sanguin : « welcomes changes ») ; Bruehl II
- **Notation** : C 0 · S +2 · M -2 · P -1
- **Justification** : Souplesse d'adaptation du sanguin.

## Pour situer vos réponses

### m01 — Avec les années, j'ai dû beaucoup travailler sur moi pour corriger mes premières réactions.

- **Critère** : contexte (non noté)
- **Source** : Hock I.III.2 (S. Ignace, S. François de Sales) ; Tanquerey, Synopsis II §116, §118
- **Notation** : aucune (avertissement « acquis »)
- **Justification** : Signale un caractère acquis susceptible de masquer le tempérament natif.

### m02 — Mes proches diraient que j'étais très différent, enfant ou adolescent, de ce que je parais aujourd'hui.

- **Critère** : contexte (non noté)
- **Source** : Tanquerey, Synopsis II §118 (le tempérament modifié par l'éducation) ; Aumann (formation du caractère)
- **Notation** : aucune (avertissement « acquis »)
- **Justification** : Même objet que m01, par le regard d'autrui.

### m03 — Mon métier ou mon état de vie m'oblige à me comporter autrement que je n'y suis naturellement porté.

- **Critère** : contexte (non noté)
- **Source** : Tanquerey, Synopsis II §119-123 (éducation, habitudes)
- **Notation** : aucune (avertissement « acquis »)
- **Justification** : Influence de l'habitude et du milieu sur la conduite observable.

### m04 — Depuis quelques mois, je suis plus fatigué, tendu ou irritable qu'à mon ordinaire.

- **Critère** : contexte (non noté)
- **Source** : Hock I.III.4 (la nervosité obscurcit les signes du tempérament)
- **Notation** : aucune (avertissement « etat »)
- **Justification** : État nerveux actuel : motif de prudence dans la lecture du résultat.

### m05 — Je traverse en ce moment une période d'épreuve, de deuil ou de grand changement.

- **Critère** : contexte (non noté)
- **Source** : Hock I.III.4 ; principe du questionnaire (dispositions habituelles, non état du moment)
- **Notation** : aucune (avertissement « etat »)
- **Justification** : Circonstance passagère pouvant colorer les réponses.

### m06 — J'ai eu du mal à répondre à beaucoup de questions : je me connais assez mal sur ces points.

- **Critère** : contexte (non noté)
- **Source** : Hock I.III.3 (connaissance de soi insuffisante)
- **Notation** : aucune (avertissement « connaissance »)
- **Justification** : Hock note que le défaut de connaissance de soi fausse les réponses sans mauvaise foi.

### m07 — J'ai répondu d'après ce que je suis habituellement depuis des années, et non d'après mon humeur de ces jours-ci.

- **Critère** : contexte (non noté)
- **Source** : Hock VII (« natural inclination rather than present practice »)
- **Notation** : aucune (avertissement « habituel »)
- **Justification** : Contrôle de la consigne ; un désaccord invite à refaire l'examen.

## Paires de contrôle de cohérence

| Questions | Relation attendue |
|---|---|
| r03 / k04 | même sens |
| k04 / v02 | même sens |
| r01 / d01 | même sens |
| t02 / t10 | même sens |
| j02 / t02 | même sens |
| k03 / v03 | même sens |
| r01 / h01 | même sens |
| d02 / d09 | même sens |
| r01 / r11 | sens opposés |
| r07 / r08 | sens opposés |
| d06 / d07 | sens opposés |
| v02 / v03 | sens opposés |
| t02 / t03 | sens opposés |
| h03 / h04 | sens opposés |
| d01 / d02 | sens opposés |
| j03 / j04 | sens opposés |
| t04 / t05 | sens opposés |
| h01 / h02 | sens opposés |
| v05 / v06 | sens opposés |
| d03 / d04 | sens opposés |
| j05 / j06 | sens opposés |
| l03 / l04 | sens opposés |
| k03 / k04 | sens opposés |
| l01 / l05 | sens opposés |
