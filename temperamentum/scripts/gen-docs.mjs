// Génère docs/QUESTIONNAIRE.md à partir de src/data/questions.json. Usage : npm run docs
import fs from 'node:fs'
const bank = JSON.parse(fs.readFileSync(new URL('../src/data/questions.json', import.meta.url)))
const T = { C: 'bilieux', S: 'sanguin', M: 'mélancolique', P: 'flegmatique' }
const w = (x) => ['C', 'S', 'M', 'P'].map((t) => `${t} ${x[t] > 0 ? '+' : ''}${x[t]}`).join(' · ')
let out = `# Banque de questions\n\n> Fichier généré par \`npm run docs\` à partir de \`src/data/questions.json\` (version ${bank.version}). Ne pas modifier à la main : éditer \`scripts/build-questions.py\`.\n\n`
const items = bank.items
out += `${items.length} questions : ${items.filter((i) => i.type === 'likert').length} énoncés notés sur une échelle de ressemblance, ${items.filter((i) => i.type === 'situation').length} situations à choix unique, ${items.filter((i) => i.type === 'context').length} questions de contexte non notées.\n\n`
out += `Échelle des énoncés : ${bank.scale.map((s) => `${s.label} (${s.value})`).join(', ')} ; « Je ne sais pas / cela dépend réellement » n'est pas noté.\n\nRègle de notation d'un énoncé : la valeur de la réponse est multipliée par le poids de chaque tempérament (C bilieux, S sanguin, M mélancolique, P flegmatique). Un poids négatif fait de l'énoncé un item inversé pour ce tempérament. Règle d'une situation : l'option choisie ajoute 2 points au tempérament indiqué. Voir \`SCORING.md\`.\n\n`
for (const d of bank.domains) {
  const list = items.filter((i) => i.domain === d.id)
  if (!list.length) continue
  out += `## ${d.label}\n\n`
  for (const i of list) {
    out += `### ${i.id} — ${i.text}\n\n`
    out += `- **Critère** : ${i.criterion}\n- **Source** : ${i.source}\n`
    if (i.type === 'likert') out += `- **Notation** : ${w(i.weights)}\n`
    if (i.type === 'situation') out += `- **Options** (dans l'ordre d'affichage) :\n${i.options.map((o) => `  - « ${o.text} » → ${T[o.temperament]} +2`).join('\n')}\n`
    if (i.type === 'context') out += `- **Notation** : aucune (avertissement « ${i.kind} »)\n`
    out += `- **Justification** : ${i.rationale}\n\n`
  }
}
out += `## Paires de contrôle de cohérence\n\n| Questions | Relation attendue |\n|---|---|\n`
for (const p of bank.pairs) out += `| ${p.a} / ${p.b} | ${p.relation === 'meme' ? 'même sens' : 'sens opposés'} |\n`
fs.writeFileSync(new URL('../docs/QUESTIONNAIRE.md', import.meta.url), out)
console.log('docs/QUESTIONNAIRE.md écrit')
