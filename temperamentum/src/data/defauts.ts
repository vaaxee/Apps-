import type { Temperament } from '../engine/types'

/**
 * Matières d'examen particulier.
 *
 * Questions et moyens sont rédigés pour ce site : ce sont des paraphrases, jamais des reproductions.
 * Sources détaillées dans docs/EXAMEN_PARTICULIER.md.
 *
 * - `temperaments` : tempéraments pour lesquels Hock signale cette pente (ch. II à V).
 *   Simple suggestion de lecture ; jamais l'attribution d'une faute.
 * - `parties` : division du défaut en manifestations précises.
 *   On n'en combat qu'une à la fois (La Palma, ch. XI-XIII ; Rodriguez, Ire p., tr. VII).
 * - `moyens` : actes positifs « je prendrai le moyen de… » (Beaudenom, Pratique progressive, sujets d'examen).
 */
export interface Defaut {
  id: string
  nom: string
  vertu: string
  temperaments: Temperament[]
  resume: string
  parties: { id: string; label: string }[]
  questions: string[]
  moyens: string[]
  sources: string
}

const TRONSON = 'Tronson, Examens particuliers, t. II'
const GRENADE = 'Louis de Grenade, Guide des pécheurs, l. II'
const MANUEL = 'Manuel du chrétien (1793), remèdes particuliers'

export const DEFAUTS: Defaut[] = [
  // — Pentes que Hock signale chez le bilieux (ch. II)
  {
    id: 'orgueil',
    nom: 'Orgueil',
    vertu: 'Humilité',
    temperaments: ['C'],
    resume:
      "Estime désordonnée de soi : se croire supérieur, compter sur ses seules forces, refuser d'être corrigé ou aidé. Racine des autres vices selon toute la tradition.",
    parties: [
      { id: 'superiorite', label: 'Me placer intérieurement au-dessus des autres (comparaisons, mépris silencieux)' },
      { id: 'conseil', label: 'Refuser conseil, aide ou correction' },
      { id: 'tort', label: 'Ne pas reconnaître un tort, me justifier toujours' },
      { id: 'merite', label: "M'attribuer le mérite de ce qui réussit" },
    ],
    questions: [
      "Me suis-je comparé à d'autres pour me trouver meilleur, plus capable, plus lucide ?",
      "Ai-je écarté un avis parce qu'il ne venait pas de moi, ou de quelqu'un que j'estime assez ?",
      "Quand on m'a repris, ai-je cherché d'abord à me justifier plutôt qu'à voir si c'était vrai ?",
      "Ai-je entrepris quelque chose en comptant sur moi seul, sans prier ni demander conseil ?",
      'Ai-je laissé entendre, par un mot ou un silence, que le succès était mon œuvre ?',
      "Me suis-je irrité qu'on ne fasse pas les choses à ma manière ?",
      "Ai-je eu peine à dire simplement : « je me suis trompé » ?",
    ],
    moyens: [
      "Chaque fois que je me surprends à me comparer, relever aussitôt une qualité réelle de l'autre.",
      'Demander volontairement un avis, une fois par jour, sur une chose où je crois savoir.',
      "Reconnaître un tort à voix haute, sans « mais », dès que je l'aperçois.",
      "Rapporter à Dieu chaque réussite, par une courte parole intérieure.",
    ],
    sources: `Hock, ch. II ; ${TRONSON}, « De l'orgueil », « De la présomption », degrés d'humilité ; ${GRENADE}, Ire p., ch. IV.`,
  },
  {
    id: 'colere',
    nom: 'Colère',
    vertu: 'Douceur',
    temperaments: ['C'],
    resume:
      "Mouvement désordonné contre ce qui fait obstacle : il éclate en paroles dures ou se prolonge en irritation. Le combat porte d'abord sur les premiers mouvements et sur la parole.",
    parties: [
      { id: 'ton', label: 'Le ton : voix élevée, sèche, cassante' },
      { id: 'paroles', label: 'Les paroles blessantes ou humiliantes' },
      { id: 'gestes', label: "Les gestes d'impatience (soupirs, portes, objets)" },
      { id: 'duree', label: "L'irritation entretenue après coup" },
    ],
    questions: [
      "Ai-je élevé la voix, ou pris un ton sec, quand on me contrariait ?",
      "Ai-je dit une parole destinée à blesser, à rabaisser, à avoir le dernier mot ?",
      "Ai-je laissé paraître mon impatience par des gestes, des soupirs, un visage fermé ?",
      "Ai-je repris quelqu'un sous le coup de l'émotion, au lieu d'attendre d'être calme ?",
      "Ai-je ressassé ce qui m'avait irrité, et nourri l'agacement en y repensant ?",
      "Me suis-je emporté contre des choses, des retards, des machines, comme si elles me résistaient exprès ?",
      'Ai-je réparé, par un mot ou un geste, la dureté que je venais de montrer ?',
    ],
    moyens: [
      'Au premier mouvement, me taire le temps de trois respirations avant de répondre.',
      'Baisser volontairement la voix quand je sens monter la chaleur.',
      "Réparer le jour même chaque parole dure par une parole aimable envers la même personne.",
      'Différer toute correction ou tout reproche à un moment où je suis calme.',
    ],
    sources: `Hock, ch. II ; ${GRENADE}, Ire p., ch. IX ; ${MANUEL}, « contre la colère et les dissensions » ; ${TRONSON}, « De la mortification des passions ».`,
  },
  {
    id: 'obstination',
    nom: 'Obstination et jugement propre',
    vertu: 'Docilité',
    temperaments: ['C'],
    resume:
      "Attachement à son propre avis et à sa propre volonté : ne pas revenir sur une décision, vouloir avoir raison, s'acharner contre l'évidence.",
    parties: [
      { id: 'discussion', label: 'Vouloir avoir raison dans les discussions' },
      { id: 'decision', label: 'Ne pas revenir sur une décision même mauvaise' },
      { id: 'volonte', label: 'Imposer ma manière de faire aux autres' },
    ],
    questions: [
      "Ai-je prolongé une discussion pour l'emporter plutôt que pour trouver le vrai ?",
      "Ai-je écouté jusqu'au bout une raison contraire à la mienne ?",
      "Ai-je maintenu une décision alors que je voyais qu'elle était mauvaise, pour ne pas me dédire ?",
      "Ai-je cédé de bonne grâce sur une chose indifférente ?",
      "Ai-je obéi ou accepté une consigne en murmurant, ou en la faisant à ma façon ?",
      'Ai-je jugé sans appel une question que je connaissais mal ?',
    ],
    moyens: [
      "Dans une discussion, résumer d'abord honnêtement l'avis de l'autre avant de donner le mien.",
      'Céder volontairement, une fois par jour, sur une chose indifférente.',
      'Me demander, avant de trancher : « et si je me trompais ? »',
    ],
    sources: `Hock, ch. II ; ${TRONSON}, « De la mortification du propre jugement », « … de la propre volonté ».`,
  },
  {
    id: 'mepris',
    nom: 'Impatience et mépris envers les autres',
    vertu: 'Patience et estime du prochain',
    temperaments: ['C'],
    resume:
      'Exiger des autres la même rapidité et la même énergie que soi ; traiter de haut les lents, les faibles, les maladroits ; vouloir diriger.',
    parties: [
      { id: 'lents', label: 'Impatience envers les lents et les maladroits' },
      { id: 'dominer', label: 'Vouloir tout diriger, décider pour les autres' },
      { id: 'dedain', label: 'Mots ou regards de dédain' },
    ],
    questions: [
      "Ai-je pressé quelqu'un, terminé ses phrases, fait à sa place par impatience ?",
      "Ai-je montré, par un mot, un sourire ou un regard, que je le trouvais lent ou incapable ?",
      'Ai-je pris la direction de ce qui ne me regardait pas ?',
      "Ai-je méprisé intérieurement quelqu'un pour un défaut qu'il n'a pas choisi ?",
      "Ai-je reconnu le travail, l'effort ou l'avis de ceux qui m'entourent ?",
      'Ai-je été aussi exigeant pour moi que pour les autres ?',
    ],
    moyens: [
      'Laisser finir les autres : ne terminer ni leurs phrases ni leurs tâches.',
      "Remercier précisément quelqu'un pour un travail fait à sa manière.",
      "Demander l'avis des autres avant de proposer le mien.",
    ],
    sources: `Hock, ch. II ; ${TRONSON}, « De la charité envers le prochain » (défauts contre cette vertu) ; « De la patience ».`,
  },
  {
    id: 'durete',
    nom: 'Dureté de cœur',
    vertu: 'Miséricorde',
    temperaments: ['C'],
    resume:
      "Peu de compassion spontanée : ne pas voir la peine d'autrui, la juger méritée, répondre par la raison là où il fallait la bonté.",
    parties: [
      { id: 'voir', label: 'Ne pas remarquer la peine des autres' },
      { id: 'reponse', label: 'Répondre par une leçon au lieu d’une consolation' },
      { id: 'pardon', label: 'Refuser ou retarder le pardon' },
    ],
    questions: [
      "Ai-je remarqué que quelqu'un était fatigué, triste ou inquiet ?",
      "Ai-je répondu à une plainte par une leçon, un conseil sec, ou « c'est de sa faute » ?",
      "Ai-je refusé un service qui me coûtait peu ?",
      "Ai-je fait attendre un pardon qu'on me demandait, ou l'ai-je donné du bout des lèvres ?",
      'Ai-je parlé des faibles, des pauvres, des malades avec froideur ou ironie ?',
      "Ai-je prié pour ceux qui m'ont contrarié aujourd'hui ?",
    ],
    moyens: [
      "Chaque jour, faire un acte de bonté gratuit envers quelqu'un qui ne peut rien me rendre.",
      'Devant une plainte, écouter jusqu’au bout et demander « que puis-je faire ? » avant tout conseil.',
      "Nommer dans ma prière du soir une personne qui m'a déplu.",
    ],
    sources: `Hock, ch. II ; ${TRONSON}, « De la charité envers le prochain » ; Scaramelli, Guide ascétique, t. III, n° 45.`,
  },
  {
    id: 'precipitation',
    nom: 'Précipitation',
    vertu: 'Prudence',
    temperaments: ['C', 'S'],
    resume:
      "Agir, décider ou juger avant d'avoir considéré : choisir le premier moyen venu, s'engager sans peser, puis cacher l'échec.",
    parties: [
      { id: 'decider', label: 'Décider sans prendre le temps de considérer' },
      { id: 'engager', label: "M'engager à la légère (promesses, achats, projets)" },
      { id: 'cacher', label: "Dissimuler un échec au lieu de l'avouer" },
    ],
    questions: [
      'Ai-je pris une décision importante sans avoir prié, réfléchi ni consulté ?',
      'Ai-je promis ou entrepris plus que je ne pouvais tenir ?',
      'Ai-je agi sous le coup du premier mouvement, puis regretté ?',
      "Ai-je caché ou maquillé une erreur plutôt que de l'avouer ?",
      'Ai-je fait plusieurs choses à la fois, et mal, par hâte ?',
    ],
    moyens: [
      'Pour toute décision non urgente, me donner une nuit avant de répondre.',
      'Avant d’agir, nommer au moins deux moyens possibles et choisir.',
      "Avouer simplement une erreur dès que je l'ai vue.",
    ],
    sources: `Hock, ch. II et III ; ${TRONSON}, « Des règles de la prudence chrétienne ».`,
  },

  // — Pentes que Hock signale chez le sanguin (ch. III)
  {
    id: 'vanite',
    nom: 'Vanité',
    vertu: 'Humilité',
    temperaments: ['S'],
    resume:
      "Désir désordonné d'être vu, approuvé, admiré ; complaisance dans la louange ; tristesse quand elle manque.",
    parties: [
      { id: 'parler', label: 'Parler de moi, me mettre en valeur dans la conversation' },
      { id: 'louange', label: 'Rechercher ou savourer la louange' },
      { id: 'paraitre', label: "Soigner l'apparence, l'image, ce qu'on dira" },
    ],
    questions: [
      'Ai-je ramené la conversation à moi, à ce que j’ai fait, vu, réussi ?',
      'Ai-je dit ou fait quelque chose surtout pour être remarqué ?',
      "Ai-je attendu, provoqué ou savouré un compliment ?",
      "Ai-je été attristé ou piqué qu'on ne remarque pas ce que j'avais fait ?",
      'Ai-je exagéré, embelli un récit pour paraître à mon avantage ?',
      "Ai-je réglé ma conduite sur « que va-t-on penser » plutôt que sur ce qui est bien ?",
    ],
    moyens: [
      "Dans chaque conversation, m'intéresser d'abord à l'autre et ne parler de moi que si on me le demande.",
      'Faire chaque jour une bonne action que personne ne connaîtra.',
      "Accueillir un compliment d'un simple merci, sans le prolonger.",
    ],
    sources: `Hock, ch. III ; ${TRONSON}, « De la vanité », « De l'ambition » ; Faber, Progrès de l'âme, ch. XIII.`,
  },
  {
    id: 'inconstance',
    nom: 'Inconstance',
    vertu: 'Persévérance',
    temperaments: ['S'],
    resume:
      "Prendre des résolutions avec ardeur et les abandonner vite : changer de projet, de méthode, de priorité au gré de l'humeur et de la nouveauté.",
    parties: [
      { id: 'resolutions', label: 'Abandonner mes résolutions au bout de quelques jours' },
      { id: 'travail', label: 'Laisser un travail inachevé pour un autre plus attrayant' },
      { id: 'regle', label: 'Manquer à ma règle de vie (horaires, prière) dès qu’elle coûte' },
    ],
    questions: [
      "Ai-je tenu aujourd'hui la résolution de ce matin ?",
      'Ai-je quitté une tâche commencée pour une autre plus plaisante ?',
      "Ai-je fait ma prière à l'heure prévue, ou l'ai-je déplacée, raccourcie, oubliée ?",
      'Ai-je commencé quelque chose de nouveau alors que l’ancien n’était pas fini ?',
      "Ai-je cédé à l'ennui dès que l'attrait de la nouveauté est passé ?",
    ],
    moyens: [
      'Ne prendre qu’une seule résolution à la fois, petite et précise, et la noter chaque soir.',
      'Finir une tâche commencée avant d’en ouvrir une autre.',
      'Fixer l’heure de la prière et la tenir, même brève.',
    ],
    sources: `Hock, ch. III ; Scaramelli, Guide ascétique, t. III, n° 44 ; Exercices spirituels, n° 24-31.`,
  },
  {
    id: 'dissipation',
    nom: 'Dissipation et curiosité',
    vertu: 'Recueillement',
    temperaments: ['S'],
    resume:
      "Esprit tourné vers le dehors : se répandre en paroles, en nouvelles, en curiosités ; prier distrait ; vivre en surface.",
    parties: [
      { id: 'paroles', label: 'Paroles inutiles, bavardage' },
      { id: 'curiosite', label: 'Curiosité (nouvelles, écrans, affaires des autres)' },
      { id: 'priere', label: 'Distractions volontaires dans la prière' },
    ],
    questions: [
      'Ai-je parlé pour ne rien dire, ou plus longtemps que nécessaire ?',
      'Ai-je cherché à savoir ce qui ne me regardait pas ?',
      'Combien de fois ai-je consulté nouvelles, messages ou écrans sans nécessité ?',
      'Dans la prière, ai-je laissé aller mon esprit sans le ramener ?',
      'Ai-je su rester seul et silencieux un moment de la journée ?',
      "Ai-je fait les choses à moitié, l'esprit ailleurs ?",
    ],
    moyens: [
      'Me fixer des moments sans écran, et les noter.',
      "Avant chaque prière, me mettre un instant en présence de Dieu (Beaudenom).",
      'Garder un temps de silence complet chaque jour.',
    ],
    sources: `Hock, ch. III ; Beaudenom, Pratique progressive, sujets d'examen (conversations frivoles, prière) ; ${TRONSON}, « De la mortification de l'imagination », « … de la vue ».`,
  },
  {
    id: 'sensualite',
    nom: 'Recherche du plaisir',
    vertu: 'Tempérance et mortification',
    temperaments: ['S', 'P'],
    resume:
      "Chercher partout l'agréable et fuir tout ce qui coûte : confort, distraction, compagnie, plaisirs des sens ; incapacité à se priver.",
    parties: [
      { id: 'sens', label: 'Les sens : regards, écoute, goût, confort' },
      { id: 'divertissement', label: 'Le divertissement qui envahit le temps' },
      { id: 'privation', label: 'Le refus de toute privation volontaire' },
    ],
    questions: [
      'Ai-je cherché un plaisir sans autre raison que le plaisir ?',
      'Ai-je laissé mes yeux, mes oreilles se porter sur ce qui ne faisait aucun bien ?',
      'Ai-je fui une chose utile parce qu’elle était pénible ?',
      'Combien de temps ai-je donné au divertissement, et était-ce raisonnable ?',
      'Me suis-je imposé une petite privation volontaire ?',
      'Ai-je su accepter sans plainte un inconfort (froid, attente, fatigue) ?',
    ],
    moyens: [
      'Une petite privation choisie chaque jour, cachée.',
      'Garder mes regards dans la rue, sur les écrans, aux moments où je le sais nécessaire.',
      'Commencer la journée par la tâche la plus pénible.',
    ],
    sources: `Hock, ch. III et V ; ${TRONSON}, « De la mortification des sens » ; ${GRENADE}, Ire p., ch. VIII.`,
  },
  {
    id: 'jugement-hatif',
    nom: 'Jugements hâtifs',
    vertu: 'Justice et prudence dans le jugement',
    temperaments: ['S', 'M'],
    resume:
      "Juger les personnes et les choses sur une impression : sympathie ou antipathie, première apparence, un seul fait.",
    parties: [
      { id: 'personnes', label: 'Juger les personnes sur une impression' },
      { id: 'intentions', label: 'Prêter des intentions' },
      { id: 'dire', label: 'Répandre mes jugements' },
    ],
    questions: [
      "Ai-je jugé quelqu'un sur un seul fait, une seule parole, une apparence ?",
      'Mes jugements ont-ils été réglés par ma sympathie ou mon antipathie ?',
      "Ai-je supposé une mauvaise intention là où une autre explication était possible ?",
      "Ai-je communiqué à d'autres un jugement défavorable non vérifié ?",
      'Ai-je révisé un jugement quand j’ai appris davantage ?',
    ],
    moyens: [
      "Devant une action qui me déplaît, chercher deux explications favorables.",
      "Me taire sur quelqu'un tant que je n'ai pas vérifié.",
      'Noter le soir un jugement que j’ai dû corriger.',
    ],
    sources: `Hock, ch. III et IV ; ${TRONSON}, « De la charité envers le prochain » (soupçons, jugements).`,
  },

  // — Pentes que Hock signale chez le mélancolique (ch. IV)
  {
    id: 'tristesse',
    nom: 'Tristesse et découragement',
    vertu: 'Espérance et confiance en Dieu',
    temperaments: ['M'],
    resume:
      "Vue sombre des choses, abattement devant l'échec ou ses propres fautes, pensée que rien ne changera. À distinguer de la peine légitime et, si elle est profonde et durable, d'un état qui demande un médecin.",
    parties: [
      { id: 'pensees', label: 'Les pensées sombres entretenues volontairement' },
      { id: 'fautes', label: 'Le découragement après mes propres fautes' },
      { id: 'plainte', label: 'La plainte et le pessimisme dans mes paroles' },
    ],
    questions: [
      "Ai-je entretenu volontairement une pensée sombre au lieu de m'en détourner ?",
      "Après une faute, me suis-je relevé simplement, ou suis-je resté abattu ?",
      "Ai-je pensé, ou dit, que « de toute façon rien ne changera » ?",
      "Me suis-je plaint, ai-je communiqué ma tristesse autour de moi ?",
      "Ai-je remercié Dieu pour un bien précis aujourd'hui ?",
      "Ai-je fait, malgré l'humeur, ce que le devoir demandait ?",
    ],
    moyens: [
      'Le soir, nommer trois biens reçus dans la journée.',
      'Après une faute : un acte de regret, un acte de confiance, et reprendre aussitôt.',
      'Remplacer une plainte par une parole d’encouragement.',
    ],
    sources: `Hock, ch. IV ; Scaramelli, Guide ascétique, t. III, n° 42 ; ${TRONSON}, « De la paix intérieure » ; Faber, Progrès de l'âme, ch. XX.`,
  },
  {
    id: 'irresolution',
    nom: 'Irrésolution et pusillanimité',
    vertu: 'Force et magnanimité',
    temperaments: ['M'],
    resume:
      "Ne pas se décider, remettre à plus tard, reculer devant le nouveau ou le difficile par crainte d'échouer ou d'être jugé.",
    parties: [
      { id: 'decider', label: 'Hésiter indéfiniment avant de décider' },
      { id: 'remettre', label: 'Remettre à plus tard ce qui me coûte' },
      { id: 'oser', label: 'Ne pas oser (parler, entreprendre, demander)' },
    ],
    questions: [
      "Ai-je remis une décision que j'avais les moyens de prendre ?",
      'Ai-je reculé devant une chose bonne par peur d’échouer ou d’être mal vu ?',
      "Ai-je laissé passer l'occasion de dire une parole utile ?",
      "Ai-je exagéré les difficultés pour me dispenser d'agir ?",
      "Ai-je commencé, même imparfaitement, ce que je devais faire ?",
    ],
    moyens: [
      'Fixer un délai à chaque décision, et trancher à l’échéance.',
      'Faire chaque jour une petite chose qui me coûte par timidité.',
      'Commencer par cinq minutes ce que je remets.',
    ],
    sources: `Hock, ch. IV ; Scaramelli, Guide ascétique, t. III, n° 42.`,
  },
  {
    id: 'susceptibilite',
    nom: 'Susceptibilité et soupçon',
    vertu: 'Simplicité et charité',
    temperaments: ['M'],
    resume:
      "Se sentir facilement blessé, interpréter en mal, soupçonner des intentions, souffrir pour sa réputation. Faber en fait un mal très commun aux personnes pieuses.",
    parties: [
      { id: 'blesse', label: 'Me sentir blessé par des riens' },
      { id: 'soupcon', label: 'Soupçonner les intentions des autres' },
      { id: 'reputation', label: 'Me tourmenter de ce qu’on pense de moi' },
    ],
    questions: [
      "Me suis-je senti blessé par une parole, un oubli, un regard qui n'avait sans doute rien de dirigé contre moi ?",
      "Ai-je prêté à quelqu'un une intention malveillante sans preuve ?",
      "Ai-je boudé, ou pris un air froid, pour faire sentir ma peine ?",
      "Ai-je ressassé ce qu'on pouvait penser ou dire de moi ?",
      'Ai-je su demander simplement une explication au lieu de supposer ?',
      'Ai-je été aussi attentif aux blessures que je fais qu’à celles que je reçois ?',
    ],
    moyens: [
      'Chaque fois que je me sens piqué, interpréter en bien, puis passer à autre chose.',
      "Demander simplement « qu'as-tu voulu dire ? » au lieu de supposer.",
      'Confier à Dieu ma réputation par une courte prière quand j’y pense.',
    ],
    sources: `Hock, ch. IV ; Faber, Progrès de l'âme, ch. XIII ; Rodriguez, IIe p., tr. III, ch. XXII ; ${TRONSON}, « De la charité envers le prochain ».`,
  },
  {
    id: 'ressentiment',
    nom: 'Ressentiment',
    vertu: 'Pardon',
    temperaments: ['M', 'C'],
    resume:
      'Garder la blessure : ressasser une offense, entretenir une aversion, se réjouir secrètement du mal de celui qui a blessé.',
    parties: [
      { id: 'ressasser', label: 'Ressasser une offense passée' },
      { id: 'eviter', label: 'Éviter la personne, la traiter froidement' },
      { id: 'joie', label: 'Me réjouir de ses difficultés' },
    ],
    questions: [
      'Ai-je repensé volontairement à une offense, en revivant la scène ?',
      'Ai-je évité de saluer, de parler, de rendre service à celui qui m’a blessé ?',
      'Ai-je montré ma peine par un ton froid, un silence voulu ?',
      'Ai-je été content qu’il ne réussisse pas, ou qu’on le critique ?',
      "Ai-je souhaité qu'il « paie », ou cherché l'occasion de lui rendre la pareille ?",
      "Ai-je prié pour lui aujourd'hui ?",
    ],
    moyens: [
      "Prier chaque jour nommément pour la personne, et lui souhaiter un bien précis.",
      'Dire du bien d’elle quand l’occasion se présente.',
      'Couper court à la rumination en passant à une occupation.',
    ],
    sources: `Hock, ch. IV ; ${TRONSON}, « De la charité envers le prochain », « De l'amour des ennemis » ; ${MANUEL}, « contre l'envie et la haine » ; Beaudenom, sujets d'examen (aversions).`,
  },
  {
    id: 'critique',
    nom: 'Rumination des défauts d’autrui',
    vertu: 'Bienveillance',
    temperaments: ['M'],
    resume:
      "Repli sur soi et attention excessive à ce qui ne va pas chez les autres : remarquer, garder, ressasser leurs défauts.",
    parties: [
      { id: 'remarquer', label: 'Relever intérieurement les défauts des autres' },
      { id: 'commenter', label: 'Les commenter, même sans malveillance apparente' },
      { id: 'replier', label: 'Me replier sur mes griefs' },
    ],
    questions: [
      "Combien de fois ai-je remarqué intérieurement un défaut chez quelqu'un ?",
      'Ai-je vu aussi ses qualités, ses efforts ?',
      "Ai-je parlé des défauts d'un absent ?",
      'Ai-je été plus attentif aux défauts des autres qu’aux miens ?',
      'Me suis-je replié sur moi-même au lieu d’aller vers les autres ?',
    ],
    moyens: [
      "Pour chaque défaut remarqué, chercher une qualité de la même personne.",
      "Tourner l'examen vers moi : « et moi, en quoi suis-je pénible aux autres ? »",
      'Faire un pas vers quelqu’un chaque jour (une question, une attention).',
    ],
    sources: `Hock, ch. IV ; ${TRONSON}, « De la charité envers le prochain » (support des défauts).`,
  },
  {
    id: 'scrupule',
    nom: 'Scrupule',
    vertu: 'Confiance et obéissance',
    temperaments: ['M'],
    resume:
      "Voir du péché où il n'y en a pas, revenir sans fin sur les mêmes doutes. Ici l'examen minutieux est un danger : il faut au contraire l'alléger et obéir au confesseur.",
    parties: [
      { id: 'retour', label: 'Revenir sur des fautes déjà confessées' },
      { id: 'doute', label: "Me torturer d'un doute au lieu de passer outre" },
      { id: 'obeir', label: 'Ne pas suivre la règle donnée par mon confesseur' },
    ],
    questions: [
      'Suis-je revenu sur une faute déjà confessée ?',
      'Ai-je passé outre un doute comme mon confesseur me l’a demandé ?',
      "Mon examen d'aujourd'hui a-t-il duré plus longtemps que prévu ?",
      'Ai-je fait un acte de confiance en la miséricorde de Dieu ?',
    ],
    moyens: [
      'Limiter l’examen à quelques minutes, montre en main.',
      'Suivre à la lettre la règle donnée par un seul confesseur stable.',
      'Remplacer chaque retour sur le passé par un acte de confiance.',
    ],
    sources: `Hock, ch. IV ; Scaramelli, Guide ascétique, t. II, n° 425-427 ; Faber, Progrès de l'âme, ch. XVII ; Exercices spirituels, notes sur les scrupules.`,
  },

  // — Pentes que Hock signale chez le flegmatique (ch. V)
  {
    id: 'paresse',
    nom: 'Paresse',
    vertu: 'Diligence',
    temperaments: ['P'],
    resume:
      'Attachement au repos et aux aises : différer, faire le minimum, perdre son temps, laisser passer les occasions de bien faire.',
    parties: [
      { id: 'lever', label: 'Le lever et le début de la journée' },
      { id: 'differer', label: 'Remettre à plus tard' },
      { id: 'temps', label: 'Le temps perdu' },
      { id: 'minimum', label: 'Faire le strict minimum' },
    ],
    questions: [
      "Me suis-je levé à l'heure fixée ?",
      'Ai-je remis à plus tard une chose que je pouvais faire maintenant ?',
      'Combien de temps ai-je perdu sans repos véritable ni utilité ?',
      'Ai-je fait mon travail avec soin, ou juste assez pour qu’on ne me reproche rien ?',
      'Ai-je laissé à d’autres une tâche qui me revenait ?',
      "Ai-je laissé passer une occasion de rendre service par manque d'effort ?",
    ],
    moyens: [
      "Se lever à l'heure fixée, sans négocier.",
      'Faire tout de suite une chose de moins de cinq minutes.',
      "Me fixer chaque matin la tâche principale du jour, et la commencer d'abord.",
    ],
    sources: `Hock, ch. V ; ${GRENADE}, Ire p., ch. X ; ${MANUEL}, « contre la paresse et la négligence » ; ${TRONSON}, « De l'oisiveté ».`,
  },
  {
    id: 'tiedeur',
    nom: 'Tiédeur',
    vertu: 'Ferveur et magnanimité',
    temperaments: ['P'],
    resume:
      "Se contenter d'une vertu médiocre : éviter les grosses fautes mais ne plus rien désirer, négliger les petites choses, prier par habitude.",
    parties: [
      { id: 'priere', label: 'La prière faite par habitude, sans attention' },
      { id: 'petites', label: 'Les petites fautes acceptées sans combat' },
      { id: 'desir', label: "L'absence de désir de progresser" },
    ],
    questions: [
      "Ai-je prié avec attention au moins un moment, ou seulement par routine ?",
      "Ai-je commis délibérément une petite faute en me disant « ce n'est pas grave » ?",
      "Ai-je fait une seule chose aujourd'hui uniquement pour Dieu ?",
      'Ai-je une résolution précise en ce moment, et l’ai-je tenue ?',
      'Ai-je fui ce qui pouvait me demander davantage ?',
    ],
    moyens: [
      'Donner une intention précise au début de chaque prière.',
      'Choisir une petite faute habituelle et ne plus la consentir.',
      "Faire chaque jour un acte de générosité qui n'est pas demandé.",
    ],
    sources: `Hock, ch. V ; ${TRONSON}, « De la tiédeur » ; Beaudenom, Pratique progressive (de la tiédeur à la ferveur).`,
  },
  {
    id: 'indifference',
    nom: 'Indifférence aux autres',
    vertu: 'Charité active',
    temperaments: ['P'],
    resume:
      "Égoïsme tranquille : ne pas s'occuper des autres, ne pas se laisser toucher, laisser faire ce qu'on devrait faire soi-même.",
    parties: [
      { id: 'attention', label: 'Ne pas prêter attention aux besoins des autres' },
      { id: 'reproche', label: 'Rester insensible à un avis ou un reproche' },
      { id: 'initiative', label: "Ne jamais prendre l'initiative du bien" },
    ],
    questions: [
      "Me suis-je intéressé à ce que vivaient les personnes de mon entourage ?",
      'Ai-je laissé un besoin visible sans réponse parce que « quelqu’un d’autre s’en occupera » ?',
      "Ai-je laissé glisser un reproche juste sans rien changer ?",
      "Ai-je pris une seule initiative pour faire plaisir ou aider ?",
      'Ai-je pris de mes nouvelles plus que des leurs ?',
    ],
    moyens: [
      "Chaque jour, une prise de nouvelles ou un service proposé avant qu'on le demande.",
      'Recevoir un reproche en le notant, et changer une chose précise.',
      'Me demander le matin : « pour qui puis-je faire quelque chose aujourd’hui ? »',
    ],
    sources: `Hock, ch. V ; Scaramelli, Guide ascétique, t. III, n° 43.`,
  },
  {
    id: 'negligence',
    nom: 'Faiblesse devant l’occasion',
    vertu: 'Force et vigilance',
    temperaments: ['P', 'S'],
    resume:
      "Se laisser aller faute de réagir : ne pas fuir l'occasion, céder par inertie à ce qu'on sait mauvais ou inutile.",
    parties: [
      { id: 'fuir', label: "Ne pas fuir l'occasion connue" },
      { id: 'ceder', label: 'Céder par inertie' },
      { id: 'respect', label: 'Céder par respect humain, pour ne pas se distinguer' },
    ],
    questions: [
      "Me suis-je mis volontairement dans une occasion où je sais que je tombe ?",
      'Ai-je cédé non par attrait mais par manque de réaction ?',
      'Ai-je suivi les autres dans une chose mauvaise pour ne pas me faire remarquer ?',
      'Ai-je su dire non simplement ?',
    ],
    moyens: [
      "Repérer à l'avance l'occasion de la journée et décider le matin comment l'éviter.",
      'Préparer une phrase simple pour refuser.',
      'Se fixer une pénitence conditionnelle légère en cas de chute (Manuel du chrétien).',
    ],
    sources: `Hock, ch. V ; ${MANUEL}, remèdes généraux (fuite des occasions, pénitences conditionnelles) et « contre le respect humain ».`,
  },

  // — Défauts communs, sans lien particulier à un tempérament
  {
    id: 'medisance',
    nom: 'Médisance et raillerie',
    vertu: 'Charité dans les paroles',
    temperaments: [],
    resume:
      "Dire sans nécessité le mal vrai d'autrui, l'exagérer, le laisser dire ; railler ; rapporter ce qui divise.",
    parties: [
      { id: 'absents', label: 'Parler des défauts des absents' },
      { id: 'ecouter', label: 'Écouter et encourager la médisance des autres' },
      { id: 'railler', label: 'Les moqueries et les « petites » piques' },
    ],
    questions: [
      "Ai-je parlé des défauts ou des fautes d'un absent sans nécessité ?",
      "Ai-je exagéré, ou laissé entendre plus que je ne savais ?",
      'Ai-je écouté avec plaisir, relancé, ou approuvé une médisance ?',
      'Ai-je raillé quelqu’un, même « pour rire » ?',
      'Ai-je rapporté à quelqu’un ce qu’un autre avait dit de lui ?',
      'Ai-je pris la défense d’un absent ?',
    ],
    moyens: [
      "Quand un absent est critiqué, dire une chose vraie et bonne sur lui, ou changer de sujet.",
      'Ne rien dire d’un absent que je ne dirais pas devant lui.',
      'Réparer une médisance par une parole favorable devant les mêmes personnes.',
    ],
    sources: `${GRENADE}, Ire p., ch. XI ; ${MANUEL}, « contre la médisance » ; saint François de Sales, Introduction à la vie dévote, Ve p., ch. VI.`,
  },
  {
    id: 'envie',
    nom: 'Envie',
    vertu: 'Joie du bien d’autrui',
    temperaments: [],
    resume:
      "Tristesse du bien des autres, comme s'il diminuait le nôtre ; joie de leurs échecs ; besoin de les rabaisser.",
    parties: [
      { id: 'tristesse', label: 'La tristesse devant le succès des autres' },
      { id: 'rabaisser', label: 'Diminuer leurs réussites par mes paroles' },
      { id: 'comparer', label: 'Les comparaisons continuelles' },
    ],
    questions: [
      "Ai-je ressenti de la peine du succès, de la louange ou du bonheur de quelqu'un ?",
      'Ai-je diminué son mérite par un « oui, mais » ?',
      "Me suis-je réjoui, même un instant, d'un revers qui lui arrivait ?",
      'Me suis-je comparé à d’autres, et cela m’a-t-il rendu amer ?',
      'Ai-je félicité sincèrement ?',
    ],
    moyens: [
      'Féliciter sans réserve celui dont le succès me pique.',
      'Remercier Dieu nommément pour le bien qu’il fait aux autres.',
      'Couper toute comparaison par une action de grâces pour ce que j’ai reçu.',
    ],
    sources: `${GRENADE}, Ire p., ch. VII ; ${MANUEL}, « contre l'envie et la haine ».`,
  },
  {
    id: 'intemperance',
    nom: 'Intempérance',
    vertu: 'Tempérance',
    temperaments: [],
    resume:
      "Excès dans le manger, le boire, ou toute consommation qui échappe à la mesure : par plaisir, par ennui, par habitude.",
    parties: [
      { id: 'quantite', label: 'La quantité (trop manger ou boire)' },
      { id: 'hors', label: 'Manger ou boire hors des repas, par ennui' },
      { id: 'alcool', label: "L'alcool ou un autre excès précis" },
    ],
    questions: [
      'Ai-je mangé ou bu plus que nécessaire ?',
      'Ai-je grignoté ou bu hors des repas sans besoin ?',
      'Me suis-je plaint de la nourriture, ou montré difficile ?',
      'Ai-je dépassé la mesure que je m’étais fixée ?',
      "Ai-je mangé avec gratitude, ou avec avidité ?",
    ],
    moyens: [
      'Fixer d’avance la mesure, et la tenir.',
      'Une petite privation à chaque repas, cachée.',
      'Une courte prière avant et après le repas.',
    ],
    sources: `${GRENADE}, Ire p., ch. VIII ; ${MANUEL}, « contre l'intempérance ».`,
  },
]

export const DEFAUTS_PAR_ID: Record<string, Defaut> = Object.fromEntries(DEFAUTS.map((d) => [d.id, d]))

/**
 * Défauts à proposer en premier pour un résultat : quatre pentes que Hock signale pour la dominante,
 * puis deux pour la composante. Liste courte, la liste complète restant accessible.
 */
export function suggestions(dominant: Temperament | null, secondary: Temperament | null): Defaut[] {
  const out: Defaut[] = []
  const take = (t: Temperament | null, n: number) => {
    if (!t) return
    for (const d of DEFAUTS) {
      if (n === 0) break
      if (d.temperaments[0] === t && !out.includes(d)) {
        out.push(d)
        n--
      }
    }
  }
  take(dominant, secondary ? 4 : 6)
  take(secondary, 2)
  return out
}
