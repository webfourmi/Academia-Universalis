registerA1CharterInstaller(()=>{
 const worked=id=>robotiqueA1WorkedCases[id][1];
 installEditorialChapters(allStudyCourses().find(course=>course.key==='robotique').lessons,{
  'architecture-interfaces':{
   quizContext:'Dans AU-01, F06 demande un arrêt sans contact et à au moins 50 mm d’une cible de référence, dans les conditions d’essai du cahier des charges.',
   sections:{
    'Partir du besoin':`Le robot mobile d’atelier doit détecter une cible fixe et s’arrêter à distance. Cette phrase laisse ouvertes la vitesse, la cible et la distance à observer. Dans le cahier des charges d’AU-01, F03 borne la vitesse commandée. F06 porte sur un arrêt sans contact, à au moins 50 mm d’une cible plane opaque fixe et à 0,20 m/s au plus, dans les conditions définies par le dossier. On peut enregistrer une commande conforme à F03 dans un scénario où l’arrêt de F06 reste à vérifier. [1, 2]`,
    'Distinguer trois flux':`Suis d’abord l’information. Le capteur transmet une mesure à la commande, qui transmet un ordre au pilote. Suis ensuite l’énergie. L’alimentation fournit de l’énergie au pilote, puis aux moteurs. Enfin, suis l’action mécanique. Le mouvement des moteurs est transmis aux roues et se traduit, selon le contact avec le sol, par un mouvement du châssis. Sur le schéma, les trois flèches permettent d’associer chaque observation à son rôle. [1]

${worked('architecture-interfaces')}`,
    'Définir un contrat d’interface':`Un contrat indique ce qui doit passer d’un composant à l’autre et dans quelles conditions. Par exemple, un capteur simulé produit 184 mm, avec un âge de 45 ms et un statut valide. Le destinataire doit savoir que la distance est en millimètres, quel instant sert au calcul de l’âge et comment interpréter une valeur absente. Une lecture conforme au format n’a pas encore été comparée à une distance de référence. Une ligne « arrêt » documente la décision enregistrée par le programme à cet instant. Pour connaître le temps réel d’arrêt, il faut une observation distincte. [1]`,
    'Relire le schéma par les preuves':`Pour vérifier la chaîne, associe à chaque interface une trace attendue. À l’entrée, regarde le statut et l’âge de la lecture. À la sortie de la commande, cherche l’ordre émis. Sur le châssis, relève le mouvement par une mesure indépendante. Si les deux premières observations concordent mais que le châssis continue à avancer, elles aident à localiser l’écart. Elles ne suffisent pas à identifier sa cause. Rattache chaque preuve au numéro d’exigence, à la version et aux conditions. [2]`
   },
   questions:[
    ['Le journal indique « consigne reçue », et la position finale égale la position initiale. Quelle conclusion directe est justifiée ?', ['La consigne est enregistrée et le déplacement net observé est nul.','Les roues n’ont jamais tourné.','Le châssis a parcouru exactement deux mètres.'],0,'Le journal atteste l’ordre et les deux positions permettent de calculer leur différence. Elles ne renseignent pas tout le trajet.','Distinguer trois flux'],
    ['Quel relevé appartient au flux d’énergie dans l’exemple pédagogique ?', ['L’âge de la distance.','L’énergie de 3 J fournie sur deux secondes.','La position finale du châssis.'],1,'Une énergie en joules renseigne l’alimentation. L’âge décrit la donnée et la position décrit le mouvement.','Distinguer trois flux'],
    ['Pourquoi transmettre l’âge de la mesure avec sa valeur ?', ['Pour convertir des millimètres en mètres.','Pour connaître le courant exact du moteur.','Pour permettre au destinataire de vérifier si le relevé reste exploitable.'],2,'Une lecture peut correspondre au format attendu et être trop ancienne pour la décision en cours.','Définir un contrat d’interface'],
    ['Quelle observation permet de vérifier davantage l’arrêt du châssis après l’ordre ?', ['Une trace indépendante du mouvement jusqu’à l’arrêt.','Une seconde copie du même ordre.','La date de création du schéma seule.'],0,'Une preuve de mouvement permet de comparer le comportement observé à l’ordre émis et aux limites de l’exigence.','Relire le schéma par les preuves']
   ]
  },
  'reperes-odometrie':{
   quizContext:'On utilise Δθ = (trajet droit − trajet gauche) ÷ voie, avec le cap positif en sens antihoraire.',
   sections:{
    'Fixer les conventions':`Décris la position du milieu de l’axe des roues et l’orientation du robot. Ces informations forment sa pose (x, y, θ). Dans son repère local, l’axe x pointe vers l’avant et y vers la gauche. Dans le repère du sol, θ indique l’angle de l’avant du robot depuis l’axe x fixe, positif dans le sens antihoraire. La voie b désigne la distance entre les lignes de contact des roues. Utilise des radians dans les relations entre longueur et angle. [1, 2]

${worked('reperes-odometrie')}`,
    'Des roues à un déplacement local':`Imagine un arc vers la gauche. La roue droite est à l’extérieur du virage et parcourt davantage de distance pour le même angle. La différence de rayon entre les deux arcs vaut la voie b. La différence de leurs longueurs est donc bΔθ. C’est pourquoi Δθ = (Δs_D − Δs_G)/b. Le trajet signé du centre s’obtient par la moyenne Δs = (Δs_D + Δs_G)/2.

Avec Δs_G = 0,04 m, Δs_D = 0,10 m et b = 0,20 m, on obtient un trajet du centre de 0,07 m et un angle de +0,30 rad. Pour un arc de courbure constante et Δθ non nul, son rayon signé vaut R = Δs/Δθ. Dans le repère local au départ, les deux composantes du déplacement sont R sin Δθ et R(1−cos Δθ). Le trajet le long de l’arc et les composantes entre les deux points sont des grandeurs différentes. [1, 2]`,
    'Composer deux déplacements':`Partons de la pose globale (1,00 m, 2,00 m, π/2). Les deux roues avancent de 0,10 m. Le déplacement local vaut (0,10 m, 0), mais l’avant du robot pointe vers l’axe y positif du sol. Le déplacement dans le repère du sol vaut donc (0, 0,10 m). L’arrivée de cette phase est (1,00 m, 2,10 m, π/2).

À la phase suivante, la roue gauche parcourt −0,09 m et la droite +0,09 m avec b = 0,18 m. Leur moyenne vaut zéro. La différence, 0,18 m, divisée par la voie donne +1 rad. La position reste (1,00 m, 2,10 m) et le nouveau cap vaut π/2 + 1 rad. La composition exige de garder le cap courant à chaque étape. [1]`,
    'Limiter la confiance dans la pose':`L’odométrie estime le déplacement à partir des lectures des roues. Un rayon effectif mal connu change la conversion entre rotation et trajet. Si une roue patine, sa rotation ne correspond plus au mouvement du châssis prévu par le modèle. De petits écarts successifs peuvent faire dériver la pose. Compare la prédiction à une mesure extérieure du sol et précise le repère, la précision de la référence et les conditions du contact. [1, 2]`
   },
   questions:[
    ['Le repère local positif est orienté vers l’avant et la gauche. Que désigne une coordonnée locale y positive ?', ['Un point à droite du robot.','Un point à gauche du robot.','Une distance forcément mesurée depuis le zéro du couloir.'],1,'L’axe y local a été défini vers la gauche à partir de l’origine du robot.','Fixer les conventions'],
    ['Deux roues parcourent 0,04 m et 0,10 m. Quelle est la longueur du trajet du centre dans le modèle à courbure constante ?', ['0,06 m','0,14 m','0,07 m'],2,'Le trajet du centre est la moyenne des deux trajets, soit (0,04 + 0,10) ÷ 2.','Des roues à un déplacement local'],
    ['Au cap π/2, le robot avance de 0,10 m en ligne droite. Quel déplacement observe-t-on dans le repère fixe ?', ['(0 m, +0,10 m)','(+0,10 m, 0 m)','(0 m, −0,10 m)'],0,'Le cap π/2 oriente l’axe avant du robot vers l’axe y positif du sol.','Composer deux déplacements'],
    ['Les roues ont tourné, mais un patinage est suspecté. Quelle observation permet de comparer l’odométrie au trajet réel ?', ['Une copie des compteurs utilisés dans le calcul.','Un relevé des positions du châssis dans le repère du sol.','Le numéro de la roue avant seulement.'],1,'Le repérage extérieur donne une observation distincte de la rotation des roues.','Limiter la confiance dans la pose']
   ]
  },
  'cycle-validation':{
   sections:{
    'Écrire une exigence testable':`« La pièce tient dans le logement » paraît concret, mais il manque la dimension et l’état de la pièce. Dans une maquette, écrivons « largeur au plus 140,0 mm après refroidissement, aux deux extrémités ». Le critère devient vérifiable. Dans AU-01, F10 associe les dimensions des pièces imprimables à l’accès aux fixations et à la coupure. Une cote du modèle CAO renseigne le premier aspect. Elle ne montre pas à elle seule qu’on peut accéder à un élément monté. [1, 2]`,
    'Décider avant de mesurer':`Le protocole fictif demande largeur affichée + marge ≤ 140,0 mm. Avec 139,7 mm et une marge de 0,2 mm, la borne vaut 139,9 mm. Elle satisfait cette règle. Avec 139,9 mm et la même marge, la borne atteint 140,1 mm. La conformité n’est pas établie selon cette règle, alors que certaines valeurs compatibles avec la mesure restent dans la plage. La marge provient de la justification métrologique du protocole et la règle est fixée avant de voir la mesure. [2, 3]`,
    'Choisir le type de preuve':`Demande d’abord quelle affirmation est à vérifier. Un plan vérifie une cote nominale. Une simulation permet de rejouer une décision selon des entrées contrôlées. Une observation du montage renseigne le châssis examiné, dans des conditions consignées. La vérification rassemble des preuves sur des exigences définies. La validation examine si le système remplit le besoin d’usage prévu. Elle peut demander d’autres conditions ou d’autres observations. [1, 2]

${worked('cycle-validation')}`,
    'Rejouer après modification':`Lorsqu’un écart est observé, conserve la mesure, la règle utilisée et la version de l’objet. Si tu modifies une fixation pour faciliter l’accès, répète l’observation pertinente dans des conditions comparables. Examine aussi si la modification a changé d’autres dimensions. Dans le compte rendu, garde les deux traces et indique ce que le nouveau résultat permet de conclure. [2]`
   },
   questions:[
    ['La limite est 140,0 mm, avec la règle « largeur affichée + marge ≤ limite ». La lecture vaut 139,7 mm et la marge 0,2 mm. Que décide le protocole ?', ['La borne vaut 139,9 mm et satisfait la règle.','La borne vaut 140,1 mm et dépasse la limite.','La mesure réelle vaut exactement 139,9 mm.'],0,'139,7 + 0,2 = 139,9. Ce nombre est utilisé dans la règle, distincte de la valeur réelle de la largeur.','Décider avant de mesurer'],
    ['Une borne majorée vaut 140,1 mm pour une limite de 140,0 mm. Que peut-on affirmer directement ?', ['La pièce dépasse certainement 140,0 mm.','La conformité n’est pas établie selon la règle annoncée.','La conformité est démontrée par la cote nominale.'],1,'La borne dépasse la limite. Le résultat ne permet pas de décider que toutes les valeurs compatibles avec la mesure sont hors limite.','Décider avant de mesurer'],
    ['Quel document examine directement une cote nominale avant fabrication ?', ['Une notification de la commande du robot.','Un journal d’essais sans dimension.','Le dessin coté de la pièce.'],2,'La cote nominale appartient à la définition de la pièce sur le dessin.','Choisir le type de preuve'],
    ['Une fixation est modifiée après un essai d’accès. Quelle trace permet une comparaison interprétable ?', ['Les deux configurations et les observations refaites dans des conditions comparables.','Seulement la nouvelle photo du dossier.','Un changement de limite décidé après avoir relu la mesure.'],0,'La comparaison doit permettre de retrouver la modification et les conditions des deux observations.','Rejouer après modification']
   ]
  },
  'mobile-differentiel':{
   quizContext:'vD désigne la vitesse signée de la roue droite et vG celle de la roue gauche. Le modèle suppose un roulement sans glissement.',
   sections:{
    'Pose et contrainte cinématique':`La pose (x, y, θ) situe le centre du robot et le sens de son avant. Si le châssis roule sans glisser de côté, son mouvement instantané de translation suit cet avant. La vitesse signée v peut être positive ou négative. Ses composantes dans le repère du sol sont x′ = v cos θ et y′ = v sin θ. Le cap, lui, change selon θ′ = ω, la vitesse angulaire en rad/s. Le robot peut orienter un déplacement en tournant d’abord. À cap fixé, il ne dispose d’aucune vitesse transversale indépendante. [1]`,
    'Intégration exacte et odométrie':`Si v et ω restent constants pendant une durée Δt, le cap final est θ₁ = θ₀ + ωΔt. Pour ω non nul, la position suit un arc de rayon signé v/ω. En intégrant les composantes de vitesse, on obtient Δx = (v/ω)(sin θ₁ − sin θ₀) et Δy = (v/ω)(cos θ₀ − cos θ₁). Pour ω nul, le cap reste θ₀ et le déplacement vaut (vΔt cos θ₀, vΔt sin θ₀). [1, 2]

Dans le cas simulé θ₀ = 0, v = 0,15 m/s, ω = 0,50 rad/s et Δt = 2 s, le cap augmente de 1 rad. Le rayon vaut 0,30 m. D’où Δx = 0,30 sin(1) ≈ 0,252 m et Δy = 0,30(1 − cos(1)) ≈ 0,138 m. Le centre parcourt 0,30 m le long de l’arc. Ce résultat n’est ni la seule composante x, ni la ligne droite entre départ et arrivée.`,
    'Géométrie':`La voie b sépare latéralement les lignes de contact des deux roues. Pour une roue de rayon effectif r, un angle de rotation de 1 rad déroule une longueur r dans le modèle sans glissement. Si la roue tourne à Ω rad/s, sa vitesse tangentielle vaut rΩ. On obtient ainsi deux vitesses signées vG et vD. Il faut donner les signes dans le même sens d’avance avant de les comparer. [1]`,
    'Modèle différentiel':`Le centre se trouve à égale distance des deux roues. Sa vitesse v est la moyenne (vD + vG)/2. Le taux de rotation dépend de l’écart entre les vitesses. Sur une même durée, la roue extérieure parcourt plus de distance lorsque le robot tourne. Diviser la différence vD − vG par la voie donne ω = (vD − vG)/b. Avec y vers la gauche, une roue droite plus rapide que la gauche donne ω positif et un virage à gauche dans le modèle. [1]`,
    'Trois cas':`Lorsque les vitesses sont égales, la translation garde le même cap. Lorsqu’elles sont opposées, la vitesse du centre est nulle et le châssis tourne sur place. Dans un cas comme vG = 0,10 m/s et vD = 0,20 m/s avec b = 0,20 m, on obtient v = 0,15 m/s et ω = 0,50 rad/s. Le rayon est alors 0,30 m. Pour utiliser un seul arc, il faut que les vitesses demeurent constantes pendant l’intervalle étudié, ou que la courbure reste constante lorsque l’on raisonne à partir de trajets.

${worked('mobile-differentiel')}`,
    'Mesure et limite':`Un encodeur fournit une indication sur la rotation d’une roue. L’odométrie convertit ces indications en mouvement estimé et les compose dans le temps. Pour comparer à l’expérience, relève une position et un cap dans le repère du sol. Une différence peut venir du contact, du rayon effectif, de la voie utilisée ou de la référence. Un seul écart ne permet pas de choisir sa cause. [2]`
   },
   questions:[
    ['Les vitesses des roues valent 0,10 et 0,20 m/s. Quelle est la vitesse du centre ?', ['0,30 m/s','0,15 m/s','0,10 m/s'],1,'La vitesse du centre est la moyenne des deux vitesses signées, soit 0,30 ÷ 2.','Modèle différentiel'],
    ['La roue droite va à 0,20 m/s, la gauche à 0,10 m/s. La voie vaut 0,20 m. Quelle est la vitesse angulaire ?', ['−0,50 rad/s','+0,10 rad/s','+0,50 rad/s'],2,'Diviser la différence signée 0,10 m/s par 0,20 m donne +0,50 rad/s.','Modèle différentiel'],
    ['À vitesse constante de 0,15 m/s, avec ω = 0, combien le centre parcourt-il en deux secondes ?', ['0,30 m en ligne droite.','0,15 m en ligne droite.','0,30 m sur un arc.'],0,'ω nul garde le cap. Le trajet vaut vΔt = 0,15 × 2 m.','Intégration exacte et odométrie'],
    ['Pour comparer une pose donnée par les encodeurs à la pose réelle, quelle donnée faut-il ?', ['La commande de marche seule.','Une position et un cap observés avec une référence extérieure.','Le rayon nominal des roues seul.'],1,'Une autre mesure de position et d’orientation permet de comparer l’estimation à ce qui a été observé.','Mesure et limite']
   ]
  },
  'capteurs-obstacles':{
   quizContext:'Dans ce modèle pédagogique, la permission d’avancer exige une mesure valide et récente.',
   sections:{
    'Inverser le budget de distance':`On peut traiter l’exercice à l’envers. Connaissant une distance disponible D après retrait d’une marge, on cherche les vitesses v≥0 qui satisfont vT + v²/(2a) ≤ D pour a>0. Après multiplication par 2a, l’inégalité devient v² + 2aTv ≤ 2aD. On complète le carré pour obtenir (v+aT)² ≤ (aT)²+2aD. Puisque v+aT est positif ou nul pour T≥0, la racine positive donne v≤−aT+√((aT)²+2aD). Cette borne dépend du modèle et des paramètres retenus. Elle n’est pas une vitesse validée sur un châssis. [2]`,
    'Mesure et validité':`Une distance publiée par le capteur se rapporte à une mesure particulière. Consigne le moment de la mesure et son statut. La portée et la qualité du relevé dépendent aussi du réglage, de la lumière et de la cible. Fixer un âge maximal évite de traiter une mesure ancienne comme une observation de la scène actuelle. Le chapitre étudie les décisions calculées à partir de telles indications. [1]

${worked('capteurs-obstacles')}`,
    'Latence et freinage':`Distingue le délai T avant le début du freinage de la phase de décélération. Pendant le délai, le modèle conserve la vitesse v. Le déplacement vaut vT. Pendant un freinage constant de norme a, la vitesse décroît linéairement de v à zéro en v/a. La vitesse moyenne vaut alors v/2, et la distance freinée vaut v²/(2a). Additionne les deux morceaux. [2]

Avec v = 0,20 m/s, T = 0,10 s et a = 0,50 m/s² dans un exemple fictif, le délai ajoute 0,020 m et le freinage 0,040 m. Le total est 0,060 m, avant toute marge. Les deux valeurs sont des prédictions de modèle, obtenues à partir des hypothèses affichées.`,
    'Marge et décision':`Pour décider sur une distance disponible, annonce ce que la marge réserve, par exemple pour l’indication et la distance géométrique entre le capteur et l’avant du châssis. Dans la logique de l’atelier, une mesure invalide ou trop ancienne conduit à une demande d’arrêt. Un capteur frontal renseigne seulement les conditions de mesure pour lesquelles il reçoit un signal exploitable. [1]`,
    'Essai progressif':`En simulation, rejoue une mesure valide, une mesure expirée et une mesure hors domaine avec les mêmes conventions. Compare le moment d’émission de la demande d’arrêt dans chaque journal. Classe ensuite le résultat comme preuve sur la commande simulée. La réception au sol du projet exige ses propres mesures indépendantes dans les conditions définies par le dossier AU-01.`
   },
   questions:[
    ['Dans le modèle, v = 0,20 m/s et T = 0,10 s. Quelle distance est parcourue pendant le délai avant freinage ?', ['0,20 m','0,002 m','0,020 m'],2,'La distance pendant cette phase vaut vT, soit 0,20 × 0,10 m.','Latence et freinage'],
    ['Avec v = 0,20 m/s et a = 0,50 m/s² constantes dans le calcul, quelle distance correspond à la phase de freinage seule ?', ['0,040 m','0,020 m','0,060 m'],0,'Le terme de freinage vaut 0,20² ÷ (2 × 0,50) = 0,040 m.','Latence et freinage'],
    ['La dernière mesure exploitable date de 100 ms. À 180 ms, son âge maximal admis est de 50 ms. Que conclure dans le modèle ?', ['Elle a 50 ms et reste recevable.','Elle a 80 ms et est périmée.','Elle a 30 ms et est recevable.'],1,'L’âge vaut 180 − 100 = 80 ms. Le contrat n’admet que les lectures d’âge inférieur ou égal à 50 ms.','Mesure et validité'],
    ['Un journal simulé montre une demande d’arrêt sur lecture expirée. Quelle affirmation peut-il soutenir ?', ['La distance finale réelle a été mesurée.','Le modèle a confirmé la couverture de tous les angles par le capteur.','Le programme simulé a produit la commande attendue dans ce scénario.'],2,'Le journal contient la décision calculée. Les performances physiques demandent des observations au sol.','Essai progressif']
   ]
  },
  'etalonnage-transformations':{
   quizContext:'Les points de référence de 100 et 300 mm ont servi à ajuster la droite utilisée dans l’exemple.',
   sections:{
    'Séparer indication et référence':`Un capteur indique 108 mm alors qu’une référence situe la cible à 100 mm. Garde ces deux nombres et leurs rôles distincts. L’indication est produite par le capteur. La référence vient d’une mesure indépendante avec sa propre incertitude. Refaire la comparaison à une seconde distance permet d’ajuster une droite. Deux points imposent sa pente et son ordonnée à l’origine, mais demandent un contrôle avec d’autres points qui n’ont pas servi à l’ajustement. [1, 2]`,
    'Inverser le modèle affine':`À 100 et 300 mm de référence, un instrument simulé indique 108 et 312 mm. Dans y = a x + b, y est l’indication et x la distance de référence. Divise la différence d’indication 204 mm par la différence de référence 200 mm. La pente a vaut 1,02 sans dimension. Pour x = 100 mm, le premier point donne b = 108 − 1,02 × 100 = 6 mm.

Pour estimer la distance à partir d’une indication valide de 210 mm, retire 6 mm puis divise par 1,02. On obtient 200 mm. Le point indépendant à 250 mm, dont l’indication est 262 mm, donne une estimation de (262 − 6)/1,02 ≈ 250,98 mm. En prenant estimation moins référence, le résidu vaut environ +0,98 mm. Un seul résidu ne caractérise pas tout le domaine de mesure. [1]

${worked('etalonnage-transformations')}`,
    'Projeter dans le repère du châssis':`L’estimation est d’abord une distance le long de l’axe du capteur dans un modèle simplifié. Si le capteur est orienté d’un angle α, sa distance corrigée x contribue aux composantes x cos α et x sin α. Puis on ajoute la position du capteur p = (pₓ, pᵧ) dans le châssis. Par exemple, avec p = (30, −20) mm, x = 200 mm et α = π/2, les composantes relatives au capteur valent (0, 200) mm. Le point estimé dans le châssis est donc (30, 180) mm. La projection suppose une cible représentable sur un seul rayon et un montage repéré. [2, 3]`,
    'Écarter les lectures non exploitables':`Applique la formule uniquement à une indication admise par le contrat. Une mesure hors domaine ou sans statut exploitable doit conserver son motif. Essaie la même méthode avec plusieurs distances et conditions, en comparant avec une référence indépendante. Dans le tableau de résultats, sépare les valeurs utilisées pour l’ajustement, les contrôles réservés et les observations écartées. Cette séparation permet de repérer une correction efficace seulement dans sa situation d’origine. [1, 2]`
   },
   questions:[
    ['Entre 100 et 300 mm de référence, les indications passent de 108 à 312 mm. Quelle est la pente a du modèle y = ax + b ?', ['1,02','0,98','6 mm'],0,'La pente est (312 − 108) ÷ (300 − 100) = 1,02, sans dimension puisque les deux écarts sont en mm.','Inverser le modèle affine'],
    ['Pour y = 210 mm et le modèle y = 1,02x + 6 mm, quelle distance x estime-t-on ?', ['216 mm','200 mm','204 mm'],1,'Après avoir retiré 6 mm, on divise les 204 mm restants par 1,02.','Inverser le modèle affine'],
    ['Le capteur est en (30, −20) mm, son axe est à π/2 et la distance corrigée vaut 200 mm. Quelle position donne le modèle ?', ['(230, −20) mm','(0, 200) mm','(30, 180) mm'],2,'On ajoute (0, 200) mm, le déplacement à partir du capteur, à sa position dans le châssis.','Projeter dans le repère du châssis'],
    ['Une indication est signalée hors domaine. Quelle information conserver dans le rapport ?', ['La valeur brute si elle existe, son statut et le fait qu’elle est écartée.','La distance corrigée traitée comme une mesure valide.','Un zéro qui la remplace systématiquement.'],0,'Une indication invalide porte une information sur la collecte, mais n’entre pas dans le calcul comme distance exploitable.','Écarter les lectures non exploitables']
   ]
  }
 });
});
