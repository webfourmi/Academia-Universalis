# Mathématiques A1 · Cycle V · Probabilités et statistiques

Reprise des six leçons `math-a1-25` à `math-a1-30`. Les données et hypothèses de l’enquête s’affichent avant la réponse, dans le cours et dans la copie hors connexion. Les exemples ci-dessous sont construits pour le cours, pas tirés d’enquêtes réelles.

| Leçon | Regard professeur : point corrigé | Regard débutant : appui concret | Regard examinateur : contrôle du raisonnement |
|---|---|---|---|
| 25 · Dénombrement | On ne divise par une même multiplicité que si elle est constante. | Regrouper les badges AB/BA ; le badge AA n’apparaît qu’une fois. | Énumérer neuf suites et vérifier qu’elles forment trois groupes simples et trois doubles, soit six badges. |
| 26 · Événements | Distinguer « ne peuvent coïncider » et « l’un ne change pas la probabilité de l’autre ». | Écrire PP, PF, FP, FF pour deux lancers d’une pièce équilibrée. | Comparer les fréquences de pile au second lancer avec ou sans restriction au premier : 1/2 dans les deux cas. |
| 27 · Bayes | Garder l’intersection mais changer le dénominateur quand on inverse la condition. | Dans un tiroir, mettre d’abord de côté les cartes qui ne font pas partie du groupe connu. | Deux cartes à la fois bleues et étoilées ; 2/5 parmi les étoilées, 2/8 parmi les bleues. |
| 28 · Lois | Distinguer espérance, variance et écart-type, avec leurs unités. | Trois trajets de 6 min et un de 14 min donnent une moyenne de 8 min ; les écarts signés se compensent. | Variance (3×4+36)/4 = 12 min² ; écart-type √12 min. Aucun trajet du modèle ne dure 8 min. |
| 29 · Statistiques descriptives | Les classes cachent les valeurs exactes, même si on peut localiser le rang médian. | Compter les deux durées avant 10 min : la troisième est dans la classe suivante. | Deux listes produisent les mêmes effectifs par classe et des médianes de 11 et 17 min. |
| 30 · Échantillonnage | Distinguer poids dans la population, poids dans les réponses et biais éventuel de non-réponse. | Les deux quartiers ont le même nombre de répondants mais pas la même taille. | Le taux brut est 50 %, l’estimation pondérée 32 % ; n’en déduire ni la valeur réelle ni l’absence de biais. |

## Sources consultées

- OpenStax, [Precalculus 2e, §11.5](https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles) : passage des arrangements de choix distincts aux combinaisons par division. Le badge avec répétition est un contre-exemple construit à la division uniforme.
- OpenStax, Introductory Statistics 2e, [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) : indépendance, incompatibilité et conditionnement ; [§4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) : calcul pondéré et unités dérivées ; [§2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) : médiane lue après classement.
- OpenStax, [§1.2](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling) : tirages au sein de strates et problèmes du recrutement de convenance. Dans notre exemple, l’allocation non proportionnelle est corrigée par le poids de chaque strate : la part totale est par définition la somme de ses parts de oui pondérées par leurs effectifs.

## Réception et reprise

Tests locaux : `excellence-maths.cjs` (calculs indépendants et empreinte des huit champs historiques), `a1-programmes.cjs`, `refonte-smoke.cjs`, inventaire des identifiants. Le test Chromium sur Pixel 7 simulé vérifie les énoncés avant réponse, les exemples dans le cours, les copies historiques et les rappels J+7 hors connexion. Aucun changement de clé de sauvegarde, d’identifiant ou de barème. Pas de test sur téléphone réel, de revue externe ni de preuve de réussite pédagogique sur copies réelles.

Reprise : cycle VI, leçons `math-a1-31` à `math-a1-36`. Aucun passage dans `main` sans accord final.
