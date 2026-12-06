# Phase 10 · Audit des quiz du catalogue

État de référence de la candidate V0.65.0 après acceptation des pilotes. Le [relevé par leçon](10-inventaire-quiz.tsv) couvre les 379 leçons chargées par le catalogue, y compris les leçons du parcours ingénieur disponibles. Les modules uniquement planifiés sont traités à leur rédaction. Ce volet de l’audit porte sur les quiz. L’examen éditorial transversal des chapitres reste à poursuivre par matière.

| Année | Cours recensés | Cours avec au moins cinq questions | Questions à compléter |
|---|---:|---:|---:|
| 1 | 330 | 4 | 1 226 |
| 2 | 13 | 0 | 52 |
| 3 | 24 | 0 | 96 |
| 4 | 12 | 0 | 48 |
| Total | 379 | 4 | 1 422 |

Le recensement compte les questions de quiz de leçon munies d’un énoncé, d’au moins deux options, d’une réponse valide et d’une explication. Il réunit le quiz principal et ses compléments visibles, traite les lecteurs de mathématiques selon leur format et compte une seule fois les énoncés identiques dans un cours. Les examens, ateliers, exercices écrits et rappels actifs sont hors périmètre. La présence d’un corrigé constitue un contrôle de structure. La qualité de l’énoncé, la justesse du corrigé et la pertinence des distracteurs demandent une relecture dans chaque lot.

| Pilote ou variante | Identifiant | Questions |
|---|---|---:|
| L’évolution humaine | `histoire:evolution-humaine` | 5 |
| Vecteurs, trigonométrie et vitesse instantanée | `math:math-a1-13` | 6 |
| Vecteurs, parcours ingénieur | `mathematiques-appliquees:fonctions-vecteurs` | 6 |
| Reconstruire un argument | `logique:premisses` | 1 |

La deuxième question complémentaire en histoire renvoie aux intervalles d’Irhoud sans donner leurs bornes. Le prochain lot doit les joindre à la question tout en préservant la signature qui permet de retrouver ses tentatives. Les trois leçons du premier cycle de logique offrent une question chacune.

Contrôles effectués avec `node scripts/inventaire-quiz.cjs` et `node scripts/inventaire-quiz.cjs --tsv`. Une assertion vérifie l’unicité des 379 clés de progression. Une seconde génération du relevé a produit le même fichier. Les quatre entrées au seuil ont été rapprochées des dossiers et composants de lecture.
