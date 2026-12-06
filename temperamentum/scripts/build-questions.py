#!/usr/bin/env python3
"""Source d'édition de la banque de questions.

Ce script est l'unique endroit où l'on rédige les items. Il écrit
src/data/questions.json (l'artefact versionné lu par le site et le moteur).
Usage : python3 scripts/build-questions.py

Poids : [C, S, M, P] = bilieux (colérique), sanguin, mélancolique, flegmatique.
Un poids positif signifie « l'accord avec l'énoncé va dans le sens de ce
tempérament » ; un poids négatif, l'inverse. Magnitude 2 = trait caractéristique
ou critère fondamental de réaction ; 1 = trait d'appoint.
"""
import json, os

DOMAINS = [
    ("reactions", "Réactions spontanées"),
    ("colere", "Colère et contrariétés"),
    ("joie", "Joie et enthousiasme"),
    ("relations", "Relations et attachements"),
    ("travail", "Travail et persévérance"),
    ("decisions", "Décisions et obstacles"),
    ("interieur", "Vie intérieure, mémoire, imagination"),
    ("quotidien", "Habitudes et vie quotidienne"),
]

# (id, texte, [C,S,M,P], critère, source, justification)
L = {}
L["reactions"] = [
 ("r01", "Quand une nouvelle me touche, je réagis sur-le-champ, avant d'avoir réfléchi.", [2,2,-2,-2], "rapidité",
  "Hock I.II-III (question 1-2) ; Bruehl I (quick/slow)",
  "Critère fondamental : promptitude de la réaction. Sépare les tempéraments prompts (bilieux, sanguin) des lents (mélancolique, flegmatique)."),
 ("r02", "Il me faut du temps pour sentir pleinement ce qu'un événement me fait ; l'effet vient après coup, parfois le lendemain.", [-1,-1,2,-1], "rapidité / profondeur",
  "Hock I.III (offense ressentie « quelques heures plus tard ») ; IV.I",
  "Réaction différée mais réelle : marque propre du mélancolique, à distinguer de l'absence de réaction du flegmatique."),
 ("r03", "Une forte émotion d'hier est encore vive en moi aujourd'hui dès que j'y repense.", [2,-2,2,-2], "durée",
  "Hock I.II (question 3) ; Aumann, ch. 6 (durée de l'impression)",
  "Critère fondamental : durée de l'impression. Sépare bilieux et mélancolique (impression durable) de sanguin et flegmatique (impression fugitive)."),
 ("r04", "Peu de choses parviennent réellement à m'émouvoir.", [-1,-1,-1,2], "intensité",
  "Hock V.I ; Aumann (flegmatique « rarement ému ») ; Tanquerey, Précis, app. II (« sang-froid »)",
  "Faible excitabilité générale. Le mélancolique, dont la première impression est faible mais la suite profonde, est noté en sens contraire."),
 ("r05", "Mes émotions se lisent aussitôt sur mon visage ou dans mes paroles.", [0,2,-2,-1], "expression extérieure",
  "Hock VII (traits : sanguin « emotions readily expressed » ; bilieux « not freely expressed, except anger »)",
  "Mesure l'expression et non l'intensité : évite de confondre émotion vive et émotion visible."),
 ("r06", "Il m'arrive d'être profondément remué intérieurement sans que personne autour de moi ne s'en aperçoive.", [0,-1,2,-1], "intérieur / extérieur",
  "Hock IV.II.1 ; Snowden cité par Bruehl II (« outward passivity but inward intensity »)",
  "Contre-épreuve de r05 : intensité intérieure sans manifestation, trait mélancolique."),
 ("r07", "Je passe facilement du rire à la contrariété, ou l'inverse, dans la même heure.", [-1,2,-1,-2], "mobilité",
  "Hock III.II.2 ; Tanquerey, Synopsis II §117 a ; Précis app. II (« volatile »)",
  "Mobilité affective : trait distinctif du sanguin."),
 ("r08", "Mon humeur reste à peu près égale d'un jour à l'autre, quoi qu'il arrive.", [0,-2,-1,2], "mobilité (inversée)",
  "Hock VII (flegmatique : « constancy of mood ») ; Snowden cité par Bruehl II",
  "Item inversé de r07 ; constance d'humeur du flegmatique."),
 ("r09", "Une impression nouvelle chasse vite la précédente.", [-2,2,-2,0], "durée / mobilité",
  "Hock III.II.1-2 (« new impressions have already captured his attention »)",
  "Brièveté de l'impression par remplacement : sanguin. Le flegmatique reçoit peu d'impressions nouvelles (poids nul)."),
 ("r10", "Une impression répétée s'enfonce en moi un peu plus à chaque fois, jusqu'à devenir difficile à déloger.", [1,-1,2,-1], "profondeur",
  "Hock IV.I (image du pieu enfoncé à coups répétés) ; Aumann (« after repeated impressions »)",
  "Approfondissement par répétition : mécanisme que Hock donne comme clef du mélancolique."),
 ("r11", "Devant un événement inattendu, mon premier mouvement est d'attendre et d'observer.", [-2,-2,2,2], "rapidité (inversée)",
  "Hock I.II (question 2 : « remain calm and wait »)",
  "Item inversé de r01 ; sert aussi de contrôle de cohérence."),
]
L["colere"] = [
 ("k01", "Lorsqu'on me blesse, je riposte aussitôt, par un mot ou par un geste.", [2,1,-2,-2], "rapidité de la riposte",
  "Hock I.III (« oppose an insult immediately ») ; II.II.2",
  "Épreuve de l'offense, que Hock tient pour le moyen le plus pratique de discernement."),
 ("k02", "Une offense me laisse d'abord sans voix ; les mots justes ne me viennent que plus tard.", [-2,-1,2,-1], "réaction intérieure différée",
  "Hock I.III (« do not find the right words nor the courage for a reply »)",
  "Distingue le mélancolique du bilieux parmi ceux qui gardent l'offense."),
 ("k03", "Je ne parviens pas à rester fâché plus d'une heure ou deux, même si je l'ai décidé.", [-2,2,-2,1], "durée",
  "Hock I.III (« at most an hour or two ») ; III.IV.1 f",
  "Brièveté du ressentiment : sanguin, et secondairement flegmatique."),
 ("k04", "Longtemps après une offense sérieuse, y repenser me remet dans le même état.", [2,-2,2,-2], "durée / reviviscence",
  "Hock I.II question 3, I.III ; IV.V.3 c",
  "Reviviscence de l'impression au souvenir. Reprise de r03 dans un autre contexte (contrôle)."),
 ("k05", "Une remarque désobligeante me laisse à peu près indifférent.", [-2,-1,-2,2], "intensité",
  "Hock V.III.2 ; Aumann (« not easily irritated by insults »)",
  "Faible réaction à l'offense : flegmatique."),
 ("k06", "Je passe sans difficulté sur une première offense ; ce sont les offenses répétées qui finissent par me marquer profondément.", [-1,-1,2,-1], "profondeur par répétition",
  "Hock IV.V.3 c (« the first offense he ignores quite easily »)",
  "Application à l'offense du mécanisme de r10."),
 ("k07", "Quand on me contredit, je sens monter en moi le besoin d'avoir le dernier mot.", [2,0,-1,-2], "réaction à l'opposition",
  "Hock II.II.1 b ; Bruehl I (« brook no interference »)",
  "Réaction énergique à la résistance : bilieux."),
 ("k08", "Après avoir éclaté, je redeviens vite aimable, sans arrière-pensée.", [-1,2,-2,0], "durée (après éclat)",
  "Hock III.IV.1 f ; McIntyre cité par Bruehl II (« quick to anger, equally quick to regret »)",
  "Sépare la colère sanguine (feu de paille) de la colère bilieuse (durable)."),
 ("k09", "J'évite durablement les personnes qui m'ont fait du tort.", [1,-2,2,-1], "persistance de l'aversion",
  "Hock I.III ; IV.V.3 c",
  "Persistance de l'aversion, surtout mélancolique ; présente aussi chez le bilieux."),
]
L["joie"] = [
 ("j01", "Je m'enthousiasme vite pour une idée ou un projet nouveau.", [1,2,-1,-2], "excitabilité (joie)",
  "Hock III.III.5 c ; Bruehl II ; Hock II.I",
  "Promptitude de l'enthousiasme ; commun au sanguin et, à un moindre degré ici, au bilieux."),
 ("j02", "Mes enthousiasmes retombent aussi vite qu'ils sont venus.", [-2,2,-1,0], "durée (joie)",
  "Hock III.III.5 b-c ; Tanquerey, Synopsis II §117 a",
  "Sépare l'enthousiasme sanguin de l'enthousiasme bilieux par la durée."),
 ("j03", "Je vois spontanément le bon côté d'une situation et je compte que tout s'arrangera.", [1,2,-2,0], "tonalité affective",
  "Hock III.II.4 ; Snowden cité par Bruehl II",
  "Optimisme natif du sanguin ; assurance du bilieux."),
 ("j04", "Dans une affaire, je remarque d'abord ce qui risque de mal tourner.", [-1,-2,2,0], "tonalité affective (inversée)",
  "Hock IV.V.3 e ; Tanquerey, Précis app. II ; Bruehl II",
  "Item inversé de j03 ; pente mélancolique à voir le côté sombre."),
 ("j05", "Les plaisirs simples et tranquilles me suffisent ; je ne demande pas beaucoup à la vie.", [-2,0,-1,2], "aspiration",
  "Hock V.III.3 ; V.IV.2",
  "Absence d'ambition du flegmatique, opposée à l'aspiration bilieuse."),
 ("j06", "Je ne me contente pas de l'ordinaire : il me faut viser quelque chose de grand.", [2,-1,0,-2], "aspiration",
  "Hock II.I ; Tanquerey, Synopsis II §117 c ; Bruehl II (sanguin « satisfied with moderate successes »)",
  "Item inversé de j05 ; aspiration aux grandes choses du bilieux."),
 ("j07", "La variété m'est nécessaire : la répétition m'ennuie rapidement.", [0,2,-1,-2], "mobilité des intérêts",
  "Hock III.II.2 (« loves variety in everything ») ; Snowden cité par Bruehl II (flegmatique)",
  "Mobilité des intérêts : sanguin ; contraire du flegmatique."),
 ("j08", "Il y a au fond de moi une note de gravité, voire de tristesse, même quand tout va bien.", [-1,-2,2,-1], "tonalité de fond",
  "Hock IV.II.3 (« a weeping of the heart ») ; Snowden cité par Bruehl II",
  "Fond de gravité du mélancolique, indépendant des circonstances."),
 ("j09", "J'aime plaisanter, taquiner et amuser la compagnie.", [0,2,-1,-1], "expansion",
  "Hock III.II.4 ; III.IV.1 b",
  "Vivacité expansive du sanguin."),
]
L["relations"] = [
 ("l01", "Je lie conversation sans effort avec des inconnus.", [1,2,-2,-1], "ouverture",
  "Hock III.IV.1 a ; IV.III.1 ; VII",
  "Facilité de contact : sanguin ; contraire du mélancolique."),
 ("l02", "Je préfère un petit nombre d'amis éprouvés à un large cercle de connaissances.", [0,-2,2,0], "sélectivité des attachements",
  "Hock VII (mélancolique : « narrow range of friends » ; sanguin : « not selective »)",
  "Profondeur contre étendue des attachements."),
 ("l03", "Dans un groupe, je prends naturellement la direction des choses.", [2,-1,-1,-2], "initiative / ascendant",
  "Hock II.I.4 ; VII (sanguin : « is a follower ») ; Aumann",
  "Ascendant spontané du bilieux."),
 ("l04", "Je me range volontiers à l'avis des autres plutôt que de défendre le mien.", [-2,1,1,1], "initiative (inversée)",
  "Hock VII (sanguin et mélancolique : « compliant and yielding ») ; IV.III.2",
  "Item inversé de l03 ; isole le bilieux des trois autres."),
 ("l05", "Je confie difficilement ce que j'ai sur le cœur, même quand j'en éprouve le besoin.", [0,-2,2,-1], "réserve",
  "Hock IV.III.1 (« wants to manifest himself, but cannot »)",
  "Réserve subie du mélancolique, opposée à la candeur du sanguin."),
 ("l06", "Les marques de tendresse et les effusions me mettent mal à l'aise.", [2,-2,-1,0], "sensibilité tendre",
  "Hock II.II.4 ; Bruehl I (« little use for sentiment »)",
  "Peu de goût du bilieux pour le sentiment."),
 ("l07", "Le chagrin d'autrui me touche vivement et je cherche aussitôt à consoler.", [-2,1,2,-1], "compassion",
  "Hock IV.IV.3 ; III.IV.1 d ; Aumann",
  "Compassion vive : mélancolique (profonde) et sanguin (prompte)."),
 ("l08", "Je me méfie facilement : un mot sec suffit à me rendre réservé envers quelqu'un.", [0,-1,2,-1], "susceptibilité",
  "Hock I.IV ; IV.V.3 a, d ; Bruehl II",
  "Défiance et susceptibilité du mélancolique."),
 ("l09", "Je supporte mal qu'on fasse les choses moins bien ou moins vite que moi.", [2,0,0,-2], "impatience envers autrui",
  "Hock II.II.1 d ; Aumann (« impatience with persons who are less talented »)",
  "Impatience du bilieux ; indifférence du flegmatique."),
 ("l10", "On me dit facile à vivre : je m'accommode de presque tout le monde.", [-2,1,-1,2], "accommodement",
  "Hock I.IV ; III.IV.4 ; V.III.2",
  "Bonne nature du flegmatique, souplesse du sanguin."),
 ("l11", "Reprendre quelqu'un me coûte : ou bien je me tais trop longtemps, ou bien je le fais maladroitement.", [-2,-1,2,0], "correction d'autrui",
  "Hock IV.V.3 f ; III.IV.1 e",
  "Difficulté propre au mélancolique ; le sanguin et le bilieux reprennent sans peine."),
 ("l12", "Je suis sensible aux compliments et j'aime qu'on me remarque.", [0,2,-1,-1], "rapport à l'estime",
  "Hock III.III.1 ; IV.III.5",
  "Complaisance du sanguin ; le mélancolique redoute plutôt d'être mis en avant."),
 ("l13", "Je redoute beaucoup plus l'humiliation que je ne recherche les honneurs.", [-1,-1,2,-1], "rapport à l'estime",
  "Hock IV.III.5 ; III.III.1 (trois formes de l'amour-propre)",
  "Forme mélancolique de l'amour-propre, distincte de l'ambition bilieuse et de la vanité sanguine."),
]
L["travail"] = [
 ("t01", "L'inaction me pèse : il me faut toujours une tâche en cours.", [2,0,-1,-2], "besoin d'activité",
  "Hock II.III ; Aumann (« inactivity is repugnant to them »)",
  "Tempérament actif du bilieux ; passivité du flegmatique."),
 ("t02", "Je commence volontiers beaucoup de choses, mais j'en termine peu.", [-2,2,0,-1], "persistance (inversée)",
  "Hock III.III.5 b ; VII (« little perseverance ») ; MacCunn cité par Bruehl II",
  "Inconstance dans l'effort : sanguin."),
 ("t03", "Une fois lancé, je vais jusqu'au bout, même quand l'intérêt est retombé.", [2,-2,0,1], "persistance",
  "Hock II.I.2 ; VII (bilieux et flegmatique : « marked tendency to persevere »)",
  "Item inversé de t02. La persistance n'est pas confondue avec l'intensité : le flegmatique persévère sans ardeur."),
 ("t04", "Je travaille lentement, mais avec soin et régularité.", [-1,-2,1,2], "rythme de l'action",
  "Hock V.III.1 ; IV.III.4 ; Aumann ; Tanquerey, Synopsis II §117 d",
  "Lenteur appliquée : flegmatique, et mélancolique à un moindre degré."),
 ("t05", "Je travaille vite ; la lenteur des choses m'impatiente.", [2,1,-2,-2], "rythme de l'action",
  "Hock II.III (« works quickly and diligently ») ; VII",
  "Item inversé de t04 ; reprise du critère de rapidité dans le travail."),
 ("t06", "Sans y être obligé, je choisis d'ordinaire le repos plutôt que l'effort.", [-2,0,0,2], "inclination au repos",
  "Hock V.II.2 ; V.IV.1",
  "Disposition fondamentale du flegmatique selon Hock."),
 ("t07", "Un travail de longue patience, sans éclat, ne me rebute pas.", [0,-2,1,2], "patience",
  "Aumann (flegmatique : recherche longue et patiente) ; Hock III.II.1",
  "Patience méthodique, opposée au goût sanguin du travail léger et remarqué."),
 ("t08", "Je préfère les tâches variées et vivantes à celles qui demandent une longue réflexion.", [0,2,-2,0], "profondeur de l'application",
  "Hock III.II.1 ; IV.II.1",
  "Superficialité sanguine contre réflexion mélancolique."),
 ("t09", "Les détails pratiques m'échappent : je suis souvent absorbé dans mes pensées.", [-1,-2,2,-1], "attention au dehors",
  "Hock IV.II.2 ; III.II.3 (le sanguin « has an eye for details »)",
  "Absorption intérieure du mélancolique."),
 ("t10", "On peut compter sur moi pour un effort bref et vif plus que pour un effort prolongé.", [-1,2,-1,-1], "persistance (inversée)",
  "Hock III.III.5 b-c ; Bruehl II",
  "Reprise de t02 sous une autre forme (contrôle)."),
 ("t11", "Quand je travaille seul, j'avance mieux qu'en équipe.", [1,-2,2,0], "sociabilité dans l'action",
  "Hock VII (mélancolique : « prefers to work alone ») ; II.II.1 c ; VII (sanguin : « prefers group activities »)",
  "Goût du travail solitaire : mélancolique ; aussi bilieux, par confiance en soi."),
]
L["decisions"] = [
 ("d01", "Je me décide vite, quitte à corriger ensuite.", [2,2,-2,-1], "rapidité de décision",
  "Hock VII (« impetuous and impulsive ») ; IV.III.2 ; Garrigou-Lagrange, Trois Âges II, ch. 23 (précipitation)",
  "Promptitude de décision : tempéraments actifs."),
 ("d02", "Je pèse si longtemps le pour et le contre que l'occasion passe parfois.", [-2,-1,2,1], "irrésolution",
  "Hock IV.III.2 (« a man of missed opportunities ») ; Aumann (flegmatique)",
  "Item inversé de d01 ; irrésolution du mélancolique."),
 ("d03", "Un obstacle me stimule : il redouble mon énergie.", [2,-1,-2,-1], "réaction à l'obstacle",
  "Hock II.I.2 ; Aumann",
  "Marque la plus nette du bilieux."),
 ("d04", "Devant une difficulté, je suis tenté d'abandonner.", [-2,1,2,0], "réaction à l'obstacle (inversée)",
  "Hock IV.III.3 ; questionnaire n° 24 (rapporté au sanguin et au mélancolique)",
  "Item inversé de d03."),
 ("d05", "Je contourne les difficultés plutôt que de les affronter de front.", [-2,0,0,2], "réaction à l'obstacle",
  "Aumann (« avoid difficulties rather than attacking them »)",
  "Manière flegmatique devant l'obstacle : ni l'assaut ni le découragement."),
 ("d06", "Quand j'ai arrêté un parti, il est très difficile de m'en faire changer.", [2,-2,0,1], "fixité de la résolution",
  "Hock II.II.1 b ; Bruehl II (le flegmatique « will do things his own way »)",
  "Ténacité de la résolution."),
 ("d07", "Un argument nouveau ou un avis convaincant me fait aisément changer de projet.", [-2,2,0,-1], "fixité (inversée)",
  "Hock III.II.2 (« may readily upset the plans »)",
  "Item inversé de d06 (contrôle de cohérence)."),
 ("d08", "Je me lance sans trop mesurer les difficultés, persuadé que cela réussira.", [1,2,-2,-1], "prévision des obstacles",
  "Hock III.III.5 b ; II.I (« imprudent haste »)",
  "Confiance irréfléchie : sanguin, et bilieux par précipitation."),
 ("d09", "Avant une démarche nouvelle ou désagréable, je me sens pris de crainte et je la retarde.", [-2,-1,2,-1], "appréhension",
  "Hock IV.III.3 (« pusillanimous and timid »)",
  "Retard par crainte : mélancolique."),
 ("d10", "Je remets à plus tard par simple inertie, sans inquiétude particulière.", [-2,0,-1,2], "inertie",
  "Hock V.II ; Bruehl II (« native inertia »)",
  "Retard par inertie : flegmatique. Posé à côté de d09 pour ne pas confondre les deux lenteurs."),
 ("d11", "Dans le danger ou l'urgence, je garde mon sang-froid.", [1,-1,-2,2], "maîtrise dans l'urgence",
  "Hock V.III.2 ; J. Müller cité par Bruehl I, n. 8 ; Bruehl I (bilieux : « mental poise »)",
  "Calme du flegmatique ; assurance du bilieux ; trouble du mélancolique."),
]
L["interieur"] = [
 ("v01", "Je reviens souvent, en pensée, sur des événements anciens.", [0,-2,2,-1], "mémoire affective",
  "Hock IV.II.1 (« dwells with pleasure upon the past »)",
  "Tournure rétrospective du mélancolique."),
 ("v02", "Je rumine longtemps ce qui m'a contrarié.", [1,-2,2,-2], "persistance de la préoccupation",
  "Hock IV.II.1, IV.V.3 e ; I.III",
  "Persistance intérieure ; reprise de k04 dans la vie intérieure."),
 ("v03", "J'oublie vite les mauvais moments ; ils ne me laissent guère de trace.", [-1,2,-2,1], "durée (inversée)",
  "Hock III.IV.4 ; V.I",
  "Item inversé de v02."),
 ("v04", "Mon imagination grossit les difficultés ou les torts qu'on m'a faits.", [0,-1,2,-2], "imagination",
  "Hock IV.V.3 e ; Bruehl II (« his imagination magnifies everything »)",
  "Rôle de l'imagination chez le mélancolique."),
 ("v05", "Mon attention se laisse facilement distraire par ce qui se passe autour de moi.", [-1,2,-2,-1], "attention",
  "Hock III.II.3 ; III.III.5 e",
  "Activité des sens et distraction du sanguin."),
 ("v06", "Je me concentre aisément et longtemps sur un seul objet.", [2,-2,1,0], "attention (inversée)",
  "Hock II.III (« concentrate his attention upon one point ») ; Aumann",
  "Item inversé de v05 ; puissance de concentration du bilieux."),
 ("v07", "Je m'inquiète à l'avance de malheurs possibles.", [-1,-2,2,-1], "anticipation anxieuse",
  "Hock VII (« crosses bridges before coming to them ») ; IV.V.3 d",
  "Inquiétude d'anticipation du mélancolique."),
 ("v08", "Je m'examine peu : rentrer en moi-même ne m'est pas naturel.", [0,2,-2,1], "intériorité (inversée)",
  "Hock III.II.3 ; III.III.5 d",
  "Tendance du sanguin vers l'extérieur ; contraire du mélancolique."),
 ("v09", "Ce qui se passe autour de moi m'intéresse médiocrement.", [-1,-2,0,2], "intérêt pour le dehors",
  "Hock V.II.1 ; VII (« indifferent to external affairs »)",
  "Première disposition fondamentale du flegmatique selon Hock."),
 ("v10", "L'apparence — la mienne et celle des autres, la tenue, l'élégance — retient mon attention.", [0,2,-1,-1], "tendance à l'extérieur",
  "Hock III.II.3 ; III.III.1",
  "Attrait du sanguin pour l'extérieur."),
]
L["quotidien"] = [
 ("h01", "Mes gestes et ma démarche sont vifs et décidés.", [2,2,-2,-2], "rapidité (motricité)",
  "Hock I.III (démarche) ; VII (« quick and decisive in movements »)",
  "Indice extérieur que Hock retient (la démarche), à l'exclusion des signes physiques qu'il rejette."),
 ("h02", "On me dit lent à me mettre en train.", [-2,-2,2,2], "rapidité (inversée)",
  "Hock I.III ; IV.II.4 ; V.II.2",
  "Item inversé de h01, appuyé sur le regard d'autrui."),
 ("h03", "Je parle beaucoup et de tout.", [-1,2,-2,-1], "parole",
  "Hock III.II.3 (« talks about everything ») ; I.IV",
  "Loquacité du sanguin."),
 ("h04", "Je parle peu, brièvement, et je vais droit au fait.", [2,-2,0,1], "parole (inversée)",
  "Hock II.III (« brief and definite ») ; Aumann (flegmatique : parole mesurée)",
  "Item inversé de h03 ; brièveté du bilieux."),
 ("h05", "Je cherche parfois mes mots et laisse des phrases inachevées, surtout si l'on me presse.", [-2,-2,2,0], "parole",
  "Hock IV.III.4 b",
  "Lenteur de parole du mélancolique, distincte du simple silence."),
 ("h06", "Une vie réglée, aux habitudes fixes, me convient parfaitement.", [0,-2,0,2], "régularité",
  "Snowden cité par Bruehl II (« jogs along in traditional grooves ») ; Hock III.V.3",
  "Régularité native du flegmatique ; le sanguin en a besoin mais n'y est pas porté."),
 ("h07", "Me priver d'un plaisir de table ou d'un confort me coûte beaucoup.", [-2,2,0,2], "rapport aux aises",
  "Hock III.III.4 ; V.IV.1 ; II.III",
  "Attachement aux aises : sanguin et flegmatique ; le bilieux s'en prive aisément."),
 ("h08", "Je supporte assez bien la douleur physique ou l'inconfort sans me plaindre.", [2,-2,-1,1], "endurance",
  "Hock II.III (« patient and firm in endurance of physical pains ») ; V.III.2 ; IV.II.4",
  "Endurance du bilieux ; crainte de la souffrance chez le mélancolique."),
 ("h09", "Je m'adapte sans peine aux changements de lieu, d'horaire ou d'entourage.", [0,2,-2,-1], "adaptabilité",
  "Hock VII (sanguin : « welcomes changes ») ; Bruehl II",
  "Souplesse d'adaptation du sanguin."),
]

# Situations : (id, domaine, énoncé, [(tempérament, texte)...] dans l'ordre d'affichage, critère, source, justification)
S = [
 ("s01", "colere", "Devant témoins, quelqu'un vous adresse un reproche injuste. Votre mouvement le plus naturel :", [
   ("M", "Je me tais, troublé ; c'est plus tard que j'en ressens toute la morsure."),
   ("S", "Je m'emporte un instant, puis l'incident est clos pour moi avant la fin de la journée."),
   ("P", "Je laisse dire ; cela ne me trouble guère, ni sur le moment ni après."),
   ("C", "Je réponds sur-le-champ, fermement, et l'affaire me reste longtemps sur le cœur.")],
  "rapidité × durée (offense)", "Hock I.III",
  "Transpose en une seule situation l'arbre de questions de Hock sur l'offense."),
 ("s02", "travail", "On vous confie un travail long et difficile, sans échéance pressante.", [
   ("S", "Je démarre avec entrain, mais j'ai besoin de nouveauté pour ne pas me lasser."),
   ("P", "Je m'y mets sans hâte et j'avance un peu chaque jour, du même pas."),
   ("C", "Je m'y attaque aussitôt et je n'aime pas m'arrêter avant d'en voir le bout."),
   ("M", "Je réfléchis longuement à la manière de m'y prendre et tarde à commencer, par crainte de mal faire.")],
  "rapidité × persistance (travail)", "Hock II.III, III.III.5, IV.III.2-4, V.III.1",
  "Sépare quatre rapports à l'effort long."),
 ("s03", "decisions", "Un projet qui vous tenait à cœur échoue.", [
   ("P", "Je prends la chose calmement ; ce n'était peut-être pas si important."),
   ("C", "Je cherche tout de suite un autre moyen d'arriver au même but."),
   ("M", "J'y repense longtemps et j'en tire une conclusion plutôt sombre."),
   ("S", "Je suis déçu sur le moment, puis je passe à autre chose sans trop y penser.")],
  "réaction à l'échec", "Hock II.I.2, III.II.4, IV.III.3, V.III.2",
  "Réaction à l'échec : énergie, oubli, abattement, calme."),
 ("s04", "relations", "Vous arrivez dans une assemblée où vous ne connaissez presque personne.", [
   ("C", "Je repère qui je dois voir ou ce qui m'intéresse, et j'y vais directement."),
   ("M", "Je reste en retrait et j'observe ; je préférerais une conversation à deux."),
   ("S", "Je vais vers les gens et, en un quart d'heure, je cause avec plusieurs."),
   ("P", "Je m'installe tranquillement ; qu'on vienne à moi ou non m'est assez égal.")],
  "ouverture / réserve", "Hock III.IV.1 a, IV.III.1, VII",
  "Quatre attitudes en société, sans vocabulaire évaluatif."),
 ("s05", "decisions", "Il faut prendre rapidement une décision importante.", [
   ("M", "Je voudrais plus de temps ; je crains de me tromper et j'hésite jusqu'au bout."),
   ("P", "Je ne vois pas de raison de me presser ; j'attends volontiers que les choses se précisent."),
   ("S", "Je me décide vite, selon l'impression du moment — quitte à changer d'avis."),
   ("C", "Je tranche, et je m'y tiens.")],
  "rapidité × fixité (décision)", "Hock II.I, III.II.2, IV.III.2 ; Aumann",
  "Croise promptitude et tenue de la décision."),
 ("s06", "joie", "Vous recevez une très bonne nouvelle.", [
   ("P", "J'en suis content, sans agitation ; ma journée continue comme avant."),
   ("S", "Ma joie éclate : j'ai besoin de la partager tout de suite."),
   ("C", "Je m'en réjouis fortement et je pense déjà à ce que je vais en faire."),
   ("M", "Je la savoure en silence ; elle m'occupe intérieurement longtemps.")],
  "intensité, expression et durée (joie)", "Hock I.II ; III.II ; IV.II.1",
  "Applique les critères de réaction à une impression agréable, non à l'offense seule."),
 ("s07", "interieur", "Vous croisez par hasard quelqu'un qui vous a gravement manqué il y a des années.", [
   ("S", "Je l'aborde sans gêne : pour moi, c'est de l'histoire ancienne."),
   ("C", "Le grief se rallume d'un coup, et j'aurais envie de régler la question."),
   ("P", "Cela ne me fait ni chaud ni froid."),
   ("M", "Un malaise ancien remonte ; je préfère l'éviter.")],
  "reviviscence de l'impression", "Hock I.II question 3 ; IV.V.3 c",
  "Reviviscence au souvenir : troisième question de Hock."),
 ("s08", "quotidien", "Une journée entièrement libre s'offre à vous.", [
   ("M", "Je la passe volontiers seul, à lire, réfléchir ou me promener."),
   ("C", "J'en profite pour avancer un projet ; je n'aime pas perdre mon temps."),
   ("P", "Je me repose, sans programme."),
   ("S", "Je cherche de la compagnie, une sortie, quelque chose d'animé.")],
  "pente spontanée de l'activité", "Hock II.III, III.III.3, IV.II.2, V.II.2",
  "Inclination laissée à elle-même, hors de toute obligation."),
]

# Questions de contexte, non notées
M = [
 ("m01", "acquis", "Avec les années, j'ai dû beaucoup travailler sur moi pour corriger mes premières réactions.",
  "Hock I.III.2 (S. Ignace, S. François de Sales) ; Tanquerey, Synopsis II §116, §118",
  "Signale un caractère acquis susceptible de masquer le tempérament natif."),
 ("m02", "acquis", "Mes proches diraient que j'étais très différent, enfant ou adolescent, de ce que je parais aujourd'hui.",
  "Tanquerey, Synopsis II §118 (le tempérament modifié par l'éducation) ; Aumann (formation du caractère)",
  "Même objet que m01, par le regard d'autrui."),
 ("m03", "acquis", "Mon métier ou mon état de vie m'oblige à me comporter autrement que je n'y suis naturellement porté.",
  "Tanquerey, Synopsis II §119-123 (éducation, habitudes)",
  "Influence de l'habitude et du milieu sur la conduite observable."),
 ("m04", "etat", "Depuis quelques mois, je suis plus fatigué, tendu ou irritable qu'à mon ordinaire.",
  "Hock I.III.4 (la nervosité obscurcit les signes du tempérament)",
  "État nerveux actuel : motif de prudence dans la lecture du résultat."),
 ("m05", "etat", "Je traverse en ce moment une période d'épreuve, de deuil ou de grand changement.",
  "Hock I.III.4 ; principe du questionnaire (dispositions habituelles, non état du moment)",
  "Circonstance passagère pouvant colorer les réponses."),
 ("m06", "connaissance", "J'ai eu du mal à répondre à beaucoup de questions : je me connais assez mal sur ces points.",
  "Hock I.III.3 (connaissance de soi insuffisante)",
  "Hock note que le défaut de connaissance de soi fausse les réponses sans mauvaise foi."),
 ("m07", "habituel", "J'ai répondu d'après ce que je suis habituellement depuis des années, et non d'après mon humeur de ces jours-ci.",
  "Hock VII (« natural inclination rather than present practice »)",
  "Contrôle de la consigne ; un désaccord invite à refaire l'examen."),
]

# Paires de contrôle : (a, b, "meme" | "oppose")
PAIRS = [
 ("r03","k04","meme"), ("k04","v02","meme"), ("r01","d01","meme"), ("t02","t10","meme"),
 ("j02","t02","meme"), ("k03","v03","meme"), ("r01","h01","meme"), ("d02","d09","meme"),
 ("r01","r11","oppose"), ("r07","r08","oppose"), ("d06","d07","oppose"), ("v02","v03","oppose"),
 ("t02","t03","oppose"), ("h03","h04","oppose"), ("d01","d02","oppose"), ("j03","j04","oppose"),
 ("t04","t05","oppose"), ("h01","h02","oppose"), ("v05","v06","oppose"), ("d03","d04","oppose"),
 ("j05","j06","oppose"), ("l03","l04","oppose"), ("k03","k04","oppose"), ("l01","l05","oppose"),
]

def main():
    items = []
    for dom, _ in DOMAINS:
        block = []
        for (i, text, w, crit, src, why) in L[dom]:
            block.append({"id": i, "type": "likert", "domain": dom, "text": text,
                          "weights": dict(zip("CSMP", w)), "criterion": crit, "source": src, "rationale": why})
        sits = []
        for (i, d, text, opts, crit, src, why) in S:
            if d != dom: continue
            sits.append({"id": i, "type": "situation", "domain": dom, "text": text,
                         "options": [{"id": f"{i}{chr(97+k)}", "text": t, "temperament": tp} for k, (tp, t) in enumerate(opts)],
                         "criterion": crit, "source": src, "rationale": why})
        # les situations sont intercalées au milieu et à la fin du bloc
        if sits:
            mid = len(block) // 2
            block = block[:mid] + sits[:1] + block[mid:] + sits[1:]
        items += block
    ctx = [{"id": i, "type": "context", "domain": "contexte", "kind": k, "text": t, "source": s, "rationale": w,
            "criterion": "contexte (non noté)"} for (i, k, t, s, w) in M]
    out = {
        "version": "1.1.0",
        "temperaments": ["C", "S", "M", "P"],
        "domains": [{"id": d, "label": l} for d, l in DOMAINS] + [{"id": "contexte", "label": "Pour situer vos réponses"}],
        "scale": [
            {"value": -2, "label": "Pas du tout"},
            {"value": -1, "label": "Plutôt non"},
            {"value": 0, "label": "Plus ou moins"},
            {"value": 1, "label": "Plutôt oui"},
            {"value": 2, "label": "Tout à fait"},
        ],
        "items": items + ctx,
        "pairs": [{"a": a, "b": b, "relation": r} for a, b, r in PAIRS],
    }
    path = os.path.join(os.path.dirname(__file__), "..", "src", "data", "questions.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write("\n")
    n = len(out["items"])
    print(f"{n} items : {sum(1 for x in out['items'] if x['type']=='likert')} énoncés, "
          f"{sum(1 for x in out['items'] if x['type']=='situation')} situations, {len(ctx)} de contexte")
    for k, t in enumerate("CSMP"):
        pos = sum(max(x['weights'][t],0) for x in out['items'] if x['type']=='likert')
        neg = sum(-min(x['weights'][t],0) for x in out['items'] if x['type']=='likert')
        print(t, "poids +", pos, " poids −", neg)

if __name__ == "__main__":
    main()
