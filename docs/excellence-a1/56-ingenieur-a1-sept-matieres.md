# Parcours ingénieur A1 : 42 leçons et sept matières

Toutes les leçons propres au parcours ingénieur comportent désormais un dossier autonome avant la première réponse et un nouvel exemple guidé dans une section existante. Les jeux de données pédagogiques et les sorties de simulation ne sont pas des mesures matérielles. Les identifiants, mots des sujets historiques, copies, notes, indices annotés, 12 missions AU-01 et exigences enregistrées sont maintenus.

### Mathématiques appliquées A1 (10 leçons)

Les dossiers d’ouverture rendent explicites les conventions avant la première réponse. Les dix exemples sont distincts des transferts historiques : ils exposent une méthode, puis un cas où l’hypothèse ou le critère change l’interprétation. Les nombres sont pédagogiques et ne certifient aucun dispositif.

| Leçon | Regard professeur : notion | Appui pour débuter | Contrôle examinateur |
|---|---|---|---|
| Vecteurs et vitesse | Séparer position, déplacement et dérivée | Dériver deux coordonnées en mètres, puis lire les signes | (1,50 ; 0,80) m/s, norme 1,70 m/s ; une vitesse moyenne peut pointer autrement. |
| Intégration et matrices | Rotation fixe commute avec intégration | Appliquer (x,y) → (−y,x) à l’incrément local | (0,30 ; 0,60) m et norme √0,45 m ; ne pas appliquer une rotation fixe quand le repère change pendant le mouvement. |
| Calibrage affine | Gain et décalage nécessitent deux références distinctes | Soustraire les lectures pour éliminer le décalage | Gain 1,10, décalage 2 mm, résidu −1 mm sur un point extérieur à l’ajustement. |
| Extremum | Comparer les candidats dans le domaine admissible | Tracer le signe de la dérivée et évaluer les bornes | 24 °C sur [0;3] min, mais 22 °C si la fenêtre débute à 2 min. |
| Intégration numérique | Moyenne temporelle et pas variables | Deux surfaces, largeur en secondes, hauteur en watts | 24 + 42 = 66 J ; 13,2 W en moyenne, résultat sous l’interpolation. |
| Complexes et rotations | Inversion : compenser angle et module | Multiplier algébriquement (1+i)(1−i)/2 | Facteur identité ; aucune compensation d’une translation intermédiaire. |
| Équation différentielle | Plateau et vitesse de retour sont distincts | Soustraire le plateau, calculer une réduction relative | τ ≈ 2,89 min ; 19,5 °C à 6 min dans le modèle à seul mode. |
| Statistiques d’essais | Écart à l’étalon et dispersion ne répondent pas à la même question | Donner moyenne, écart signé et convention d’écart-type | +0,2 mm sur la série, écart-type 0,1 mm ; ne pas confondre l’écart estimé avec un biais durable établi. |
| Suites et erreur | Signe alterné compatible avec convergence | Examiner la valeur absolue et le seuil strict | Premier rang 5 pour une erreur inférieure à 0,03 mm ; l’arrondi de l’affichage ne suffit pas. |
| Rang et projection | Unicité d’un résultat et identifiabilité des paramètres | Écrire un vecteur directeur et calculer un produit scalaire | Projection (2,4 ; 4,8) V ; produit scalaire du résidu avec (1 ; 2) nul ; pondération égale supposée. |

Références consultées et niveau d’appui : [MIT OCW, Gilbert Strang, projection et moindres carrés](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/) pour le critère d’orthogonalité et [objectifs de 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/) pour séparer rang et existence ; [MIT OCW, équations du premier ordre](https://ocw.mit.edu/courses/res-18-009-learn-differential-equations-up-close-with-gilbert-strang-and-cleve-moler-fall-2015/pages/differential-equations-and-linear-algebra/first-order-equations/) pour l’évolution exponentielle ; [OpenStax, Calculus vol. 2, intégration numérique](https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration) pour la quadrature par trapèzes et la distinction approximation/erreur ; [NIST/SEMATECH, mesures de dispersion](https://itl.nist.gov/div898/handbook/eda/section3/eda356.htm) et [intervalle autour d’une moyenne](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm) pour écart-type d’échantillon et conventions d’incertitude. Contrôles indépendants : calculs algébriques et assertions Node (rotation, dérivation du polynôme vérifiée par ses valeurs, ajustement, intégrale, inverse complexe, décroissance, statistiques, seuil, orthogonalité). Aucun matériel testé.

### Conception numérique (4 leçons)

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : contrôle ou limite |
|---|---|---|---|
| Châssis | Indépendance entre ancrage et entraxe | Repère au bord, milieu puis écart des deux centres | Le modèle au tiers donne 20 puis 26,67 mm ; dans le cas distinct, les centres fixes à 12 et 24 mm satisfont les deux critères. Une esquisse ne mesure pas une pièce. |
| Cotation CAO | Cote fonctionnelle relative à une référence | Écrire x = longueur − distance au bord et y = hauteur/2 | Cas original : le trou à x = 35 mm passe de 5 à 20 mm du bord droit, x = 50 mm rétablit la fonction. Cas neuf : (25 ; 10) puis (37 ; 12) mm. |
| Fabrication et coupon | Empilage au pire cas, pas de distribution statistique | Plus petit logement contre plus grande patte ; une marge par cote | Cas original [−0,01 ; 0,25] mm avec marges : conformité non démontrée. Cas neuf [0,06 ; 0,21] mm entièrement admis selon le modèle ; l’accrochage reste à contrôler. |
| Réception | Zone de conformité et règle de décision distinctes | Tracer trois intervalles et marquer les bornes inclusives | Test de frontière : [0,30 ; 0,34] touche [0,10 ; 0,30] à un seul point ; non démontré, pas rejet certain. |

### Matériaux (4 leçons)

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : contrôle ou limite |
|---|---|---|---|
| Polymères | Choix conditionnel et réponse apparente de la pièce | Comparer les matières à orientation, géométrie et effort fixés | Cas neuf : C domine en X (5 contre 4 N/mm) et D en Y (3 contre 2,5 N/mm). Ni module intrinsèque ni rupture. |
| Énergie stockée | Charge en Ah, énergie en Wh, puissance en W | Réfléchir avec la puissance côté utile et n’appliquer la fraction qu’une fois | Cas original 7 et 12,6 Wh utiles, soit 2,33 et 4,2 h ; cas neuf 12 Wh nominaux, 7,2 Wh utiles, 3 h de budget. Aucun branchement ni autonomie physique validés. |
| Métaux et rigidité | Module du matériau ≠ rigidité de la pièce | Traction axiale et calcul dans un système cohérent N/mm²–mm | Cas original 0,020 et 0,040 mm ; nouvelle comparaison 0,050 et 0,025 mm à géométrie fixée sauf section. Résolution instrumentale non démontrée. |
| Fluage et fatigue | Séparer la réponse sous charge constante de la sollicitation cyclique | Deux montages virtuels appariés et même instant de comparaison | À 20 min, 0,27 mm passe le seuil fictif de 0,30 mm, pas 0,36 mm. « Aucune fissure détectée avant arrêt » ne mesure pas la durée de vie. |

Sources effectivement consultées : [Autodesk Fusion, contraintes d’esquisse](https://help.autodesk.com/view/fusion360/ENU/?contextId=SKT-CONSTRAINTS), paramètres et relations entre éléments de géométrie ; [NIST, *Assessment of Conformity, Decision Rules and Risk Analysis*](https://www.nist.gov/publications/assessment-conformity-decision-rules-and-risk-analysis), distinction entre étendue conforme et décision avec incertitude ; [MIT OCW, David Roylance, *Stress-Strain Curves*](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_ss/) et [*Linear Viscoelasticity*](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_visco/), définitions du module, du fluage et de la relaxation ; [US DOE, *Battery Energy Storage System Evaluation Method*, § Energy Capacity](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=16), estimation nominale Ah × V. Pas de reproduction de documentation ou de figure. Les calculs ont été reproduits dans des assertions indépendantes ; zéro fabrication ou essai physique.

## Électronique : 5 leçons

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : résultat ou limite |
|---|---|---|---|
| Circuits | Les connexions fixent les tensions et courants communs ; bilan énergétique. | Nommer les deux bornes et suivre soit une boucle, soit chaque branche. | Nouveau cas : 2 mA en série, 9 mA au total en parallèle, bilan 36 + 18 = 54 mW ; modèle idéal. |
| Commande et protection | Commande, état du circuit et puissance sont trois informations distinctes. | Comparer relevés simultanés d’un voyant fictif avec un état « arrêt ». | 1 V aux bornes de 100 Ω implique 10 mA et 10 mW à cet instant ; ni cause ni énergie totale établies. |
| Composants RC | La fraction résiduelle s’applique à l’écart à l’asymptote ; condition initiale importante. | Comparer une charge qui part de 0 V à une charge déjà à 2 V. | Pour 4 V sur 5 V finaux et τ = 30 ms, ≈ 48,3 ms contre ≈ 33,0 ms ; un seul état exponentiel. |
| Instrumentation basse tension | Une résistance d’entrée charge le circuit, indépendamment de la résolution d’affichage. | Placer le voltmètre en parallèle sur la branche mesurée avant de refaire le diviseur. | Exemples ≈ 1,67 et ≈ 2,37 V ; l’écart dépasse le centième, sans diagnostic d’étalonnage. |
| Source et charge | La chute de tension en charge distingue les modèles, pas le seul point à vide. | Modéliser une résistance interne de 50 Ω et appliquer un rapport de diviseur. | 4,0 V sur 200 Ω puis 4,5 V sur 450 Ω ; un point ne valide pas la constance du modèle. |

Sources académiques contrôlées : OpenStax, *University Physics*, vol. 2, [résistances série/parallèle et puissance](https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel), [charge RC](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits), [effet de charge des voltmètres](https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments) et [f.é.m. et résistance interne](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force).

## Génie mécanique : 4 leçons

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : résultat ou limite |
|---|---|---|---|
| Transmissions | Le rapport cinématique dépend de la géométrie ; le bilan de puissance inclut le rendement. | Nommer entrée et sortie ; convertir tr/min en rad/s avant de multiplier par le couple. | Sortie 150 tr/min (sens inverse), 0,060 N·m et ≈ 0,94 W contre ≈ 1,26 W à l’entrée ; aucun transitoire garanti. |
| Axes et roulements | Un signe calculé doit être compatible avec les actions possibles de l’appui. | Faire le diagramme des forces ; supprimer l’inconnue A dans le bilan des moments autour de A. | RA = −3 N et RB = 15 N ; un contact unilatéral qui pousse seulement vers le haut ne convient pas à A. |
| Moteurs et point de service | Comparer les couples à une même vitesse, sur le même arbre. | Convertir l’exigence en watts mécaniques sans confondre vitesse utile et vitesse nulle. | Besoin de 2,40 W ; 2,24 W pour X et 2,72 W pour Y à 8 rad/s ; 0,04 N·m de marge pour Y, sans marge thermique démontrée. |
| Statique et flexion | Forces et moments déterminent les réactions ; la flèche exige davantage de données. | Repérer chaque bras de levier et tracer les forces amont avant les calculs. | RB = 13 N et RA = 11 N, bilan 24 N ; déplacer une charge change la répartition à force totale constante. |

Sources académiques contrôlées : OpenStax, *University Physics*, vol. 1, [puissance en rotation](https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion) et [conditions d’équilibre statique](https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium) ; A. Slocum (MIT 2.007), [*FUNdaMENTALS of Design*, chap. 6, engrenages](https://pergatory.mit.edu/2.007/resources/FUNdaMENTALs%20Book%20pdf/FUNdaMENTALs%20Topic%206.PDF), rapport en fonction des dents et puissance transmise sous rendement.

Calculs et signes revérifiés dans les nouveaux exemples et dans les ouvertures chiffrées. Neuf exemples originaux, fictifs, civils ou sur papier ; aucun essai physique, ni estimation de résistance mécanique, de durée de vie ou de marge thermique déduite des modèles seuls.

### Anglais scientifique et technique : 3 leçons

Les énoncés donnent désormais toutes leurs pièces avant la tentative, et trois exemples guidés originaux prolongent trois sections existantes. Les exemples nouveaux sont fictifs, écrits et autonomes ; ni écoute authentique ni validation de l’anglais oral ou d’un appareil.

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : résolution et limite |
|---|---|---|---|
| Fiche technique | Conditionner min/typ/max au modèle, à la révision et au domaine ; distinguer recommandation et limite absolue | Données LM‑P Rev B et glossaire dans l’énoncé ; exemple distinct de courant absorbé | Le courant maximum annoncé de 19 mA dépasse le budget de 15 mA de 4 mA ; aucun résultat n’est fourni au démarrage. Sur la fiche initiale, 3,4 V dépasse 3,3 V malgré une limite absolue de 3,6 V. |
| Rapport de laboratoire | Distinguer cible, lecture, règle, incertitude et contrôle futur | Les rubriques anglaises sont définies avant la réponse ; « above the target » ne signifie pas « outside the acceptance limits » | 49,4 − 50,0 = −0,6 mm, donc la lecture ne satisfait pas la règle de ±0,5 mm. Dans l’exemple guidé, 5,18 − 5,00 = +0,18 s respecte ±0,20 s ; aucune preuve sur l’effet de la température, la répétabilité ou l’incertitude. |
| Revue bilingue | Distinguer dénominateur des essais tentés, lectures obtenues et valeurs hors plage | « No reading » est retraduit et le décompte est exhaustif | Nouvel exemple : quatre essais, trois lectures, deux dans l’intervalle, une au-dessus et un essai sans lecture. Ne pas traiter une absence comme une mesure, ni extrapoler à d’autres conditions. |

Sources primaires effectivement consultées : [Texas Instruments, SNx4HC14, rév. L, §5.1 et §5.3](https://www.ti.com/lit/ds/symlink/sn74hc14.pdf#page=4), distinction plage recommandée et limite absolue ; [NIST Technical Note 1297, §7](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-7-reporting-uncertainty), explicitation de l’incertitude annoncée et de sa portée ; [U.S. Department of Energy, *Introduction to Statistical Concepts and Decisions*, « Missing Values »](https://lmpublicsearch.lm.doe.gov/lmsites/112350.pdf#page=62), distinction entre manque sans valeur connue et résultat mesuré. Aucune reproduction de leurs tableaux.

### Robotique de première année (12 leçons)

| Leçon | Regard professeur : notion | Regard débutant : appui | Regard examinateur : résultat ou limite |
|---|---|---|---|
| Mobile différentiel | Distance des roues et rotation, modèle plan sans glissement | Donner la voie et comparer les trajets avec vitesses constantes par essai | (9 − 4)/25 = 0,20 rad ; l’arc du milieu (6,5 cm) n’est pas sa translation droite. |
| Capteurs | Valeur, horodatage et état distincts | Marquer les relevés ancien, hors domaine et valide | 180 − 100 = 80 ms > 50 ms : donnée inconnue, sans conclusion sur l’espace. |
| Actionneurs | Consigne sans unité physique et vitesse moyenne | Garder le pourcentage et la durée constants, changer la charge du modèle | 16/2 = 8 ; 10/2 = 5 cm/s, sans extrapolation moteur réel. |
| Architecture | Flux d’information, énergie et observation | Construire une ligne ou colonne par provenance | 3 J / 2 s = 1,5 W ; coordonnées égales, donc déplacement net nul mais pas trajet nul prouvé. |
| Repères et odométrie | Origine et sens de l’axe | Marquer les deux zéros et dessiner une flèche par sens positif | −(70 − 50) = −20 cm dans le repère retourné. |
| Cycle de validation | Vérification nominale et validation d’usage | Cote du dessin, jeu géométrique et scénario d’usage | 34 − 26 = 8 cm de marge totale théorique ; ni les cotes réelles ni un virage ne sont vérifiés. |
| Étalonnage | Affine et contrôle indépendant | Calculer pente, décalage, puis inverser | (23 − 1)/1,1 = 20 cm ; résidu +0,5 cm sur le contrôle indépendant, décision sans seuil impossible. |
| Automate et latence | Latence par événement, pas par ordre d’affichage | Rapprocher les traces par identifiant sur une horloge | 65 ms et 60 ms ; intervalle des sorties 15 ms ; ne pas prendre le maximum observé pour une borne garantie. |
| Modèles et essais | Réglage distinct d’un essai indépendant | Indiquer avant lequel des points est réservé | Dans le nouvel exemple, 0,7 cm > 0,5 cm ; écart non expliqué par ce seul point. |
| Essais banc et sol | Natures de preuve non interchangeables | Séparer trace logique et ouverture observée dans la scène numérique | 12 − 11,6 = 0,4 cm de manque, sans validation physique. |
| Diagnostic | Facteurs isolés puis combinés | Même fichier, quatre configurations | Réductions 4 et 1 isolément, 4 ensemble, donc ne pas supposer l’additivité. |
| Portfolio | Traçabilité par exigence | Séparer preuve, périmètre et verdict | « vérifié en simulation, scénario S2 » ne s’étend pas à l’usage chargé ; preuve manquante reste « non vérifié ». |

Références consultées : [Lynch et Park, Northwestern University, *Modern Robotics*, §13.4](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/) (centre du châssis, rotations de roue, hypothèse de vitesse constante et erreurs de glissement) ; [NIST/SEMATECH, *e-Handbook*, construction d’une courbe d’étalonnage](https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc365.htm) (facteur, décalage et résidus) ; [NASA, *Systems Engineering Handbook*, §5, réalisation de produit](https://www.nasa.gov/reference/chapter-5-product-realization/) (séparer exigences vérifiées, environnement d’usage et matrice des preuves). Tous les exemples sont fictifs, civils et de simulation, sans essai physique, ni qualification de sécurité.

## Réception technique

- 42 dossiers et exemples, sept matières, sept empreintes des textes historiques : `node tests/excellence-ingenieur-a1.cjs`. Recalculs distincts de l’affichage : vecteurs et bornes, tolérances, énergie, raideur, circuits, appuis, anglais technique, repères et odométrie. Le contrôle automatique des citations n’a pas été affaibli.
- `excellence-ingenieur-a1-browser.cjs` : ouverture des 42 leçons, dossier et section conservée, copie de cours exportée et tentative restaurée hors connexion, sur Pixel 7 émulé. Non-régression avec `excellence-informatique-ingenierie-browser.cjs`, `excellence-informatique-revision-browser.cjs`, `curriculum-browser.cjs`, `a1-enquetes-browser.cjs` et `a1-programmes-browser.cjs`.
- `engineering.cjs`, `engineering-code.cjs`, `engineering-project-state.cjs`, `informatique-annee1.cjs` et inventaire 342 leçons / 12 missions. La correction du contrôle éditorial d’informatique est détaillée séparément dans [son rapport](55-informatique-a1-cas-limites-et-tests.md).
- Aucun montage ou essai physique, achat, test sur téléphone réel ni certification indépendante. Les essais de simulation ne remplacent ni un étalonnage ni la réception d’un objet réalisé.
