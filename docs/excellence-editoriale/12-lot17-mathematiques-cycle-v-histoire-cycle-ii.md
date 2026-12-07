# Phase 12 · Lot 17 · Probabilités, statistiques et premières villes

La V0.80.0 réécrit douze chapitres de première année. Chaque chapitre propose une question historique et quatre nouvelles questions corrigées. Les exemples chiffrés construits pour le cours sont signalés ou présentés comme des situations de modèle. Les dossiers, exercices, séminaires, barèmes, identifiants de cours et questions historiques restent accessibles.

| Chapitre | Travail demandé à l’étudiant |
|---|---|
| Dénombrement | Décrire ce qu’on compte, puis vérifier par les badges répétés pourquoi deux listes ne représentent pas toujours chaque groupe. |
| Événements | Énoncer l’hypothèse d’équiprobabilité, compter une union et comparer l’intersection au produit. |
| Bayes | Passer d’une fréquence à son dénominateur, à partir de cartes et d’une pièce signalée par un contrôle. |
| Variables aléatoires | Regrouper les issues par valeur, calculer une moyenne pondérée et prendre en compte les unités et les hypothèses du modèle binomial. |
| Statistiques descriptives | Comparer les moyennes et médianes de petites séries et expliquer pourquoi l’aire d’un histogramme compte les observations. |
| Échantillonnage | Distinguer la couverture, la non-réponse et la variabilité. Refaire le calcul du taux pondéré pour deux quartiers. |
| Uruk | Lire la couverture des sondages, les phases d’Eanna et la portée du compte de denrées 1988.433.3. |
| Nil | Distinguer la provenance de la palette de Narmer, la domination figurée et l’événement historique à vérifier. |
| Nubie et Kerma | Comparer un dépôt funéraire, deux états de stockage et des accès aux réserves de la ville. |
| Indus | Vérifier une proportion de briques, suivre la chronologie d’un drain et en tirer une hypothèse sur l’entretien. |
| Chine ancienne | Situer Liangzhu, Zhengzhou et Anyang et distinguer le sujet d’une consultation de son résultat. |
| Caral et Teotihuacan | Relier la date à son échantillon et définir une mesure de l’entretien des accès comparable entre deux terrains. |

## Sources et vérifications éditoriales

- Le programme de mathématiques de première année fixe les six leçons du cycle V. Les formules et hypothèses ont été comparées aux chapitres sur le dénombrement, les événements, les lois discrètes, la description des données et la variabilité de la moyenne. [OpenStax, dénombrement](https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles) · [Événements](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) · [Espérance et variance](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) · [Loi binomiale](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) · [Échantillonnage](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling).
- À Uruk, les pages imprimées 57–59 distinguent le plan des sondages du plan des états successifs et expliquent la conservation fragmentaire. La provenance probable, la datation et l’interprétation du compte sont attribuées au catalogue. [Dossier UNESCO, Eanna](https://whc.unesco.org/document/169033#page=85) · [Met, objet 1988.433.3](https://www.metmuseum.org/art/collection/search/327385).
- Pour le Nil, le lieu de découverte de la palette et les éléments de la scène ont été confrontés à la notice du musée. La description de la Deffufa et du site de Kerma s’appuie sur le dossier soudanais. La lecture fragmentaire du brûle-parfum et les fosses pré-Kerma reprennent les rapports recensés dans la réception précédente. [Musée égyptien du Caire](https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/) · [Dossier soudanais](https://whc.unesco.org/en/tentativelists/6594) · [Réception du cycle II](../excellence-a1/33-histoire-cycle2-villes-etats.md).
- Pour l’Indus, la forme et l’écriture du fragment de sceau, les conventions des briques et le changement de répartition des habitats sont documentés séparément. La relation causale avec l’environnement reste une hypothèse à examiner. [Met, objet 49.40.3](https://www.metmuseum.org/art/collection/search/324064) · [Kenoyer, Cambridge University Press](https://doi.org/10.1017/CBO9780511760822.013) · [Giosan et al.](https://doi.org/10.1073/pnas.1112743109).
- En Chine ancienne, les pièces de l’Academia Sinica distinguent les formulations d’une consultation et les informations effectivement relevées. Liangzhu et Yin Xu sont situés dans leurs propres dossiers. [Academia Sinica, os oraculaires](https://museum.sinica.edu.tw/en/exhibitions/21/) · [UNESCO, Liangzhu](https://whc.unesco.org/en/list/1592/) · [UNESCO, Yin Xu](https://whc.unesco.org/en/list/1114/) · [Zuo et al.](https://doi.org/10.1073/pnas.1704304114).
- Pour Caral et Teotihuacan, la synthèse patrimoniale, les mesures radiocarbone et le corpus funéraire sont traités à leurs échelles respectives. [UNESCO, Caral-Supe](https://whc.unesco.org/en/list/1269/) · [Shady Solís, Haas et Creamer](https://doi.org/10.1126/science.1059519) · [Clayton, rapport de terrain](https://www.famsi.org/reports/06046/06046Clayton01.pdf#page=5).

## Tests

- 31 suites statiques réussies. Les contrôles couvrent notamment les comptes du lot, les empreintes des consignes historiques, les identifiants, les archives du journal et la configuration hors connexion.
- Recette ciblée sur Pixel 7 simulé réussie. Les 60 réponses sont retrouvées après rechargement hors connexion, avec les deux copies de cours et leurs corrigés.
- Migration ciblée depuis la V0.79.0 réussie. Elle vérifie cinq anciennes tentatives, les annotations, les brouillons, la progression, le manifeste et les entrées du journal. La campagne complète couvre 58 scénarios de migration.
- Les 63 suites Chromium ont réussi après reprise. Le test transversal de mathématiques reprenait des formulations anciennes. Ses vérifications couvrent les mêmes raisonnements avec les nouveaux passages. Les contrôles du projet AU-01 passent également.

## Publication

La V0.80.0 est en ligne depuis le 7 décembre 2026. La demande n° 118 a été fusionnée dans `main` au commit `eb39ddb5454fb6c25467c79c0a5fdc07f933b4a5`. L’arbre fusionné correspond à celui testé. Après le déploiement, la page d’entrée, le manifeste, le fichier de version, le service worker et les deux modules de cours publics correspondent octet pour octet aux fichiers du commit. Le journal affiche V0.80.0, V0.79.0, V0.78.0, V0.77.1 et les versions de V0.77.0 à V0.71.0 dans l’ordre et sans doublon. [Demande de fusion](https://github.com/webfourmi/Academia-Universalis/pull/118) · [Contrôles GitHub](https://github.com/webfourmi/Academia-Universalis/actions/runs/47811335565) · [Déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/47813078513).

## Point de reprise

Reprendre le cycle VI de mathématiques à `math:math-a1-31`, « Arithmétique, divisibilité et cryptographie », et le cycle III d’histoire à `histoire:perse-achemenide`, « Perse achéménide : gouverner par les mots et par les comptes ». Relire la réception et les sources de ces deux cycles avant de reprendre les chapitres. [Mathématiques VI](../excellence-a1/31-maths-cycle6-modelisation.md) · [Histoire III](../histoire-v0621/reprise-cycle-iii.md).
