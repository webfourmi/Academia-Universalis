registerA1Inquiry({robotique:{
 'architecture-interfaces':[
 'Un afficheur peut-il signaler « trajet terminé » alors que le mobile n’a pas bougé ?',
 'Prédis ce que permettent de conclure séparément trois traces fictives : une commande, une consommation et une position.',
 'Sur un chariot virtuel, la commande « avancer » est consignée à t=0 s, le journal électrique indique que le modèle a consommé 2 J sur une seconde et le relevé extérieur donne la même position à t=0 s et t=1 s. Relie demande, énergie et observation, puis identifie ce que chaque trace démontre.',
 'Un ordre est un flux d’information ; il ne prouve ni le transfert d’énergie ni le déplacement. Une interface vérifiable indique quantité, unité, sens et statut. Ici le relevé extérieur ne montre aucun déplacement net entre les deux instants ; il ne dit pas ce qui s’est passé entre eux.',
 'Un musée affiche « volet ouvert » dès qu’il envoie une commande. Quelle mesure distincte permettrait de vérifier cette phrase, sans modifier l’appareil ?',
 'Un relevé indépendant de la position réelle du volet au moment annoncé. Le journal de commande sert à dater une demande, pas à certifier une ouverture.',
 'Une mesure sans unité mais avec un identifiant valide suffit-elle pour interpréter une interface ?',
 'Non. L’identifiant indique une origine ; l’unité et les conditions du relevé donnent un sens à la valeur.',
  "Sur un chariot virtuel, le logiciel consigne « avancer » à t = 0 s, le journal du modèle enregistre 2 J consommés entre t = 0 et t = 1 s, et le relevé extérieur indique x = 14 cm aux deux instants. Classe chaque trace (commande, énergie ou position) et précise ce que ces deux points de position permettent de conclure."],
 'reperes-odometrie':[
 'Une position peut-elle changer dans un tableau sans que le mobile ait changé de place ?',
 'Prévois ce que change le choix de l’origine. Distingue la valeur lue et le lieu dans la pièce.',
 'Sur un plan fictif à un axe, un point est à 8 cm du zéro du sol ; le zéro d’une règle rapportée est au point 6 cm, avec axes parallèles orientés dans le même sens.',
 'Le point fixe a pour coordonnées 8 et 2 cm. La soustraction porte sur un déplacement d’origine dans les mêmes unités. Un changement d’orientation demanderait aussi de traiter les projections ; on ne le corrige pas par un simple décalage arbitraire.',
 'Une règle de table commence au bord droit et croît vers la gauche. Comment savoir si deux relevés de position désignent le même objet ?',
 'Indiquer les deux origines et les sens positifs, transformer les relevés dans le même repère puis comparer. Pour des axes opposés, la variation de coordonnée change de signe.',
 'Pourquoi une trace d’odométrie ne suffit-elle pas à prouver une position réelle ?',
 'C’est une estimation déduite des observations et du modèle. Glissement et conventions de repère peuvent créer un écart.',
  "Sur un plan fictif à un axe, un point fixe est à 8 cm du zéro du sol. Le zéro d’une seconde règle est à l’abscisse +6 cm dans le repère du sol. Les deux axes ont la même unité et le même sens. Calcule l’abscisse du point sur chaque règle et précise si le point s’est déplacé."],
 'cycle-validation':[
 'Un appareil dont le calcul est juste peut-il tout de même rater son usage prévu ?',
 'Sépare la preuve que l’objet satisfait sa fiche et la preuve qu’il répond au besoin de la personne.',
 'Sur un cas fictif de chariot de bibliothèque, compare une exigence de largeur nominale à une mission de circulation entre deux rayons. La fiche de fabrication est correcte ; aucun trajet n’a été observé.',
 'Une revue de cotes peut vérifier une exigence dimensionnelle. Elle ne valide pas à elle seule le trajet en conditions d’usage. Statut et méthode de preuve doivent rester attachés au même identifiant et au même périmètre.',
 'Une lampe de lecture satisfait les dimensions annoncées mais crée des reflets pour certaines personnes. Où placer ce constat dans un dossier de réception ?',
 'Garder l’exigence dimensionnelle vérifiée, documenter l’écart d’usage et définir une validation de lisibilité dans des conditions précisées. Ne pas annuler une preuve acquise ni étendre sa portée.',
 'Pourquoi un test et son seuil doivent-ils être reliés à une exigence écrite ?',
 'Sans condition de réussite précise, un résultat réussi après coup ne démontre pas ce que l’on devait vérifier.',
  "Cas fictif : la fiche exige un chariot de bibliothèque de 32 cm de large au plus et le dessin indique 31 cm. Le besoin est de faire circuler un chariot chargé entre les rayons sans toucher les étagères. Aucun trajet n’a été observé. Classe ce qu’établit la revue du dessin et ce que laisse ouvert l’énoncé du besoin."],
 'mobile-differentiel':[
 'Deux roues qui parcourent la même distance suffisent-elles à prouver un trajet droit ?',
 'Distingue ce que prédit un dessin idéal de ce qu’on peut observer vraiment.',
 'Dans une simulation de jouet roulant, compare deux roues de même taille qui avancent chacune de 5 cm, puis des roues qui avancent de 3 et 5 cm. Supposer sol plan et absence de glissement.',
 'Dans le modèle idéal, les deux avances égales donnent une translation droite ; des avances différentes changent l’orientation. Sur un vrai sol, la rotation des roues n’est pas à elle seule une preuve des déplacements au sol.',
 'Un plan de démonstration montre que le mobile vire malgré deux distances de roues estimées égales. Quelle donnée supplémentaire permet de discuter le modèle plutôt que de changer un réglage au hasard ?',
 'Un relevé de trajectoire dans le repère du sol, mis en regard des estimations des deux roues et de leurs incertitudes. Un écart peut provenir de la mesure des roues, du sol ou des hypothèses mécaniques.',
 'À quoi sert de mentionner l’absence de glissement dans un calcul d’odométrie ?',
 'C’est l’hypothèse qui relie une rotation observée à un déplacement le long du sol.',
  "Dans une simulation de chariot d’exposition, les deux roues ont la même taille et sont distantes de 20 cm. Le sol est plan et l’on suppose que les roues roulent sans glisser, avec chacune une vitesse constante dans chaque cas. Compare deux cas : roue gauche et droite avancent chacune de 5 cm ; puis gauche 3 cm et droite 5 cm. Décris ce qu’on peut déduire dans ce modèle, puis l’observation supplémentaire utile sur un vrai sol."],
 'capteurs-obstacles':[
 'Si un capteur ne renvoie pas de mesure, peut-on conclure qu’il n’y a rien devant lui ?',
 'Classe une distance explicite et un message « donnée absente » avant de décider ce qu’ils signifient.',
 'Lis une trace fictive de trois relevés pour un chariot de musée : 45 cm valide, non disponible, 41 cm valide. N’attribue pas une valeur au message absent.',
 'Une absence de relevé n’est ni une mesure nulle ni une preuve que l’espace est libre. L’interface de donnée sépare la valeur, sa date et son statut. Deux cases « vide » et « hors domaine » peuvent appeler des explications différentes.',
 'Un télémètre de salle d’exposition affiche 0 pour un objet tout proche et rien quand il n’a pas de retour. Comment préserver la différence dans un export ?',
 'Stocker le statut séparément de la valeur. Déclarer explicitement si 0 est valide selon le contrat et ne jamais remplacer silencieusement les échecs par 0.',
 'Que doit préciser un rapport si un capteur a cessé de fournir une valeur au milieu d’un essai ?',
 'Le moment, le statut et les conditions d’observation ; laisser la distance inconnue jusqu’à une observation pertinente.',
  "Un chariot virtuel en salle lit trois relevés successifs : à t = 0 ms, 45 cm (valide) ; à t = 100 ms, « non disponible » ; à t = 200 ms, 41 cm (valide). Le message « non disponible » ne fournit aucun nombre ni raison. Distingue la valeur lue, sa date et son statut avant de décrire ce que l’on sait de l’espace devant le chariot à 100 ms."],
 'etalonnage-transformations':[
 'Un appareil juste à un point de référence l’est-il forcément sur toute sa plage ?',
 'Choisis des points qui sépareraient un décalage constant et une erreur d’échelle.',
 'Compare deux tables fictives : pour les références 10 et 20 cm, A donne 11 et 21 cm ; B donne 11 et 22 cm. Regarde si l’écart reste constant.',
 'A est compatible avec un décalage de +1 cm ; B avec un facteur 1,1 dans ces deux points. Un seul point à 10 cm ne distingue pas ces modèles. Un point nouveau est utile pour juger la transformation ajustée.',
 'Une règle virtuelle affiche le bon zéro mais un écart croissant avec la position. Quel contrôle permet de distinguer échelle et défaut plus complexe ?',
 'Comparer plusieurs positions réparties dans la plage, ajuster une relation simple, puis vérifier un point mis de côté. Une proportion stable est compatible avec un facteur d’échelle ; des résidus structurés invitent à examiner le modèle.',
 'Pourquoi réserve-t-on un point qui ne sert pas au réglage d’un modèle simple ?',
 'Le modèle peut être construit pour coïncider exactement avec les points d’ajustement. Un point distinct vérifie sa capacité à prévoir.',
  "Deux tables fictives, dans la même unité : pour les références 10 cm et 20 cm, l’instrument A indique 11 cm et 21 cm ; l’instrument B indique 11 cm et 22 cm. Compare un simple décalage et un facteur multiplicatif. Les tables ne contiennent aucun autre point ; précise ce qui pourrait départager des modèles qui coïncident à 10 cm."],
 'actionneurs-integration':[
 'Un mouvement commandé et un mouvement observé portent-ils toujours la même unité ?',
 'Distingue ce que signifie une consigne en pourcentage et ce qu’un relevé de position permet d’observer.',
 'Sur une trace virtuelle de chariot de démonstration, compare « commande 50 % » et « déplacement 12 cm ». Dessine ce que devrait documenter leur relation.',
 'La commande est une entrée du modèle, pas la moitié garantie d’une vitesse maximale. La réponse dépend des conditions et de la calibration du modèle, par exemple selon la charge. Lier consigne et observation avec unité, date et conditions ; ne pas valider une grandeur physique sur le seul journal.',
 'Deux configs virtuelles reçoivent la même consigne et n’ont pas la même position finale. Comment isoler une cause sans changer les deux configs à la fois ?',
 'Comparer les traces datées et reprendre un cas contrôlé qui varie un seul paramètre. Vérifier les unités et repères avant d’attribuer l’écart à une action particulière.',
 'Pourquoi deux colonnes « 50 » dans un journal ne prouvent-elles pas un accord ?',
 'Les unités, repères et grandeurs peuvent être différents. Une comparaison exige une convention et des limites communes.',
  "Une trace simulée donne « commande 50 % » au début d’un cycle puis « déplacement observé 12 cm » sur ce cycle. La charge et la durée du cycle ne sont pas indiquées. Identifie la grandeur représentée par chaque nombre et ce qu’il faudrait noter pour tester un lien entre commande et mouvement."],
 'automate-latence':[
 'Pourquoi deux notifications affichées dans la bonne succession ne prouvent-elles pas que le délai est court ?',
 'Choisis les deux instants dont tu as besoin pour mesurer un retard dans un simulateur.',
 'Une maquette numérique reçoit un clic à 130 ms et affiche sa confirmation à 210 ms. L’affichage suivant est à 500 ms. Compare ordre, délai et fréquence d’affichage.',
 'La première confirmation arrive après 80 ms. L’ordre ne dit pas la durée, et deux temps de sortie ne mesurent pas la réponse à une entrée si on ne les associe pas à la même occurrence. Les horloges doivent être comparables.',
 'Deux journaux de tablettes fictives ont chacun leur zéro temporel. Peut-on les soustraire pour annoncer un temps de réponse ?',
 'Non sans synchronisation ou repère commun. Associer entrée et sortie dans une même trace ou documenter le décalage des horloges avant de calculer.',
 'Que distingue un délai maximum observé d’une garantie de délai maximum ?',
 'Le premier ne vaut que pour les essais observés ; la seconde exige une preuve sur les situations couvertes par ses conditions.',
  "Sur une seule horloge du simulateur, le clic A est consigné à 130 ms ; sa confirmation est affichée à 210 ms ; un affichage ultérieur survient à 500 ms, sans clic associé dans le dossier. Calcule le délai du clic A, puis distingue le délai et l’intervalle entre les deux sorties."],
 'modeles-essais':[
 'Un modèle qui retombe bien sur les points mesurés est-il déjà validé ?',
 'Dis ce qui manque si chaque point du tableau a servi à choisir ses paramètres.',
 'Une courbe virtuelle ajuste trois relevés connus. Ajoute un quatrième relevé fictif, fixé avant de regarder la prédiction, et compare indépendamment le résultat avec la tolérance annoncée.',
 'Les trois points renseignent le réglage. Le point indépendant vérifie une prévision sous des conditions déclarées. Si l’écart dépasse la tolérance, réexaminer hypothèses et mesure au lieu de choisir une nouvelle tolérance après coup.',
 'Deux modèles expliquent tous les relevés actuels d’une expérience pédagogique. Comment choisir une prochaine situation plutôt que simplement refaire ce relevé ?',
 'Chercher un cas sûr où leurs prédictions sont sensiblement différentes par rapport à l’incertitude attendue. Définir les critères avant l’essai et ne pas les réviser pour sauver une hypothèse.',
 'Pourquoi une série de répétitions à l’identique n’étend-elle pas automatiquement le domaine du modèle ?',
 'Elle renseigne la variabilité locale mais ne teste pas d’autres conditions ou hypothèses.',
  "Une courbe a été ajustée sur trois relevés (1 s, 2 s, 3 s) qui ont tous servi à choisir ses paramètres. Un contrôle fictif réservé à l’avance à 4 s donne une distance observée de 9,5 cm ; le modèle prévoit 10 cm. La tolérance fixée avant de voir ce point est un écart absolu de 0,4 cm au plus. Sépare les trois relevés de réglage et le contrôle indépendant."],
 'essais-banc-sol':[
 'Un résultat obtenu sans déplacer l’objet prouve-t-il qu’il passera le test d’usage ?',
 'Repère ce qui est contrôlé sur un banc et ce que seule une observation différente pourrait établir.',
 'Pour une maquette papier de porte coulissante, compare un journal qui simule l’ordre et une observation fictive d’ouverture dans une scène d’usage. Classe les deux preuves.',
 'Le scénario de bureau vérifie une décision ou un calcul sous hypothèses. L’observation d’usage doit préciser le mouvement réel, les conditions et le critère annoncé. Les deux tests se complètent mais ne sont pas interchangeables.',
 'Un portillon d’exposition se comporte correctement dans une simulation. Quelles données manqueront pour écrire « dispositif observé en service » ?',
 'Il faut des relevés datés associés à une configuration réelle, à des conditions d’usage et à un critère, pas uniquement une trace simulée. Ne pas transformer l’analyse en preuve observée.',
 'Que doit indiquer la conclusion d’un essai réalisé seulement en simulation ?',
 'Que la réussite est celle du modèle dans les conditions simulées, avec les limites de portée.',
  "Deux preuves fictives pour une porte de maquette : un journal de bureau enregistre un ordre « ouvrir » puis un statut logiciel « ouvert » ; dans une scène d’usage distincte, un relevé virtuel mesure un passage libre de 7 cm, pour un critère d’au moins 8 cm. Le journal de bureau ne mesure aucun déplacement. Classe les preuves selon ce qu’elles testent."],
 'diagnostic-iteration':[
 'Si deux détails ont changé avant un essai meilleur, sait-on lequel en est la cause ?',
 'Propose un ordre d’essais qui permet de discuter les effets séparément.',
 'Compare deux journaux fictifs : le premier change à la fois les unités du fichier et le dessin de l’interface ; le second teste les deux changements séparément avant de les associer.',
 'Comparer un état de référence, un changement unique, puis l’autre rend l’interprétation plus solide. Garder trace du protocole et vérifier les interactions si modifier les deux n’est pas équivalent à additionner leurs effets.',
 'Un tableau de bord devient plus lisible après changement de taille de police et de contraste. Comment expliquer laquelle des deux modifications aide sans attribuer tout le gain à la dernière ?',
 'Garder conditions et tâches comparables, modifier un facteur à la fois, puis d’éventuelles combinaisons. Prévoir des cas où les observations restent ambiguës ; ne pas confondre préférence et mesure de performance.',
 'Qu’est-ce qu’une itération bien documentée permet de retrouver après coup ?',
 'L’état de référence, le changement exact, sa justification, les mesures comparables et la décision sur la suite.',
  "Le journal A passe de 7 erreurs à 3 en modifiant à la fois l’unité du fichier et le dessin de l’interface. Le journal B reprend un même jeu d’entrée, note un état de référence, puis prévoit un essai pour chaque modification isolée et un essai combiné. Aucun résultat isolé n’est fourni dans la question : propose un ordre qui permette de comparer les effets."],
 'portfolio-reception':[
 'Un dossier rempli de captures d’écran prouve-t-il que toutes les exigences sont satisfaites ?',
 'Prends une exigence et demande ce que l’image démontre sans explication supplémentaire.',
 'Dans un dossier fictif de bibliothèque, relie chaque exigence à une méthode, un résultat daté, une condition et un verdict. Laisse ouvert le cas pour lequel seule une illustration est présente.',
 'Une preuve se rapporte à une exigence précise. Un schéma peut suffire à vérifier une cote, une trace simulée à illustrer une logique ; ni l’un ni l’autre n’établit une réception d’usage à lui seul. Le portefeuille doit conserver les cas non vérifiés.',
 'Un rapport déclare un outil accessible après un test sur un écran. Quelles lignes modifier pour que la conclusion corresponde à ce qui a réellement été observé ?',
 'Nommer le test et la configuration, limiter la conclusion à ce parcours et noter les cas non testés (clavier, petits écrans ou autres situations selon le critère). Associer ces limites à la preuve plutôt que de généraliser.',
 'Pourquoi « non vérifié » est-il parfois le seul verdict défendable malgré beaucoup de documents ?',
 'Le volume de documents ne démontre pas une exigence si aucun ne couvre son critère et ses conditions.',
  "Dossier fictif : F01 « largeur maximale 35 cm » est associé à un dessin coté 33 cm ; F02 « passage chargé entre les rayons » n’a qu’une vue d’artiste sans mesure ni trace d’usage. Pour chaque pièce, donne l’exigence, la méthode, la condition ou limite du résultat et le verdict que tu peux réellement écrire."]
}});

registerA1CharterInstaller(()=>{
 const quizTargets={'mobile-differentiel':4,'capteurs-obstacles':3,'actionneurs-integration':2,
  'architecture-interfaces':3,'reperes-odometrie':1,'cycle-validation':1,
  'etalonnage-transformations':0,'automate-latence':1,'modeles-essais':1,
  'essais-banc-sol':3,'diagnostic-iteration':1,'portfolio-reception':2};
 for(const [id,index] of Object.entries(quizTargets)){
  const lesson=locateLesson('robotique',id)?.lesson;
  if(!lesson?.sections[index])throw Error('Renvoi manquant Robotique : '+id);
  lesson.assessmentGuide.quiz=index;
  if(id==='mobile-differentiel')lesson.learningSummary='Dans le modèle de roulement, la moyenne des vitesses des roues gouverne l’avancée et leur différence la rotation. Une pose issue des roues est une estimation, à comparer à une observation extérieure.';
  if(id==='capteurs-obstacles')lesson.learningSummary='Une mesure se lit avec son statut et son âge. La décision et le mouvement observé ne sont pas la même preuve ; un modèle sur papier ne qualifie pas le comportement du prototype.';
 }
});
registerA1CharterCases({robotique:{
 'architecture-interfaces':[
  'NASA, Systems Engineering Handbook, annexe D, révision 2, consulté le 4 décembre 2026',
  'Verification Requirements Matrix','https://www.nasa.gov/reference/system-engineering-handbook-appendix/',
  'L’annexe relie l’identifiant d’une exigence à la manière de la vérifier. Applique ce principe à deux sorties de notre exemple fictif : journaliser la décision renseigne la commande ; une observation indépendante renseigne le mouvement. Une case pour « journal » ne peut pas servir de preuve pour les deux.',
  'La méthode est réelle ; elle ne qualifie pas le prototype pédagogique et n’atteste aucun essai effectué. Analyse reformulée, lien seul.'
 ],
 'cycle-validation':[
  'NASA, Systems Engineering Handbook, section 5.3, consulté le 4 décembre 2026',
  'Product Verification','https://www.nasa.gov/reference/5-3-product-verification/',
  'Le manuel distingue inspection, analyse, démonstration et essai. Dans notre exemple fictif, la lecture d’un schéma constate la présence d’un connecteur ; un calcul évalue si une largeur nominale est compatible avec un gabarit ; une mesure documentée renseigne la largeur d’une pièce réelle. Identifie à laquelle de ces trois conclusions chaque trace donne droit.',
  'Les méthodes ne sont interchangeables que si le critère le permet. Elles ne constituent pas ici une réception physique. Analyse reformulée, lien seul.'
 ],
 'portfolio-reception':[
  'NASA, Systems Engineering Handbook, annexes D et E, consulté le 4 décembre 2026',
  'Matrices de vérification et de validation','https://www.nasa.gov/reference/system-engineering-handbook-appendix/',
  'Une preuve doit pouvoir être retrouvée à partir de la ligne qui l’invoque. Pour un portfolio pédagogique fictif, compare deux lignes : « fonctionnement démontré » avec seulement un calcul, et « calcul vérifié dans ce scénario » avec le fichier d’entrée, la version et le résultat. La seconde permet de reproduire un périmètre défini ; la première prétend démontrer davantage.',
  'L’absence de mesure dans un dossier signifie que l’essai n’est pas documenté, non que le dispositif a réussi ou échoué. Analyse reformulée, lien seul.'
 ]
}});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "robotique": {
    "reperes-odometrie": [
      "Comparer deux positions dans le même repère",
      "Chariot virtuel de médiathèque sur une ligne droite. Le point fixe O est à 0,30 m sur la règle de la pièce ; la règle du chariot commence en O et croît dans le sens opposé. Une étiquette fixe est repérée à +0,12 m sur cette seconde règle.",
      "Partir de O sur la règle de la pièce et reculer de 0,12 m : l’étiquette se trouve à 0,18 m dans le repère de la pièce. Écrire 0,30 + 0,12 donnerait 0,42 m : ce calcul oublierait l’opposition des axes. Ce changement de repère donne la position dans le dessin. Une position estimée depuis des rotations de roues n’est pas à elle seule une mesure externe, par exemple si une roue glisse.",
      "Lynch et Park, Modern Robotics §13.4, Northwestern University",
      "https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/"
    ],
    "portfolio-reception": [
      "Trois traces, trois conclusions de portée différente",
      "Projet fictif : un afficheur de médiathèque devrait actualiser son texte en moins de 2 s. Un calcul sur un modèle prévoit 1,2 s. Cinq scénarios de simulation donnent entre 1,1 et 1,5 s. Aucun essai physique n’est joint.",
      "Le calcul soutient une prédiction sous hypothèses. Les cinq scénarios satisfont le seuil simulé, dans la configuration et avec les entrées choisies. En revanche, la ligne « Latence mesurée en service » doit rester non évaluée. On peut transmettre distinctement les hypothèses, les versions et résultats simulés, et l’absence de mesure. Ce classement ne retire pas les preuves déjà obtenues ; il empêche seulement de les présenter comme un essai du dispositif réel.",
      "NIST, traçabilité et conditions des mesures",
      "https://www.nist.gov/publications/traceability-considerations-characterization-and-use-measuring-systems"
    ]
  }
});

// Approfondissement : les exemples complètent les passages sans déplacer leurs annotations.
const robotiqueA1WorkedCases={
 "mobile-differentiel": [
  "Trois cas",
  "Exemple guidé. Un chariot virtuel a une voie (distance entre roues) de 25 cm. À vitesses constantes sur le même intervalle, deux avances de 6 cm donnent 6 cm en ligne droite, car leur différence est nulle. Des distances totales égales sans cette hypothèse ne reconstituent pas tout le trajet. Avec 4 cm à gauche et 9 cm à droite, la roue droite parcourt davantage, le chariot tourne vers la gauche, et la rotation vaut (9 − 4)/25 = 0,20 rad (environ 11,5°). Le milieu des roues parcourt 6,5 cm le long d’un arc dans ce scénario : ce n’est pas 6,5 cm tout droit. Cela suppose un sol plan et aucun glissement."
 ],
 "capteurs-obstacles": [
  "Mesure et validité",
  "Exemple guidé. Dans un journal fictif, une mesure de 34 cm date de 100 ms, une lecture « hors domaine » de 150 ms et une nouvelle mesure de 29 cm de 200 ms. À 180 ms, le dernier résultat numérique a 80 ms. Si le contrat de lecture exige un relevé valide de 50 ms au plus, l’état à 180 ms est inconnu : 34 cm est trop ancien et le relevé de 150 ms n’est pas exploitable. Ni un obstacle ni l’absence d’obstacle n’est prouvé par ce statut. Le seuil de 50 ms est une donnée de l’exercice, pas une règle de sûreté."
 ],
 "actionneurs-integration": [
  "Contrat d’interface et défaut injecté",
  "Exemple guidé. Dans un modèle fictif de chariot de démonstration, à commande identique de 40 % et sur 2 s, le déplacement simulé vaut 16 cm sans colis puis 10 cm avec un carton. Les vitesses moyennes sont 8 et 5 cm/s : on compare déplacement divisé par durée, et non le pourcentage à une distance. La charge est le seul paramètre changé dans ce scénario. Ces deux sorties n’établissent ni une relation linéaire entre commande et vitesse ni le comportement d’un moteur réel."
 ],
 "architecture-interfaces": [
  "Distinguer trois flux",
  "Exemple guidé. Dans un modèle de chariot d’exposition, un journal marque « consigne reçue » à t = 0, la consommation vaut 3 J sur 2 s et les positions de départ et d’arrivée sont toutes deux à 20 cm. On peut calculer une puissance moyenne de 1,5 W et un déplacement net nul. Ni la commande ni l’énergie ne prouvent qu’un trajet a été accompli : le modèle aurait pu parcourir un aller-retour entre les mesures. Distingue l’état du logiciel de la grandeur réellement observée."
 ],
 "reperes-odometrie": [
  "Fixer les conventions",
  "Exemple guidé. Une étiquette immobile se trouve à +70 cm depuis le zéro du couloir. Une nouvelle règle place son zéro à +50 cm dans le repère du couloir, mais ses valeurs positives pointent dans le sens opposé. L’étiquette est 20 cm au-delà de la nouvelle origine dans le sens ancien, donc son abscisse sur la nouvelle règle vaut −20 cm. Il faut d’abord soustraire l’origine puis changer le signe ; sans changement de sens, ce serait +20 cm. Ce calcul ne corrige pas une dérive de mesure."
 ],
 "cycle-validation": [
  "Choisir le type de preuve",
  "Exemple guidé. Une caisse de prêt a une largeur maximale prévue de 28 cm ; le dessin indique 26 cm et l’allée figurée sur plan est large de 34 cm. Le dessin satisfait l’exigence nominale et laisse 34 − 26 = 8 cm de jeu total en ligne droite, soit 4 cm par côté si la caisse est centrée. Cela ne démontre ni les dimensions d’un exemplaire construit, ni la possibilité de tourner autour d’un rayon. Note séparément « dessin conforme » et « passage en usage non vérifié »."
 ],
 "etalonnage-transformations": [
  "Inverser le modèle affine",
  "Exemple guidé. À des références de 10 et 30 cm, un modèle d’instrument indique 12 et 34 cm. Le facteur vaut (34 − 12)/(30 − 10) = 1,1 ; l’indication à 10 cm dépasse donc 1,1 × 10 de 1 cm. Dans ce modèle, une indication de 23 cm correspond à (23 − 1)/1,1 = 20 cm. Vérifie ensuite sur une référence indépendante : si 25 cm donne 29 cm au lieu des 28,5 cm prévus, l’écart d’indication est +0,5 cm. Sans tolérance fixée avant ce contrôle, on n’a pas de verdict."
 ],
 "automate-latence": [
  "Lire la trace simulée",
  "Exemple guidé. Deux demandes portent des identifiants : A arrive à 20 ms, B à 40 ms ; leurs confirmations, liées à leurs identifiants, arrivent à 85 et 100 ms sur la même horloge. Les délais valent respectivement 65 et 60 ms ; les affichages sont séparés de 15 ms. Sous une limite fictive de 60 ms inclus, A échoue sur ce relevé et B passe à la borne. Deux observations ne permettent pas de fixer un pire délai général."
 ],
 "modeles-essais": [
  "Calculer sur deux séries",
  "Exemple guidé. Un modèle de déplacement d’une maquette simulée est réglé à 1 s et 2 s. À 3 s, réservé au contrôle, il prévoit 18 cm et la trace indépendante donne 17,3 cm. L’écart signé mesure moins prédiction vaut −0,7 cm, l’écart absolu 0,7 cm. Avec une limite annoncée de 0,5 cm, le point ne satisfait pas le critère : ne le retire pas après avoir vu sa valeur. Un seul point indique où examiner le modèle, pas la cause de l’écart."
 ],
 "essais-banc-sol": [
  "Le banc et le sol répondent à des questions distinctes",
  "Exemple guidé. Un tiroir prêté dans une exposition fictive doit laisser un passage de 12 cm au moins. Une trace simulée confirme la bonne succession « demande, autorisation, terminé ». Un second scénario mesure, sur sa scène numérique, 11,6 cm : manque 0,4 cm par rapport au critère. La succession est vérifiée dans la première trace ; le passage est insuffisant dans la seconde. Aucune des deux pièces ne valide un montage réel."
 ],
 "diagnostic-iteration": [
  "Comparer avant et après correction",
  "Exemple guidé. Sur un même fichier fictif de dix lignes, la référence donne 6 erreurs. Correction d’unité seule : 2 ; nouveau libellé seul : 5 ; les deux ensemble : 2. Les réductions isolées valent 4 et 1, mais leur somme (5) dépasse la réduction combinée (4). Les effets peuvent se recouvrir ; on ne déduit pas le résultat combiné par addition. Documente la version, le fichier et la règle de comptage, sans généraliser à d’autres données."
 ],
 "portfolio-reception": [
  "Organiser une matrice F01–F12",
  "Exemple guidé. Pour un chariot virtuel de médiathèque, F03 demande de garder la demande en mémoire après une pause ; un journal daté du scénario S2 montre cette demande encore présente après pause. Écris « vérifié en simulation, scénario S2 ». F04 concerne le passage en usage chargé ; si le dossier n’a qu’une capture d’écran, écris « non vérifié », pas « satisfait ». L’identifiant, la version, le critère et la nature de la preuve sont des colonnes distinctes."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=allStudyCourses().find(course=>course.key==="robotique")?.lessons||[];
 for(const lesson of lessons){
  const example=robotiqueA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre de cours indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
