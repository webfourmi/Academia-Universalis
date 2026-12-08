# Phase 12 · Lot 35 · Moment fléchissant d’une tablette

Le cours « Liaisons, équilibre et flexion en première approche » dispose d’un laboratoire qui reprend ses données. La tablette de portée 500 mm est sur deux appuis simples. La charge descendante est de 12 N et le poids propre est négligé. L’atelier laisse choisir séparément la position de la charge et la position de la coupe où lire le diagramme.

| Charge depuis l’appui gauche | Réaction gauche | Réaction droite | Position de la coupe | Moment à la coupe | Moment maximal |
| --- | ---: | ---: | ---: | ---: | ---: |
| 200 mm (40 %) | 7,2 N | 4,8 N | 0 mm | 0 N·m | 1,44 N·m |
| 200 mm (40 %) | 7,2 N | 4,8 N | 200 mm | 1,44 N·m | 1,44 N·m |
| 200 mm (40 %) | 7,2 N | 4,8 N | 350 mm | 0,72 N·m | 1,44 N·m |
| 200 mm (40 %) | 7,2 N | 4,8 N | 500 mm | 0 N·m | 1,44 N·m |
| 350 mm (70 %) | 3,6 N | 8,4 N | 350 mm | 1,26 N·m | 1,26 N·m |

À gauche de la charge, le moment vaut la réaction gauche multipliée par la distance de la coupe à l’appui gauche. À droite, il vaut la réaction droite multipliée par la distance de la coupe à l’appui droit. Les distances sont converties en mètres. Pour une charge non nulle située entre les appuis, les deux expressions donnent la même valeur maximale sous la charge. L’atelier indique la valeur au point choisi avec un marqueur sur la courbe. [David Roylance, MIT OpenCourseWare, *Stresses in Beams*](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/) · [Engineering Statics, diagrammes de moment fléchissant](https://engineeringstatics.org/VM_diagrams.html).

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. Les calculs ont été vérifiés aux appuis, sous la charge, sur les deux segments et pour une charge nulle.
- Le test Chromium sur Pixel 7 simulé vérifie l’accès depuis le cours, les deux réglages indépendants, les chiffres et le point de la courbe, le refus d’une saisie hors plage et la réouverture d’un compte rendu hors connexion.
- La migration ciblée depuis la V0.97.0 vérifie la reprise de l’annotation, de la validation et de la réponse au quiz du cours, ainsi que le journal, le manifeste et la reprise hors connexion.
- La recette de l’ensemble du navigateur et la publication de la V0.98.0 sont en cours.

## Point de reprise

Confirmer les contrôles du lot et la mise en ligne de la V0.98.0. Pour la passe suivante, ouvrir la section « Flexion et géométrie » de `genie-mecanique:axes-roulements` et le laboratoire `rigidite-axe`. À portée, matériau et charge centrale identiques, comparer deux axes de 4 et 6 mm et vérifier le rapport des moments quadratiques et des flèches. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
