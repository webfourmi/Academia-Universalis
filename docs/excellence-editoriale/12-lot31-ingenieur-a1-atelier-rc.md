# Phase 12 · Lot 31 · Atelier RC du parcours ingénieur A1

Le calcul de la constante de temps était correct. La saisie de la résistance par pas de 1 kΩ refusait les valeurs de 4,7 kΩ et 2,2 kΩ utilisées dans le cours et ses TD. Le temps par pas de 0,01 s empêchait aussi de saisir exactement 0,2209 s. Le point du graphique désignait le dernier échantillon de la courbe.

La V0.94.0 accepte la résistance par pas de 0,1 kΩ et le temps par pas de 0,0001 s. La valeur de τ en secondes se calcule en divisant par 1 000 le produit des nombres saisis en kΩ et en µF. La fenêtre de saisie va jusqu’à 50 s, ce qui permet d’observer 5τ pour toute paire de résistance et de capacité de l’atelier. Le point sur le graphique et son libellé accessible donnent la tension à l’instant saisi.

| Cas simulé | Paramètres | Résultat rapproché du cours |
| --- | --- | --- |
| Réglage initial | 10 kΩ, 10 µF, passage de 0 à 5 V | τ = 0,1 s. À τ, la tension vaut 3,161 V. |
| Exercice corrigé | 4,7 kΩ, 47 µF, passage de 0 à 5 V | τ = 0,2209 s. Le courant initial vaut 1,0638 mA. À τ, la tension vaut 3,161 V et le courant 0,3914 mA. |
| Décharge correspondante | Même résistance et capacité, passage de 5 à 0 V | À τ, la tension vaut 1,839 V et le courant −0,3914 mA. |
| TD et limite haute | 2,2 kΩ avec 100 µF, puis 100 kΩ avec 100 µF | Le TD donne τ = 0,22 s. À la limite haute, τ = 10 s et 5τ est accessible à 50 s. |

Le corrigé de la leçon précise que le condensateur est initialement déchargé avant d’appliquer 5 V. L’énergie s’affiche en microjoules pour rendre lisibles les petites valeurs du modèle. Les comptes rendus archivés portent toujours les unités de leur relevé d’origine.

La formule du premier ordre a été contrôlée avec [OpenStax, University Physics, §10.5, RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits). Les facteurs de conversion proviennent des [préfixes du SI, BIPM](https://www.bipm.org/en/measurement-units/si-prefixes). Les valeurs du tableau et le signe des courants ont été recalculés indépendamment en Python. L’atelier simule une source idéale, une résistance et un condensateur.

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. L’inventaire du parcours ingénieur couvre 42 dossiers dans sept matières.
- Le test Chromium sur Pixel 7 simulé vérifie la saisie des valeurs de l’exercice et du TD, la tension, le courant, l’énergie, le point de la courbe et le refus d’un temps supérieur à 50 s. Ces vérifications ont été rejouées après rechargement hors connexion.
- La migration ciblée depuis la V0.93.0 vérifie l’annotation, la validation, la réponse au quiz et un compte rendu RC archivé avec une énergie en joules. Le manifeste, le journal et la reprise hors connexion ont également été vérifiés.
- Les 74 suites Chromium et les 72 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48066686759) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48066686608) ont réussi. La [demande n° 132](https://github.com/webfourmi/Academia-Universalis/pull/132) a été fusionnée le 8 décembre 2026 dans `89411185f5d9f5862f31bce1554bdeffab582467`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48069364014) a réussi. Sept fichiers publics ont été comparés octet par octet à la version testée. Le journal public conserve toutes ses entrées de la V0.71.0 à la V0.94.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir `electronique:instrumentation-basse-tension` et les ateliers `instrumentation` et `pont-charge`. Comparer les résultats quand un voltmètre de 10 MΩ, puis de 1 MΩ, charge un diviseur de 100 kΩ par branche sous 5 V. Vérifier la tension affichée, l’unité d’impédance et le signe de l’écart. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
