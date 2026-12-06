# Méthodologie du questionnaire

## 1. Objet et limites

Le questionnaire situe les réponses d'une personne dans la typologie traditionnelle des quatre tempéraments telle que la décrivent les sources (`SOURCES.md`, `DOCTRINAL_MATRIX.md`). Ce n'est pas un instrument psychométrique : pas d'échantillon, pas de fidélité mesurée, pas de validité établie. Le but est la cohérence et la transparence *à l'intérieur de la typologie*.

## 2. Principes de construction

1. **Partir de la réaction, non des qualités et défauts.** Hock I.III : « il n'est pas sage d'étudier les côtés clairs ou sombres de chaque tempérament pour se les appliquer ; il faut d'abord répondre aux trois questions ». Les critères de réaction (rapidité, durée) reçoivent donc les poids les plus forts et sont repris dans plusieurs contextes.
2. **Six aspects distingués** : rapidité, intensité, profondeur, durée, persistance des préoccupations, mobilité. Aucun n'est assimilé à un autre ; en particulier la persistance de l'*impression* est séparée de la constance de l'*allure* (cas du flegmatique), et l'intensité *ressentie* de son *expression* (r05 / r06).
3. **Des conduites, pas des jugements.** Les énoncés décrivent des comportements habituels à la première personne, sans nommer de tempérament ni employer de terme moral (pas de « orgueilleux », « paresseux »). Les items qui, chez Hock, portent une faute (mensonge, cruauté, flirt) ont été écartés : ils mesurent le caractère moral, non le tempérament, et appellent des réponses de convenance.
4. **Questionnaire original.** Aucune question du questionnaire de Hock n'est reprise telle quelle. Les différences : échelle de ressemblance à cinq degrés au lieu de oui/non ; un critère par question (Hock en réunit souvent deux ou trois) ; items inversés ; pondération documentée ; pas de clef visible.
5. **Non-transparence.** Les domaines, non les tempéraments, organisent le parcours ; chaque écran mêle des items des quatre tempéraments ; l'ordre des options des situations varie (huit ordres différents) ; les identifiants et les poids ne sont pas affichés.

## 3. Structure

| Type | Nombre | Rôle |
|---|---|---|
| Énoncés (échelle de ressemblance à 5 degrés) | 83 | Corps de la mesure |
| Situations (4 conduites, choix unique) | 8 | Croisent deux critères en une scène concrète |
| Contexte (non noté) | 7 | Caractère acquis, état passager, connaissance de soi, respect de la consigne |

Huit domaines : réactions spontanées ; colère et contrariétés ; joie et enthousiasme ; relations et attachements ; travail et persévérance ; décisions et obstacles ; vie intérieure, mémoire, imagination ; habitudes et vie quotidienne. Le détail, question par question, est dans `QUESTIONNAIRE.md`.

Échelle : *pas du tout, plutôt non, plus ou moins, plutôt oui, tout à fait* — la phrase me ressemble-t-elle ? La version 1.0 employait une échelle de fréquence (*presque jamais… presque toujours*) ; elle convenait aux énoncés de réaction (« lorsqu'on me blesse, je riposte ») mais non aux énoncés de préférence ou de trait (« je préfère un petit nombre d'amis », « on me dit facile à vivre »), ni aux questions de contexte. L'échelle de ressemblance se lit correctement avec tous. Les valeurs (−2 à 2) et les poids sont inchangés. « Je ne sais pas / cela dépend réellement » est proposé partout et n'est jamais noté — distinct de « parfois », qui est une réponse.

## 4. Fiabilisation

- **Items inversés** : chaque tempérament a au moins quinze items directs et quinze inversés (test automatique). L'acquiescement systématique ne favorise donc aucun type.
- **Reprises en contexte différent** : la durée de l'impression est interrogée dans la réaction générale (r03), l'offense (k04), la vie intérieure (v02), la joie (j02) ; la rapidité dans la réaction (r01), la décision (d01), le travail (t05), la motricité (h01).
- **Paires de contrôle** : 24 paires (8 de même sens, 16 de sens opposés) servent à l'indice de cohérence.
- **Spontané / corrigé** : la consigne demande le premier mouvement ; m01-m03 détectent un caractère très travaillé ; r05/r06 et k02 séparent le ressenti du manifesté.
- **État du moment** : m04-m05 (fatigue, épreuve) et m07 (consigne respectée).

## 5. Choix écartés

- *Questions sur le physique* (teint, corpulence) : rejetées par Hock lui-même (I.III).
- *Un cinquième type « nerveux »* : voir `DOCTRINAL_MATRIX.md` §5.
- *Choix forcé entre quatre adjectifs* : transparent et contraire à la reconnaissance des mixtes.
- *Questions sur la vie de prière* (oraison facile, aridité) : présentes chez Hock, mais elles supposent une pratique et mêlent la grâce au tempérament ; elles n'apparaissent que dans les conseils du rapport.

## 6. Ce qu'il faudrait pour valider

Passation par un échantillon ; test-retest à quelques semaines ; comparaison avec le jugement de proches ou d'un directeur ; analyse item par item (items sans pouvoir discriminant, items ambigus) ; révision des poids. Rien de cela n'a été fait : voir `QA.md`.
