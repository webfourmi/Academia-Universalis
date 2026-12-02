# Informatique · Année 1

| Leçons | Mots du cours principal | Médiane | Références distinctes | Sous-total | Total |
|---:|---:|---:|---:|---:|---|
| 6 | 1 193 | 187 | 8 | 48/85 | Non évalué |

## Observations et notation

| Critère | Points | Observation |
|---|---:|---|
| Exactitude | Non évalué /15 | Contrôles ciblés dans le [registre scientifique](../03-audit-scientifique.md). Le corpus complet reste à instruire. |
| Sources | 8/15 | Python officiel et documentation de matériel, mais couverture étroite de la complexité, du débogage et des tests. |
| Couverture | 6/15 | Six leçons. Bases, tests, données et embarqué, à compléter par modularité, fichiers, complexité et automatismes de test. |
| Profondeur | 6/10 | Les exemples exécutables permettent de raisonner. La documentation du contrat est inégale d’un exemple à l’autre. |
| Progression | 6/10 | Python avant C/C++, et tests avant boucle embarquée sont pertinents. Ajouter critères de passage dès les premiers programmes. |
| Exercices | 8/10 | Exemples exécutés sur hôte, exercices jusqu’aux bornes. Le filtrage du journal annonce un contrat plus large que le code. |
| Activités | 6/10 | Simulations et code commenté. Ajouter jeux de données ouverts et une chaîne de journalisation vérifiable. |
| Évaluations | 4/5 | Bilans ingénieur avec questions pratiques. Examiner du code original et ses tests indépendamment d’un QCM. |
| Supports | 2/5 | Code lisible. Ajouter schémas de flux entre données, validation et résultat. |
| Diversité | 2/5 | Les docs sont surtout anglophones. Comparer autres cursus publics dans la progression, pas dans les API. |

## Décisions par leçon

Une leçon conservée sert de base à la suite. La conservation peut accompagner un correctif ciblé ou un approfondissement.

| Leçon | Décision |
|---|---|
| `informatique:python` · Python : calculs, conditions et fonctions | Conserver |
| `informatique:tests` · Décomposer, tester et diagnostiquer un programme | Conserver |
| `informatique:embarque` · Microcontrôleur : entrées, PWM et boucle d’essai | Approfondir |
| `informatique:python-journal` · Python : structurer et trier un journal de mesures | Corriger |
| `informatique:c-types-echantillons` · C : types, tableaux bornés et conversion entière | Approfondir |
| `informatique:cpp-boucle-embarquee` · C++ embarqué : horodatage, fraîcheur et journal série | Conserver |

## Travaux à engager

- **Enseignements manquants**. Décomposition modulaire, fichiers et formats, complexité, exceptions, outillage et tests de contrat.
- **Activités à créer**. Corriger un programme sur un jeu de données inédit, justifier les rejets et tester en simulation puis sur banc autorisé.
- **Priorité**. Préparer S1 Python et diagnostic séparé des actionneurs, avant la consolidation V0.70.0.
- **Références recommandées**. R26, R32, R28 dans le [référentiel international](../02-referentiel-universitaire.md).
