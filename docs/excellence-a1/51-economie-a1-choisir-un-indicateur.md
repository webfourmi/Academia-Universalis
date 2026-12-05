# Économie A1 : choisir un indicateur et en expliquer la portée

Révision des 20 enquêtes d’ouverture, dans les quatre cycles. Le dossier s’affiche avant la réponse ; les questions, anciennes corrections, tentatives et clés des évaluations restent identiques. Les exemples ci-dessous sont fictifs, à l’exception de la série IPCH historique explicitement sourcée dans l’enquête. Ajout à des sections existantes plutôt que déplacement des sections annotées.

| Leçon | Regard professeur : notion ou hypothèse | Regard débutant : repère donné | Regard examinateur : décision ou résultat à justifier |
|---|---|---|---|
| Arbitrages | Même durée et options exclusives | Dissocier gain brut, frais évitables et gain net | Meilleure alternative sacrifiée : 17 €, pas l’écart de 2 €. |
| Budget du consommateur | Prix relatif, bon fléché non fongible | Écrire un panier et son coût avant/après | Un livre et cinq places passent de 28 à 24 € ; sept places seules restent à 28 €. |
| Équilibre | Égalité des intentions au même prix | Demandes et offres par prix plutôt que seules ventes | Au prix de 6 €, excès de demande 6 ; à 7 €, 21 unités offertes et demandées. |
| Élasticité | Point milieu, conditions comparables | Moyenne des deux prix et des deux quantités | Billets : élasticité ≈ −1,29, recettes de 800 à 750 €, profit inconnu. |
| Coûts de la firme | Coût incrémental et coût évitable | Calculer le coût du troisième lot séparément | Gain +7 € sans mise en route et −2 € avec. |
| Concurrence | Recette marginale sous prix uniforme | Comparer recettes totales de deux quantités | 48−40 = 8 € de recette de plus ; résultat −2 € si le coût additionnel vaut 10 €. |
| Externalités | Effet sur un tiers et borne de validité | Deux tableaux : coûts privés et coûts sociaux | Une livraison de nuit contre deux de jour si la nuisance disparaît, toutes choses égales. |
| Institutions | Allocation et critère de justice distincts | Définir quatre éligibles, deux places et les règles | Tirage simple : 50 % chacun ; priorité : 100 % et 1/3 pour chacun des autres. |
| Travail et inégalités | Moyenne et médiane distinctes | Trier cinq salaires, identifier le rang central | Moyenne de 20 à 22 €, médiane inchangée à 14 €. |
| PIB : valeur et volume | Prix constants et périmètre monobien | Garder le prix de départ pour les deux quantités | Ventes +20 % en valeur et −20 % en quantité à prix constants ; pas d’agrégat national. |
| Emploi et activité | Dénominateurs propres à chaque taux | Nommer les habitants, les actifs et les emplois | 60 à 66 personnes en emploi mais 60 % à 55 % sur le territoire fictif. |
| Inflation et indices | Niveau, glissement et pouvoir d’achat | Annoncer la période et le panier | 104/55 ≈ 1,89 panier contre 2 ; pouvoir d’achat −5,45 %. |
| Monnaie | Paiement, unité de compte et réserve | Regarder conditions et expiration d’un bon | L’entrée de 8 € est payée, mais aucun reliquat de 4 € n’est récupérable. |
| Crises | Solvabilité et échéance immédiate | Séparer bilan et caisse | Valeur nette 15, manque de trésorerie 10 ; le financement augmente aussi les dettes. |
| Taux et transmission | Réel anticipé, réel constaté et nominal | Diviser les facteurs annuels, puis soustraire 1 | Environ 2,94 % anticipés, 0 % constaté à contrat identique dans l’exemple. |
| Budget et stabilisation | Variation du solde et décision distinctes | Calculer recettes moins prestations et autres dépenses | Solde de −1 à −4 M€ à règles inchangées ; vérifier les barèmes avant d’attribuer. |
| Avantages comparatifs | Coût dans l’autre bien et frais | Comparer 0,5 et 0,75 assiette par bol | À 0,6 assiette, gains 0,1 et 0,15 ; le transport peut supprimer le gain de X. |
| Change | Cotation et inverse distincts | Écrire X ÷ (X/€) | 200 à 240 € : +20 %, alors que la cotation baisse de 16,67 %. |
| Développement et environnement | Territoire et consommation, niveau et total | Multiplier les émissions par habitant par la population | −20 % par habitant, +4 % au total ; empreinte des importations inconnue. |
| Enquête économique | Comparateur non exposé et tendances contrefactuelles | Juxtaposer les périodes et afficher les deux variations | +5 points descriptifs ; contrôler les autres chocs et l’exposition de la zone voisine. |

## Évaluations

Cinq sujets d’économie vérifiés (cycle 1, S1, S2 et les deux annuels) : barèmes /20, calculs de prix et quantités, externalités, taux et dénominateurs, valeur réelle et bilan bancaire. Le projet croisé économie-langue, qui renvoie à des cours d’histoire et de chinois, n’est pas compté comme examen autonome dans cette passe. Le corrigé S1 calcule l’écart **au** plafond légal de 5 €, pas une quantité de ventes attestée quel que soit le prix inférieur. L’annuel ancien garde son sujet et ses clés : la version V0.64.0 teste le choix du dénominateur et l’impossibilité de comparer directement deux indices normalisés. Les exercices et les solutions chiffrées ne constituent pas une recommandation économique ou financière.

## Références effectivement consultées

- [Eurostat, IPCH janvier 2025, tableau par pays, ligne France](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-24022025-ap) : +1,8 % annuel et −0,2 % mensuel en janvier 2025, +3,4 % annuel en janvier 2024. Valeurs factuelles uniquement, sans reproduction de graphique.
- [Insee, taux de chômage BIT](https://www.insee.fr/fr/metadonnees/definition/c1475) : les actifs forment le dénominateur, non l’ensemble de la population.
- [OpenStax, Principles of Microeconomics 3e, §5.1](https://openstax.org/books/principles-microeconomics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply) : calcul au point milieu et convention du signe.
- [BCE, transmission de la politique monétaire](https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html) : canaux et délais variables, pas une causalité estimée dans le cas fictif.

## Réception

Tests ciblés : `excellence-economie-logique.cjs` (calculs, barèmes, anciennes clés et empreinte des huit champs historiques), `excellence-economie-revision-browser.cjs` (les 20 leçons sur Pixel 7 émulé, affichage des données avant tentative, exemples dans la copie et hors connexion, réponse conservée, correction fermée au rechargement), `excellence-economics-logic-browser.cjs` (régression des cas précédents). Non-régression : `a1-programmes.cjs`, `refonte-smoke.cjs`, `a1-enquetes-browser.cjs`, `a1-programmes-browser.cjs` et inventaire 342 leçons/12 missions. Suites ciblées intégrées au contrôle GitHub. Pas de test sur téléphone réel, de mesure des acquis ni de certification indépendante. Cette passe ne réécrit pas tous les TD ni toutes les cartes de révision.

Reprise : Logique A1 (19 leçons), autonomie des énoncés, preuve et contre-exemple, correction conservant les copies enregistrées. Puis chinois, méthodologie, informatique, disciplines d’ingénierie et bilan de réception.
