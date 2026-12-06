registerA1CharterInstaller(()=>{
 const worked=id=>logiqueA1WorkedCases[id][1];
 installEditorialChapters(logicLessons,{
  'connecteurs-logiques':{
   quizContext:'P signifie « carte papier présentée » et Q « carte numérique présentée ». Le « ou » sans autre précision est inclusif dans ce chapitre.',
   sections:{
    'Proposition et phrase':`À la bibliothèque, deux personnes présentent des cartes différentes et toutes deux demandent à emprunter. Pour discuter la règle sans équivoque, notons P la phrase « la personne présente sa carte papier » et Q la phrase « la personne présente sa carte numérique ». Pour chaque personne, ces phrases peuvent être déclarées vraies ou fausses. C’est en ce sens qu’on les appelle des propositions. Une consigne comme « Présentez votre carte » demande une action et ne joue pas ici le même rôle. [1]`,
    'Conjonction, disjonction et négation':`La conjonction P ∧ Q exige les deux cartes. La disjonction inclusive P ∨ Q en demande au moins une. Pour exiger exactement une carte, commence par en exiger au moins une, puis retire le cas des deux. Cela donne (P ∨ Q) ∧ ¬(P ∧ Q). Les parenthèses délimitent ce que la négation ¬ inverse. Avec deux cartes, P ∧ Q vaut vrai et sa négation vaut faux. L’expression entière est donc fausse. [1]

${worked('connecteurs-logiques')}`,
    'Relire une règle de prêt':`Compare trois personnes. La première n’a pas de carte, la deuxième a seulement une carte papier, la troisième a les deux cartes. Dans le premier cas, les trois règles refusent. Dans le deuxième, les deux formes de « ou » acceptent, alors que le « et » refuse. Dans le troisième, le « et » et le « ou » inclusif acceptent, tandis que le « ou » exclusif refuse. Avec la carte numérique seule, on retrouve la même décision qu’avec la carte papier seule. Ces quatre cas couvrent toutes les possibilités du modèle.`,
    'Si n’est pas seulement si':`« L’entrée est permise si la salle est libre » prend une salle libre comme condition suffisante. On guide la flèche de « salle libre » vers « entrée permise ». « L’entrée est permise seulement si la salle est libre » prend au contraire la salle libre comme condition nécessaire. Le test consiste à chercher le cas interdit par cette règle. Autoriser une personne à entrer quand la salle est occupée la violerait. Les deux règles réunies établissent une équivalence dans ce modèle. [1]`
   },
   questions:[
    ['Une personne a exactement une carte. Quelle règle refuse le prêt ?', ['Présenter les deux cartes.','Présenter au moins une carte.','Présenter exactement une carte.'],0,'Une seule carte satisfait les deux versions de « ou ». Le « et » exige les deux cartes.','Relire une règle de prêt'],
    ['P et Q sont vraies. Que vaut ¬(P ∧ Q) ?', ['Vrai.','Faux.','Impossible à établir.'],1,'On calcule d’abord P ∧ Q, qui est vraie, puis on inverse sa valeur.','Conjonction, disjonction et négation'],
    ['« Le prêt est permis si l’inscription est valide. » Quel cas contredit cette règle ?', ['Inscription invalide et prêt permis.','Inscription invalide et prêt refusé.','Inscription valide et prêt refusé.'],2,'L’inscription valide est présentée comme suffisante. Le cas qui viole la règle satisfait la condition sans obtenir la permission.','Si n’est pas seulement si']
   ]
  },
  'tables-equivalences':{
   sections:{
    'Une table exhaustive':`Pour décider si deux formulations ont exactement les mêmes effets, construis une table. Fixe l’ordre des quatre situations de P et Q, par exemple VV, VF, FV et FF. Pour calculer ¬(P ∨ Q), remplis d’abord la colonne P ∨ Q. On y lit V, V, V, F. En inversant chaque valeur, tu obtiens F, F, F, V. Une table est utile parce qu’elle rend le calcul contrôlable ligne par ligne. [1]`,
    'L’implication matérielle':`La règle « si P alors Q » est mise en défaut par une situation où P est vraie et Q fausse. C’est la seule ligne où P → Q prend la valeur faux en logique classique. Quand P est fausse, la règle ne rencontre pas sa condition initiale, donc la ligne ne contredit pas l’implication. Cette lecture formelle permet de vérifier un règlement. Pour connaître les causes de Q dans une situation réelle, il faut une autre enquête. [1]`,
    'Équivalence et contre-exemple':`Compare P → Q et ¬P ∨ Q. Quand P est fausse, ¬P est vraie et le « ou » suffit. Quand P est vraie, ¬P est fausse et la seconde expression prend exactement la valeur de Q, tout comme l’implication. Les deux expressions coïncident sur les quatre lignes. Pour Q → P, la ligne P faux et Q vrai donne une réponse inverse de P → Q. Un seul désaccord suffit pour établir que deux formules ne sont pas équivalentes. [1]

${worked('tables-equivalences')}`,
    'Nier une proposition composée':`Pour nier « le dossier est complet et signé », une seule défaillance suffit. On peut donc écrire ¬P ∨ ¬Q. Pour nier « le dossier est complet ou signé », il faut que les deux affirmations échouent, ce qui donne ¬P ∧ ¬Q. Ce sont les deux lois de De Morgan. Vérifie la deuxième sur un dossier complet mais sans signature. Le « ou » de départ est vrai. Sa négation est donc fausse, tout comme ¬P ∧ ¬Q. La formule ¬P ∨ ¬Q donnerait au contraire vrai à cause de la signature manquante. [1]`
   },
   questions:[
    ['Avec deux propositions P et Q, combien de lignes une table exhaustive contient-elle ?', ['2','4','8'],1,'Il y a deux valeurs possibles pour P et deux pour Q, soit quatre couples.','Une table exhaustive'],
    ['Sur les lignes VV, VF, FV et FF, dans cet ordre, quelle est la colonne de ¬(P ∨ Q) ?', ['F, F, F, V','V, F, F, F','F, V, V, V'],0,'On inverse V, V, V, F, la colonne du « ou » inclusif.','Une table exhaustive'],
    ['À quelle formule P → Q est-elle équivalente ?', ['P ∧ Q','Q → P','¬P ∨ Q'],2,'Les deux formules sont fausses exactement quand P est vraie et Q fausse, et vraies sinon.','Équivalence et contre-exemple']
   ]
  },
  'deduction-naturelle':{
   sections:{
    'Deux façons de vérifier':`Une table demande s’il existe un cas où les prémisses sont ensemble vraies et la conclusion fausse. Une preuve en déduction naturelle fait un autre travail. Elle part des prémisses et construit chaque étape à l’aide d’une règle, comme on justifierait une réponse en montrant ses dépendances. Les deux démarches se rejoignent sur la validité en logique classique. Le format de la preuve rend particulièrement visible ce qui dépend d’une hypothèse temporaire. [1]`,
    'Éliminer l’implication':`Suppose que le règlement établisse « si le dossier est complet, il est relu » et que le dossier soit complet. La règle P → Q te donne la permission de détacher Q lorsque P est disponible. Pour autoriser l’étape, indique les deux lignes utilisées. Si tu sais seulement que le dossier est relu, ce raisonnement ne suffit plus. Une relecture peut par exemple concerner un dossier incomplet. [1]`,
    'Introduire une implication':`Pour établir P → R, ouvre une sous-preuve dans laquelle tu supposes P. Travaille avec les prémisses disponibles et cette hypothèse locale. Si tu obtiens R, ferme le bloc et écris P → R. On dit que l’hypothèse a été déchargée. La conclusion enregistre précisément la dépendance de R à P. [1]

${worked('deduction-naturelle')}`,
    'Une preuve et son contrôle':`Numérote les prémisses P → Q en ligne 1 et Q → R en ligne 2. À la ligne 3, suppose P. Les lignes 1 et 3 donnent Q, que tu écris en ligne 4. Les lignes 2 et 4 donnent R à la ligne 5. Ferme le bloc des lignes 3 à 5. La ligne 6 porte alors P → R. Pour vérifier ce que la preuve laisse ouvert, prends P, Q et R toutes fausses. Les deux prémisses sont vraies et R est fausse. Cette valuation montre pourquoi la ligne 5 ne peut pas être reprise seule en dehors du bloc.`
   },
   questions:[
    ['Quelles données autorisent à détacher Q dans cette preuve ?', ['P → Q et Q.','P → Q seule.','P → Q et P.'],2,'Le modus ponens utilise la condition et l’affirmation de son antécédent.','Éliminer l’implication'],
    ['Dans la démonstration de P → R par sous-preuve, à quel moment suppose-t-on P ?', ['À l’ouverture du bloc temporaire.','Après avoir fermé le bloc.','Comme conclusion finale.'],0,'La sous-preuve part de P et doit parvenir à R avant d’être fermée.','Introduire une implication'],
    ['Avec P, Q et R fausses, que montre la valuation proposée dans le cours ?', ['Que P → R est fausse.','Que R seule ne découle pas des deux prémisses.','Que P → Q est fausse.'],1,'Les deux implications de départ sont vraies puisque leurs antécédents sont faux. R est fausse, donc la valuation réfute R seule comme conclusion.','Une preuve et son contrôle']
   ]
  },
  quantificateurs:{
   sections:{
    'Domaine et prédicat':`Dans une petite équipe formée de A et B, « chacun reçoit de l’aide » parle de ces deux personnes. Le domaine indique les objets que les variables peuvent désigner. R(x,y) veut dire ici « y aide x ». Le premier emplacement désigne la personne aidée et le second celle qui aide. Fixe cet ordre avant de remplir un tableau, car R(A,B) parle de l’aide de B à A. [1, 2]`,
    'Universel et existentiel':`Un énoncé ∀x P(x) exige que chaque individu du domaine vérifie P. Un seul individu qui ne vérifie pas P suffit à le réfuter. À l’inverse, pour ∃x P(x), un seul témoin positif suffit. Pour réfuter l’existence, il faut écarter chaque candidat. Ce changement de méthode explique pourquoi les quantificateurs s’échangent lorsqu’on pousse une négation. [1]`,
    'Changer l’ordre change les témoins':`Supposons que A s’aide elle-même et B s’aide elle-même, et qu’il n’y ait aucun autre lien. Dans ∀x∃y R(x,y), commence par A. Choisis A comme témoin. Recommence pour B et choisis B. Chaque personne a donc de l’aide. Dans ∃y∀x R(x,y), essaie d’abord A comme personne commune. A n’aide pas B. Essaie ensuite B, qui n’aide pas A. Le modèle permet un témoin par personne et ne fournit aucun témoin commun. [1]

${worked('quantificateurs')}`,
    'Contrôle de la négation':`Pour réfuter « chaque personne reçoit au moins une aide », cherche une personne pour laquelle toutes les aides possibles échouent. L’écriture suit le même mouvement, de ∀x∃y R(x,y) à ∃x∀y ¬R(x,y). Construis par exemple le modèle où seul R(A,A) vaut vrai. Pour x=B, ni y=A ni y=B ne donne une aide. B témoigne donc de la négation. [1]`
   },
   questions:[
    ['R(x,y) signifie que y aide x. Quelle phrase décrit R(A,B) ?', ['A aide B.','B aide A.','A et B s’aident mutuellement.'],1,'Le second emplacement indique la personne qui aide. Le premier indique celle qui reçoit cette aide.','Domaine et prédicat'],
    ['Dans un domaine {A,B}, seuls R(A,A) et R(B,B) sont vrais. Que vaut « chaque personne reçoit au moins une aide » ?', ['Vrai, avec un témoin différent pour chaque personne.','Faux, faute de témoin commun.','Faux, car R(A,B) est faux.'],0,'A et B ont chacune un témoin. L’ordre universel puis existentiel ne demande pas que ce témoin soit partagé.','Changer l’ordre change les témoins'],
    ['Comment réfuter ∀x∃y R(x,y) ?', ['Donner une seule paire pour laquelle R est fausse.','Donner un y qui aide tout le monde.','Trouver un x pour lequel R(x,y) est fausse pour tout y.'],2,'La personne x ainsi trouvée ne reçoit aucune aide, ce qui suffit à réfuter l’universel.','Contrôle de la négation']
   ]
  },
  'contre-modeles-predicats':{
   quizContext:'On examine la règle « Tous les inscrits ont validé ». Le domaine contient A et B.',
   practiceQuizContext:'Compare « Tous les inscrits ont validé » et « Au moins un inscrit a validé » dans un domaine non vide.',
   sections:{
    'Domaine et classe ne sont pas la même chose':`Une liste contient deux personnes, A et B. Le registre d’inscription est vide. Le domaine du raisonnement reste formé de ces deux personnes. C’est la classe des inscrits qui est vide. La distinction compte parce que la phrase « tous les inscrits ont validé » porte sur une condition d’appartenance dans ce domaine. On l’écrit ∀x(Inscrit(x) → Valide(x)). [1, 2]`,
    'Une règle sans cas contraire':`Cherche une personne inscrite qui n’a pas validé. Ce serait exactement le cas interdit par l’implication. Sans inscription, aucun nom ne peut former ce cas. L’universelle est donc vraie par vacuité. La phrase « au moins un inscrit a validé » demande en revanche un témoin à la fois inscrit et validé, ce que le registre ne permet pas de trouver. [1]

${worked('contre-modeles-predicats')}`,
    'Un témoin ou une exception':`Modifie le registre. A est inscrite et a validé. B est inscrit et n’a pas validé. A est le témoin de l’existence ∃x(Inscrit(x) ∧ Valide(x)). B est le contre-exemple à l’universelle. Ce modèle permet de vérifier séparément les deux phrases et d’éviter le raccourci selon lequel une seule observation devrait suffire à trancher les deux.`,
    'Ce que permet une prémisse supplémentaire':`Ajoute « au moins une personne est inscrite » à la règle universelle. Choisis alors un témoin de cette inscription. Pour cette personne, l’antécédent de l’implication est vrai. La règle impose donc aussi sa validation. La même personne vérifie les deux propriétés, ce qui établit l’existence cherchée. Sans la nouvelle prémisse, le modèle sans inscrit montre que la conclusion ne suivait pas. [1]`
   },
   questions:[
    ['Aucune des deux personnes n’est inscrite. Combien d’objets contient encore le domaine ?', ['2','0','1'],0,'Le domaine contient A et B. Seule la classe des inscrits est vide.','Domaine et classe ne sont pas la même chose'],
    ['A est inscrite et validée. B est inscrit et non validé. Quel rôle joue B ?', ['Témoin de l’existence d’un inscrit validé.','Contre-exemple à « tous les inscrits ont validé ».','Preuve que personne n’est inscrit.'],1,'B réunit inscription et absence de validation, le cas que l’universelle exclut.','Un témoin ou une exception'],
    ['Avec « Tous les inscrits ont validé », quelle prémisse permet de conclure qu’un inscrit a validé ?', ['Une personne non inscrite a validé.','Personne n’a de numéro de dossier.','Au moins une personne est inscrite.'],2,'La prémisse fournit une personne inscrite. L’universelle impose sa validation, donc elle témoigne de la conclusion.','Ce que permet une prémisse supplémentaire']
   ]
  },
  'russell-ensembles':{
   sections:{
    'Deux questions différentes':`Prends A = {2, 4, 6}. Le nombre 4 appartient à A, ce qu’on note 4 ∈ A. Le groupe B = {4, 6} est inclus dans A, ce qu’on note B ⊆ A, car ses deux éléments figurent dans A. En parcourant la liste des éléments de A, on rencontre 2, 4 et 6. Aucun de ces éléments n’est l’ensemble B lui-même. Parcourir les éléments d’un ensemble et examiner ses sous-ensembles sont deux opérations différentes. [2]`,
    'Le barbier et le catalogue':`Suppose qu’un barbier du village rase exactement les habitants qui ne se rasent pas eux-mêmes. Demande s’il se rase lui-même. Si oui, le critère lui interdit de le faire. Si non, le critère l’oblige à le faire. Les deux cas contredisent la consigne. On conclut qu’un barbier du village ne peut pas remplir ces conditions réunies. Le récit prépare le raisonnement par lequel Russell met en cause une règle de formation des ensembles. [1]`,
    'Le vrai paradoxe : un ensemble global':`Supposons qu’il existe un ensemble R qui contient exactement les ensembles x qui ne s’appartiennent pas, c’est-à-dire x ∉ x. Comme R est supposé être un ensemble, remplace x par R dans le critère. Si R appartient à R, il doit satisfaire le critère et donc ne pas appartenir à R. Si R n’appartient pas à R, il satisfait le critère et doit y appartenir. La contradiction part de l’hypothèse qu’on peut former cet ensemble global. [1, 2]`,
    'Le filtre est permis, mais pas partout':`Le schéma de séparation part d’un ensemble A déjà donné et choisit ses éléments qui répondent au critère. Appelons Rₐ le résultat du filtre x ∉ x. L’inclusion Rₐ ⊆ A vient du point de départ. Si l’on suppose Rₐ ∈ A, on peut tester ce candidat, et revient la contradiction Rₐ ∈ Rₐ si et seulement si Rₐ ∉ Rₐ. On en déduit Rₐ ∉ A. L’existence du sous-ensemble reste compatible avec ce résultat. [1, 2]

${worked('russell-ensembles')}`
   },
   questions:[
    ['A = {2, 4, 6} et B = {4, 6}. Quelle affirmation est vraie ?', ['B ∈ A.','B ⊆ A.','6 est un sous-ensemble de B.'],1,'Les éléments de B appartiennent tous à A. B lui-même ne figure pas parmi les trois éléments donnés de A.','Deux questions différentes'],
    ['Dans le raisonnement de Russell, quel objet applique-t-on à son propre critère ?', ['Le domaine des personnes du village.','Un nombre choisi parmi 2, 4 et 6.','L’ensemble global R supposé exister.'],2,'Le critère concerne tout ensemble. Il s’applique donc à R lui-même sous l’hypothèse que R est un ensemble.','Le vrai paradoxe : un ensemble global'],
    ['Quelle donnée permet au schéma de séparation de commencer le filtrage ?', ['Un ensemble A déjà donné.','Un ensemble global de tous les ensembles.','Une décision arbitraire sur R ∈ R.'],0,'Le filtre ne sélectionne que parmi les éléments de A. Cette condition distingue la séparation de la formation globale contestée.','Le filtre est permis, mais pas partout']
   ]
  },
  boole:{
   quizContext:'A désigne l’ordre de marche, V une mesure valide et O la détection d’un obstacle. Dans ce modèle, la permission M vaut A ∧ V ∧ ¬O.',
   diagram:['Autorisation calculée sur trois entrées',['Ordre A','Mesure valide V','Obstacle O','Permission M'],[
    ['Vrai','Vrai','Faux','Vrai'],['Vrai','Vrai','Vrai','Faux'],
    ['Vrai','Faux','Faux','Faux'],['Faux','Vrai','Faux','Faux']
   ]],
   sections:{
    'Variables observables':`Dans l’atelier simulé, le capteur fournit par exemple un nombre de 0,18 m. Pour décider si l’application peut répondre à une demande de marche, elle travaille avec des propositions. A est vraie quand l’ordre de marche est présent. V est vraie quand la mesure respecte le contrat de lecture. O est vraie quand un obstacle est détecté selon la règle du modèle. La distance, son statut et la proposition déduite occupent des rôles différents.`,
    'Portes logiques':`La porte ET produit vrai si toutes ses entrées sont vraies. OU produit vrai dès qu’une entrée est vraie. NON inverse la valeur de son entrée. Écris M = A ∧ V ∧ ¬O si tu veux que les trois exigences soient satisfaites ensemble. Avec un ordre, une mesure valide et un obstacle détecté, le dernier terme ¬O vaut faux. La permission est donc fausse malgré les deux premières conditions remplies. [1]`,
    'Complément et tests':`Pour rendre visible une interdiction, inverse M. En appliquant De Morgan, tu obtiens ¬A ∨ ¬V ∨ O. Chacune de ces conditions suffit à refuser. La table complète contient huit lignes, car trois propositions reçoivent chacune deux valeurs. Le tableau du cours isole la ligne qui permet la marche et trois façons de la bloquer en changeant une seule entrée.

${worked('boole')}`,
    'Du calcul au comportement':`Dans ce programme pédagogique, recalcule la permission à chaque lecture. Si une mesure devient indisponible, V devient fausse et la permission disparaît, même si le dernier résultat numérique était favorable. Le test vérifie la commande calculée. Pour connaître le temps d’arrêt du châssis, il faudrait mesurer un mouvement réel dans les conditions d’usage. Vérifier un calcul booléen ne fournit aucune mesure de freinage.`
   },
   questions:[
    ['A et V sont vraies, et O est vraie. Quelle valeur prend la permission A ∧ V ∧ ¬O ?', ['Vrai grâce à A et V.','Faux, à cause de ¬O.','Elle dépend de la valeur précédente.'],1,'La négation d’O est fausse. Un seul terme faux suffit à rendre la conjonction fausse.','Portes logiques'],
    ['Combien de lignes compte la table exhaustive de trois variables booléennes ?', ['3','6','8'],2,'Chacune possède deux possibilités indépendantes dans une table complète, soit 2 × 2 × 2.','Complément et tests'],
    ['Quelle expression est équivalente à ¬(A ∧ V ∧ ¬O) en logique classique ?', ['¬A ∨ ¬V ∨ O','¬A ∧ ¬V ∧ O','A ∨ V ∨ ¬O'],0,'De Morgan remplace la conjonction par une disjonction et inverse chaque terme.','Complément et tests'],
    ['Un test confirme que M passe à faux quand V expire. Quelle observation établit ce test simulé ?', ['La distance réelle de freinage.','Le retrait de la permission dans la logique simulée.','La couverture de tous les angles par le capteur.'],1,'Le test contrôle la sortie du calcul. Les mesures physiques et le champ du capteur demandent des preuves propres.','Du calcul au comportement']
   ]
  },
  'algorithmes-etats':{
   quizContext:'Dans cet automate, plusieurs ordres peuvent être reçus au cours du même cycle de décision.',
   sections:{
    'Algèbre de Boole et autorisation':`L’automate mémorise un état et calcule une sortie. Appelons M la proposition « l’état vaut Marche », V « la mesure est valide et fraîche », L « la zone est libre », A « un arrêt est demandé » et D « un défaut est présent ». Une règle de sortie possible est U = M ∧ V ∧ L ∧ ¬A ∧ ¬D. Pour déceler une sortie erronée, observe les cinq entrées et la valeur de U au même cycle.`,
    'Déterminisme et exhaustivité':`Une garde décrit les conditions d’une transition. Avec un ordre de départ et un ordre d’arrêt reçus ensemble, deux gardes peuvent sembler applicables. Écris leur priorité dans la règle. Définis aussi le résultat quand aucun événement ne correspond à une transition. Dans un automate déterministe, une combinaison donnée conduit à un seul résultat. Une table exhaustive couvre chaque combinaison admise, y compris les événements simultanés. [1]`,
    'Preuve inductive et contre-exemple':`Vérifie au départ que la sortie U est inactive. À chaque cycle, détermine l’état suivant, puis recalcule U avec cet état et les entrées en cours. Si U est vraie, chacun des cinq termes de sa règle est vrai, donc l’invariant est respecté. Suppose au contraire qu’on garde U de l’étape précédente, où V était vraie. Si V devient fausse mais U reste vraie, on obtient aussitôt un contre-exemple à l’invariant. La conclusion porte sur les instants où le calcul est actualisé.`,
    'Sûreté logique et vivacité':`Un invariant de sûreté interdit par exemple toute permission quand une mesure est périmée. Si une machine reste toujours à l’arrêt, il n’y aura jamais de violation de cette propriété. Elle peut pourtant échouer à avancer malgré un ordre valide. Une propriété de vivacité vise cette progression sous des hypothèses indiquées. Vérifie séparément le refus des commandes interdites et la possibilité d’exécuter une demande autorisée. [1]`,
    'État et événement':`Considère la suite Prêt, ordre de marche, puis mesure qui expire. Prêt est une valeur mémorisée à l’entrée du cycle. L’ordre de marche et l’expiration sont des événements observés, chacun à son moment. Dans le modèle, un ordre admissible mène de Prêt à Marche. L’expiration en Marche mène à Défaut. Un même événement peut produire un autre résultat depuis un autre état. [1]`,
    'Priorité des transitions':`Traite d’abord les conditions d’arrêt, de défaut, de mesure invalide ou d’obstacle, puis les transitions ordinaires. Dans ce modèle, une réinitialisation autorisée quitte Défaut pour Arrêt. Elle ne contient pas un nouvel ordre de marche. Ce découpage permet de tester séparément la résolution du défaut, le retour à l’état initial et la demande de départ. [1]`,
    'Invariant vérifiable':`Garde séparément la trace des événements, des états et de la sortie effectivement émise à chaque cycle. La preuve se lit alors dans les passages d’une ligne à la suivante. Avec la règle du cours, une sortie U vraie exige l’état Marche et les conditions du cycle. Dès qu’une de ces conditions s’inverse, la ligne suivante doit le rendre visible.

${worked('algorithmes-etats')}`,
    'Exemple et limites':`Au cycle 1, l’automate est Prêt et reçoit une demande de départ, une lecture valide et une zone libre. Il passe à Marche et peut activer U. Au cycle 2, la lecture expire. Il entre dans Défaut et U devient fausse. La suite prouve que le programme pédagogique retire son autorisation dans ce scénario. Elle ne donne aucune distance mesurée sur le sol.`
   },
   questions:[
    ['Deux gardes peuvent être vraies au même instant. Quelle règle rend le choix explicite ?', ['Attribuer une priorité et déterminer une seule transition pour ce cas.','Exécuter les deux états suivants en même temps.','Choisir une garde au hasard à chaque essai.'],0,'Une priorité donne un résultat reproductible lorsque les conditions se recouvrent.','Déterminisme et exhaustivité'],
    ['Au cycle précédent U était vraie. V devient fausse et le programme conserve U. Que montre ce cas ?', ['Que le produit booléen vaut vrai avec V faux.','Une violation de l’invariant qui exige V vraie quand U est vraie.','Que la mesure peut être ignorée en état Marche.'],1,'La permission persistante ne correspond plus aux entrées du cycle.','Preuve inductive et contre-exemple'],
    ['Quel comportement illustre une propriété de vivacité dans le modèle ?', ['N’autoriser jamais une commande interdite.','N’émettre aucune sortie pendant tout l’essai.','Atteindre Marche après une demande valide lorsque les conditions requises le permettent.'],2,'La propriété décrit la possibilité d’atteindre un résultat attendu sous des hypothèses annoncées.','Sûreté logique et vivacité'],
    ['Quelle conséquence le modèle spécifie-t-il pour une réinitialisation autorisée depuis Défaut ?', ['Un retour à Arrêt avant un nouvel ordre explicite.','Un départ immédiat.','La réutilisation de la dernière commande active.'],0,'La réinitialisation change l’état de défaut. Un autre événement déclenche une marche ultérieure.','Priorité des transitions']
   ]
  }
 });
});
