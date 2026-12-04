const roboticsYearOneSourceDate = '03/12/2026';
Object.assign(engineeringSources,{
  systems:[
    'NASA','Systems Engineering Handbook · Appendix D et E','2016',
    'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',
    'Annexes D et E : identifiants, matrice de vérification et lien entre exigence et résultat. Méthode de projet adaptée au cas pédagogique AU-01.','anglais',roboticsYearOneSourceDate
  ],
  verification:[
    'NASA','Systems Engineering Handbook · 5.3 Product Verification','2016',
    'https://www.nasa.gov/reference/5-3-product-verification/',
    'Vérification par essai, analyse, inspection et démonstration ; enregistrement des résultats et écarts.','anglais',roboticsYearOneSourceDate
  ],
  nonblocking:[
    'Arduino','Blink Without Delay','s. d.',
    'https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/BlinkWithoutDelay/BlinkWithoutDelay.ino',
    'Principe d’une boucle non bloquante et comparaison de temps écoulé ; exemple de programmation, sans qualification d’un dispositif d’arrêt.','anglais',roboticsYearOneSourceDate
  ]
});

function roboticsYearOneLesson(id,title,content) {
  const {diagram,quizSection,...fields}=content;
  const lesson=engineeringLesson(id,title,fields);
  lesson.diagram=diagram;
  lesson.assessmentGuide.quiz=quizSection;
  lesson.assessmentGuide.exercise=[0,1,2,3];
  lesson.overview='<p>Prévois 35 à 45 min pour le cours et le quiz, puis environ 1 h pour les exercices et l’analyse du dossier.</p>';
  addEngineeringYearOne('robotique',lesson);
}

roboticsYearOneLesson('architecture-interfaces','Architecture fonctionnelle et interfaces d’AU-01',{
  goal:'Tracer trois flux, définir une interface mesurable et produire un schéma vérifiable d’un robot différentiel.',
  prerequisite:'Convertir des unités SI et identifier une entrée et une sortie. Garder sous la main le cahier des charges AU-01.',
  sections:[
    ['Partir du besoin','Dans le dossier AU-01, le besoin se traduit par une mission délimitée : avancer sur un sol intérieur dans des conditions précisées, détecter une cible fixe et s’arrêter à distance. Une exigence vérifiable fixe la grandeur, la limite et les conditions. La F03 du cahier des charges borne une vitesse commandée. La F06 associe une vitesse réelle, une cible et un critère d’arrêt mesurable. Leur distinction évite de traiter une consigne comme un résultat au sol. Le choix d’un capteur ou d’un pilote appartient à la conception. [1]'],
    ['Distinguer trois flux','Le capteur transforme une observation en une mesure ; la commande reçoit une valeur, un statut et une information d’âge. Le pilote reçoit une commande et fournit aux moteurs l’énergie issue de l’alimentation. La transmission convertit une action motrice en mouvement mécanique du châssis au contact du sol. Représente séparément énergie, données et transmission mécanique, avec le sens de chaque échange. Une coupure indépendante du logiciel est une exigence distincte du chemin de décision. [1]'],
    ['Définir un contrat d’interface','Pour la liaison mesure–commande, note producteur, destinataire, quantité, unité, horodatage et traitement de l’absence de donnée. Un exemple valide est {distance_mm : 184, âge_ms : 45, statut : valide}. Le format ne valide pas en lui-même la distance réelle. L’interface de commande peut produire une décision d’arrêt, observable dans un journal. La vérifier sur une trace ne mesure pas le délai entre cette décision et l’arrêt du châssis. [1, 2]'],
    ['Relire le schéma par les preuves','Sur le schéma, marquer une observation par interface : mesure et statut à l’entrée, commande au pilote, mouvement ou vitesse finale. Une revue vérifie les conventions et la couverture des cas manquants. Un calcul ou une trace synthétique aide à tester une décision. Une mesure indépendante et datée reste nécessaire pour conclure sur une performance du robot. Consigne le numéro d’exigence, la preuve et sa portée avant de dessiner un second schéma. [1, 2]']
  ],
  diagram:['Flux d’AU-01 et observations possibles',['Flux','Sens','Observation'],[
    ['Données','Capteur → commande → pilote','Distance, âge, statut, ordre'],
    ['Énergie','Alimentation → pilote → moteurs','Branche et conditions de fonctionnement'],
    ['Mécanique','Moteurs → roues → sol','Vitesse, déplacement, contact']
  ]],
  dossier:'Les trois flux et l’exemple de message ci-dessus constituent le dossier. Pour poursuivre, comparer la F03, la F04 et la F06 dans le cahier des charges accessible au bureau d’études.',
  activity:'Représente en trois flèches les flux autour du pilote. Pour un ordre ARRÊT horodaté, indique une preuve acquise et une mesure qui manque.',
  correction:'Énergie : alimentation vers pilote puis moteurs. Données : décision vers pilote. Mécanique : moteur vers roues et sol. La trace établit la décision dans la configuration journalisée. Pour F06, mesurer séparément l’immobilité, la distance finale et un éventuel contact au sol.',
  quiz:['Quel relevé renseigne directement F06 ?',['L’ordre ARRÊT seul','La distance finale et le contact observés dans les conditions définies','Le titre du schéma électrique'],1,'F06 porte sur une performance observée du châssis pour une cible et une vitesse données. Un ordre sans mesure ne couvre pas ce critère.'],
  quizSection:3,
  seminar:'Présente le schéma par flux et propose une preuve qui distinguerait une erreur de mesure d’une erreur de décision.',
  seminarAnswer:'Rejouer les mêmes données d’entrée dans une trace synthétique connue. Si le résultat numérique diffère, vérifier la décision ou le contrat d’interface. Si la trace simulée est correcte mais l’entrée réelle diverge d’une référence indépendante, examiner la mesure et son contexte. Délimiter les deux preuves.',
  glossary:[['Interface','Frontière entre fonctions avec données, énergie ou mouvements définis.'],['Consigne','Valeur demandée, à comparer à une observation indépendante.'],['Critère','Règle explicite qui transforme un résultat en décision pour un périmètre défini.']],
  sources:['systems','verification'],
  practice:[
    ['Flux et conventions','Classe distance en mm, PWM, courant et vitesse au sol dans ton schéma.','Distance et PWM sont des informations, le courant décrit un transfert d’énergie, la vitesse caractérise le mouvement. Une valeur PWM ne donne pas une vitesse mesurée.'],
    ['Transfert','Une valeur est lisible sans statut. Quelle ligne du contrat compléter ?','Préciser validité, âge et règle en cas de donnée absente. Reprendre le contrat mesure–commande, puis écrire un exemple de trace où la décision peut être vérifiée.']
  ],
  recall:['Pourquoi distinguer commande d’arrêt et arrêt physique ?','Une décision est un événement logiciel ; l’arrêt physique demande une observation indépendante de l’immobilité et de la distance.']
});

roboticsYearOneLesson('reperes-odometrie','Repères et odométrie du robot différentiel',{
  goal:'Calculer deux poses dans un repère global et distinguer l’odométrie d’une mesure indépendante du déplacement.',
  prerequisite:'Vecteurs, radians, trigonométrie et choix d’un repère.',
  sections:[
    ['Fixer les conventions','Le repère local a x vers l’avant et y vers la gauche du robot. Le cap θ est compté positivement en sens antihoraire depuis l’axe x global. La voie b est la distance entre les lignes de contact des roues. Tout angle utilisé dans une relation de longueur d’arc est en radians. Une pose comprend les deux coordonnées de position et le cap. Ces conventions doivent être annoncées avant les mesures. [1, 2]'],
    ['Des roues à un déplacement local','Dans le modèle de roulement sans glissement, notons Δs_G et Δs_D les trajets signés des roues. Le déplacement moyen est Δs=(Δs_D+Δs_G)/2 et la variation du cap Δθ=(Δs_D−Δs_G)/b. Pour deux déplacements égaux, le châssis avance tout droit. Pour deux déplacements opposés, il tourne sur place. Pour un arc de courbure constante et Δθ non nul, R=Δs/Δθ et le déplacement local est (R sin Δθ ; R(1−cos Δθ)). [1, 2]'],
    ['Composer deux déplacements','Partons de la pose globale (1,00 m ; 2,00 m ; π/2). On fait avancer les deux roues de 0,10 m. Le déplacement local (0,10 ; 0) m devient (0 ; 0,10) m dans le repère global. La nouvelle pose est (1,00 ; 2,10 ; π/2). Si à la deuxième étape les roues parcourent −0,09 m et +0,09 m avec b=0,18 m, le centre n’avance pas et le cap augmente de 1 rad. Position et orientation doivent être actualisées dans l’ordre des événements. [1]'],
    ['Limiter la confiance dans la pose','Les rotations mesurées aux roues peuvent dériver du déplacement réel si le diamètre effectif change, si le sol glisse ou si la voie utilisée dans le calcul est incorrecte. Les erreurs peuvent s’accumuler. Une mesure extérieure, comme un relevé de positions au sol, sert à comparer des résultats. Définis la précision de la référence et les conditions de contact avant d’attribuer l’écart à une cause. [1, 2]']
  ],
  diagram:['Données à distinguer',['Grandeur','Unité','Origine'],[
    ['Δs_G, Δs_D','m','Lecture des roues et rayon effectif'],
    ['Δθ','rad','Différence des trajets divisée par la voie'],
    ['Pose globale','m, m, rad','Intégration et repère initial']
  ]],
  dossier:'Données simulées : départ (1,00 ; 2,00 ; π/2), voie 0,18 m, deux pas successifs (0,10 ; 0,10) puis (−0,09 ; 0,09) m. La comparaison avec une position mesurée requiert une référence extérieure.',
  activity:'À partir de (0 ; 0 ; π/2), avance de 0,20 m puis tourne sur place avec Δs_G=+0,045 m et Δs_D=−0,045 m pour b=0,18 m. Donne la pose finale et son unité.',
  correction:'Le premier pas devient (0 ; 0,20 m) au cap π/2. Le second a Δs=0 et Δθ=(-0,045−0,045)/0,18=−0,50 rad. La pose est (0 m ; 0,20 m ; π/2−0,50 rad). Vérifie le signe : la roue droite recule, donc la rotation est horaire.',
  quiz:['Pour une voie de 0,20 m, quelle variation les trajets gauche 0,04 m et droit 0,10 m donnent-ils ?',['+0,30 rad','−0,30 rad','+0,06 rad'],0,'(0,10−0,04)/0,20=+0,30 rad. Le signe est positif selon la convention annoncée. 0,06 m est une différence de trajets.',
  ],
  quizSection:1,
  seminar:'Compare une pose prédite à deux mesures extérieures et propose un essai qui distingue une mauvaise voie d’une erreur de rayon commun.',
  seminarAnswer:'Relever d’abord une ligne droite pour estimer l’échelle de trajet. Puis effectuer plusieurs rotations connues à partir des déplacements corrigés pour tester la voie effective. À partir du seul angle, un facteur de rayon ou de voie peuvent produire le même rapport. Refaire la comparaison sous un même revêtement.',
  glossary:[['Pose','Position et orientation dans un repère déclaré.'],['Odométrie','Estimation du mouvement à partir des déplacements mesurés ou estimés aux roues.'],['Voie','Écart entre les lignes de contact des deux roues.']],
  sources:['odometry','mobile'],
  lab:'mobile',
  practice:[
    ['Rotation seule','Pour b=0,24 m et les trajets −0,06 m et +0,06 m, calcule déplacement et cap.','Δs=0, Δθ=0,12/0,24=0,50 rad. Un cap peut changer sans déplacement du centre.'],
    ['Virage','Avec b=0,20 m et les trajets 0,05 m et 0,15 m, calcule le rayon et le cap.','Δs=0,10 m et Δθ=0,50 rad, donc R=0,20 m. Pour une pose initiale au cap zéro, les coordonnées changent d’environ 0,096 m et 0,024 m. Reprends la formule d’arc, dont la validité suppose une courbure constante.']
  ],
  recall:['Comment composer deux déplacements exprimés dans le repère du robot ?','Faire pivoter chaque déplacement local vers le repère global avec le cap du début du pas, puis actualiser la position et le cap.']
});

roboticsYearOneLesson('cycle-validation','Du critère à la preuve : construire un cycle de validation',{
  goal:'Écrire un critère mesurable, sélectionner le type de preuve et justifier une décision avec une incertitude déclarée.',
  prerequisite:'Lire une grandeur et son unité, et distinguer simulation et observation.',
  sections:[
    ['Écrire une exigence testable','Une exigence doit avoir un identifiant, un périmètre et un résultat observable. Pour un exemple pédagogique de pièce, « adéquat » ne suffit pas. « Largeur ≤ 140,0 mm, mesurée après refroidissement sur les deux extrémités » permet une décision. Le cahier des charges fixe ces conditions avant le relevé. Dans le dossier AU-01, F10 exige une observation multiple : enveloppe d’impression et accès aux interfaces. Une vérification partielle reste utile et doit être nommée. [1, 2]'],
    ['Décider avant de mesurer','Avec une règle prudente exemple « mesure + marge ≤ limite », une largeur de 139,7 mm avec marge 0,2 mm donne 139,9 mm, dans la limite. À 139,9 mm, la borne vaut 140,1 mm : ce protocole n’autorise pas à établir la conformité. Cela ne démontre pas à lui seul que la largeur réelle dépasse 140,0 mm. Justifier la marge et annoncer la règle de décision avant le test. La répétition décrit une dispersion ; un biais de référence peut subsister. [3]'],
    ['Choisir le type de preuve','Une revue du plan suffit pour un critère documentaire ; sa portée ne va pas jusqu’au montage. Une simulation peut tester le calcul d’une dimension ou une réaction à des entrées simulées. Une mesure physique établit un résultat pour l’assemblage examiné, à une date et dans des conditions. Un identifiant de version et la référence de la donnée brute rendent ces preuves comparables. Si la preuve couvre une seule partie, ne conclue que sur cette partie. [1, 2]'],
    ['Rejouer après modification','Un résultat en écart doit fixer observation, règle attendue, hypothèses et prochain test. En cas de changement, noter configuration initiale et nouvelle, assujettir la comparaison à des conditions équivalentes et conserver la trace initiale. Vérification : le système satisfait-il ses exigences définies ? Validation : correspond-il au besoin d’usage prévu ? Une série d’essais ne couvre pas automatiquement les deux questions. [1, 2]']
  ],
  diagram:['Chaîne de preuve',['Étape','Exemple de donnée','Décision'],[
    ['Définir','Limite et règle signées avant lecture','Éviter un seuil révisé après coup'],
    ['Observer','Mesure et marge, ou calcul identifié','Limiter la portée au support'],
    ['Conclure et rejouer','Verdict et référence de version','Garder la première trace']
  ]],
  dossier:'Cas simulé : seuil 140,0 mm. Deux mesures 139,7 et 139,9 mm, marge de 0,2 mm. Règle d’acceptation : le maximum augmenté de la marge est au plus le seuil.',
  activity:'Applique la règle au lot et écris une décision qui distingue un écart au protocole et un dépassement physique certain.',
  correction:'Le maximum vaut 139,9 mm. La borne majorée vaut 140,1 mm > 140,0 mm ; la conformité n’est pas établie par la règle. Les valeurs brutes ne démontrent pas un dépassement de la largeur réelle. Reprendre la règle de décision et envisager une marge mieux justifiée ou une pièce modifiée.',
  quiz:['Quelle information doit être fixée avant de lire les résultats ?',['La décision finale','Le seuil et la règle intégrant la marge','Le nom de l’erreur qui sera trouvée'],1,'Fixer le calcul décisionnel avant le relevé rend le verdict reproductible. La décision finale dépend des observations.'],
  quizSection:1,
  seminar:'Pour le critère de largeur, donne une preuve CAO, une preuve sur pièce et un cas dans lequel chacune change la décision.',
  seminarAnswer:'Un modèle de 139,5 mm documente l’enveloppe nominale, pas les déformations. Une mesure physique avec marge de 0,2 mm couvre l’échantillon testé. Une mise à jour CAO peut modifier le risque théorique ; une mesure proche du seuil peut laisser la décision ouverte même avec un plan nominal conforme.',
  glossary:[['Marge de décision','Quantité utilisée dans une règle déclarée avant de conclure.'],['Vérification','Confrontation d’un produit à des exigences définies.'],['Validation','Confrontation d’un produit au besoin prévu dans son contexte d’usage.']],
  sources:['systems','verification','uncertainty'],
  lab:'tolerances',
  practice:[
    ['Règle et unité','Seuil 12,00 mm ; mesures 11,80, 11,94 et 11,90 mm ; marge 0,05 mm. Décide avec max+marge.','11,94+0,05=11,99 mm ≤12,00 mm. Ceci établit la conformité pour ce lot et ce protocole. Cela ne prouve pas une répétabilité après changement de pièce.'],
    ['Périmètre','Un résultat CAO satisfait l’enveloppe. Peut-on conclure sur l’accès à une vis après assemblage ?','Le modèle peut permettre une vérification d’accès si les pièces et l’espace outil sont modélisés. Sinon, le résultat ne couvre que l’enveloppe. Reprendre le choix du type de preuve et définir une inspection séparée.']
  ],
  recall:['Pourquoi décider du seuil avant l’essai ?','On rend le verdict reproductible et indépendant d’un ajustement opportuniste après l’observation.']
});

roboticsYearOneLesson('etalonnage-transformations','Étalonner un capteur et transformer ses mesures',{
  goal:'Corriger un biais affine, projeter une distance dans le repère du robot et contrôler l’erreur sur une référence indépendante.',
  prerequisite:'Équations affines, changement de repère et statistique descriptive.',
  sections:[
    ['Séparer indication et référence','L’indication d’un capteur est le nombre retourné par le dispositif et la référence une mesure indépendante avec sa propre incertitude. Deux points définissent une droite, sans informer sur la courbure possible entre et au-delà de ces points. Pour valider une correction, conserver d’autres points qui n’ont pas servi à l’ajustement. Relever statut de mesure, cible, montage, éclairage, unité et répétitions. La fiche du VL53L0X qualifie ses résultats sous des conditions d’essai, pas sur toutes les cibles. [1, 2]'],
    ['Inverser le modèle affine','Dans l’exemple simulé, aux références de 100 et 300 mm correspondent 108 et 312 mm. Si y=a x+b, a=(312−108)/(300−100)=1,02, sans dimension, et b=6 mm. Pour y=210 mm, x=(210−6)/1,02=200 mm. Un point de contrôle qui utilise à nouveau ces deux références ne teste pas le modèle. Pour un troisième point de référence à 250 mm donnant 262 mm, x≈250,98 mm, donc un résidu d’environ +0,98 mm dans cette condition. [1]'],
    ['Projeter dans le repère du châssis','Si le capteur est décalé dans le repère du robot d’un vecteur p=(p_x,p_y) et orienté d’un angle α, la cible ponctuelle simplifiée se trouve en p + x(cos α, sin α). Avec p=(30 ; −20) mm, α=0 et x=200 mm, la prédiction donne (230 ; −20) mm. Avec α=π/2 elle donne (30 ; 180) mm. Il faut connaître l’orientation du capteur et limiter la projection à un modèle de rayon unique. [2, 3]'],
    ['Écarter les lectures non exploitables','Une mesure invalide n’est pas une valeur à corriger. Une série de résidus teste une cohérence locale, avec des écarts dus à l’alignement, au biais instrumental ou au domaine d’émission. Essayer plusieurs distances et conditions, mesurer par un autre moyen et garder les données brutes. Une correction ajustée sur une cible n’est pas automatiquement valable sur une autre cible. [1, 2]']
  ],
  diagram:['De la mesure à la coordonnée',['Étape','Entrée','Sortie'],[
    ['Étalonnage','Indication et références','Modèle y=a x+b'],
    ['Correction','Indication valide y','Distance estimée x=(y−b)/a'],
    ['Transformation','Distance, rotation et décalage','Point dans le repère déclaré']
  ]],
  dossier:'Valeurs synthétiques : (100 ; 108), (300 ; 312) mm pour l’ajustement ; (250 ; 262) mm pour le contrôle. Montage fictif p=(30 ; −20) mm.',
  activity:'Corrige une indication valide de 159 mm et projette le point avec p=(30 ; −20) mm et α=0.',
  correction:'x=(159−6)/1,02=150 mm. À α=0, ajoute 150 mm à p_x et garde p_y : (180 ; −20) mm. Vérifie que la valeur corrigée reste dans l’intervalle de référence [100 ; 300] mm.',
  quiz:['Quel point éprouve le modèle en dehors des données d’ajustement ?',['Le premier point d’ajustement','Un troisième point indépendant à 250 mm','Une indication au statut invalide'],1,'Le point à 250 mm fournit un résidu indépendant. La lecture invalide doit être traitée comme telle et ne constitue pas un point d’étalonnage.'],
  quizSection:1,
  seminar:'Propose deux tests pour distinguer une erreur de correction affine d’une erreur liée à l’angle du capteur.',
  seminarAnswer:'Comparer les distances à une référence axiale et répéter à plusieurs distances pour tester gain et décalage. Ensuite, contrôler la position projetée dans le repère du châssis à plusieurs angles connus. Si la distance est correcte mais la direction dérive, examiner la transformation et le montage.',
  glossary:[['Gain','Coefficient de variation de l’indication avec la grandeur dans le modèle choisi.'],['Résidu','Différence entre résultat et valeur de comparaison, avec convention de signe déclarée.'],['Transformation','Application d’une rotation et d’une translation entre repères.']],
  sources:['uncertainty','sensor','odometry'],
  lab:'incertitudes',
  practice:[
    ['Conversion','Donne le modèle avec x et y en mètres.','y_m=1,02 x_m+0,006 m. Diviser le décalage par 1000 ; le gain est sans dimension.'],
    ['Hors domaine','Le capteur indique 408 mm, statut valide. Peut-on annoncer une erreur d’environ 1 mm sur ce résultat ?','Non. La valeur corrigée sort de [100 ; 300] mm. Le résidu à 250 mm ne borne ni l’extrapolation ni une autre configuration. Reprendre les références ou annoncer le résultat hors domaine.']
  ],
  recall:['Pourquoi garder un troisième point indépendant ?','Deux points définissent la droite ; le troisième éprouve le modèle et fournit un résidu observable.']
});

roboticsYearOneLesson('automate-latence','Automate, fraîcheur et latence de la boucle',{
  goal:'Lire une chronologie, vérifier la priorité de l’arrêt et calculer la distance parcourue pendant un délai de décision.',
  prerequisite:'Machine à états, durée écoulée et distinction entre demande et décision.',
  sections:[
    ['Les instants ont des rôles différents','Dans un journal d’intégration, l’instant d’acquisition, l’instant de décision et l’instant où la sortie est observée ont des rôles différents. La fraîcheur décrit l’âge de la donnée au moment où elle est utilisée. Le délai de réaction décrit la durée totale entre un événement pris comme départ et l’observation finale. Indiquer l’horloge et l’événement associés à chaque mesure. Une boucle non bloquante aide à maintenir les contrôles périodiques ; elle ne garantit pas à elle seule une durée absolue. [1, 2]'],
    ['Priorité et transitions','Le dossier AU-01 F04 exige un arrêt commandé sur donnée invalide ou trop ancienne (>100 ms), sans redémarrage automatique. Un scénario pédagogique utilise les états ARRÊT, PRÊT, MARCHE, DÉFAUT. En MARCHE, un événement invalide impose l’arrêt et mémorise le défaut. Une mesure valide ultérieure permet d’envisager un réarmement, pas une reprise de la marche. Le réarmement mène à PRÊT, puis une nouvelle action de départ est nécessaire. Distinguer proposition d’automate et comportement électrique mesuré. [1]'],
    ['Lire la trace simulée','La dernière acquisition valide date de t=0 ms. À t=100 ms l’âge vaut 100 ms. À t=120 ms, l’âge vaut 120 ms et la transition vers DÉFAUT déclenche une commande ARRÊT. À t=140 ms, une mesure redevient valide mais la sortie reste arrêtée. À t=160 ms un réarmement remet PRÊT. Un départ distinct à t=180 ms peut autoriser la marche sous les autres conditions du scénario. Si le châssis roule à 0,18 m/s et que la fenêtre acquisition–ordre est 0,120 s, on estime 0,0216 m parcouru avant l’ordre sous vitesse constante. Cela ne mesure pas un freinage. [1, 2]'],
    ['Tester les frontières','Tester à la limite exacte, juste après, lecture absente, nouveau message valide et reprise seulement après action explicite. Pour un compteur entier non signé, le temps écoulé se calcule dans le type du compteur si l’intervalle est inférieur à un tour du compteur. Un journal lent ou une horloge différente peut masquer une étape. Conserve les événements bruts, la version et le point où la commande est effectivement observée. [1, 2]']
  ],
  diagram:['Scénario simulé de décision',['Temps','État après traitement','Événement'],[
    ['100 ms','MARCHE','Dernière lecture à la limite'],
    ['120 ms','DÉFAUT','Lecture périmée ; arrêt commandé'],
    ['140, 160, 180 ms','DÉFAUT, PRÊT, MARCHE','Lecture valide, réarmement, départ distinct']
  ]],
  dossier:'Les cinq instants du cours sont synthétiques. Le sketch AU-01 actuel est un diagnostic USB ; les comportements au sol ne sont pas inférés de la trace.',
  activity:'Dans une variante simulée à 0,20 m/s, l’arrêt est commandé 80 ms après une lecture. Calcule le déplacement avant ordre et explique ce que tu ne peux pas en conclure.',
  correction:'80 ms=0,080 s. Sous vitesse constante, d=0,20×0,080=0,016 m, soit 16 mm. Le calcul porte sur la période avant l’ordre. Le délai d’action et le trajet de freinage restent à mesurer ou à modéliser séparément.',
  quiz:['Une mesure redevient valide après un arrêt sur erreur. Quelle transition évite un redémarrage automatique ?',['DÉFAUT vers MARCHE automatiquement','Rester arrêté, puis réarmer et exiger un départ distinct','Écrire un journal puis relancer immédiatement'],1,'La mesure valide rétablit une condition, pas une intention de départ. Le réarmement remet l’automate dans un état sans mouvement.'],
  quizSection:1,
  seminar:'Propose quatre entrées et sorties attendues qui testent en particulier le réarmement dans une même version de simulation.',
  seminarAnswer:'Rejouer une lecture valide à 100 ms, une lecture qui atteint 101 ms, une lecture fraîche sans nouvelle action puis un réarmement et un départ distinct. Attendre la continuité en premier cas, un arrêt verrouillé aux deux suivants et un retour de PRÊT suivi éventuellement de MARCHE au dernier. Conserver les horodatages et signaler que ce scénario ne qualifie pas l’arrêt réel.',
  glossary:[['Fraîcheur','Âge d’une donnée au moment de son utilisation.'],['Latence','Durée entre deux événements explicitement définis.'],['Réarmement','Action qui permet de quitter un état de défaut sans ordre automatique de marche.']],
  sources:['verification','nonblocking'],
  practice:[
    ['Frontière','Une lecture à t=40 ms est utilisée à t=140 puis 141 ms. F04 la considère-t-elle périmée ?','À 140 ms, l’âge vaut 100 ms, donc pas de péremption due à l’âge seul. À 141 ms, 101 ms dépassent la limite, donc arrêt commandé.'],
    ['Délai et données','Le journal enregistre une ligne toutes les 250 ms ; une réaction est attendue en moins de 100 ms. Que vérifier ?','Le journal courant n’observe pas toujours les événements intermédiaires. Reprendre la section sur les instants, tracer précisément les transitions et préciser le délai entre entrée, décision et observation de sortie.']
  ],
  recall:['Pourquoi la fraîcheur d’une donnée ne suffit-elle pas à caractériser le délai d’arrêt complet ?','L’âge caractérise la donnée au moment où la boucle l’utilise ; les délais de décision, d’action et le mouvement après la commande demandent leurs propres observations.']
});

roboticsYearOneLesson('modeles-essais','Confronter un modèle au mouvement observé',{
  goal:'Calculer des résidus par condition, repérer un écart systématique et choisir un essai qui départage deux causes.',
  prerequisite:'Cinématique différentielle, résidu signé et mesure indépendante.',
  sections:[
    ['Comparer des grandeurs comparables','Une trajectoire prévue à partir des roues provient d’un modèle et de ses hypothèses. Une position lue sur un repère extérieur mesure un événement dans un autre système. Il faut aligner départ, fin, plan, unité, durée et orientation de mesure. Le résidu signé observé moins prédit indique le sens de l’écart ; sa valeur absolue rend visible l’ampleur. Une valeur moyenne proche de zéro peut cacher des signes opposés. [1, 2]'],
    ['Calculer sur deux séries','Jeu de données simulé : pour une consigne donnant 1,00 m prédit dans toutes les traces, le sol A donne 0,98 ; 0,97 ; 0,99 m, et le sol B 0,90 ; 0,89 ; 0,91 m. Les résidus moyens sont −0,02 m et −0,10 m. Les étendues de chaque série valent 0,02 m. Dans ce jeu, les conditions font varier davantage la moyenne que la dispersion observée au sein d’une condition. La série ne prouve pas une cause mécanique. [2]'],
    ['Distinguer deux causes compatibles','Une erreur de conversion commune (par exemple un rayon effectif incorrect) et une perte d’adhérence dépendante du sol peuvent toutes deux raccourcir la distance. Maintenir masse, batterie, consigne, terrain intérieur et référence d’observation constantes et n’alterner que les conditions comparées. Vérifier également l’échelle de trajet sur un déplacement connu à faible vitesse. Si l’écart disparaît après correction d’un biais constant, cette observation renforce une hypothèse simple, sans établir qu’elle explique toutes les vitesses. [1, 2]'],
    ['Formuler une conclusion à la bonne échelle','Une mesure doit préciser l’instrument, la répétition et l’incertitude avant de servir à décider sur un critère. Rapporter la liste des résidus, leurs conditions et ce qui n’a pas été comparé. Les essais de trajectoire au sol prévus dans AU-01 demandent un protocole propre. Les données de cette leçon sont fictives et permettent d’éprouver des calculs et des hypothèses. [3]']
  ],
  diagram:['Série simulée sur deux surfaces',['Condition','Résidu moyen','Étendue'],[
    ['Sol A','−0,02 m','0,02 m'],
    ['Sol B','−0,10 m','0,02 m']
  ]],
  dossier:'Les six valeurs sont synthétiques ; le modèle prédit 1,00 m dans chaque cas. Traiter les séries séparément et rapporter la convention observé moins prédit.',
  activity:'En condition B, les déplacements simulés sont 0,90 m, 0,89 m et 0,91 m ; le modèle prédit 1,00 m. En condition A, l’étendue vaut 0,02 m. Calcule les résidus observé − prédit, puis leur moyenne. Explique pourquoi l’étendue seule ne distingue pas les conditions.',
  correction:'Résidus −0,10, −0,11 et −0,09 m ; moyenne −0,10 m. Étendue 0,02 m sur B comme sur A. L’étendue est identique, mais elle ne décrit pas à elle seule toute la dispersion. La moyenne des résidus est différente. Ne pas déduire une cause unique de cet écart.',
  quiz:['Deux séries ont la même étendue et des moyennes différentes. Que montrent-elles ?',['Une dispersion observée comparable et un écart de niveau dans ces relevés','La preuve que la cause est la même','L’absence d’écart'],0,'L’étendue compare la dispersion extrême des valeurs. La moyenne résume leur position. Les deux indicateurs ne répondent pas à la même question.'],
  quizSection:1,
  seminar:'Propose un test qui ferait évoluer ta conclusion si l’écart venait surtout de la référence de mesure plutôt que du sol.',
  seminarAnswer:'Comparer deux références indépendantes sur le même trajet et indépendamment de l’odométrie. Refaire sol A et B dans un ordre alterné et garder la configuration. Un écart dépendant de l’instrument affaiblit l’explication par le sol seul ; une différence persistante après cette correction invite à examiner le contact.',
  glossary:[['Étendue','Différence entre la plus grande et la plus petite valeur observée.'],['Biais','Écart systématique estimé par comparaison à une référence, dans un domaine donné.'],['Facteur confondant','Variable qui change avec la condition testée et peut expliquer une partie du résultat.']],
  sources:['odometry','uncertainty','verification'],
  lab:'mobile',
  practice:[
    ['Moyenne globale','Calcule la moyenne des deux moyennes si les séries ont le même effectif. Est-elle suffisante ?','(−0,02−0,10)/2=−0,06 m. Elle masque la différence entre surfaces et suppose ici des effectifs égaux.'],
    ['Protocole','Le sol B a été mesuré après décharge de la batterie. Peut-on attribuer le résidu supplémentaire au sol ?','L’état de charge a changé aussi. Reprendre les variables comparables et alterner les conditions avec charge documentée, ou faire deux séries indépendantes à états de charge contrôlés.']
  ],
  recall:['Pourquoi présenter les résidus par condition ?','Des écarts moyens de signes ou amplitudes différents peuvent être masqués par le regroupement. La condition délimite la portée du résultat.']
});

roboticsYearOneLesson('essais-banc-sol','Préparer les essais sur banc et au sol',{
  goal:'Associer une méthode à F04 et F06, appliquer le critère à une série fournie et documenter une interruption d’essai.',
  prerequisite:'Architecture, fraîcheur, différence entre commande, mouvement et mesure.',
  sections:[
    ['Le banc et le sol répondent à des questions distinctes','Une trace rejouée vérifie la décision dans une configuration connue. Un contrôle sur montage indépendant peut vérifier des signaux ou un mouvement limité. Une mesure au sol établit un événement mécanique dans des conditions documentées. Pour AU-01, le protocole de réception local précise les étapes préalables et les blocages : le diagnostic USB existant sert à l’acquisition et ne fournit pas de commande motrice opérationnelle. Reprendre le dossier directeur avant d’envisager un essai matériel. [1]'],
    ['Préparer un dossier d’essai','Fixe l’identifiant F04 ou F06, le critère, la configuration, les versions, les grandeurs, le nombre de répétitions et le protocole d’observation. Pour F04, une trace doit relier le défaut, la commande d’arrêt et la réponse à une mesure valide qui revient. Pour F06, le dossier demande dix essais supervisés sur la cible décrite, sans contact, avec distance finale ≥50 mm et vitesse réelle ≤0,20 m/s. Une preuve partielle demeure attribuée au lot qui l’a produite. [1, 2]'],
    ['Décider sur une série synthétique','Le jeu de données fictif contient les distances 62, 58, 60, 55, 59, 57, 61, 56, 54 et 47 mm. Il déclare l’absence de contact et une vitesse observée compatible avec le protocole. La marge de 50 mm est une borne par essai : le minimum 47 mm est inférieur de 3 mm à la cible. La moyenne serait d’environ 56,9 mm, mais ne change pas la décision du lot. Enregistrer l’écart et vérifier le détail de la configuration de l’essai concerné. Sans observation matérielle, ce calcul ne réceptionne pas le robot. [1, 2]'],
    ['Documenter une interruption','Un événement inattendu, une mesure absente ou une condition non respectée doit apparaître dans les résultats. Indiquer l’essai, la dernière observation sûre et la raison de l’interruption. Si la série exigée n’a pas été réalisée, le résultat reste incomplet. Une correction s’accompagne d’un protocole de reprise et d’un contrôle des autres exigences affectées. [1, 2]']
  ],
  diagram:['Éléments d’un dossier d’essai',['Exigence','Observation attendue','Portée'],[
    ['F04','Défaut injecté, ordre et absence de reprise','Fonction dans la configuration testée'],
    ['F06','Vitesse, distance finale, contact, dix répétitions','Arrêt observé pour les conditions retenues'],
    ['Interruption','Date, version, cause et mesures disponibles','Série à compléter ou à réviser']
  ]],
  dossier:'Le dossier autonome contient l’identifiant, les critères et les dix distances synthétiques. Les protocoles détaillés F01–F12 sont dans le hangar.',
  activity:'Dans cette série fictive, les distances valent 62, 58, 60, 55, 59, 57, 61, 56, 54 et 47 mm. La règle exige au moins 50 mm à chaque répétition. Combien d’essais satisfont le critère ? La série est-elle conforme à cette règle ?',
  correction:'Neuf distances sur dix atteignent la borne. La dixième vaut 47 mm, donc la série est en écart au critère pour toutes les répétitions. La moyenne ne transforme pas un essai en écart en essai conforme.',
  quiz:['Sur un lot exigé de dix essais, le huitième est interrompu et les sept premiers sont dans les limites. Comment déclarer le lot ?',['Conforme','Série incomplète, conserver les sept résultats et l’interruption','Supprimer l’essai interrompu du journal'],1,'La portée du résultat n’inclut que les observations réalisées. Le lot complet n’est pas évalué et l’interruption doit rester traçable.'],
  quizSection:3,
  seminar:'Rédige une fiche de revue qui distingue l’état d’un résultat F04 simulé et d’un F06 observé sur le robot.',
  seminarAnswer:'Pour F04, fixer version de boucle, scénario injecté, événements attendus et traces observées. Pour F06, réserver la décision à la configuration réellement mesurée, à la vitesse, à la cible et aux dix arrêts prévus. La simulation peut préparer le protocole mais ne peut pas alimenter le verdict physique.',
  glossary:[['Essai supervisé','Essai exécuté dans un cadre défini avec observation des conditions et événements.'],['Témoin','Condition ou version de référence utilisée pour comparer deux résultats.'],['Lot incomplet','Ensemble de mesures qui ne couvre pas toutes les répétitions ou conditions exigées.']],
  sources:['verification','systems'],
  practice:[
    ['À la limite','Les dix distances sont exactement 50 mm, sans contact. Quelle autre information est requise avant la décision ?','Le seuil de distance est atteint par les valeurs données. Vérifier vitesse réelle, conditions de cible, méthode, marges fixées et statut matériel de la série.'],
    ['Régression','Une correction de capteur améliore le seuil F06. Quel essai de décision faut-il rejouer ?','Rejouer notamment F04, car le traitement de validité ou les délais ont pu changer. Rapporter l’ancienne et la nouvelle trace.']
  ],
  recall:['Pourquoi une moyenne au-dessus de 50 mm ne suffit-elle pas pour F06 ?','Le critère AU-01 impose l’absence de contact et la distance minimale à chaque essai du lot.']
});

roboticsYearOneLesson('diagnostic-iteration','Analyser un écart et préparer une itération',{
  goal:'Distinguer deux causes possibles, choisir un test discriminant et définir une régression avant de corriger.',
  prerequisite:'Journaux horodatés, résidu signé et identifiants d’exigences.',
  sections:[
    ['Transformer le symptôme en question','Dans un cas synthétique, trois traces de modèle prédisent un arrêt à 60 mm, mais deux résultats observés valent 44 et 43 mm. La grandeur observée est la distance finale, avec une convention et une référence à fixer. Consigne les valeurs brutes, les versions, les conditions et le dernier changement. Évite de nommer une cause comme certaine avant une mesure distincte. Un écart identique peut venir d’une référence décalée, d’un ordre tardif ou d’une phase de freinage différente. [1]'],
    ['Formuler des prédictions distinctes','Hypothèse A : délai de décision plus grand. On attend alors un écart entre horodatage d’entrée et ordre d’arrêt, et un trajet avant ordre plus long. Hypothèse B : freinage différent. On attend alors un délai avant ordre comparable mais plus de trajet après ordre. Alignement des horloges et mesure de position de part et d’autre de l’événement sont indispensables. Les deux effets peuvent coexister, donc le test peut renforcer les deux. [1, 2]'],
    ['Comparer avant et après correction','Jeu synthétique : l’ordre arrive 80 ms après l’événement dans la version témoin et 130 ms dans la variante. À 0,20 m/s constants, 50 ms de délai supplémentaire correspondent à 10 mm de déplacement avant ordre. Si l’écart final est de 16 mm, le modèle n’attribue que 10 mm sous cette hypothèse simplifiée. Chercher un écart de phase après ordre, une vitesse différente ou une erreur de mesure. Ne pas transformer le calcul partiel en explication exhaustive. [2]'],
    ['Définir les tests à rejouer','Choisir une correction qui vise une cause précise, comparer deux versions avec une configuration identique, et conserver les résultats négatifs. Rejouer le test qui détectait l’écart et un test voisin qui aurait pu régresser : fraîcheur, absence de redémarrage, limites du calcul ou comparabilité des séries. La décision de clôture inclut le résultat, les limites et le dossier de référence versionné. [1, 2]']
  ],
  diagram:['Séparer deux causes possibles',['Hypothèse','Avant l’ordre','Après l’ordre'],[
    ['Délai de décision','Temps ou trajet augmente','Pas d’effet de freinage supposé'],
    ['Freinage différent','Temps et trajet comparables','Trajet après ordre augmente'],
    ['Échelle de mesure','Les distances paraissent décalées','Contrôler la référence indépendante']
  ]],
  dossier:'Cas simulé : 80 ms pour la référence, 130 ms pour la variante, vitesse supposée constante 0,20 m/s, écart final 16 mm.',
  activity:'Dans deux traces simulées à vitesse constante de 0,20 m/s, l’ordre arrive 80 ms après l’événement pour la référence et 130 ms pour la variante. L’écart final entre les deux traces est de 16 mm. Dans un modèle additif simple, quelle part correspond au délai supplémentaire et quelle part reste à expliquer ?',
  correction:'130−80=50 ms, soit 0,050 s. 0,20×0,050=0,010 m, 10 mm, parcourus avant l’ordre si la vitesse est identique. Un écart final de 16 mm laisse 6 mm à expliquer dans ce modèle additif. Vérifier aussi les conventions, les marges et la mesure du freinage.',
  quiz:['Quel relevé départage le mieux les hypothèses A et B ?',['Distance finale seule','Positions et horodatages synchronisés autour de l’ordre d’arrêt','Couleur du châssis'],1,'Observer avant et après l’ordre permet de dissocier délai de décision et comportement après commande.'],
  quizSection:1,
  seminar:'Propose un couple d’essais avant/après qui rende visible une amélioration du délai mais détecte une régression de la réaction à une lecture invalide.',
  seminarAnswer:'Rejouer le même enregistrement horodaté normal pour comparer les délais. Puis injecter le même défaut et comparer commande d’arrêt, état mémorisé et réaction au retour d’une mesure valide. Vérifier mêmes unités, paramètres et versions archivées. Confirmer ensuite la portée sur montage si la recette matérielle le permet.',
  glossary:[['Test discriminant','Test dont les résultats attendus diffèrent pour deux hypothèses.'],['Régression','Perte d’un comportement qui était vérifié dans un état antérieur.'],['Condition témoin','Configuration conservée pour établir une comparaison.']],
  sources:['verification','motion'],
  practice:[
    ['Durée restante','Avec le même écart de 50 ms à 0,16 m/s, calcule la distance correspondante.','0,16×0,050=0,008 m, soit 8 mm. L’effet du même délai en longueur dépend de la vitesse effectivement tenue.'],
    ['Nouvelle information','Les horloges des deux traces sont décalées. Quel contrôle effectuer avant la comparaison ?','Contrôler le repère temporel, la conversion des unités et un événement commun observable sur les deux canaux. Reprendre la section sur les tests discriminants avant de corriger la mécanique.']
  ],
  recall:['À quoi reconnaît-on un bon essai de diagnostic ?','Il permet de relier une observation distincte à chaque hypothèse et conserve les conditions de comparaison.']
});

roboticsYearOneLesson('portfolio-reception','Construire le portfolio de réception d’AU-01',{
  goal:'Relier trois exigences à des preuves de portée distincte, rédiger un verdict conditionnel et défendre les limites du dossier.',
  prerequisite:'Cycle de validation, lecture des journaux, configuration et référence d’une mesure.',
  sections:[
    ['De la pièce jointe à l’argument','Le portfolio doit permettre de retrouver l’exigence, l’état de la configuration, les valeurs brutes, la règle de décision et la conclusion. Une preuve est plus utile si elle est nommée, datée et reliée au résultat qu’elle établit. Un calcul de voie valide une hypothèse du modèle ; un relevé de simulation documente l’exécution du scénario ; un résultat matériel décrit la pièce ou le robot réellement observé. Ces trois supports peuvent se compléter sans avoir la même portée. [1, 2]'],
    ['Organiser une matrice F01–F12','La matrice relie un identifiant à une méthode, un critère, une version et une décision. F01 suit l’encombrement de l’assemblage, F04 la réaction à une donnée non récente, F10 les interfaces de fabrication, et F12 la reproductibilité du dossier. F11 demande une nomenclature chiffrée et datée, pas un essai motorisé. La matrice du hangar expose les validations documentaires et matérielles dans les catégories adaptées. [1, 2]'],
    ['Exemple pédagogique de décision','Exemple fictif pour l’exercice : dessin nominal F01 = 240 × 210 × 130 mm ; une simulation F04 détecte une donnée périmée et garde la sortie arrêtée ; nomenclature F11 à 195 € TTC hors livraison, outils et imprimante, dont 12 € de provisions. Le dessin couvre l’encombrement nominal, pas l’assemblage. La trace couvre la simulation du comportement. Les 5 € de différence sous le budget de 200 € dépendent des provisions ; le devis et les quantités sont à confirmer. Ce dossier n’inclut pas les preuves physiques F01/F04. [1, 2]'],
    ['Défendre et réviser','Organiser l’oral en besoin et seuil, trois preuves de type différent, lacune la plus importante et prochain essai discriminant. Si la réception complète ne peut pas être argumentée, nommer les critères établis et ceux qui restent ouverts. Une seconde copie doit expliquer ce que le retour ou la nouvelle mesure change et conserver la version initiale. Un verdict de projet est toujours rapporté à une configuration explicitée. [1, 2]']
  ],
  diagram:['Preuve et portée du verdict',['Type','Exemple','Limite'],[
    ['Document ou calcul','Dessin, budget daté, calcul indépendant','Modèle et périmètre annoncés'],
    ['Simulation','Trace identifiée et résultat attendu','Transitions pour le scénario joué'],
    ['Essai matériel','Relevé de la pièce ou du robot','Conditions et configuration effectivement testées']
  ]],
  dossier:'Les cotes, le budget et la trace de cette leçon sont fictifs. L’état réel d’AU-01 est suivi dans le hangar et son dossier directeur.',
  activity:'Associe les trois documents fictifs à F01, F04 et F11. Donne le verdict que chacun permet, puis la preuve encore nécessaire.',
  correction:'F01 : le dessin respecte la cible nominale, à compléter par mesure du montage. F04 : la simulation est compatible avec le scénario ; l’essai matériel reste ouvert. F11 : le total prévisionnel est à 5 € sous le plafond selon le périmètre retenu, à consolider par les postes et prix datés.',
  quiz:['Quel énoncé décrit correctement un essai dont on ne dispose que du journal simulé ?',['Essai physique conforme','Résultat de simulation enregistré pour la configuration définie','Réception complète'],1,'La trace simulée renseigne le modèle. Le résultat réel et l’état de réception disposent de leur propre preuve.'],
  quizSection:1,
  seminar:'Présente trois preuves d’AU-01 avec leur portée et une objection recevable. Explique quel résultat pourrait faire évoluer le verdict.',
  seminarAnswer:'Distinguer dessin/calcul, trace de simulation et observation matérielle, éventuellement absente. Relier chacun à un identifiant et expliquer une réserve de version, protocole ou incertitude. Formuler un résultat précis attendu pour faire avancer une exigence ouverte, pas un score global inventé.',
  glossary:[['Portfolio','Dossier argumenté reliant connaissances, travaux, preuves et évaluations.'],['Traçabilité','Capacité à relier un résultat à l’exigence, à la méthode et à la configuration.'],['Réception','Décision documentée portant sur les exigences définies et sur une configuration testée.']],
  sources:['systems','verification'],
  practice:[
    ['Budget','Sur une nomenclature fictive de 195 €, les provisions augmentent de 7 €. Quel effet sur F11 ?','195+7=202 € TTC, soit 2 € au-dessus du seuil dans le périmètre indiqué. Vérifie les postes, la date et les doublons avant de reclasser la décision.'],
    ['Seconde version','Une pièce change après la simulation F04. Quels résultats peut-on reprendre ?','Un calcul inchangé peut être conservé avec une justification. Identifier l’interface affectée par la modification, rejouer les essais concernés et rattacher chaque résultat à sa configuration.']
  ],
  recall:['Que faut-il fournir pour défendre une preuve dans le portfolio ?','L’exigence et son critère, la configuration et la méthode, les résultats bruts, la conclusion et sa limite.']
});
