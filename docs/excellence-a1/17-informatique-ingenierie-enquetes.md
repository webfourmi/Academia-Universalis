# A1 · Relecture des enquêtes d’informatique et du parcours ingénieur

24 enquêtes d’informatique et 42 enquêtes propres au parcours appliqué, sans double comptage. Sept disciplines appliquées. Onze cas résolus complètent les passages existants et la correction du coupon sépare les deux facteurs. Les clés des leçons, des annotations et des tentatives restent inchangées. Les 12 missions AU-01 sont un corpus séparé : cette relecture ne constitue ni une réception de ces missions ni un essai du robot.

## Informatique

| Enquête | Professeur : distinguer | Débutant : opération | Examinateur : limite ou contrôle |
|---|---|---|---|
| Python | Accumulation et dénominateur. | Somme 6 avec ou sans le vide, moyennes 3 ou 2. | Un vrai zéro compte ; un manque n’est pas un zéro. |
| Modules purs | Calcul partagé et effets de bord. | Injecter une liste sans fichier. | Tester ensuite import et rendu séparément. |
| Exceptions | Échec de source et rejet d’une ligne. | Annoter ce qui reste lisible. | Un rapport partiel ne doit pas être présenté comme complet. |
| Structures | Occurrences et identifiants distincts. | Tester A,A,B : trois événements, deux lecteurs. | Une déduplication ne doit pas effacer l’ordre des événements. |
| Journal Python | Identité d’événement et titre. | Rejouer l’identifiant sur la frontière d’import. | Deux prêts du même livre ne sont pas un doublon. |
| Fichiers CSV | Syntaxe et schéma métier. | **Cas ajouté** : conserver la virgule dans le nom puis convertir 205 dixièmes. | Attendre 20,75 °C ; refuser une unité absente ou inconnue. |
| Coût d’algorithme | Coût de requête et coût d’entretien. | Comparer fréquences de modification et de recherche. | Un index n’est pas meilleur indépendamment de la charge. |
| Tests de quota | Borne incluse et premier refus. | Tester 5 puis 6. | Les deux lignes distinguent les deux erreurs citées. |
| Contrats de test | Filtrage, tri et départage. | **Cas ajouté** : écrire Boréal, Zèbre avant d’exécuter. | Une liste déjà triée ne détecterait pas l’omission de tri. |
| Recherche dichotomique | Ordre de stockage et ordre de recherche. | Repérer l’hypothèse chronologique absente. | Maintenir l’index ou effectuer un parcours approprié. |
| Tris et invariants | Clé principale et ordre conservé. | Construire deux entrées du même service en sens inverse de l’alphabet. | Un tri stable conserve leur ordre initial, pas un autre départage. |
| Piles et files | Premier arrivé et dernier geste. | Comparer la file d’impression et l’annulation de document. | Une priorité ajoutée n’est plus du pur FIFO. |
| Graphes | Nombre de pas et durée. | Orienter les passages à sens unique. | Des durées inégales exigent un critère pondéré, pas le seul niveau BFS. |
| SQL | Existence de ligne et présence d’une valeur. | **Cas ajouté** : comparer COUNT(*), COUNT(id) et COUNT(valeur). | AVG vaut 0 avec une observation nulle numériquement, NULL sans observation valide. |
| Projet reproductible | Changement des données et de la méthode. | Relancer deux versions sur la même entrée. | Une modification simultanée ne permet pas l’attribution. |
| Octets | Ordre, signe et unité. | Lire 00 01 dans les deux sens : 1 ou 256 sans signe. | Deux octets identiques ne distingueraient pas l’inversion. |
| Embarqué | Maintien et transition d’appui. | Décrire la création unique de fiche et le défilement répété. | Un second appui ne peut compter qu’après relâchement. |
| C, types | Valeur individuelle et somme maximale. | Calculer 8×1 023 = 8 184 avant la division. | Spécifier largeur et arrondi au lieu de promettre une résolution. |
| C, mémoire | Début valide et longueur utilisable. | Donner séparément les tailles des deux fenêtres. | Une longueur déclarée ne valide pas à elle seule le stockage. |
| Automates | Événement reçu et transition admise. | Journaliser un paiement après annulation. | Refuser la réouverture implicite de l’état. |
| Temps sans blocage | Retard d’événement et période de rafraîchissement. | Injecter une navigation avant l’échéance. | Contrôler aussi les déclenchements dupliqués. |
| C++ embarqué | Fréquence d’affichage et coût en boucle. | Mesurer chaque étape, puis en changer une. | Une seule charge ne borne pas le délai maximal. |
| Télémétrie | Valeur brute et unité du contrat. | Tester la même valeur dans deux formats déclarés. | Rejeter le format non reconnu plutôt que l’inférer d’un nombre. |
| Intégration | Identité à l’import et comptage à la synthèse. | Contrôler les deux points avec une ligne frontière. | Localiser l’apparition du doublon avant de corriger. |

## Familles appliquées

| Enquête | Professeur : distinguer | Débutant : opération | Examinateur : limite ou contrôle |
|---|---|---|---|
| Mathématiques · fonctions et vecteurs | Vitesse et position. | Dériver les deux composantes : 0,4 ; 0,3 m/s à t=2. | La position (0,4 ; 0,6) ne donne pas cette direction. |
| Mathématiques · matrices | Rotation du repère et du mobile sur place. | Projeter 0,8 m sur (0 ; −0,8). | Préciser le point observé lors du pivot. |
| Mathématiques · suites | Erreur garantie et arrondi affiché. | Construire 4,04 qui s’affiche 4,0. | L’apparence en sortie n’établit pas le seuil 0,01. |
| Mathématiques · projection | Modèle et résidu. | Projeter (4,8) sur (6,6), résidu (−2,2). | Des poids différents changent le critère à justifier. |
| Mathématiques · calibrage | Ajuster et contrôler. | **Cas ajouté** : prédire 25 à partir de deux points, observer 27. | +2 mm dépasse le seuil pédagogique ; la cause reste indéterminée. |
| Mathématiques · dérivée | Maximum global et intervalle autorisé. | Sur [1,2], 1−2t est négatif ; maximum à t=1. | Le sommet à 0,5 n’appartient pas à la fenêtre. |
| Mathématiques · intégration | Distance et déplacement. | Additionner deux triangles 0,05 m chacun. | Déplacement 0 ne signifie pas immobilité. |
| Mathématiques · complexes | Angle et facteur d’échelle. | Multiplier pour obtenir −2+2i. | Module 2√2 et argument 3π/4, pas de translation. |
| Mathématiques · exponentielle | Température et écart à l’ambiance. | Après quatre demi-vies, écart 0,75 °C. | 15,75 °C dépend d’une ambiance et d’un taux fixes. |
| Mathématiques · statistiques | Succès observés et absence de risque. | Évaluer 0,9⁸ ≈ 43 % sous indépendance. | Huit réussites ne démontrent pas un succès certain. |
| CAO · châssis | Bord de référence et entraxe. | **Cas ajouté** : élargir le socle sans déplacer les marques. | Un entraxe constant seul raterait le glissement de 15 mm. |
| CAO · cotation | Symétrie et choix du repère. | Identifier le même côté de référence sur les vues. | Une pièce cohérente peut être cotée depuis le mauvais bord. |
| CAO · coupon | Orientation et profil. | Former les quatre combinaisons et répéter chacune. | **Corrigé précisé** : l’effet d’un facteur peut dépendre de l’autre. |
| CAO · réception | Jeu géométrique et fonctionnement. | Ajouter un contrôle documenté de glissement. | Un jeu acceptable ne garantit pas une surface fonctionnelle. |
| Matériaux · polymères | Matière, nervures et appui. | Faire varier les deux caractéristiques séparément. | La raideur d’un montage ne mesure pas directement le module. |
| Matériaux · énergie | Niveau de puissance et durée. | 1 Wh + 0,75 Wh = 1,75 Wh. | Ne pas extrapoler la phase puissante à toute la durée. |
| Matériaux · module | Raideur de pièce et module. | **Cas ajouté** : convertir effort en contrainte et allongement en rapport. | Même raideur 500 N/mm, modules différents dans le modèle. |
| Matériaux · relaxation | Déformation imposée et répétitions. | Placer baisse de force et fissure dans deux colonnes. | Comparer conditions avant de rapprocher les mécanismes. |
| Électronique · circuits | Tension de branche et courant total. | **Cas ajouté** : 3 + 2 mA, puis 3 mA sous source idéale. | Ce maintien de tension ne vaut pas pour toute source réelle. |
| Électronique · protection | Fin d’enregistrement et transitoire. | Localiser les échantillons entre commande et fin. | Une valeur finale ne valide pas une protection réelle. |
| Électronique · RC | Tension initiale et amplitude du changement. | 1 + 0,632×2 ≈ 2,26 V à τ. | Ne pas prendre 63,2 % de la tension finale brute. |
| Électronique · instrumentation | Résolution d’affichage et perturbation par l’instrument. | Modifier la résistance d’entrée du modèle, pas les décimales. | Plus de chiffres ne réduit pas l’effet de charge. |
| Électronique · source | Pente locale et extrapolation. | 0,2 V/2 mA = 100 Ω ; prévision 3,7 V. | Une lecture de 3,3 V ne suffit pas à identifier la cause. |
| Mécanique · transmission | Rapport et sens de rotation. | Multiplier les rapports et compter les contacts externes. | La roue folle n’agit pas comme un étage à deux roues solidaires. |
| Mécanique · appuis | Appui en contact et réaction impossible. | Refaire le schéma après décollement d’une cale. | Ne pas imposer une réaction négative à un appui unilatéral. |
| Mécanique · moteur | Puissance maximale et point de service. | Comparer couple et vitesse ensemble. | Un maximum publié ne garantit pas la marge au régime voulu. |
| Mécanique · flexion | Réactions et section orientée. | **Cas ajouté** : calculer bh³/12 dans les deux orientations. | Flèche divisée par quatre dans le modèle, résistance ultime non déduite. |
| Anglais · fiche | Résolution, erreur annoncée et plage. | **Cas ajouté** : rédiger deux phrases distinctes pour 0,01 et 0,08 s. | Refuser l’exactitude annoncée à 10 s hors de la plage fournie. |
| Anglais · rapport | Écart, hypothèse et attribution de cause. | Rapporter 0,17 s de différence sans accuser le réseau. | Ne pas déclarer un échec sans seuil de décision donné. |
| Anglais · revue | Condition testée et portée d’une traduction. | Écrire *Daylight conditions were not tested*. | Une bonne phrase écrite ne valide pas l’oral. |
| Robotique · interfaces | Demande, énergie et observation. | Comparer journal et position dans le même intervalle. | Positions identiques aux extrémités n’excluent pas un mouvement intermédiaire. |
| Robotique · repères | Coordonnée et emplacement. | **Cas ajouté** : 0,30 − 0,12 = 0,18 m si les axes sont opposés. | Une donnée de roue n’est pas une mesure externe du déplacement. |
| Robotique · cycle | Dimension contrôlée et usage réel. | Conserver la preuve dimensionnelle et ouvrir le volet reflets. | Une preuve valable ne s’étend pas à une autre exigence. |
| Robotique · différentiel | Distance estimée et trajectoire mesurée. | Demander une trace dans le repère du sol. | Comparer les incertitudes avant de changer une hypothèse. |
| Robotique · capteurs | Valeur zéro et absence de retour. | Mettre statut et valeur dans deux colonnes. | Une valeur manquante ne doit pas devenir une lecture valide. |
| Robotique · étalonnage | Décalage, pente et défaut résiduel. | Garder un point hors de l’ajustement. | Un bon zéro ne certifie pas l’échelle. |
| Robotique · intégration | Commande, configuration et résultat. | Comparer dans le même repère avec un facteur modifié. | Même consigne ne prouve pas une cause unique de l’écart. |
| Robotique · latence | Écarts temporels et origines d’horloge. | Chercher un événement commun ou une trace commune. | On ne soustrait pas directement deux zéros différents. |
| Robotique · modèles | Accord passé et prédictions discriminantes. | Choisir un cas sûr où les prédictions se séparent. | Fixer les critères avant d’observer le résultat. |
| Robotique · simulation et essai | Trace simulée et comportement mesuré. | Étiqueter version, conditions et provenance. | Ne pas appeler « en service » une simulation seule. |
| Robotique · diagnostic | Modification de facteur et changement conjoint. | Comparer police et contraste séparément. | Un gain perçu n’établit pas une causalité ou une performance mesurée. |
| Robotique · portfolio | Calcul, simulation et essai. | **Cas ajouté** : laisser non évaluée la ligne de latence physique. | Cinq scénarios positifs ne prouvent pas le fonctionnement en service. |

## Références, essais et reprise

Sources ciblées pour les ajouts : [Python, module CSV](https://docs.python.org/3/library/csv.html), [Python, tri](https://docs.python.org/3/howto/sorting.html), [SQLite, agrégats](https://www.sqlite.org/lang_aggfunc.html) et [jointures](https://sqlite.org/lang_select.html) ; [NIST, processus de mesure](https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc2.htm) et [traçabilité](https://www.nist.gov/publications/traceability-considerations-characterization-and-use-measuring-systems) ; [FreeCAD, atelier Sketcher](https://wiki.freecad.org/Sketcher_Workbench) ; [OpenStax, module élastique](https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus) et [loi d’Ohm](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law) ; [MIT, flèche en flexion trois points](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/13534abb67b86d2fb8ee11a1f4f2b8c4_MIT3_11F99_bdisp.pdf#page=1) ; [Northwestern, odométrie](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/). Cas et nombres fictifs ; contenus externes non intégrés.

Le test de ce lot exécute le traitement CSV et la requête SQLite sur les données du cours, recalcule les exemples numériques, vérifie les 66 enquêtes disponibles, l’affichage des onze cas et la réouverture d’une tentative hors connexion sur mobile simulé. Contrôles statiques du catalogue, des clés et du manifeste. Aucun test physique d’AU-01 ni validation indépendante des 66 leçons entières. Prochaine réception : vérifier les douze dossiers d’évaluation transversaux et leurs barèmes, puis reprendre les limites des sources et de l’accessibilité. Ne pas fusionner.
