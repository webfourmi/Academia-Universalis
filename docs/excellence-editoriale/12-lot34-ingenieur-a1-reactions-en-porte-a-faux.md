# Phase 12 · Lot 34 · Réactions d’appui en porte-à-faux

Le laboratoire du cours « Guider un axe et répartir les charges aux appuis » reprend le même cas que la leçon. Les appuis sont à 0 et 40 mm. La force verticale descendante vaut 10 N. Pour saisir une position de 60 mm dans le champ relatif, entrer 150 % de la portée.

| Position de la charge depuis A | Réaction A | Réaction B | Moment de la charge autour de A | Moment de B autour de A |
| --- | ---: | ---: | ---: | ---: |
| 20 mm (50 %) | +5 N | +5 N | −0,20 N·m | +0,20 N·m |
| 40 mm (100 %) | 0 N | +10 N | −0,40 N·m | +0,40 N·m |
| 60 mm (150 %) | −5 N | +15 N | −0,60 N·m | +0,60 N·m |

Le bilan vertical vaut zéro pour les réactions calculées. Dans le dernier cas, l’équilibre imposerait une force de 5 N vers le bas en A. Un contact situé sous l’axe ne peut exercer cette force. Le modèle demande donc un maintien capable de reprendre le sens calculé. À 100 %, l’appui A n’exerce aucun effort. Le graphique montre la réaction en A, avec un point à la position saisie. Les conventions sont positives vers le haut et dans le sens antihoraire. [Engineering Statics, diagrammes de corps libre](https://engineeringstatics.org/Chapter_05-free-body-diagrams.html) · [Équilibre plan du solide](https://engineeringstatics.org/Chapter_05-2d-rigid-body-equilibrium.html).

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. Les valeurs sont vérifiées aux deux appuis, au centre et en porte-à-faux.
- Le test Chromium sur Pixel 7 simulé vérifie l’accès depuis le cours, les forces et moments, le point de la courbe, le refus d’une saisie hors plage et la réouverture d’un compte rendu hors connexion.
- La migration ciblée depuis la V0.96.0 vérifie la reprise de l’annotation, de la validation, de la réponse au quiz et d’un compte rendu à 125 % de la portée. Elle vérifie aussi le journal, le manifeste et la reprise hors connexion.
- Les 74 suites Chromium et les 75 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48116214854) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48116256874) ont réussi. La [demande n° 135](https://github.com/webfourmi/Academia-Universalis/pull/135) a été fusionnée le 8 décembre 2026 dans `ec2b1350b373a48e81bd245a02c3ac5640625729`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48119685820) a réussi. Les six fichiers publics contrôlés correspondent octet par octet à la version testée. Le journal public conserve toutes ses entrées de la V0.71.0 à la V0.97.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir `genie-mecanique:statique-flexion`. Refaire le cas d’une portée de 0,50 m, chargée à 0,20 m de l’appui gauche par une force de 12 N. Vérifier les réactions de 7,2 N et de 4,8 N, la convention de signe et le moment fléchissant de 1,44 N·m sous la charge. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
