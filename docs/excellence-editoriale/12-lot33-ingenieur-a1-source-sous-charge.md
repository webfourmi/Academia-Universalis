# Phase 12 · Lot 33 · Source réelle à vide et sous charge

Le cours d’électronique A1 compare deux modèles de source ayant la même tension à vide. Le corrigé d’ouverture donnait les deux tensions sous charge. La V0.96.0 développe le calcul des courants et de la chute interne, ajoute un tableau dans la lecture et permet de refaire le cas dans un atelier numérique.

La maille donne I = E/(r + R) quand la charge R est branchée. La chute interne vaut rI et la tension aux bornes vaut E − rI. À vide, le circuit est ouvert et I = 0. Le tableau suppose E = 4 V dans les deux modèles, une résistance interne nulle dans le premier et r = 100 Ω dans le second.

| État du circuit | Source idéale | Source avec r = 100 Ω | Courant de ce modèle | Chute interne |
| --- | ---: | ---: | ---: | ---: |
| À vide | 4,00 V | 4,00 V | 0 mA | 0 V |
| Charge de 900 Ω | 4,00 V | 3,60 V | 4 mA | 0,40 V |
| Charge de 300 Ω | 4,00 V | 3,00 V | 10 mA | 1,00 V |

Le lecteur peut ouvrir ou fermer le circuit dans l’atelier et modifier la charge ou la résistance interne. Le calcul à résistance constante décrit les cas simulés. Les cinq questions corrigées du cours conservent leurs identifiants. Le contexte du quiz rappelle que le courant est nul à vide. [OpenStax, University Physics, §10.1, Electromotive Force](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force) · [§10.3, Kirchhoff’s Rules](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules).

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. Les assertions du modèle vérifient les trois états du tableau et le cas d’une résistance interne nulle.
- Le test Chromium sur Pixel 7 simulé vérifie l’accès depuis le cours, les chiffres du tableau, les trois cas dans l’atelier, le refus d’une charge hors plage et la reprise d’un compte rendu après rechargement sans réseau.
- La migration ciblée depuis la V0.95.0 vérifie la reprise de l’annotation, de la validation et de la réponse au quiz sur les sources, ainsi que le journal, le manifeste et la reprise hors connexion.
- Les 74 suites Chromium et les 74 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48100152818) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48100152534) ont réussi. La [demande n° 134](https://github.com/webfourmi/Academia-Universalis/pull/134) a été fusionnée le 8 décembre 2026 dans `a21b5d5482fdebdc05f7fe86ba5400a25a9a6183`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48104715775) a réussi. Sept fichiers publics ont été comparés octet par octet à la version testée. Le journal public conserve toutes ses entrées de la V0.71.0 à la V0.96.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir `genie-mecanique:axes-roulements` et le laboratoire `reactions-appuis`. Refaire le cas avec les appuis à 0 et 40 mm et une force de 10 N à 60 mm. Vérifier les signes de R_A et R_B, la conservation de la force verticale et le verdict sur un appui unilatéral. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
