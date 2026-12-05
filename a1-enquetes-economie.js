/* Enquêtes d’économie A1 : calculs pédagogiques, aucune recommandation financière. */
registerA1Inquiry({economie:{
 'arbitrages':[
  'Une bibliothécaire bénévole doit choisir une activité pour la prochaine heure. Comparer les recettes affichées suffit-il ?',
  'Une seule activité pour la même heure : atelier à 24 € avec 8 € de matériel, permanence à 19 € sans frais, affiches à 14 € sans frais. Classe-les par gain net et indique la meilleure option abandonnée.',
  'Cas fictif : atelier pouvant rapporter 24 € mais nécessitant 8 € de matériel, permanence 19 € sans frais, réalisation d’affiches 14 € sans frais. Une seule activité possible ; même durée et pas d’autre critère dans cet exemple.',
  'Les gains nets sont 16, 19 et 14 €. Au seul critère monétaire, la permanence l’emporte et sa meilleure alternative abandonnée est l’atelier à 16 €. Additionner les deux options abandonnées ne mesure pas ce coût d’opportunité, puisqu’elles ne peuvent être faites ensemble. Si la date ou l’effet éducatif diffèrent, le classement n’est pas garanti.',
  'Une association possède déjà une salle pour une soirée. Un club propose un atelier bénévole, un autre une répétition payante. Quelle information permet d’évaluer ce que coûte l’atelier à l’association, même sans décaissement ?',
  'Identifier le meilleur usage réellement accessible à la même date et ce qu’il apporterait net des dépenses évitées ; tenir compte des objectifs associatifs et d’éventuelles contraintes de réservation. Une dépense passée pour la salle n’est pas, seule, le coût de la décision actuelle.',
  'Pourquoi le coût d’opportunité peut-il augmenter alors que le prix de l’option choisie ne change pas ?',
  'Parce que la meilleure possibilité abandonnée peut prendre de la valeur. Le coût d’opportunité compare des alternatives faisables, pas le seul paiement.',
  "Même heure, trois activités incompatibles ; atelier : 24 € de recettes et 8 € de matériel ; permanence : 19 € nets ; affiches : 14 € nets. Aucun autre critère n’est retenu."
 ],
 'consommateur-budget':[
  'Une baisse du prix d’une entrée au cinéma rend-elle tous les achats plus accessibles de la même façon ?',
  'Budget 40 €, BD à 10 €, entrées à 8 € puis 5 €. Les quantités sont entières, sans frais annexes. Écris les deux contraintes, compare les extrêmes, puis vérifie si deux BD et trois entrées sont abordables dans chaque cas.',
  'Cas fictif : budget de 40 €, bandes dessinées à 10 €, entrées à 8 € puis 5 €. Paniers entiers et un seul budget, sans frais annexes.',
  'Les contraintes sont 10B + 8C ≤ 40 puis 10B + 5C ≤ 40. Le maximum de bandes dessinées reste 4 ; celui d’entrées passe de 5 à 8. Deux bandes dessinées et trois entrées coûtent 44 € puis 35 €. La frontière pivote autour de l’extrême des bandes dessinées ; le prix relatif change, mais sans préférence observée on ne peut pas prévoir le panier choisi.',
  'Un service culturel offre un bon utilisable uniquement pour les ateliers, non cessible. Comment sa contrainte diffère-t-elle d’une hausse en euros du budget général ?',
  'Le bon augmente les ateliers accessibles sans libérer automatiquement la même somme pour les autres biens : s’il n’est pas intégralement utilisé, le reliquat est perdu. Écrire séparément le coût des ateliers couvert par le bon et celui payé avec le budget ; comparer avec une hausse pleinement fongible.',
  'Qu’est-ce qui peut déplacer les deux extrêmes d’une frontière sans modifier la pente ?',
  'Une variation de revenu à prix inchangés déplace les intercepts. La pente dépend du rapport des prix et ne change pas dans ce cas.',
  "Budget total : 40 €. Une BD coûte 10 € et une entrée passe de 8 € à 5 €. Paniers entiers, sans frais. Pour tester deux BD et trois entrées, calcule le prix du panier à chaque tarif."
 ],
 'equilibre':[
  'Après l’arrivée d’habitants, un marché vend plus et à un prix plus élevé. Est-ce forcément un déplacement sur la courbe de demande inchangée ?',
  'Prédis quels comportements sont maintenus et lequel peut changer à chaque prix.',
  'Modèle fictif : offre Qs = 2P ; demande initiale Qd = 24 − P, puis Qd = 30 − P. P en euros, quantités par jour.',
  'Égaliser offre et demande donne 3P = 24 puis 3P = 30 : prix 8 puis 10 €, quantités 16 puis 20. La demande change à chaque prix ; du côté de l’offre, c’est un mouvement le long de la courbe inchangée. Un prix et une quantité observés ne suffisent pas à identifier le mécanisme sans les hypothèses du modèle.',
  'Du gel abîme une récolte ; le prix augmente et les ventes baissent. Dessine deux courbes plausibles et explique pourquoi une variation sur la seule courbe d’offre initiale ne décrit pas le choc.',
  'Moins de produit disponible à prix donné déplace l’offre vers le bas en quantité, ou vers le haut en prix à quantité donnée. Si la demande reste stable, l’équilibre se déplace le long de cette demande vers prix plus haut et quantité plus basse. D’autres chocs simultanés rendraient ce diagnostic empirique moins sûr.',
  'Pourquoi ne doit-on pas déduire une courbe entière de demande d’un unique couple prix–quantité observé ?',
  'Il s’agit d’un résultat d’intersection, pas de la quantité demandée pour plusieurs prix toutes choses égales. Plusieurs courbes distinctes passent par le même point.',
  "Prix P en euros et quantités par jour. Pour chaque prix, l’offre vaut 2P ; la demande passe de 24 − P à 30 − P. Rien d’autre ne change dans ce marché fictif."
 ],
 'elasticite':[
  'Une augmentation du prix et une diminution des entrées font-elles toujours monter la recette de la billetterie ?',
  'Jeu fictif : 120 entrées à 6 €, puis 80 entrées à 9 €, sans autre paiement. Prédis la variation de la recette et précise quels pourcentages tu comparerais sans privilégier une des deux dates.',
  'Données fictives, comparaison d’un même service sous hypothèses constantes : 6 €/entrée pour 120 entrées, puis 9 € pour 80 entrées. Aucun autre paiement.',
  'La recette vaut 6×120 = 720 €, puis 9×80 = 720 €. Entre ces points, la méthode du point milieu donne pour Q −40/100 = −40 % et pour P +3/7,5 = +40 % ; l’élasticité vaut −1. Cela décrit cet intervalle, pas l’ensemble de la demande. Un changement simultané d’horaires ou de clientèle empêcherait d’attribuer l’écart au seul prix.',
  'Après une hausse de tarif, le cinéma ouvre aussi deux nouvelles séances et vend plus de places. Peut-on déduire de ces observations une demande qui augmente avec le prix ?',
  'Non. La disponibilité et le prix varient ensemble ; l’observation n’isole pas la quantité demandée à prix différent dans des conditions comparables. Établir des séances analogues, mêmes heures et capacité, puis mesurer aussi places invendues ou ventes plafonnées avant d’estimer une élasticité.',
  'L’élasticité a-t-elle la même unité que la pente d’une demande exprimée en places par euro ?',
  'Non. L’élasticité rapporte des variations relatives et n’a pas d’unité ; la pente Q/P a l’unité des quantités par monnaie dans cette représentation.',
  "Même service et capacité non saturée : 120 entrées à 6 €, puis 80 à 9 €. Pour la méthode du point milieu, rapporte chaque variation à la moyenne des deux prix ou des deux quantités."
 ],
 'firme-couts':[
  'Une cuisine collective fabrique des lots. Un lot supplémentaire coûte-t-il le coût moyen des précédents ?',
  'Précise quel montant dépend de la prochaine décision et ce qu’il faudrait comparer pour décider si un lot additionnel est intéressant.',
  'Données fictives : coûts totaux à 0, 1, 2 et 3 lots : 60 €, 83 €, 102 € et 136 €. Le troisième ajoute 28 € aux recettes sans modifier celles des deux premiers ; le coût à zéro est engagé sur ce créneau.',
  'Le coût moyen de deux lots est 102/2 = 51 €/lot. Passer de deux à trois ajoute seulement 136−102 = 34 €, plus que les 28 € reçus : ce passage dégrade le résultat de 6 €. Cela ne tranche ni les autres quantités ni l’horizon où les dépenses auparavant fixes deviennent évitables.',
  'Une fabrique peut accepter une commande tardive si elle ouvre une deuxième ligne, avec un coût de mise en route. Quel calcul répond au bon choix ?',
  'Comparer les coûts et recettes totaux avec et sans la commande, en incluant la mise en route évitable, le temps et d’éventuelles commandes déplacées. Le coût moyen du mois précédent ne mesure pas le saut ni le coût d’opportunité de cette décision.',
  'Dans un même horizon, pourquoi ajouter un loyer forfaitaire à toutes les quantités change-t-il les moyennes mais pas le coût du passage de q à q+1 ?',
  'La même somme est présente dans les deux coûts totaux et s’annule à la soustraction ; elle reste dans chaque coût moyen et se répartit sur un nombre d’unités différent.',
  "Coûts totaux pour 0, 1, 2 et 3 lots : 60, 83, 102 et 136 €. Le troisième lot ajoute 28 € de recette et ne modifie pas les deux premières ventes. Le coût à zéro est déjà engagé."
 ],
 'concurrence-economie':[
  'Deux vendeurs considèrent une unité de plus. L’un peut vendre au prix courant ; l’autre doit baisser son prix sur toutes les unités. Ont-ils le même calcul à faire ?',
  'Prédis comment comparer le gain de l’unité supplémentaire dans chacun des deux modèles.',
  'Cas fictif : premier vendeur, prix pris comme donné 27 €. Second vendeur, 39 € pour une unité ou 27 € chacune pour deux. Dans les deux cas, coût additionnel pour la deuxième unité : 20 €.',
  'Pour le premier, la recette additionnelle vaut 27 €, supérieure au coût de 20 €, à prix inchangé. Pour le second, elle vaut 2×27−39 = 15 € : la baisse sur la première unité compte, donc le deuxième vendeur ne choisit pas ce passage dans ce modèle. Cela suppose un prix uniforme et n’établit ni position de marché réelle ni optimum parmi toutes les quantités possibles.',
  'Un atelier conserve le prix des réservations déjà payées tout en proposant une réduction sur les places encore libres. L’argument de baisse sur toutes les places vaut-il tel quel ?',
  'Non si les premières ventes sont réellement fixées sans remboursement : le prix promotionnel affecte directement les places restantes. Examiner possibilités de report ou remboursement, coûts additionnels et effets sur la demande ; il s’agit d’autres conditions de prix.',
  'Une entreprise peut-elle produire à perte sur un créneau et pourtant améliorer son résultat par rapport à l’arrêt ?',
  'Oui si les recettes couvrent les coûts évitables supplémentaires et une partie des coûts fixes déjà engagés. Comparer les deux résultats, pas le signe du profit seul.',
  "Vendeur A : 27 € par unité quel que soit le nombre vendu. Vendeur B : une unité à 39 €, ou deux à 27 € chacune. Leur deuxième unité coûte 20 € de plus dans les deux cas."
 ],
 'externalites-economie':[
  'Une firme et ses clients gagnent à une commande supplémentaire. Quel coût la transaction peut-elle laisser à d’autres ?',
  'Indique qui pourrait supporter un effet absent du prix et compare deux façons de le prendre en compte, sans choisir d’emblée la meilleure.',
  'Cas fictif : trois lots donnent chacun 11 € de bénéfice ; coûts privés 4, 7, 9 € ; bruit évalué à 4 € par lot pour des tiers. Le bruit n’est pas déjà compensé.',
  'En privé, les trois lots passent ; en comptant les tiers, les coûts deviennent 8, 11 et 13 €. Le premier lot apporte un surplus strictement positif, le second laisse le surplus inchangé, le troisième le réduit. Le choix social peut donc inclure un ou deux lots. Une règle de quantité et une taxe peuvent changer les incitations, mais leur ciblage et la répartition des recettes restent à étudier.',
  'Plusieurs villages voudraient financer une sirène commune : son alerte est reçue même par ceux qui ne paient pas et une personne ne réduit pas l’audibilité d’une autre. Pourquoi le financement volontaire peut-il être faible ?',
  'Dans les conditions posées, bénéfice non excluable et non rival : une personne peut espérer le service sans contribuer. Comparer financement collectif et contributions volontaires, en vérifiant couverture, coûts d’entretien et participation, sans confondre bien public au sens économique et propriété publique.',
  'Pourquoi une variation du prix payé par l’acheteur n’est-elle pas automatiquement une externalité ?',
  'Le prix entre déjà dans la transaction et dans le choix de l’acheteur. L’externalité vise un effet non internalisé qui touche un tiers.',
  "Trois lots procurent 11 € chacun ; les coûts supplémentaires privés successifs sont 4, 7 et 9 €. Chaque lot inflige 4 € de nuisance non compensée à des tiers. Compare chaque bénéfice au coût privé, puis au coût social."
 ],
 'institutions':[
  'Deux logements équivalents sont attribués, l’un au plus offrant et l’autre par tirage au sort. Est-ce que l’accès se distribue de la même façon ?',
  'Prédis ce que chaque procédure favorise ; sépare un effet observé du choix de ce qui paraît juste.',
  'Situation fictive : quatre dossiers éligibles, offres de 400, 460, 520, 600 €. Premier cas : les deux plus hautes offres sont retenues ; second : tirage équitable de deux dossiers, avant tout paiement.',
  'Au premier dispositif les offres de 520 et 600 € gagnent ; au second, chacun aurait une probabilité 2/4, soit 50 %, avant tirage. Cela compare les procédures parmi les dossiers déjà éligibles, pas l’accès au dépôt de candidature ni la qualité du logement. « Plus juste » n’est pas un résultat du calcul ; il faut annoncer le critère, par exemple égalité des chances ou priorité au besoin.',
  'Une bibliothèque doit répartir trois créneaux rares entre habitués et nouveaux lecteurs. Elle envisage une file et une priorité au besoin. Quelles données permettent de comparer leurs effets ?',
  'Observer délais de connexion, capacité à se présenter, demande par public, et bénéficiaires avec chaque règle. Dire qui risque d’être écarté et selon quel objectif on juge ces écarts. La procédure la plus rapide n’est pas nécessairement celle qui rejoint les publics visés.',
  'Pourquoi ne suffit-il pas de constater un rationnement pour juger qu’une règle est injuste ?',
  'Le rationnement décrit une quantité insuffisante par rapport aux demandes. La justice dépend du critère de répartition et de l’accès effectif, pas du constat seul.',
  "Quatre dossiers éligibles : offres de 400, 460, 520 et 600 €. Deux places : soit les deux plus hautes offres sont retenues, soit deux dossiers sont tirés sans remise avec chances égales."
 ],
 'travail-inegalites':[
  'Un groupe gagne davantage en moyenne par mois et moins par heure. Les deux affirmations peuvent-elles être vraies ?',
  'Choisis l’unité selon la question posée. Prédis un mécanisme qui rendrait les comparaisons différentes.',
  'Cas fictif simplifié : au groupe A, 130 h à 18 €/h pour chacun ; au groupe B, 90 h à 21 €/h. Même périmètre et même convention brut/net, pas de primes.',
  'Les revenus mensuels sont 2 340 € et 1 890 €, donc plus élevés pour A ; les taux horaires sont inversement classés. Les heures expliquent cet écart mécanique dans le cas. Dans des données hétérogènes, comparer distribution et médiane autant que moyenne, et vérifier composition et temps partiel. Le tableau ne démontre ni mécanisme discriminatoire ni son absence.',
  'Deux métiers affichent le même salaire horaire moyen. L’un comporte des contrats très courts et l’autre des contrats toute l’année. Comment vérifier si la continuité d’emploi change le revenu ?',
  'Prendre une même période, relever heures et mois travaillés ainsi que primes et interruptions ; comparer séparément distribution horaire et revenu salarial annuel. Des taux horaires égaux n’impliquent pas une égalité des revenus annuels, et ceux-ci ne résument pas le revenu total du ménage.',
  'La moyenne peut-elle monter alors que le salaire de la personne médiane ne bouge pas ?',
  'Oui : une hausse concentrée en haut augmente la moyenne si le reste ne change pas, et le rang central peut garder exactement le même montant.',
  "Groupe A : 130 heures mensuelles à 18 €/h pour chacun. Groupe B : 90 h à 21 €/h. Même convention de salaire, aucune prime. Compare le salaire horaire et le salaire mensuel : ils ne répondent pas à la même question."
 ],
 'pib-prix-volume':[
  'La valeur des ventes du jour augmente dans un secteur, mais les quantités diminuent. Que peut-on affirmer sur l’activité réelle ?',
  'Cas fictif : 100 unités vendues à 3 € le premier jour et 90 à 4 € le second, sans changement de qualité. Compare les recettes, puis compare les quantités valorisées toutes les deux au prix du premier jour.',
  'Cas monobien fictif : 100 unités à 3 € au début, puis 90 unités à 4 €. Pas de variation de qualité, pas de stocks ou intermédiaires dans ce modèle pédagogique.',
  'La valeur passe de 300 à 360 €, soit +20 %. Au prix de la première période, le volume valorisé passe de 300 à 270 €, soit −10 %. Les prix expliquent que les deux sens soient différents. Un vrai système de comptes utilise des agrégats et des indices plus riches ; cet exercice ne justifie pas une conclusion sur le niveau de vie ni une extrapolation à l’économie entière.',
  'Une menuiserie vend une planche à un fabricant, qui la transforme en chaise. Un analyste additionne le prix de la planche et celui de la chaise. Comment corriger son raisonnement sur la production ?',
  'La planche est une consommation intermédiaire du fabricant ; inclure sa valeur ajoutée chez son producteur, puis ajouter seulement valeur de la chaise moins consommations intermédiaires chez le fabricant. Dans ce cas simplifié, la somme évite de compter deux fois la planche. Préciser périmètre et traitement fiscal dans les comptes réels.',
  'Qu’est-ce qu’une hausse du PIB nominal ne permet pas de déduire, même si les montants sont donnés dans la même monnaie ?',
  'Elle ne prouve pas une hausse en volume ; prix, quantités et composition peuvent changer. Elle ne dit pas non plus comment le revenu est réparti.',
  "Une seule production : 100 unités à 3 € au début, puis 90 à 4 €. Pas de variation de qualité, intermédiaires ni stocks. Pour comparer le volume, valorise les deux quantités au même prix de 3 €."
 ],
 'emploi-activite':[
  'Un territoire annonce moins de chômage mais le nombre d’emplois ne change pas. Comment ces chiffres peuvent-ils coexister ?',
  'Écris le dénominateur de chaque taux et prédis ce qui se passerait si certains chômeurs sortaient de la population active.',
  'Données fictives, même population de référence de 800 personnes : 480 en emploi et 60 en chômage au sens de l’enquête ; 20 de ces dernières cessent de rechercher et ne satisfont plus les conditions de classement, sans trouver d’emploi.',
  'Avant, 540 actifs et 60 chômeurs : environ 11,1 % de chômage. Après, 520 actifs et 40 chômeurs : environ 7,7 %. Le taux d’emploi reste 480/800 = 60 %, l’activité passe de 67,5 % à 65 %. La baisse de chômage ne prouve donc pas une création d’emploi ; des situations proches de l’activité peuvent être classées différemment selon les conditions de l’enquête.',
  'Un autre territoire gagne de nouveaux habitants en âge de travailler, dont une partie ne travaille pas encore. Le nombre de résidents en emploi augmente. Peut-on dire que le taux d’emploi s’améliore à partir de ce seul nombre ?',
  'Non. Diviser à chaque date le nombre de résidents en emploi de la tranche d’âge retenue par le nombre total de résidents de cette même tranche. Les postes de travail localisés dans le territoire, éventuellement occupés par des non-résidents, ne sont pas ce numérateur. Pour le taux de chômage, diviser le nombre de chômeurs au sens de l’enquête par le nombre d’actifs de référence. Examiner la composition et l’évolution des groupes, ainsi que l’incertitude d’enquête ; une hausse du nombre peut coexister avec une baisse du taux.',
  'Une personne sans emploi qui n’est pas disponible et n’a ni recherché un travail ni déjà trouvé un emploi qui commence bientôt est-elle automatiquement chômeuse au sens du BIT ?',
  'Non. Le chômage au sens du BIT exige des conditions définies d’absence d’emploi, de disponibilité et de démarche ou de prise d’emploi prochaine. Consulter la classification et les indicateurs proches pour une autre question.',
  "Sur 800 personnes de référence : 480 en emploi et 60 au chômage. Vingt de ces dernières cessent de rechercher et ne satisfont plus aux critères de chômage, sans trouver d’emploi. Les effectifs restants sont inchangés."
 ],
 'inflation-indices':[
  'Peut-on avoir une inflation sur un an positive et un recul des prix entre les deux derniers mois ?',
  'Indique quels moments comparer pour chaque taux. Prédis si les deux signes doivent forcément être les mêmes.',
  'Données authentiques et historiques : Eurostat, IPCH, communiqué du 24 février 2025. En France, janvier 2025 : +1,8 % sur un an et −0,2 % sur un mois ; janvier 2024 : +3,4 % sur un an. Ces taux ne décrivent pas la situation actuelle.',
  'Les références diffèrent : janvier 2025 contre janvier 2024 pour le glissement annuel, contre décembre 2024 pour le taux mensuel. Les deux signes sont compatibles. Le glissement annuel a ralenti de 1,6 point de pourcentage de janvier à janvier ; cela ne signifie pas une baisse du niveau des prix sur douze mois. L’IPCH porte sur un panier harmonisé, pas sur les dépenses précises de chaque ménage.',
  'Un journal compare une série locale en base 100 en 2010 à une autre en base 100 en 2020 et affirme que la plus haute correspond à une vie plus chère. Que faut-il corriger ?',
  'Le niveau d’un indice normalisé dépend de sa base et ne donne pas directement le niveau absolu des prix. Pour comparer des évolutions, prendre les mêmes dates, vérifier couverture et rebaser si utile ; pour comparer des niveaux, chercher des paniers en unités monétaires réellement comparables ou un autre indice de niveau.',
  'Qu’est-ce qui distingue une baisse d’un taux d’inflation encore positif d’un taux négatif ?',
  'Le premier cas décrit une hausse des prix plus lente sur la période comparable ; le second une diminution de l’indice sur sa période de référence.',
  "IPCH historique de la France, communiqué Eurostat du 24 février 2025 : en janvier 2025, +1,8 % sur un an et −0,2 % depuis décembre 2024. En janvier 2024, +3,4 % sur un an. Ces chiffres ne décrivent pas la situation actuelle."
 ],
 'monnaie':[
  'Un système affiche des prix en unités nationales, mais certains achats passent par des bons locaux utilisables seulement un mois. Les fonctions de la monnaie sont-elles toutes reportées sur le bon ?',
  'Examine séparément ce qui sert à compter, à régler aujourd’hui et à transférer du pouvoir d’achat dans le temps.',
  'Cas fictif : catalogue en euros ; dans trois magasins, un bon de 10 € permet de régler aujourd’hui jusqu’à 10 € mais expire fin du mois et n’est pas réutilisable ailleurs.',
  'L’euro reste l’unité de compte du catalogue. Le bon sert d’instrument de paiement limité au réseau et à la durée ; il ne joue qu’imparfaitement le rôle de réserve dans le temps. La valeur faciale n’est pas un pouvoir d’achat uniforme si certains achats sont exclus, si les prix changent ou si l’on ne peut pas employer le bon.',
  'Une communauté de jeux cote les objets dans une même unité mais déduit des points qui ne peuvent sortir du réseau. Comment décrire sans les appeler d’emblée une monnaie nationale ?',
  'Distinguer ce qui exprime les prix, ce que les participants acceptent en paiement, et la possibilité de garder ou transférer le solde. Les conventions peuvent remplir certains rôles dans un périmètre, sans interchangeabilité hors de ce périmètre ni statut juridique général.',
  'Une somme nominale inchangée conserve-t-elle nécessairement le même pouvoir d’achat ?',
  'Non ; si le prix d’un panier augmente, la même somme en achète moins. Le pouvoir d’achat dépend du panier et de la période.',
  "Un catalogue indique des prix en euros. Un bon de 10 € est accepté comme paiement dans trois commerces, puis expire à la fin du mois ; il n’est pas utilisable ailleurs."
 ],
 'crises':[
  'Une banque fictive possède des actifs de valeur supérieure à ses dettes, mais peut-elle manquer de trésorerie aujourd’hui ?',
  'Distingue ce qu’il faut comparer pour répondre au paiement immédiat et pour juger la position d’ensemble.',
  'Bilan fictif : caisse 15, prêts valant 110 s’ils peuvent être gardés selon le modèle, dettes totales 100 dont 40 réclamés aujourd’hui. Pour obtenir des liquidités, vendre tous les prêts immédiatement ne donnerait que 80.',
  'Sans vente et à ces valeurs, actifs 125 et dettes 100 : valeur nette positive de 25, mais la caisse laisse un écart immédiat de 25 contre les retraits. Vendre tous les prêts au prix pressé donnerait actifs 95, sous les dettes 100 : des ventes forcées peuvent détériorer la solvabilité. Les valeurs sont supposées ; une perte intrinsèque sur les prêts serait un autre scénario.',
  'Une coopérative a des recettes futures crédibles, mais plusieurs créanciers imposent simultanément un paiement. Comment distinguer un décalage d’échéances d’un manque durable de valeur ?',
  'Faire un plan de trésorerie par date et, séparément, comparer la valeur plausible des actifs à toutes les obligations. Tester des scénarios de recettes plus faibles et de ventes rapides ; une trésorerie momentanément insuffisante ne signifie pas la même chose qu’une valeur totale déficitaire.',
  'Pourquoi une ruée fondée sur une anticipation peut-elle elle-même modifier ce qu’elle anticipait ?',
  'Les paiements réclamés tout de suite peuvent forcer des ventes à perte ou faire tomber la caisse sous les besoins, détériorant réellement le bilan. L’effet dépend des échéances et de la liquidité des actifs.',
  "Caisse 15, prêts valant 110 s’ils sont conservés selon le modèle ; dettes totales 100 dont 40 exigibles aujourd’hui. Tous les prêts vendus immédiatement ne rapporteraient que 80. Montants dans la même unité monétaire."
 ],
 'taux-transmission':[
  'Une variation de taux monétaire atteint-elle en même temps un nouveau prêt et un contrat ancien à taux fixe ?',
  'Trace une chaîne plausible et indique à quel maillon tu retiendrais une conclusion si les contrats ne sont pas comparables.',
  'Cas fictif : un nouveau taux nominal annuel passe de 4 % à 6 %, un ancien contrat reste à 4 %, inflation attendue 3 % dans les deux cas. Frais exclus, horizon d’un an.',
  'En termes de pouvoir d’achat attendu, le nouveau taux réel passe d’environ 1,04/1,03−1 = 0,97 % à 1,06/1,03−1 = 2,91 %. L’ancien contrat ne s’ajuste pas immédiatement. Demande de crédit, investissement, change et anticipations sont d’autres maillons avec effets et délais variables ; le calcul supposé ne prédit pas l’évolution actuelle des prix.',
  'Des entreprises réduisent les dépenses après une hausse de taux, mais les anticipations de demande avaient aussi baissé. Quels éléments comparatifs rechercheraient des analystes pour distinguer ces canaux ?',
  'Comparer entreprises exposées aux nouveaux financements et entreprises surtout financées à taux fixé, documenter demande anticipée, contrats, calendrier et position initiale. Un écart différentiel renseigne sous hypothèses ; la coïncidence de dates ne suffit pas à isoler la politique monétaire.',
  'Pourquoi un taux réel prévu n’est-il pas forcément celui constaté après l’année ?',
  'Le calcul anticipé emploie l’inflation attendue ; le réalisé dépend des prix effectivement observés. L’écart d’anticipation fait varier le coût réel.',
  "Nouveau prêt d’un an : taux nominal 4 %, puis 6 %. Ancien contrat : taux fixe 4 % inchangé. Inflation anticipée 3 % dans les deux cas, sans frais. Pour le taux réel attendu, divise les deux facteurs annuels."
 ],
 'budget-stabilisation':[
  'Un déficit grandit pendant un ralentissement. Peut-on conclure qu’une règle de dépense a été modifiée ?',
  'Dans ce cas fictif, en millions d’euros, les recettes passent de 120 à 114 et les dépenses de 125 à 127. Calcule les soldes (recettes moins dépenses), puis propose deux mécanismes compatibles avec leur variation.',
  'Données fictives en unités de compte : recettes 120 puis 114, dépenses 125 puis 127. Des recettes fluctuent avec l’activité et certaines prestations avec l’emploi ; le compte ne renseigne pas sur les votes.',
  'Les soldes recettes moins dépenses valent −5 puis −13 : la dégradation de 8 correspond à −6 de recettes et +2 de dépenses. Des règles inchangées avec moindres revenus imposables et davantage de prises en charge suffisent à rendre ce tableau possible. Un vote modifiant les règles pourrait aussi agir. Il faut vérifier législation et postes ; un solde seul ne mesure pas toute l’impulsion ni la variation exacte du stock de dette.',
  'Deux collectivités engagent le même montant, l’une dans des travaux immédiatement réalisables, l’autre dans un projet à démarrer l’année d’après. Peut-on imputer le même effet à la même date ?',
  'Non. Comparer calendrier de décaissement, réaction des bénéficiaires, importations ou sous-traitance, capacité disponible et autre contexte conjoncturel. Le montant voté n’est pas la dépense réalisée et l’effet dépend du calendrier et des comportements.',
  'Quel terme correspond à une mesure sur une période : déficit annuel ou dette à la fin de l’année ?',
  'Le déficit est un flux durant la période ; la dette à une date est un stock. D’autres opérations peuvent faire différer leurs évolutions.',
  "Deux années, en millions d’euros : recettes 120 puis 114 ; dépenses 125 puis 127. Certaines recettes et prestations réagissent à l’activité ; le tableau ne dit pas si des règles ont changé."
 ],
 'commerce-avantages':[
  'Un territoire produit plus par heure que son voisin dans deux activités. Cela exclut-il un intérêt commun à échanger ?',
  'Par heure, A produit soit 12 paniers soit 6 unités de tissu ; B soit 6 paniers soit 4 unités de tissu. Rendements constants, aucun frais. Calcule le coût d’un panier en tissu pour chacun ; propose un prix d’échange qui permettrait aux deux de gagner.',
  'Cas fictif : par heure, A produit soit 12 paniers soit 6 unités de tissu ; B soit 6 paniers soit 4 unités de tissu. Rendements constants, deux biens et pas de frais de commerce.',
  'Un panier coûte 6/12 = 0,5 unité de tissu à A, et 4/6 = 2/3 (≈ 0,667) à B. A a l’avantage comparatif en paniers ; B en tissu, puisque le tissu lui coûte 6/4 = 1,5 panier contre 2 à A. Pour un panier, A veut recevoir plus de 0,5 unité de tissu, qu’il aurait pu produire à la place ; B veut céder moins de 2/3 d’unité, coût de sa production du panier. À un prix strictement compris entre ces bornes, le gain unitaire est positif pour les deux, si l’échange est réalisable dans les capacités disponibles. Cela ne garantit ni distribution uniforme ni disparition des coûts d’adaptation.',
  'Deux ateliers doivent produire affiches et cartons. Le meilleur dans les deux a déjà une machine fortement sollicitée la semaine suivante. Comment le délai et la capacité peuvent-ils modifier la comparaison ?',
  'Recalculer les quantités abandonnées, y compris les commandes déjà engagées, dans la fenêtre disponible. À capacité saturée ou délai contraint, un coût constant basé sur une heure moyenne ne décrit pas la prochaine unité. La spécialisation doit être testée avec ces contraintes.',
  'Pourquoi le classement des productivités absolues ne suffit-il pas pour connaître les avantages comparatifs ?',
  'Parce que ceux-ci comparent ce qui est sacrifié en produisant l’autre bien. Un producteur peut être meilleur absolument partout mais relativement mieux placé dans une seule activité.',
  "En une heure A produit soit 12 paniers soit 6 tissus ; B soit 6 paniers soit 4 tissus. Capacités proportionnelles au temps, aucun frais, pas de production des deux maxima à la fois."
 ],
 'changes-economie':[
  'Une association doit payer une facture libellée en devise étrangère. Quand la cotation baisse, le coût dans sa monnaie monte-t-il ou baisse-t-il ?',
  'La facture reste à 360 unités de devise X ; le cours passe de 1,20 à 1,125 X par euro, sans frais. Donne le sens de la variation du coût en euros, puis vérifie par le calcul aux deux cours.',
  'Cas fictif : la facture reste à 360 unités de devise X ; cotation de 1,20 à 1,125 X par euro. Aucun frais ni couverture dans cet exemple.',
  'Il faut diviser les unités X par la cotation en X/€ : 360/1,20 = 300 €, puis 360/1,125 = 320 €, soit +20 € ou environ +6,67 %. L’euro achète moins de X. Le pourcentage de la cotation et celui de son inverse n’ont pas la même grandeur ; des contrats ou une couverture changeraient l’effet immédiat.',
  'Un exportateur annonce son prix en euros mais vend dans une zone où les acheteurs paient en devise locale. Pourquoi une variation de change ne prédit-elle pas à elle seule une variation des quantités vendues ?',
  'Traduire d’abord le prix pour les acheteurs et vérifier la devise réellement fixée par le contrat. La demande peut réagir selon ses substituts et son délai ; prix de vente, couverture, marges et quantités s’ajustent différemment. Observer volumes et valeurs séparément.',
  'Si une cotation est écrite en unités étrangères par euro, que signifie une hausse de cette cotation ?',
  'Un euro achète davantage de cette devise ; il s’apprécie par rapport à elle dans cette convention. La cotation inverse baisse.',
  "Facture fixe de 360 X. Avant : 1,20 X par euro ; après : 1,125 X par euro. Aucun frais ni couverture. Le résultat demandé est en euros, pas en X."
 ],
 'developpement-environnement':[
  'Un territoire produit davantage par personne et émet moins par personne sur son sol. A-t-on établi à lui seul un progrès environnemental complet ?',
  'Annonce quelles grandeurs et quels périmètres tu veux comparer. Distingue taux d’évolution et niveaux.',
  'Cas fictif sur cinq ans : A, PIB réel par habitant 100→115 en indice et émissions territoriales 9→6 t/hab ; B, 100→106 et 4→4 t/hab. La population et les émissions incorporées dans les importations ne sont pas données.',
  'A croît de 15 %, B de 6 %. Les émissions territoriales par personne de A baissent d’un tiers, celles de B restent stables. Mais le niveau final de A, 6 t/hab, est encore supérieur à B, 4. Sans population, on ne déduit pas le tonnage total ; sans comptabilité de consommation, on ne déduit pas l’empreinte des échanges. Le PIB moyen ne décrit ni la répartition des revenus ni tous les effets sociaux.',
  'Une ville investit dans un service collectif qui réduit le trafic du centre mais accroît des trajets en périphérie. Comment vérifier que le résultat environnemental ne dépend pas seulement de l’endroit où l’on compte ?',
  'Définir centre, périphérie et total, mesurer les déplacements et leurs émissions dans un périmètre constant, puis comparer avant/après en documentant des causes concurrentes. Présenter aussi l’accès au service selon publics ; un gain dans une zone peut déplacer plutôt qu’éviter une nuisance.',
  'Une baisse des émissions par personne impose-t-elle une baisse du total si la population augmente ?',
  'Non. Le total est le produit du niveau par personne et de la population ; l’évolution du produit dépend des deux variations.',
  "Sur cinq ans : A, PIB réel par habitant 100→115 et émissions territoriales 9→6 t/hab ; B, 100→106 et 4→4 t/hab. Pas d’effectifs de population ni d’émissions incorporées aux biens importés."
 ],
 'enquete-economique':[
  'Un territoire connaît une amélioration juste après une mesure publique. Comment savoir si ce résultat serait arrivé sans elle ?',
  'Choisis un point de comparaison et indique une raison pour laquelle il pourrait ne pas jouer le rôle de témoin.',
  'Cas fictif : zone A, politique mise en place, part d’usagers d’un service 40 % puis 52 % ; zone B sans mesure, 42 % puis 49 %. Aucun point précédent et aucun choc local documenté.',
  'Les changements sont +12 et +7 points ; la différence des différences descriptive vaut +5 points. Une attribution causale exigerait notamment des tendances comparables sans la mesure et l’absence de choc différentiel pertinent ou d’effet de la politique sur B. Une période initiale ne valide pas ces conditions. Documenter définitions, provenance, effectifs et plusieurs mesures avant intervention.',
  'Deux villes envisagent des tarifs solidaires ; seule la première ouvre aussi une ligne gratuite qui traverse la seconde. Comment améliorer l’évaluation si la zone de comparaison peut être touchée ?',
  'Cartographier réellement exposition et calendrier, chercher un comparateur non exposé et plusieurs mesures précédentes ; distinguer la réforme de l’ouverture de ligne ou reconnaître qu’elles ne sont pas isolables. Vérifier si les usagers changent de ville et présenter les estimations sous hypothèses, sans attribuer automatiquement l’écart au seul tarif.',
  'La différence des évolutions prouve-t-elle une cause si les taux initiaux des deux entités étaient semblables ?',
  'Non. Des niveaux initiaux proches ne garantissent pas des trajectoires parallèles hors intervention ni l’absence d’interférences. Il faut des preuves de comparabilité sur la durée.',
  "Part d’usagers d’un service : zone A avec mesure, 40 % puis 52 % ; zone B sans mesure, 42 % puis 49 %. Les dates de mesure sont communes, mais pas de période supplémentaire avant la mesure ni d’information sur les autres chocs."
 ]
}});

/* Ciblage éditorial des sections existantes ; les activités et leurs clés de sauvegarde sont conservées. */
const a1EcoCharterRows={
 arbitrages:[3,[0,3],[0,2,3],'Comparer deux gains dans la même unité et soustraire la dépense qui change avec le choix.','Un choix mobilise une ressource rare. Son coût d’opportunité est la valeur de la meilleure alternative faisable abandonnée, non la somme des possibilités écartées.','Choisir un critère et identifier la meilleure alternative','Comparer des gains nets et les effets par public'],
 equilibre:[1,[0,1,3],[0,2,3],'Une égalité de deux expressions se résout en conservant les mêmes opérations de chaque côté ; écrire le prix et la quantité avec leurs unités.','L’équilibre est une égalité entre offre et demande. Quand une courbe se déplace, le résultat se lit sur l’autre courbe inchangée dans le modèle ; un point seul ne suffit pas à identifier le choc.','Situer équilibre, mouvements et décalages de courbe','Comparer les hypothèses compatibles avec prix et quantité'],
 institutions:[1,[1,2,3],[1,2,3],'Séparer comment une règle distribue des biens et le jugement sur ce qui serait préférable. Le groupe éligible doit être nommé avant de comparer.','Une règle change allocation et accès sans rendre automatiquement un groupe gagnant pour tous les critères. Comparer quantités, délais, sélection et effets distributifs.','Distinguer constat, critère normatif et groupe','Comparer deux règles et leurs indicateurs d’accès'],
 monnaie:[0,[1,2,4],[1,2,3],'Un budget divisé par le prix d’un panier indique un nombre de paniers. Comparer ce nombre à des dates et pour des paniers précisés.','Compte, paiement et réserve de valeur sont trois fonctions distinctes. Un même revenu nominal n’implique pas le même pouvoir d’achat si le prix ou le panier change.','Distinguer les fonctions et préciser le panier','Comparer quantité achetable et portée selon le ménage'],
 crises:[0,[0,1,3],[1,2,3],'Le bilan donne des montants à une date ; une échéance indique quand une somme est due. Comparer les dates de paiement et de disponibilité.','La liquidité se teste au moment des demandes ; la solvabilité compare les valeurs de l’ensemble du bilan. Une vente forcée peut transformer un manque temporaire en perte de valeur.','Séparer besoin immédiat et valeur nette','Comparer deux mécanismes et leurs conditions'],
 elasticite:[1,[0,1,2],[0,2,3],'Pour une variation relative au point milieu, diviser l’écart par la moyenne des deux valeurs. Une recette vaut prix par quantité.','La méthode du point milieu donne une élasticité sans unité sur un intervalle. La recette peut baisser malgré un prix plus haut ; des changements simultanés limitent l’interprétation du contraste.','Calculer les taux sur une base symétrique','Distinguer recette, profit et portée de l’estimation'],
 'consommateur-budget':[1,[0,1],[0,1,2],'Identifier prix par unité et budget total. Vérifier quels paniers laissent de l’argent, épuisent ou dépassent la contrainte.','Le budget décrit les paniers faisables, pas les préférences. Un prix relatif qui change fait pivoter la frontière ; une variation de revenu à prix constants ne change pas sa pente.','Écrire et interpréter la contrainte','Justifier le mouvement des extrêmes et les limites'],
 'firme-couts':[1,[1,2],[0,1,2],'Soustraire coûts totaux pour savoir ce que coûte l’unité de plus. Diviser le coût total par la quantité pour connaître la moyenne.','Le coût marginal répond à une variation de production, le coût moyen résume les unités produites. Comparer recette et coût additionnels sur le même horizon.','Distinguer coûts fixes, moyens et additionnels','Comparer deux choix et ce qui reste engagé'],
 'concurrence-economie':[2,[0,1,2],[0,1,2],'Écrire résultat = recettes moins coûts. Si le prix change avec la quantité, calculer la recette totale pour chaque quantité.','L’effet d’une vente additionnelle dépend du mécanisme de prix. Produire à perte peut rester préférable à l’arrêt à court terme si une partie des coûts est engagée.','Identifier prix donné, prix variable et coût évitable','Calculer la variation de recettes et comparer à l’arrêt'],
 'externalites-economie':[0,[0,1],[0,1,2],'Nommer l’agent qui paie, celui qui bénéficie et les tiers affectés. Comparer bénéfices et coûts dans la même unité.','Inclure le coût pour les tiers change la comparaison marginale. La quantité, la mesure du dommage et la répartition des effets déterminent la portée d’un instrument.','Distinguer coûts privés, externes et sociaux','Comparer deux instruments sous des hypothèses affichées'],
 'commerce-avantages':[1,[0,1,2],[1,2],'Exprimer chaque capacité dans la même durée et chaque renoncement en unités de l’autre bien.','L’avantage comparatif vient des renoncements relatifs. Des gains totaux possibles dans un modèle sans frictions ne garantissent pas des gains pour chaque métier.','Calculer et comparer les coûts d’opportunité','Définir un intervalle d’échange et ses limites'],
 'pib-prix-volume':[1,[0,1],[1,2],'Pour comparer deux valeurs de production, garder les prix constants si la question porte sur la quantité. Une consommation intermédiaire est utilisée dans une autre production.','Valeur ajoutée et production brute ne se cumulent pas indistinctement. Une hausse en valeur n’implique pas une hausse en volume et ne mesure pas à elle seule le bien-être.','Éviter le double comptage et définir les unités','Interpréter valeur, volume et limites distributives'],
 'emploi-activite':[1,[0,1,2],[0,1,2],'Savoir rapporter un effectif à la population pertinente. Un taux d’emploi rapporte les employés à une population de référence ; ne pas supposer le même dénominateur pour le chômage.','L’emploi, l’activité et le chômage ne décrivent pas la même population. Des personnes peuvent quitter la population active sans prendre un emploi, et déplacer le taux de chômage.','Définir chaque population et chaque taux','Expliquer une variation sans déduire une création d’emploi'],
 'inflation-indices':[1,[0,1],[1,2],'Le taux d’évolution rapporte l’écart à la valeur de départ ; la soustraction de deux taux se donne en points de pourcentage.','Un indice exige base, période et périmètre. Un taux annuel positif peut coexister avec un recul mensuel ; un ralentissement du taux ne prouve pas une baisse du niveau.','Définir période de référence et panier','Calculer séparément taux, points et pouvoir d’achat'],
 'taux-transmission':[2,[0,1],[0,2],'Écrire les taux en décimal avant de rapporter les facteurs 1 + taux. Distinguer nouveaux prêts et contrats déjà en cours.','Une transmission ne fonctionne pas de façon uniforme. Distinguer taux nominal, taux réel anticipé et finalement observé, puis documenter les canaux et délais.','Distinguer coût attendu, contrat et canal','Tracer la chaîne et signaler les mécanismes concurrents'],
 'budget-stabilisation':[0,[0,1],[0,1,2],'Un solde est recettes moins dépenses. Un montant cumulé à une date est un stock, non un solde d’année.','Des règles inchangées peuvent modifier le solde en période de ralentissement. Comparer postes, calendrier et bénéficiaires avant d’attribuer l’écart à une mesure.','Distinguer stock, flux et règles','Analyser conditions de mise en œuvre et répartition'],
 'changes-economie':[1,[0,1],[1,2],'Écrire la dimension de la cotation, par exemple dollars par euro ; vérifier l’unité obtenue après multiplication ou division.','La cotation doit être lue dans un sens annoncé. Sa variation ne se transmet pas mécaniquement aux prix payés ni aux quantités échangées.','Fixer unités, sens de cotation et contrat','Calculer puis discuter marges et quantités'],
 'enquete-economique':[1,[0,1,2],[0,1,2],'Lire une même unité, période et fréquence dans deux séries. L’écart de deux variations de taux se mesure en points de pourcentage.','Un contraste avant/après ne démontre pas à lui seul une cause. Un groupe témoin sert si sa trajectoire est comparable hors mesure et s’il n’est pas indirectement touché.','Définir série, métadonnées et contrefactuel','Reproduire l’écart et justifier des limites'],
 'travail-inegalites':[1,[0,1],[0,1,2],'Pour comparer des salaires, préciser euros par heure, par mois ou en équivalent temps plein. La médiane suit le rang central.','Les écarts horaires et mensuels répondent à des questions différentes. Une moyenne peut être tirée par des extrêmes : regarder aussi médiane, dispersion et groupes comparables.','Définir unité, population et mesure centrale','Comparer des mécanismes sans tirer de diagnostic causal'],
 'developpement-environnement':[2,[1,2],[0,1,2],'Préciser si l’on compare une quantité totale ou par personne, et si la mesure compte les émissions du territoire ou celles de la consommation.','Un niveau final, un taux de variation et une empreinte de consommation sont distincts. Croissance et émissions territoriales par personne ne donnent pas à elles seules un classement de développement.','Nommer le niveau, la tendance et le périmètre','Comparer trajectoires et données manquantes']
};

function installA1EconomieCharter(){
 for(const lesson of firstYearCourses[5].lessons){
  const row=a1EcoCharterRows[lesson.id];if(!row)continue;
  const [quiz,exercise,seminar,prerequisite,summary,definition,application]=row;
  const inquiry=a1InquiryFor('economie',lesson.id),previous=lesson.assessmentGuide||{};
  lesson.prerequisite=prerequisite;
  lesson.plan=lesson.plan||lesson.sections.map(([heading],i)=>[i,heading]);
  lesson.overview=lesson.overview||'<p>La leçon part d’une comparaison économique sous hypothèses. L’enquête d’ouverture permet de les examiner avant de passer au modèle.</p>';
  lesson.learningSummary=summary;
  const answer=(previous.answer||lesson.seminarCorrection||inquiry[5]).replace(/^Critères : [^.]*\. /,'');
  if(lesson.seminarCorrection)lesson.seminarCorrection=lesson.seminarCorrection.replace(/^Critères : [^.]*\. /,'');
  lesson.assessmentGuide={...previous,quiz,exercise,seminar,rubric:[definition+' · 6 points',application+' · 8 points','Interpréter avec une unité et une limite justifiées · 6 points'],answer:answer+' À reprendre : '+lesson.sections[seminar.at(-1)][0]+'.'};
  lesson.quiz=[...lesson.quiz.slice(0,3),lesson.quiz[3]+' À reprendre : '+lesson.sections[quiz][0]+'.'];
  lesson.correction+=' Vérification : nommer l’unité ou le critère, puis distinguer le résultat du modèle et la portée de son interprétation. À reprendre : '+lesson.sections[exercise[0]][0]+'.';
 }
 const worked={
  arbitrages:[3,' Raisonne d’abord à durée et possibilités identiques : le tutorat rapporte 24 − 7 = 17 €, la traduction 19 €. Si le seul objectif est le gain net, choisis la traduction. Le coût d’opportunité vaut 17 € (l’alternative sacrifiée) et non 2 € (le gain supplémentaire obtenu). Le classement peut changer si les deux activités n’occupent plus la même durée.'],
  'emploi-activite':[2,' Exemple fictif : sur 100 personnes, 60 sont en emploi, 10 au chômage et 30 inactives. Cinq chômeurs cessent de rechercher et deviennent inactifs, sans autre changement. Actifs avant : 70 ; après : 65. Chômage : 10/70 ≈ 14,3 %, puis 5/65 ≈ 7,7 %. Emploi : 60/100 = 60 % aux deux dates. Activité : 70/100, puis 65/100. Compare les fractions et leurs dénominateurs avant de parler d’une amélioration.']
 };
 for(const [id,[section,addition]] of Object.entries(worked)){
  const lesson=firstYearCourses[5].lessons.find(l=>l.id===id);
  if(lesson)lesson.sections[section][1]+=addition;
 }
 const institutions=firstYearCourses[5].lessons.find(l=>l.id==='institutions');
 institutions.quiz=['Si un prix plafond limite les ventes, quelle observation indique directement une demande non satisfaite ?', ['Le nombre de demandes restées sans place au prix plafond.','Le prix annoncé sans relevé de demandes.','Le montant dépensé par un acheteur servi.'],0,'Observer les demandes non servies renseigne sur le rationnement ; un prix affiché ou le paiement d’un seul acheteur ne décrit pas l’accès effectif. À reprendre : Décrire l’allocation.'];
 const c=firstYearCourses[5].lessons.find(l=>l.id==='crises');
 c.correction+=' Pour les deux jeux, faire deux colonnes : caisse moins retraits exigibles aujourd’hui, puis actifs (avec la décote annoncée, s’il y en a une) moins engagements totaux. Une insuffisance dans la première colonne n’établit pas à elle seule une insuffisance dans la seconde.';
}
registerA1CharterInstaller(installA1EconomieCharter);

/* Données et hypothèses présentes dans l’énoncé, même en accès direct au travail. */
const a1EconomieStandaloneQuizzes={
  "arbitrages": "Tutorat (22 € moins 6 € de frais), traduction (18 € sans frais) et saisie (12 € sans frais) occupent la même heure. Quelle recette nette offre la meilleure autre activité si tu renonces au tutorat ?",
  "equilibre": "Au même prix de 6 €, les vendeurs offrent 12 unités et les acheteurs en demandent 8. De combien l’offre excède-t-elle la demande ?",
  "firme-couts": "Le coût total de 2 unités est de 150 € et celui de 3 unités vaut 185 €. Quel est le coût additionnel pour produire la troisième unité ?",
  "commerce-avantages": "Par heure, A produit soit 6 X soit 3 Y et B soit 4 X soit 4 Y. Qui a l’avantage comparatif en Y, à rendements constants ?",
  "developpement-environnement": "Les émissions territoriales de A sont passées de 8 à 6 tonnes par habitant. Que permet d’affirmer cette donnée ?",
  "inflation-indices": "Le glissement annuel de l’indice des prix passe de +8 % à +2 %. Que signifie ce ralentissement pour la dernière période comparée à sa propre référence ?"
};
const a1EconomieStandaloneExercises={
  "arbitrages":"Données fictives, une seule activité possible pour la même heure : tutorat 22 € bruts dont 6 € de trajet à payer, traduction 18 € sans frais, saisie 12 € sans frais. Calcule le coût d’opportunité du tutorat, puis choisis sur le seul critère monétaire.\n\nTravail pratique complémentaire : Deux créneaux incompatibles : tutorat à 24 € avec 7 € de trajet, traduction à 19 € sans frais. Que choisir et quel est le coût d’opportunité de ce choix ?",
  "equilibre":"Marché fictif : P est le prix en euros et Q la quantité par jour. L’offre Qs = 2P ne change pas. La demande Qd passe de 20 − 2P à 24 − 2P. Calcule le nouveau prix et la nouvelle quantité d’équilibre et décris le déplacement de la courbe.\n\nTravail pratique complémentaire : Avec Qd = 28 − 2P et Qs = 2P, calculez l’équilibre, puis recommencez si la constante de demande passe à 32.",
  "consommateur-budget":"Budget fictif de 30 €. Un livre coûte toujours 10 € et une place passe de 5 à 3 €, sans autre coût. Écris la nouvelle contrainte et dis si deux livres et trois places sont abordables dans chaque scénario.",
  "firme-couts":"Atelier fictif : coût total de 100 € à 0, 130 € à 1, 150 € à 2 et 185 € à 3 unités. Calcule le coût moyen à deux unités et le coût additionnel de la troisième. Si cette troisième unité rapporte 30 €, comment change-t-elle le résultat ?",
  "concurrence-economie":"Firme fictive : prix de vente fixe de 30 € par unité ; coûts totaux pour 0, 1, 2 et 3 unités : 40, 50, 65 et 110 €. Le coût à zéro demeure même sans production. Calcule le profit de chaque option et choisis celle qui le maximise.",
  "externalites-economie":"Trois unités procurent chacune 12 € de bénéfice ; leurs coûts privés successifs sont de 5, 8 et 10 €. Un tiers subit en plus un coût de 5 € par unité. Compare la quantité choisie si on ignore ce coût et si on le prend en compte.",
  "commerce-avantages":"Modèle fictif à rendements constants, sans frais de transport : A produit par heure soit 6 X soit 3 Y ; B soit 4 X soit 4 Y. A fournit un X à B et reçoit 0,75 Y en échange. Calcule le gain de chaque partie en Y par rapport à une production sans échange.",
  "pib-prix-volume":"Chaîne fictive sans impôt ni subvention. Un moulin vend 40 € de farine à une boulangerie sans utiliser de consommations intermédiaires. La boulangerie utilise uniquement cette farine pour vendre 100 € de pain. Calcule les deux valeurs ajoutées et leur somme.",
  "emploi-activite":"Population fictive de référence : 1 000 personnes, dont 600 en emploi, 50 au chômage et 350 hors population active. Calcule les taux de chômage et d’emploi. Recalcule-les si 10 chômeurs sortent de la population active sans travailler et que rien d’autre ne change.",
  "inflation-indices":"Indice des prix mensuel fictif : 100 au premier mois, 105 au deuxième, 103 au troisième. Calcule la variation du troisième mois par rapport au deuxième, puis celle par rapport au premier. Le revenu nominal est inchangé : qu’arrive-t-il au nombre de paniers achetables depuis le premier mois ?",
  "taux-transmission":"Prêt fictif d’un an, sans frais : taux nominal 6 %, inflation anticipée 2 %. Calcule le taux réel anticipé, puis le taux réel constaté si l’inflation effective sur l’année est de 6 %.",
  "budget-stabilisation":"Budget annuel fictif en millions d’euros : dépenses 105 et recettes 100 à la première date ; dépenses 108 et recettes 96 à la seconde. Les règles n’ont pas changé. Calcule les deux soldes, puis distingue variation observée et nouvelle décision publique.",
  "changes-economie":"Achat fictif à 240 dollars, sans frais. Pour un euro, tu obtiens d’abord 1,20 dollar, puis 1 dollar. Calcule les deux montants en euros et leur variation en pourcentage par rapport au montant initial.",
  "enquete-economique":"Données fictives : l’inflation annuelle passe de 8 % à 4 % en zone A avec intervention et de 7 % à 5 % en zone B sans intervention. Calcule les deux changements et leur différence (A moins B) ; donne une condition nécessaire à l’interprétation causale.",
  "travail-inegalites":"Salaires horaires fictifs en euros : A = 12, 14, 14, 16, 44 ; B = 15, 16, 17, 18, 19. Chaque groupe comprend cinq salariés de même poids. Calcule les moyennes et médianes et explique pourquoi elles classent les groupes différemment.",
  "developpement-environnement":"Sur la même période, indices fictifs de PIB réel par habitant : A de 100 à 110, B de 100 à 105. Émissions territoriales : A de 8 à 6 tonnes par habitant, B de 3 à 3. Calcule les variations relatives, compare les niveaux finaux d’émissions et propose une donnée supplémentaire.",
  "elasticite":"Atelier fictif : le prix par inscription passe de 20 € à 24 € et le nombre d’inscriptions passe de 60 à 45. La recette est le prix multiplié par les inscriptions. Calcule l’élasticité signée par le point milieu, compare les recettes et propose une explication concurrente à l’effet du prix.\n\nTravail pratique complémentaire : Le prix passe de 8 à 12 et la quantité de 120 à 80. Calculez l’élasticité-prix de la demande par le point milieu et comparez les recettes."
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==='economie')?.lessons||[];
 const labSetup={
  arbitrages:'Frais de trajet du tutorat (22 € bruts) ; traduction 18 € nets, saisie 12 € nets, un seul choix pour la même heure',
  equilibre:'Constante A du modèle Qd = A − 2P, Qs = 2P (prix P en €)',
  institutions:'Prix plafond en € ; demande Qd = 20 − 2P, offre Qs = 2P',
  monnaie:'Nouveau prix du panier ; prix initial 50 €, budget inchangé de 110 €',
  elasticite:'Quantité finale ; prix initial 10 €, prix final 12 €, quantité initiale 100',
  crises:'Retraits immédiats ; caisse 10, prêts valorisés 100, dettes totales 90 (en unités monétaires)'
 };
 for(const [id,label] of Object.entries(labSetup)) if(economicsWorkshopItems[id]) economicsWorkshopItems[id][0]=label;
 for(const lesson of lessons){
  if(Object.hasOwn(a1EconomieStandaloneQuizzes,lesson.id)) lesson.quiz[0]=a1EconomieStandaloneQuizzes[lesson.id];
  if(Object.hasOwn(a1EconomieStandaloneExercises,lesson.id)) lesson.activity=a1EconomieStandaloneExercises[lesson.id];
  if(lesson.id==='inflation-indices') lesson.quiz[1][1]='L’indice des prix reste supérieur à celui du même mois un an plus tôt, mais de 2 % seulement.';
  if(lesson.id==='crises'){
   lesson.quiz[0]='Quel calcul teste directement si une banque peut faire face aux retraits dus aujourd’hui, en l’absence de financement supplémentaire ?';
   lesson.quiz[1]=['Comparer la caisse aux paiements dus aujourd’hui.','Comparer la valeur de tous les actifs à la totalité des dettes.','Comparer la valeur des actifs à deux dates.'];
  }
 }
});

registerA1CharterCases({economie:{
 'inflation-indices':['Publication statistique originale · Eurostat, 24 février 2025 · tableau IPCH, ligne France','Eurostat · IPCH, données historiques de janvier 2025','https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-24022025-ap','La ligne France indique +1,8 % de janvier 2024 à janvier 2025 et −0,2 % de décembre 2024 à janvier 2025. Nomme les deux périodes de référence et explique pourquoi les signes sont compatibles. Le glissement de janvier 2024, +3,4 %, indique que le rythme annuel a ralenti de 1,6 point de pourcentage.','Extrait de valeurs et commentaire originaux, pas de tableau ou de graphique reproduit. Les chiffres datés ne décrivent pas l’actualité et l’IPCH n’est pas le panier d’un ménage particulier.'],
 'emploi-activite':['Publication statistique originale · Eurostat, 4 mars 2025 · vue d’ensemble et chômage des jeunes','Eurostat · Chômage de la zone euro, janvier 2025','https://ec.europa.eu/eurostat/fr/web/products-euro-indicators/w/3-04032025-ap','Dans ce communiqué, le taux de la zone euro corrigé des variations saisonnières est de 6,2 % en janvier 2025 contre 6,5 % en janvier 2024 : écart −0,3 point. Le taux de chômage des moins de 25 ans atteint 14,1 % en janvier 2025. Son dénominateur est la population active du groupe d’âge ; on ne peut pas appliquer ce taux à tous les jeunes.','Deux populations distinctes, pas d’inférence individuelle ni de création d’emploi déduite des taux seuls. Communiqué daté et susceptible de révision ; lien et quelques valeurs factuelles, pas de reproduction de la visualisation.'],
 'taux-transmission':['Document institutionnel original · BCE · schéma des canaux de transmission','BCE · Transmission de la politique monétaire','https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html','La BCE présente plusieurs canaux : taux de marché et conditions bancaires, anticipations, prix d’actifs et change. Situe le coût d’un nouveau prêt et celui d’un contrat existant à taux fixe dans cette chaîne. Le premier peut s’ajuster alors que le second ne change pas immédiatement.','Le schéma décrit des canaux, sans fournir ici une mesure causale d’une décision ou un calendrier garanti. Lien institutionnel uniquement ; diagramme non reproduit.'],
 monnaie:['Publication d’une banque centrale · Bank of England, Quarterly Bulletin, 2014 T1','McLeay, Radia et Thomas · Money in the modern economy: an introduction','https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-in-the-modern-economy-an-introduction','Le document explique comment la monnaie peut servir à fixer des unités de comparaison, à régler et à garder un pouvoir d’achat pour plus tard ; il distingue aussi plusieurs formes de monnaie. Pour un bon de paiement à durée limitée, vérifie chacune de ces fonctions séparément au lieu de conclure à partir de sa seule valeur faciale.','Explication ancrée dans un cadre institutionnel britannique documenté ; le transfert au bon est un scénario pédagogique. Lien seulement, sans extrait ni illustration réutilisée.']
}});

// Cas résolus distincts des transferts enregistrés.
registerA1WorkedExamples({
  "economie": {
    "elasticite": [
      "Pourquoi diviser par la moyenne des deux prix ?",
      "Marché fictif, même salle et mêmes horaires : A, 8 € pour 150 billets ; B, 12 € pour 90 billets. On suppose que seule la tarification change et que la capacité ne limite pas les ventes.",
      "Le prix moyen est 10 € et la quantité moyenne est 120 billets. De A vers B, la variation relative calculée au point milieu vaut 4/10 = 40 % pour le prix et −60/120 = −50 % pour la quantité. L’élasticité vaut −50/40 = −1,25 (valeur absolue : 1,25). De B vers A, les changements de signe se compensent : on retrouve −1,25. Diviser par un prix de départ différent aurait donné deux résultats. Ce calcul compare deux points ; il n’identifie pas la demande si les horaires ou la capacité ont changé.",
      "OpenStax, Principles of Microeconomics, §5.1",
      "https://openstax.org/books/principles-microeconomics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply"
    ],
    "firme-couts": [
      "Combien coûte la commande de plus ?",
      "Atelier fictif : à deux lots, recette 130 €, coût total 100 €. À trois lots, recette 158 €, coût total 140 €. La réservation de la machine est déjà incluse dans les deux coûts. Rien d’autre ne varie.",
      "À deux lots, le résultat est 130 − 100 = 30 €. À trois, il est 158 − 140 = 18 €. On peut retrouver la baisse de 12 € sans recalculer les résultats : la commande apporte 28 € mais ajoute 40 € de coût. Le coût moyen de départ, 100/2 = 50 € par lot, n’est pas le coût de la décision. Une commande additionnelle peut dégrader le résultat même si l’atelier reste bénéficiaire.",
      "OpenStax, Principles of Economics, §7.3",
      "https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run"
    ],
    "inflation-indices": [
      "Deux taux opposés, deux dates de référence",
      "Indice fictif d’un même panier : janvier A = 100 ; décembre A = 110 ; janvier B = 108. Janvier B suit immédiatement décembre A, et vient douze mois après janvier A.",
      "Pour le mois, la référence est 110 : (108 − 110)/110 ≈ −1,82 %. Pour l’année, la référence est 100 : (108 − 100)/100 = +8 %. Le même indice 108 est en dessous de l’un et au-dessus de l’autre. Avant d’interpréter un taux, écris les deux dates et entoure la valeur de départ : c’est elle qui est au dénominateur. Un panier représentatif n’est pas le budget individuel de chaque ménage.",
      "Insee, définition de l’indice des prix à la consommation",
      "https://www.insee.fr/fr/metadonnees/definition/c1557"
    ],
    "enquete-economique": [
      "Construire une comparaison sans inventer la cause",
      "Cas fictif : à A, la part d’usagers passe de 30 % à 45 % après la mesure. À B, sans mesure, de 35 % à 43 %. Les dates et la définition d’usager sont les mêmes. On ne dispose que de ces deux dates.",
      "À A, le gain est de 15 points ; à B, de 8. L’écart entre les gains est de 7 points. Si l’on suppose qu’en l’absence de mesure A aurait évolué comme B, le scénario de comparaison pour A est 30 + 8 = 38 %, à comparer aux 45 % observés. Mais un nouvel équipement ouvert seulement à A pourrait aussi expliquer une partie du gain. Le calcul est descriptif ; l’interprétation causale requiert des hypothèses et des vérifications supplémentaires.",
      "Callaway et Sant’Anna, Difference-in-Differences with Multiple Time Periods, 2021 · hypothèse de tendances parallèles",
      "https://doi.org/10.1016/j.jeconom.2020.12.001"
    ]
  }
});

// Approfondissement : ajouter au raisonnement sans déplacer les sections annotées.
const economieA1WorkedCases={
 "arbitrages": [
  "Comparer des gains nets",
  "Exemple guidé. Un bénévole choisit entre faire un inventaire rémunéré 26 € (9 € de frais), relire un dossier pour 19 € nets ou préparer une affiche pour 15 € nets. Les trois tâches occupent le même créneau. Le meilleur gain net est 19 € ; son coût d’opportunité est 17 €, le meilleur gain sacrifié, et non l’écart de 2 €. Si l’inventaire est annulé, le coût d’opportunité devient 15 € sans que la rémunération de la relecture change."
 ],
 "consommateur-budget": [
  "Prix relatif",
  "Exemple guidé. Avec 24 €, un livre à 8 € et une place à 4 €, on peut acheter jusqu’à 3 livres ou 6 places. Un bon de 4 € utilisable sur un livre laisse plus d’argent pour les places si l’on achète un livre ; avec zéro livre, il n’ajoute aucune place. Vérifions un panier réalisable : 1 livre et 5 places coûtent 28 € sans le bon et 24 € avec. Quatre euros libres, eux, rendent aussi accessible un panier de 7 places sans livre."
 ],
 "equilibre": [
  "Trouver le point commun",
  "Exemple guidé. À 6 €, un marché fictif offre 18 vélos et les acheteurs en demandent 24. À 7 €, il en offre 21 et on en demande 21. Le manque au premier prix est de 6, mais l’équilibre annoncé est 7 € et 21 vélos, pas 6 € parce que le prix paraît abordable. Si les seules données sont un prix observé et des ventes, on ne connaît pas forcément les demandes non satisfaites."
 ],
 "elasticite": [
  "Choisir une même base dans les deux sens",
  "Exemple guidé. Un musée vend 100 billets à 8 €, puis 75 à 10 €, dans les mêmes conditions. La recette passe de 800 à 750 €. Au point milieu, la quantité varie de −25/87,5 et le prix de +2/9 : le rapport est d’environ −1,29. Cela explique la baisse de recette dans cet exemple ; sans connaître les coûts, on ne sait pas si le bénéfice baisse."
 ],
 "firme-couts": [
  "Moyenne ou marge",
  "Exemple guidé. Deux lots coûtent 90 € au total. Un troisième sur la même machine porterait le coût à 112 € et rapporterait 29 € de plus : le résultat progresse de 7 €, même si le coût moyen des deux premiers lots est de 45 €. Si le troisième lot nécessite aussi 9 € de mise en route évitable, le coût additionnel devient 31 € et le résultat recule de 2 €."
 ],
 "concurrence-economie": [
  "Comparer des profits",
  "Exemple guidé. Un producteur vend une unité 40 € ; pour en vendre deux, il doit baisser le prix uniforme à 24 €. La recette supplémentaire est 48 − 40 = 8 €, pas 24 € : 16 € sont perdus sur la première unité. Avec un coût additionnel de 10 €, ajouter la seconde dégrade le résultat de 2 €. Si le premier prix est définitivement acquis, on refait le calcul : ce n’est plus le même modèle."
 ],
 "externalites-economie": [
  "Comparer sur la même marge",
  "Exemple guidé. Deux livraisons rapportent 10 € de bénéfice brut chacune et coûtent 6 puis 8 € au livreur. Chaque livraison de nuit cause 3 € de bruit à des tiers. Les gains privés additionnels sont 4 puis 2 € ; les gains sociaux, 1 puis −1 €. Une livraison est préférable dans le modèle de nuit ; si le dommage disparaît en journée, les deux redeviennent utiles, à coûts et bénéfices constants."
 ],
 "institutions": [
  "Décrire l’allocation",
  "Exemple guidé. Deux places pour quatre dossiers : un tirage au sort équitable donne 50 % de chance à chacun avant choix. Une règle de priorité réserve une place à un seul dossier urgent, puis tire la seconde parmi les trois autres : 100 % pour le dossier urgent, 1 chance sur 3 pour chacun des autres. Choisir la règle suppose de dire si l’on privilégie égalité des chances ou urgence ; le calcul ne décide pas pour nous."
 ],
 "travail-inegalites": [
  "Comparer moyenne et médiane",
  "Exemple guidé. Cinq salaires horaires : 12, 14, 14, 16 et 44 €. La moyenne est 100/5 = 20 € ; le salaire central est 14 €. Si le plus haut salaire monte à 54 €, la moyenne monte à 22 € et la médiane reste à 14 €. Les deux chiffres sont corrects mais ne racontent pas la même chose : ne présente pas la moyenne comme le salaire de la personne du milieu."
 ],
 "pib-prix-volume": [
  "Raisonner à prix constants",
  "Exemple guidé. Une fromagerie vend 50 portions à 4 € le premier jour et 40 à 6 € le second, sans variation de qualité ni de stock. La valeur des ventes monte de 200 à 240 € (+20 %), mais au prix de départ la seconde production vaut 160 € (−20 %). On peut donc dire que cette quantité produite baisse, mais pas que l’ensemble de l’économie se contracte."
 ],
 "emploi-activite": [
  "Trois dénominateurs",
  "Exemple guidé. Un territoire passe de 60 personnes en emploi sur 100 résidents de la tranche retenue à 66 sur 120. Il y a 6 personnes en emploi de plus, mais le taux d’emploi passe de 60 % à 55 %, soit −5 points. Pour calculer le taux de chômage, il manque le nombre de chômeurs afin de former le dénominateur des actifs ; 120 n’est pas ce dénominateur."
 ],
 "inflation-indices": [
  "Raisonner en pouvoir d’achat",
  "Exemple guidé. Un panier fictif passe de 50 à 55 €, et le budget de 100 à 104 €. Les prix montent de 10 % et le budget de 4 %. Le nombre de paniers achetables (fractionnement admis) passe de 2 à 104/55, soit 1,89 environ : le pouvoir d’achat baisse pour ce panier. Une différence de 6 points entre les deux taux n’est pas la variation exacte du pouvoir d’achat : 1,04/1,10 − 1 ≈ −5,45 %."
 ],
 "monnaie": [
  "Définir le panier",
  "Exemple guidé. Un bon de 12 € règle une entrée de piscine jusqu’à ce soir, sans remboursement du solde ; l’entrée coûte 8 €. Son détenteur bénéficie d’une entrée mais ne récupère pas 4 € et ne peut pas conserver la valeur restante pour demain. L’euro est l’unité de compte, le bon est un moyen de paiement limité ; sa valeur faciale n’est pas un budget libre."
 ],
 "crises": [
  "Distinguer liquidité et solvabilité",
  "Exemple guidé. Une banque fictive a 20 en caisse, 90 de prêts évalués et 95 de dettes, dont 30 à payer aujourd’hui. Valeur nette : 15 ; manque de caisse : 10. Un refinancement de 10 augmente en même temps la caisse et les dettes de 10 : il couvre l’échéance sans accroître la valeur nette à l’instant du prêt, en supposant zéro frais et aucune réévaluation."
 ],
 "taux-transmission": [
  "Taux réel attendu",
  "Exemple guidé. Un crédit à 5 % pour un an est souscrit avec 2 % d’inflation attendue ; elle s’avère de 5 %. Le taux réel anticipé est 1,05/1,02 − 1 ≈ 2,94 % ; le taux réel constaté est 1,05/1,05 − 1 = 0 %. Le taux écrit au contrat est pourtant resté 5 % : ce qui a changé est le pouvoir d’achat des sommes remboursées."
 ],
 "budget-stabilisation": [
  "Automatique ou discrétionnaire",
  "Exemple guidé. À barèmes inchangés, les recettes passent de 30 à 28 M€ et les prestations de 8 à 9 M€, avec 23 M€ d’autres dépenses inchangées. Le solde passe de −1 à −4 M€. Cette dégradation de 3 M€ ne prouve aucun nouveau vote : le modèle ne fait varier que les montants versés ou encaissés. Un changement de barème doit être vérifié séparément."
 ],
 "commerce-avantages": [
  "Coûts relatifs",
  "Exemple guidé. En une heure, X peut faire soit 10 bols soit 5 assiettes ; Y soit 8 bols soit 6 assiettes, à rendements constants. Un bol coûte 0,5 assiette à X et 0,75 à Y. Si X fournit un bol pour 0,6 assiette, X gagne 0,1 assiette et Y en économise 0,15, avant frais. Si X doit payer 0,2 assiette de transport, son gain disparaît : la comparaison doit inclure les coûts du contrat."
 ],
 "changes-economie": [
  "Cotation explicite",
  "Exemple guidé. Une facture de 240 X vaut 200 € à 1,20 X/€ et 240 € à 1 X/€. La cotation baisse d’environ 16,67 %, mais le coût en euros monte de 20 %. Écrire 240 X ÷ (1,20 X/€) permet de retrouver l’unité correcte. Les deux pourcentages utilisent des bases différentes et décrivent des grandeurs inverses."
 ],
 "developpement-environnement": [
  "Émissions territoriales et importations",
  "Exemple guidé. Une région émet d’abord 5 tonnes par habitant pour 100 000 habitants, puis 4 pour 130 000. Son intensité par habitant baisse de 20 %, mais le total territorial passe de 500 000 à 520 000 tonnes (+4 %). Même ce dernier résultat ne décrit pas l’empreinte de consommation : il faudrait notamment savoir ce qui est produit ailleurs pour la région."
 ],
 "enquete-economique": [
  "Construire une comparaison",
  "Exemple guidé. Une zone équipée passe de 30 % à 42 % d’usagers ; sa voisine, de 35 % à 42 %. L’écart d’évolution est +5 points : (42 − 30) − (42 − 35). Pourtant, la voisine peut avoir utilisé le nouveau service elle aussi. Si elle est touchée, son évolution n’est plus une référence non exposée ; il faut chercher une autre comparaison et vérifier les tendances antérieures."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==='economie')?.lessons||[];
 for(const lesson of lessons){
  const example=economieA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre d’économie indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
