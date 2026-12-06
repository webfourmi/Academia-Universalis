# Phase 12 · Lot 1 · Quiz des pilotes et du premier cycle de logique

Candidate V0.65.1. La première série respecte le minimum de la charte au rythme des parcours.

| Cours | Avant | Après | Relecture des questions |
|---|---:|---:|---|
| Reconstruire un argument | 1 | 5 | La conclusion reste traitée dans le quiz principal. Les compléments font repérer une raison, expliciter une condition, réfuter un conseil et examiner un cas de stock. |
| Validité, vérité et contre-exemple | 1 | 5 | Les questions distinguent validité et solidité, départagent conséquence et affirmation du conséquent et font expliciter une prémisse suffisante. |
| Induction et qualité des preuves | 1 | 5 | Les cas séparent observations et généralisation, recrutement et non-réponse, formulation et différences entre groupes. |
| L’évolution humaine | 5 | 5 | Les deux intervalles sont donnés dans la question d’Irhoud. L’intersection va de la plus grande borne inférieure à la plus petite borne supérieure. |
| Vecteurs, mathématiques et parcours ingénieur | 6 chacun | 6 chacun | Les six énoncés déjà disponibles ainsi que leurs corrigés sont conservés dans les deux lecteurs. |

Les douze nouvelles questions ont chacune un corrigé qui explicite le raisonnement et renvoie à la section du cours. Les questions principales, les identifiants de leçon et les clés de quiz historiques sont conservés. Les compléments de logique ont une tentative propre. La copie HTML des cours inclut les questions et les corrigés, y compris les quatre questions supplémentaires d’histoire.

## Contrôles effectués

- Inventaire recalculé. 7 leçons sur 379 atteignent le seuil, 1 410 questions restent à rédiger. Contrôle des identifiants du catalogue et des missions A1 réussi.
- `npm run test:static`, 31 suites réussies sur 31.
- `npm run test:browser -- --match=logique-consigne`. Chromium mobile a vérifié les cinq questions de chacun des trois cours, l’enregistrement distinct du quiz principal et du complément, la reprise des deux tentatives hors connexion, la remise à zéro du formulaire complémentaire et les corrections en copie HTML pour la logique et l’histoire.
- Les contrôles globaux du navigateur et de la mise à jour font partie de la recette du prochain point d’intégration.

## Suite

Cycle II de logique, « De la formule au contre-modèle ». Les six leçons disposent chacune de deux questions. Compléter chacune par trois questions, en repartant des objectifs du chapitre et de ses exercices.
