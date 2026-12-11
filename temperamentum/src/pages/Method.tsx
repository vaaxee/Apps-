import { bank } from '../data'
import { THRESHOLDS } from '../engine/score'

const SOURCES: { ref: string; role: string; links: [string, string][] }[] = [
  {
    ref: 'Conrad Hock, The Four Temperaments (éd. révisée par N. M. Wilwers, S.A.C.).',
    role: 'Source centrale : définition par la réaction, portraits des quatre tempéraments, tempéraments mixtes, conseils de formation.',
    links: [
      ['Texte anglais (PDF)', 'https://www.stjoanarc.com/wp-content/uploads/2017/10/The-4-Temperaments-Hock.pdf'],
      ['Édition française', 'https://clovis-diffusion.com/products/les-quatre-temperaments'],
    ],
  },
  {
    ref: 'Charles Bruehl, « Differences of Temperament », « Temperaments and Their Pedagogical Treatment », « Modern Classification of Mentality », Homiletic & Pastoral Review, juillet-septembre 1927.',
    role: 'Source centrale : classification par la promptitude et la force de la réaction, comparaison des quatre types, traitement éducatif ; le tempérament dans la vie spirituelle.',
    links: [
      ['Partie I', 'https://www.catholicculture.org/culture/library/view.cfm?recnum=3664'],
      ['Partie II', 'https://www.catholicculture.org/culture/library/view.cfm?recnum=3666'],
      ['Suite (septembre 1927)', 'https://archive.org/details/sim_homiletic-pastoral-review_1927-09_27_12'],
    ],
  },
  {
    ref: 'Adolphe Tanquerey, Synopsis theologiae moralis et pastoralis, t. II, §§ 116-118.',
    role: 'Distinction entre tempérament natif, caractère acquis, éducation et habitude ; influence du tempérament sur la liberté ; conseils aux confesseurs. Lu en traduction, puis vérifié sur le latin (5e éd., 1919).',
    links: [['Texte', 'https://moralsofthechurch.com/manuals/tanquerey/on-human-acts-chapter-i-on-free-acts']],
  },
  {
    ref: 'Adolphe Tanquerey, Précis de théologie ascétique et mystique, n° 452 et appendice « L\'étude des caractères ».',
    role: 'Interprétation ascétique ; classification des caractères d\'après Malapert (flegmatiques et « déterminés », émotifs, passionnés).',
    links: [['La Porte Latine', 'https://laportelatine.org/medias/ebooks-livres-numeriques/precis-de-theologie-ascetique-et-mystique']],
  },
  {
    ref: 'Réginald Garrigou-Lagrange, O.P., Les Trois Âges de la vie intérieure, IIe partie, ch. V (le défaut dominant) et VI (les passions à régler) ; IIIe partie.',
    role: 'Lien entre tempérament et défaut dominant ; le tempérament à transformer, non à subir ; le caractère comme empreinte des vertus.',
    links: [],
  },
  {
    ref: 'Jordan Aumann, O.P., Spiritual Theology (1980), ch. 6.',
    role: 'Complément (ouvrage postconciliaire) : définition, description des quatre tempéraments, facteurs du caractère.',
    links: [['Éditeur', 'https://www.bloomsbury.com/us/spiritual-theology-9780567005052/']],
  },
  {
    ref: 'Giovanni Battista Scaramelli, S.J., Guide ascétique (Direttorio ascetico), trad. Pascal, Paris, Vivès, 1882, t. III, n° 41-45 ; t. II, n° 425-427.',
    role: 'Complément ancien : portraits des quatre tempéraments à l\'usage du directeur et manière de conduire chacun ; scrupules et tempérament mélancolique.',
    links: [['Texte (archive.org)', 'https://archive.org/details/guideasctiqueo03scar']],
  },
  {
    ref: 'Frederick William Faber, Progrès de l\'âme dans la vie spirituelle (Growth in Holiness, 1854), ch. VII, XII, XIII.',
    role: 'Complément ancien : la passion dominante, conforme au tempérament, et trois moyens de la découvrir ; le tempérament pris pour une vertu ; la susceptibilité au sujet de la réputation. Lu dans l\'original anglais.',
    links: [['Texte anglais (archive.org)', 'https://archive.org/details/growthinholiness00faberich']],
  },
  {
    ref: 'Alphonse Rodriguez, S.J., Pratique de la perfection chrétienne, IIe partie, traité I, ch. XVII ; traité III, ch. XXII ; Ire partie, traité VII (de l\'examen).',
    role: 'Complément ancien : tempérament heureux et vertu acquise ; la mélancolie née de l\'orgueil. Pour l\'examen particulier : choix et division de la matière.',
    links: [
      ['Texte, t. III (archive.org)', 'https://archive.org/details/pratiquedelaperf03rodr'],
      ['Traité de l\'examen, t. II', 'https://archive.org/details/pratiquedelaperf02rodr'],
    ],
  },
  {
    ref: 'Saint Ignace de Loyola, Exercices spirituels, n° 24-43, trad. P. Jennesseaux.',
    role: 'Pages « Examen particulier » : méthode des deux comptes quotidiens, comparaison de jour en jour et de semaine en semaine.',
    links: [['Texte (archive.org, éd. 1913)', 'https://archive.org/details/exercicesspirit00igna']],
  },
  {
    ref: 'Luis de La Palma, S.J., A Treatise on the Particular Examen of Conscience, Londres, Burns & Oates, 1873, ch. XI-XVII et appendice.',
    role: 'Choisir la matière de l\'examen particulier et diviser un vice en parties, à combattre une à une.',
    links: [['Texte anglais (archive.org)', 'https://archive.org/details/atreatiseonthepa00palmuoft']],
  },
  {
    ref: 'Louis Tronson, Examens particuliers sur divers sujets, propres aux ecclésiastiques et à toutes les personnes qui veulent s\'avancer dans la perfection, t. II.',
    role: 'Modèle des questions minutieuses de l\'examen particulier (charité envers le prochain, humilité, orgueil, vanité, mortification des passions, patience, oisiveté, tiédeur). Questions résumées, non citées.',
    links: [
      ['T. II, éd. 1730 (archive.org)', 'https://archive.org/details/bub_gb_UaNcl1dVrOAC'],
      ['T. II, éd. 1811 (Google Livres)', 'https://books.google.com/books?id=G8c9AAAAIAAJ'],
    ],
  },
  {
    ref: 'Léopold Beaudenom, Pratique progressive de la confession et de la direction, t. I (trad. anglaise Spiritual Progress, 1912).',
    role: 'Sujets d\'examen particulier pour les fidèles : « je m\'observerai sur… / je prendrai le moyen de… », avec compte du soir.',
    links: [['Texte anglais (archive.org)', 'https://archive.org/details/spiritualprogres01spiruoft']],
  },
  {
    ref: 'Manuel du chrétien, Toulouse, 1793 (réimpr. Québec, 1813), remèdes généraux et particuliers.',
    role: 'Remèdes contre la colère, l\'envie, la médisance, l\'intempérance, la paresse, le respect humain ; examen particulier et pénitences conditionnelles pour les laïcs.',
    links: [['Texte (archive.org)', 'https://archive.org/details/manuelduchrtieno00unse']],
  },
  {
    ref: 'Louis de Grenade, O.P., Guide des pécheurs, l. II, Ire partie, ch. IV-XI.',
    role: 'Remèdes contre les vices capitaux, la médisance et la raillerie.',
    links: [['Texte (archive.org, éd. 1852)', 'https://archive.org/details/guidedespcheur00luis']],
  },
  {
    ref: 'Saint François de Sales, Introduction à la vie dévote, Ve partie, ch. III-VII.',
    role: 'Page « Passion dominante » : l\'examen des affections (amour, haine, désir, crainte, espérance, tristesse, joie).',
    links: [['Texte (archive.org, éd. 1909)', 'https://archive.org/details/introductionlavi00fran']],
  },
  {
    ref: 'Joseph Massmann, Nervousness, Temperament and the Soul.',
    role: 'Ouvrage non consulté : il n\'existe pas, à notre connaissance, d\'édition numérique lisible légalement ; le livre ne se trouve qu\'en librairie (réimpression Roman Catholic Books). Il n\'a fourni aucun critère à cette grille ; la prudence envers l\'état nerveux vient ici de Hock.',
    links: [],
  },
]

export default function Method() {
  const scored = bank.items.filter((i) => i.type !== 'context').length
  const ctx = bank.items.length - scored
  return (
    <article className="prose">
      <p className="rubric">Méthode et bibliographie</p>
      <h1>Comment cet examen est construit</h1>

      <h2>Ce qu'il mesure</h2>
      <p>
        La typologie des quatre tempéraments est traditionnelle. Les auteurs suivis ici la définissent non par l'humeur ou le physique, mais
        par la <strong>manière de réagir à une impression</strong>. Hock pose trois questions : la réaction est-elle prompte et vive, ou
        lente et faible ? Porte-t-elle à agir aussitôt, ou à attendre ? L'impression dure-t-elle et se ranime-t-elle au souvenir, ou
        passe-t-elle ? Bruehl, avec les psychologues qu'il cite, retient de même la promptitude et la force.
      </p>
      <p>
        L'examen distingue donc six aspects — rapidité, intensité, profondeur, durée, persistance des préoccupations, mobilité des états —
        et sépare toujours ce qui est <strong>ressenti</strong> de ce qui est <strong>manifesté</strong> : on peut être profondément atteint
        sans le montrer.
      </p>

      <h2>Le questionnaire</h2>
      <p>
        {bank.items.length} questions : {scored} sont notées, réparties en huit domaines (réactions, colère, joie, relations, travail,
        décisions, vie intérieure, habitudes), et {ctx} ne servent qu'à situer vos réponses. Chaque question est rattachée à un passage
        précis des sources et à un critère ; aucune ne reprend telle quelle une question du questionnaire de Hock.
      </p>
      <ul>
        <li>Des questions sont formulées en sens inverse, et plusieurs sont reprises dans un autre contexte.</li>
        <li>Huit situations concrètes proposent quatre conduites, présentées dans un ordre variable.</li>
        <li>« Je ne sais pas » est toujours possible et n'est jamais noté.</li>
        <li>
          Les questions de contexte repèrent un caractère très travaillé, un état passager de fatigue ou d'épreuve, une connaissance de soi
          incertaine.
        </li>
      </ul>

      <h2>Le calcul</h2>
      <p>
        Le calcul est fait dans votre navigateur par un programme fixe, sans intelligence artificielle : les mêmes réponses donnent toujours
        le même résultat. Chaque réponse ajoute ou retranche des points à un ou plusieurs tempéraments, selon des poids documentés. Pour
        chaque tempérament, le total est ramené à un indice de 0 à 100, où 50 correspond à des réponses neutres.
      </p>
      <ul>
        <li>
          <strong>Dominante</strong> : le tempérament dont l'indice dépasse le suivant d'au moins {THRESHOLDS.tie} points ; elle est dite
          nette à partir de {THRESHOLDS.clearLead} points d'écart.
        </li>
        <li>
          <strong>Composante secondaire</strong> : un second tempérament assez élevé et nettement détaché du troisième.
        </li>
        <li>
          <strong>Mixte équilibré</strong> : deux tempéraments à moins de {THRESHOLDS.tie} points l'un de l'autre ; l'ordre n'est alors pas
          affirmé.
        </li>
        <li>
          <strong>Indéterminé</strong> : moins de {Math.round(THRESHOLDS.minCoverage * 100)} % de réponses exploitables, réponses presque
          toutes identiques, trop de contradictions entre questions jumelles, ou indices trop proches. Le résultat n'est jamais forcé.
        </li>
      </ul>
      <p>
        Ces seuils sont des conventions de lecture raisonnées, non des valeurs établies par une étude. Les indices ne sont ni des
        probabilités ni des degrés de certitude.
      </p>

      <h2>Limites</h2>
      <ul>
        <li>
          La grille n'a fait l'objet d'aucune validation psychométrique (échantillon, fidélité test-retest, validité). Elle vaut ce que
          valent ses sources et la sincérité des réponses.
        </li>
        <li>
          Un examen par soi-même décrit ce que l'on croit être. Hock note que la vertu acquise, le péché d'habitude, la nervosité et le
          manque de connaissance de soi masquent le tempérament.
        </li>
        <li>
          Les auteurs ne s'accordent pas en tout. Hock et Aumann disent le sanguin vivement ému ; les psychologues cités par Bruehl le
          disent faiblement ému. Hock voit surtout l'inertie du flegmatique ; Bruehl et Tanquerey lui reconnaissent une grande constance.
          Tanquerey nomme « nerveux » un type sensible, intense et instable qui ne se confond pas avec le mélancolique de Hock. La grille
          suit Hock pour la définition et signale ces écarts dans le rapport. Scaramelli prête au bilieux un abattement rapide devant
          l'obstacle, là où Hock souligne sa ténacité : la grille suit Hock.
        </li>
        <li>
          Les traités anciens (Scaramelli, Faber, Rodriguez, et les livres d'examen) ne fournissent aucun critère au questionnaire ; ils servent dans le rapport à
          corroborer et à guider la formation, et nourrissent les pages « Passion dominante » et « Examen particulier ».
        </li>
        <li>Les conseils de formation sont généraux et ne remplacent pas une direction spirituelle.</li>
        <li>
          Dans la page « Examen particulier », les défauts proposés d'après le résultat sont les pentes que Hock décrit pour chaque
          tempérament : une suggestion de lecture, jamais l'attribution d'une faute. Le compte des chutes n'est ni une mesure de la valeur
          morale, ni un indice de culpabilité.
        </li>
      </ul>

      <h2>Vie privée</h2>
      <p>
        Le site est composé de fichiers statiques. Il n'y a ni serveur d'application, ni compte, ni base de données, ni mesure d'audience,
        ni police ou script chargé depuis un tiers. Vos réponses sont gardées dans la mémoire locale de ce navigateur pour permettre la
        reprise ; « Recommencer » les efface.
      </p>

      <h2>Bibliographie</h2>
      <ol className="biblio">
        {SOURCES.map((s) => (
          <li key={s.ref}>
            <strong>{s.ref}</strong>
            <br />
            {s.role}
            {s.links.length > 0 && (
              <>
                <br />
                {s.links.map(([label, href], k) => (
                  <span key={href}>
                    {k > 0 && ' · '}
                    <a href={href} target="_blank" rel="noreferrer noopener">
                      {label}
                    </a>
                  </span>
                ))}
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="note">
        Les liens mènent à des exemplaires hébergés par des tiers ou aux éditeurs. Ce site ne reproduit aucun de ces ouvrages : il en
        donne des paraphrases et de brèves citations référencées.
      </p>
    </article>
  )
}
