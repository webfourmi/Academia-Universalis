registerA1Inquiry({informatique:{
 python:[
 'Un programme peut-il trouver une bonne somme tout en comptant le mauvais nombre de mesures ?',
 'Prédis ce qui se passe si deux nombres sont séparés par un champ vide. Dis ce que le contrat doit décider avant le calcul.',
 'Trace un tableau des entrées reçues 2, vide, 4. Compare une politique « rejeter le vide » avec une politique « compter le vide comme zéro ». Observe le total et le nombre de valeurs retenues.',
 'La somme vaut 6 dans les deux cas, mais les moyennes sont 3 et 2. Le compteur doit évoluer en même temps que l’accumulation et selon la même condition. Afficher aussi le nombre de rejets permet de comprendre le résultat.',
 'Un relevé contient des absences et des zéros valides. Propose un traitement qui ne confonde pas les deux et un test court.',
 'Compter un zéro saisi comme mesure, mais ne pas inclure une absence dans le dénominateur. Pour 0, vide, 8, attendre moyenne 4 avec deux mesures et un rejet. Si tout manque, afficher une absence de résultat et non une moyenne nulle.',
 'Une boucle saute un élément mais son compteur avance quand même. Quel résultat peut devenir faux même si la somme reste juste ?',
 'La moyenne, parce que son dénominateur doit compter exactement les termes de la somme.',
 "Trois champs dans l’ordre : 2, vide, 4. Compare deux règles autorisées dans ce dossier fictif : rejeter le vide, ou l’interpréter comme zéro. Calcule séparément somme, nombre retenu et moyenne."],
 'modules-purs':[
 'Pourquoi un calcul juste s’arrête-t-il de fonctionner quand on retire le fichier qui l’alimente ?',
 'Repère les parties qui exigent un fichier et celles qui devraient être indépendantes de son existence.',
 'Dessine trois boîtes : lecture, calcul, affichage. Fournis directement au calcul une petite liste fictive. Change seulement l’affichage et compare l’entrée et la sortie du calcul.',
 'Le calcul peut être une fonction indépendante recevant des valeurs et renvoyant une donnée, sans lire de fichier ni imprimer. On peut alors le vérifier avec la même liste quels que soient le fichier et la présentation. Les tests de lecture et d’affichage restent utiles, mais répondent à d’autres questions.',
 'Un classement doit être identique dans un rapport papier et une page web. Où placer les règles de départage, et comment détecter un départage différent ?',
 'Centraliser le classement et le départage dans le calcul partagé. Fournir deux scores à égalité et vérifier l’ordre renvoyé, avant de tester séparément chaque rendu.',
 'Quel test reste possible si le fichier d’entrée a été supprimé, et pourquoi ?',
 'Le test d’un calcul pur : on fabrique directement les valeurs nécessaires, sans dépendance au fichier.',
 "Trois modules successifs : lecture, moyenne, affichage. Injecte [2, 6] mètres directement dans le calcul et change seulement la sortie d’affichage : mètres ou centimètres."],
 'exceptions-contrats':[
 'Un champ vide et une valeur hors de la plage doivent-ils avoir le même destin ?',
 'Propose deux traitements et explique ce que tu voudrais retrouver dans un journal de contrôle.',
 'Sur papier, traite successivement vide, « abc », −2 et 12 pour un champ entier compris entre 0 et 100. Sépare présence, conversion et validation de la valeur.',
 'Le vide manque ; « abc » ne se convertit pas ; −2 se convertit mais échoue au contrat ; 12 est valide. Garder la cause et le numéro de ligne. Transformer chaque rejet en zéro ferait passer des absences pour des mesures.',
 'Dans une collecte, un fichier entier ne s’ouvre pas alors qu’un autre contient une seule ligne invalide. Décide si la collecte entière doit continuer et justifie chaque décision.',
 'Pour la source non lue, signaler que ses données sont indisponibles ; ne pas annoncer un résultat complet. La ligne invalide peut être rejetée et comptée si le contrat permet des résultats partiels. Le programme doit annoncer ce qui a réellement été traité.',
 'Une conversion accepte « −7 ». Cela prouve-t-il que la donnée est recevable ?',
 'Non : le type est valide, mais les limites du domaine restent à vérifier.',
 "Données reçues : vide, « abc », −2 et 12. Le champ doit contenir un entier de 0 à 100 inclus. Note séparément présence, conversion et validation."],
 'structures-index':[
 'Peut-on garder à la fois l’ordre d’arrivée et un accès rapide au dernier relevé d’un appareil ?',
 'Propose une structure, puis prédis ce qui arrivera si le même appareil envoie deux mesures.',
 'Trace les arrivées A:2, B:4, A:7. Compare un journal append-only, un ensemble d’identifiants et un index qui associe l’identifiant à la dernière valeur.',
 'La liste de trois événements garde l’ordre et l’historique ; l’index A→7 et B→4 répond au dernier état. Un ensemble suffit à compter les appareils distincts, pas à retrouver leurs valeurs. Remplacer le journal par l’index perdrait le relevé A:2.',
 'Une médiathèque veut à la fois compter les lecteurs uniques et restituer tous les prêts dans l’ordre. Explique comment tester que rien n’est perdu.',
 'Garder une liste d’événements pour l’ordre et un ensemble des identifiants pour le nombre distinct. Avec A, A, B, attendre trois prêts et deux lecteurs. La présence d’un doublon logique n’est pas une erreur dans le journal.',
 'Pourquoi le nombre de clés d’un index du dernier état n’est-il pas le nombre de messages reçus ?',
 'Une même clé peut être actualisée plusieurs fois. Sa dernière valeur remplace l’ancienne sans ajouter de clé.',
 "Le journal reçoit A:2, B:4, puis A:7 dans cet ordre. Il faut à la fois pouvoir relire l’historique, connaître les appareils distincts et obtenir la dernière valeur par appareil."],
 'python-journal':[
 'Si la même ligne est importée deux fois, faut-il toujours supprimer la seconde ?',
 'Dis de quelle information tu as besoin pour distinguer un doublon de deux événements semblables.',
 'Compare deux lignes qui ont la même température mais des identifiants d’événement différents, puis deux lignes portant le même identifiant lors d’une relance. Explique quelle égalité a un sens métier.',
 'Une valeur égale peut être mesurée plusieurs fois ; ce n’est pas une raison de l’écarter. Pour une réimportation, un identifiant stable ou un contrat de reprise permet de reconnaître l’événement. Sans identifiant, signaler l’ambiguïté au lieu de choisir silencieusement.',
 'Deux lecteurs prêtent le même livre à deux dates différentes. Un import redémarre avec la dernière ligne déjà traitée. Quel test permet de ne perdre ni un prêt ni de créer un doublon ?',
 'Utiliser un identifiant de prêt, plutôt que le titre ou la date seule. Construire deux prêts différents et répéter le même identifiant à la frontière de reprise : la sortie attendue contient exactement les deux vrais événements.',
 'Quel type de journal aide à expliquer pourquoi un enregistrement n’apparaît pas dans la synthèse ?',
 'Un journal de traitement qui retient un identifiant, le verdict et la cause du rejet ou du doublon.',
 "Journal fictif : (id 1, 21 °C), (id 2, 21 °C), puis à la relance (id 1, 21 °C). L’identifiant d’événement est stable ; une température identique ne suffit pas à reconnaître un doublon."],
 'fichiers-csv':[
 'La virgule est-elle toujours la frontière entre deux colonnes CSV ?',
 'Compare une ligne contenant un intitulé entre guillemets et un nombre avec unité. Prédis ce qu’un découpage naïf risque de perdre.',
 'Étudie l’enregistrement fictif 17,"atelier, nord",1.50. Définis séparément le séparateur, les guillemets, le nombre de colonnes admissible et les unités attendues par le calcul.',
 'La virgule dans le champ cité fait partie du texte. Confier la syntaxe CSV à un lecteur prévu à cet effet, puis vérifier le schéma et les unités des colonnes. Une ligne lisible par le lecteur peut encore être inutilisable pour le modèle.',
 'Deux maisons exportent une température, l’une en degrés Celsius, l’autre en dixièmes de degré. Qu’exiges-tu avant de calculer une moyenne commune ?',
 'Une unité déclarée, ou une source dont le contrat l’établit, puis convertir toutes les valeurs dans la même unité. Conserver la ligne brute et marquer les rejets ; ne pas essayer de deviner une unité à partir de la seule grandeur du nombre.',
 'Pourquoi gérer la syntaxe d’un fichier séparément du contrôle des plages admissibles ?',
 'Une ligne peut être structurée correctement tout en contenant une mesure impossible selon le contrat.',
 "Enregistrement littéral : 17,\"atelier, nord\",1.50. Le fichier est séparé par des virgules ; les guillemets délimitent un champ textuel. Le schéma comporte trois colonnes et indique que distance_m, la dernière, est en mètres."],
 'cout-algorithmes':[
 'Vaut-il la peine de construire un index pour ne retrouver qu’une seule mesure ?',
 'Prévois ce qui change si le même registre est interrogé tous les jours.',
 'Pour 10 recherches non trouvées et un journal de 1 000 lignes, compare dix balayages complets à un index construit en lisant une fois les 1 000 lignes (modèle : une consultation d’index par recherche après construction). Compte séparément les lignes lues et les consultations ; indique aussi la mémoire à conserver.',
 'Sans index : 10 × 1 000 = 10 000 lignes lues. Avec index, dans le modèle donné : 1 000 lignes lues une fois, puis 10 consultations. Il faut garder les clés et pointeurs ou listes associés en mémoire. Les consultations et les lectures n’ont pas nécessairement le même coût : ces nombres ne sont pas un temps mesuré.',
 'Une petite liste change après presque chaque requête, tandis qu’un gros catalogue ne change qu’une fois par mois. Défends un choix différent pour chaque usage.',
 'Un parcours direct est plausible pour la petite liste très changeante. Le catalogue consulté souvent justifie un index et une stratégie de mise à jour. Donner des hypothèses mesurables plutôt qu’un verdict reposant seulement sur la taille.',
 'Pourquoi comparer deux algorithmes au chronomètre sur une seule entrée ne suffit pas ?',
 'Le résultat dépend de la taille, de la forme des données, du matériel et de la variabilité. Compter aussi les opérations prévues, puis comparer plusieurs tailles.',
 "Journal de 1 000 lignes ; dix cibles absentes. Le balayage lit tout à chaque absence. Dans le modèle indexé : une lecture des 1 000 lignes pour construire l’index, puis une consultation par cible."],
 tests:[
 'Une batterie de tests qui passe peut-elle laisser une faute de frontière intacte ?',
 'Choisis trois valeurs à essayer autour d’une limite plutôt que trois exemples identiques.',
 'Un abonnement réduit commence à 18 ans inclus. Compare la règle attendue à « strictement plus de 18 ». Exécute les deux règles sur papier pour 17, 18 et 19.',
 'La frontière 18 seule sépare les deux règles. Tester des cas usuels aide, mais l’analyste doit aussi isoler le premier et le dernier cas permis. La réponse attendue de chaque test découle du contrat, pas du code testé.',
 'Un quota accepte jusqu’à cinq éléments. Propose deux tests minimaux qui distinguent le refus trop tôt et l’acceptation d’un élément de trop.',
 'Vérifier que cinq est accepté et six refusé. Ajouter quatre comme contrôle si besoin ; cinq et six constituent les cas discriminants pour les deux erreurs citées.',
 'Pourquoi un test ne devrait-il pas recalculer la réponse attendue avec la même règle que le code sous test ?',
 'Il pourrait reproduire la même faute et déclarer les deux résultats cohérents malgré un contrat violé.',
 "Une réduction commence à 18 ans inclus. Compare la règle attendue et la règle fautive « plus de 18 ans ». Les trois âges à vérifier sont 17, 18 et 19."],
 'tests-contrat':[
 'Comment savoir si un test détecte vraiment la faute qu’il prétend surveiller ?',
 'Propose un changement volontaire que ton test devrait repérer dans un exercice sur papier.',
 'Compare deux fonctions fictives : minimum vrai et retour systématique du premier élément. Utilise d’abord 1, 2, 4 puis 4, 2, 1, et demande à quoi distingue chaque cas.',
 'Le premier jeu donne 1 dans les deux fonctions et ne détecte pas la faute. Le second attend 1 mais la fonction fautive renvoie 4. Un test de régression fort est celui qui aurait échoué sur l’ancien comportement incorrect.',
 'Un service renvoie le bon ordre sauf quand deux résultats ont le même score. Prépare un test qui vérifierait aussi une règle de départage alphabétique.',
 'Introduire deux items à score égal dont l’ordre d’arrivée est l’inverse de l’ordre alphabétique. Fixer la sortie attendue et vérifier qu’une version qui se contente de garder l’ordre d’arrivée échoue.',
 'Quel test conserver immédiatement après avoir réparé un défaut reproduit par un cas simple ?',
 'Le cas discriminant transformé en test de non-régression, avec son résultat attendu issu du contrat.',
 "Fonction attendue : renvoyer le minimum d’une liste non vide. Fonction fautive : renvoyer son premier élément. Compare les entrées [1,2,4] et [4,2,1]."],
 'recherche-dichotomique':[
 'Dans une liste avec doublons, trouver un exemplaire suffit-il à trouver le premier ?',
 'Trace ce que doit conserver l’algorithme lorsqu’il trouve déjà une valeur égale.',
 'Sur la liste triée 1, 3, 3, 3, 8, place deux bornes qui délimitent les candidats. Justifie à chaque étape quels indices peuvent être écartés sans perdre le premier 3.',
 'Quand une valeur égale est trouvée, la garder comme candidate et examiner à gauche. Au départ tout l’intervalle est possible ; à la fin les bornes se rejoignent. Le premier 3 est à l’indice 1 si la numérotation commence à zéro.',
 'Tu recherches le premier créneau libre après midi dans une liste tenue par ordre d’arrivée des réservations, pas chronologique. Peut-on appliquer la même recherche telle quelle ?',
 'Non : l’ordre qui permet d’éliminer des positions manque. Parcourir les créneaux en recherchant le plus petit horaire admissible, ou construire un index chronologique correctement maintenu.',
 'Que signifie l’indice n lorsque la borne gauche recherchée vaut la longueur de la liste ?',
 'Aucun élément n’est assez grand ; n est un point d’insertion à la fin, pas un indice lisible.',
 "Liste triée, indexée à partir de zéro : [1,3,3,3,8]. Cherche le premier 3, pas une occurrence quelconque. Trace un intervalle de candidats semi-ouvert [gauche, droite[."],
 'tris-invariants':[
 'Un tri peut être correct sur les valeurs et pourtant changer l’ordre que tu voulais conserver. Comment ?',
 'Imagine deux reçus de même montant entrés à des instants différents. Précise ce que « bien trié » veut dire ici.',
 'Marque les enregistrements (A, 10), (B, 4), (C, 10). Compare deux sorties triées par montant : B,A,C et B,C,A. Regarde quelle règle supplémentaire les distingue.',
 'Les deux sorties sont ordonnées en montant. Seule B,A,C préserve l’ordre initial des éléments de même clé. Cette propriété est la stabilité. Un test de tri portant seulement sur les nombres ne voit pas un échange entre ex æquo.',
 'Une liste a déjà été classée par ancienneté. Tu veux la présenter par service en conservant l’ancienneté à l’intérieur de chaque service. Comment choisir et vérifier le tri ?',
 'Employer un tri stable par service, ou définir explicitement la clé secondaire d’ancienneté. Tester deux personnes du même service en sens inverse de l’ordre alphabétique pour déceler un départage non demandé.',
 'Pourquoi la seule vérification de l’ordre croissant n’empêche-t-elle pas un tri de supprimer un élément ?',
 'Une sous-liste peut aussi être triée. Vérifier également que la sortie conserve tous les éléments et multiplicités.',
 "Ordre d’arrivée : (A,10), (B,4), (C,10). Le tri porte uniquement sur le montant. Compare les deux sorties B,A,C et B,C,A sous la règle supplémentaire « conserver l’ordre d’arrivée entre clés égales »."],
 'piles-files':[
 'Pourquoi le dernier objet arrivé n’est-il pas toujours celui qu’on doit traiter d’abord ?',
 'Compare la liste d’attente d’un guichet et l’historique d’une commande « annuler ». Précise le prochain élément choisi dans chaque cas.',
 'Ajoute A, B puis C. Retire deux éléments selon FIFO puis LIFO. Compare les traces et les premières demandes traitées.',
 'FIFO retire A puis B, LIFO C puis B. Une file conserve l’ordre d’arrivée, une pile remonte d’abord au dernier changement. Le mot « liste » ne suffit pas à préciser laquelle de ces politiques est souhaitée.',
 'Une imprimante traite des impressions ordinaires dans l’ordre, mais l’utilisateur doit pouvoir annuler la dernière modification d’un document. Propose une structure pour chaque sous-système.',
 'File pour la succession des impressions, pile pour remonter les états ou actions modifiées. L’éventuelle priorité d’une impression urgente doit avoir une règle distincte, sans appeler cela FIFO pur.',
 'Quand les premières sorties d’une pile et d’une file peuvent-elles sembler identiques malgré des règles différentes ?',
 'Quand il n’y a qu’un élément disponible, ou que les valeurs sont identiques et qu’on ne distingue pas leurs identifiants.',
 "Insère A, B, puis C dans une structure vide. Retire deux entrées selon la file FIFO (« premier arrivé, premier sorti »), puis recommence depuis le début pour la pile LIFO (« dernier arrivé, premier sorti »)."],
 'graphes-bfs':[
 'Le chemin avec le moins d’arrêts est-il toujours le plus court en minutes ?',
 'Prédis ce que trouvera un algorithme qui explore les déplacements un arrêt à la fois, sans lire les durées.',
 'Dans un réseau fictif, A→D prend 20 min ; A→B puis B→D prennent 4 min chacun. Compare le nombre d’arêtes et le coût total des deux chemins.',
 'L’exploration en largeur trouve A→D en une arête, mais le détour prend 8 minutes seulement. Elle minimise le nombre de pas lorsque chaque pas a le même coût, pas la somme de coûts différents. Le contrat du problème doit indiquer quelle mesure est à minimiser.',
 'Dans une exposition, certains passages sont accessibles seulement dans un sens. Quel graphe utiliser et que faut-il changer si la vitesse de marche compte ?',
 'Utiliser un graphe orienté et ne considérer que les arêtes autorisées. Si les durées positives deviennent le critère, enregistrer leurs valeurs et employer une méthode adaptée aux coûts, non la seule exploration niveau par niveau.',
 'Pourquoi marquer un nœud dès sa mise en file facilite-t-il une exploration en largeur ?',
 'Cela évite de mettre en attente plusieurs fois le même nœud via des parents différents, et préserve le premier chemin trouvé en nombre d’arêtes.',
 "Graphe orienté : A→D 20 min ; A→B 4 min ; B→D 4 min ; aucun autre trajet. Compare le nombre d’arêtes et le coût total."],
 'sql-integrite':[
 'Peut-on garder un prêt sans lecteur si l’identifiant du lecteur a été saisi au mauvais endroit ?',
 'Distingue le contrôle d’un identifiant unique dans sa table et le contrôle de son existence dans une autre.',
 'Sur papier, crée les lecteurs 1 et 2, puis deux prêts liés aux identifiants 2 et 99. Vérifie ce que garantit chaque clé, et ce qui doit arriver si un traitement groupé échoue.',
 'Une clé primaire identifie les lignes d’une table ; une clé étrangère empêche une référence orpheline si elle est déclarée et appliquée. Une transaction permet d’annuler le lot si le scénario exige tout ou rien. Ces garanties n’assurent pas que l’identifiant choisi désigne la bonne personne dans le monde réel.',
 'Une visite a été saisie au nom d’un patient fictif inexistant. Tu dois retrouver l’erreur sans publier de données privées. Que contrôles-tu dans un petit jeu de test synthétique ?',
 'Créer des identifiants fictifs autorisés et un identifiant absent. Vérifier que la visite valide passe et que la référence absente est rejetée. Tester aussi le comportement du lot si une deuxième écriture échoue. Ne jamais copier un registre réel pour ce test.',
 'Pourquoi une base peut-elle être cohérente au sens des clés et contenir tout de même un prêt mal attribué ?',
 'Les contraintes vérifient que l’identifiant existe, pas que la personne choisie correspond au prêt observé.',
 "Lecteurs existants : 1 et 2. Deux prêts référencent 2 et 99. On suppose que la contrainte de clé étrangère est activée. Compare l’identité du prêt et l’existence du lecteur associé."],
 'projet-reproductible':[
 'Deux personnes obtiennent le même chiffre, mais l’une a retiré des lignes sans le dire. Ont-elles reproduit le même résultat ?',
 'Liste les éléments qui permettraient de refaire le traitement plutôt que de reconnaître uniquement le chiffre.',
 'Sur un dossier fictif, distingue données d’entrée, unités, configuration, version des programmes et relevé des exclusions. Compare avec un second dossier qui ne donne qu’une capture du graphique.',
 'La capture ne suffit pas à vérifier l’origine des nombres. Les entrées, la commande, la version et les décisions de filtrage doivent être distinguées et décrites sans dépendre de l’auteur. Reproductibilité et exactitude restent deux questions : un calcul faux peut être reproductible.',
 'Un histogramme change après une révision du fichier. Propose un moyen de savoir si le changement provient des données ou de la méthode.',
 'Garder versions des données et du traitement, relancer les deux traitements sur la même entrée puis faire varier seulement les données. Consigner ce qui a changé et ce qui serait encore nécessaire pour attribuer la cause.',
 'Pourquoi l’égalité de deux figures ne suffit-elle pas à documenter la reproductibilité ?',
 'Il faut pouvoir relier la figure à ses entrées, à la méthode et aux paramètres, indépendamment du hasard d’obtenir la même sortie.',
 "Un dossier donne les entrées, unités, configuration, version et exclusions ; un autre ne donne qu’une capture du graphique. Compare ce qu’on peut refaire sans demander à l’auteur."],
 'octets-formats':[
 'Deux octets peuvent-ils désigner des nombres différents sans qu’aucun bit ait changé ?',
 'Choisis ce que le contrat doit préciser avant de lire les octets comme un entier.',
 'Trace 01 puis 02 en hexadécimal. Compare deux formats qui rangent respectivement l’octet le plus significatif en premier et en dernier.',
 'On obtient 258 dans le premier ordre et 513 dans l’autre. Sans format déclaré, ni l’un ni l’autre résultat ne s’impose. La taille, l’ordre, le signe et l’éventuelle unité sont des conventions distinctes.',
 'Deux logiciels lisent différemment des températures fictives à partir d’un même fichier. Quel exemple de test ferait apparaître une inversion d’ordre que deux octets identiques masqueraient ?',
 'Choisir deux octets différents et une valeur attendue par le contrat. Avec 00 puis 01, les interprétations non signées donnent 1 ou 256. Ajouter la taille exacte et l’unité dans le jeu de tests.',
 'Pourquoi un test avec les deux octets égaux peut-il manquer une inversion d’ordre ?',
 'Les permuter ne change rien au nombre, donc ce jeu ne distingue pas les conventions.',
 "Deux octets : 01 puis 02 en hexadécimal. Entier non signé de 16 bits, sans facteur d’échelle. Compare octet de poids fort en premier puis en dernier."],
 embarque:[
 'Une commande de notification est-elle censée se répéter tant qu’un bouton virtuel reste appuyé ?',
 'Décide si la demande correspond à un état ou à un changement d’état, puis prédis la trace.',
 'Trace relâché, appuyé, appuyé, relâché, appuyé dans une interface simulée. Compare une règle qui agit sur chaque lecture « appuyé » et une qui agit à la transition.',
 'La première règle déclenche trois actions, la seconde deux. La règle correcte dépend de l’usage : niveau pour une action maintenue, transition pour une commande par appui. Un essai ne doit pas oublier le point de départ.',
 'Dans un écran de démonstration, un geste maintenu doit faire défiler alors qu’un clic ajoute une seule fiche. Écris deux critères vérifiables avec un appui prolongé.',
 'Pendant le maintien, le défilement peut se poursuivre selon une cadence prévue ; une seule nouvelle fiche apparaît par transition d’appui. Après relâchement, un deuxième appui peut créer une deuxième fiche.',
 'Qu’est-ce qu’une trace de trois lectures positives prouve sur le nombre de gestes différents ?',
 'Rien à elle seule : un même geste peut couvrir plusieurs lectures. Il faut l’état précédent et un modèle d’événement.',
 "Bouton simulé initialement relâché ; relevés : relâché, appuyé, appuyé, relâché, appuyé. Compare une action à chaque relevé appuyé et une action seulement au passage relâché → appuyé."],
 'c-types-echantillons':[
 'Un entier suffisamment précis pour une lecture suffit-il pour la somme de plusieurs lectures ?',
 'Repère les grandeurs qui n’ont pas la même plage maximale.',
 'Dans un modèle papier, chaque échantillon entier vaut entre 0 et 255. Estime la plus grande somme de quatre échantillons et compare-la à la plage d’un champ qui code une seule lecture.',
 'Quatre valeurs peuvent totaliser 1 020. Le champ qui représente 0 à 255 ne suffit pas pour l’accumulation. Choisir le type de l’accumulateur d’après une borne de la somme, et non le type de ses termes.',
 'Un programme fait la moyenne de huit codes non signés de 10 bits (chacun va de 0 à 1 023 inclus). Avant de coder, donne la somme maximale et indique quoi surveiller à la division.',
 'Chaque terme non signé est au plus 1 023, donc la somme au plus 8 184. Choisir une représentation qui couvre cette plage. Prévoir la convention d’arrondi ou de division entière pour ne pas annoncer une précision qui n’existe pas.',
 'Pourquoi la moyenne peut-elle rester dans la plage initiale alors que le calcul intermédiaire exige plus de bits ?',
 'La somme s’étend avec le nombre d’éléments ; la division par ce nombre ne vient qu’après cette étape.',
 "Quatre valeurs entières non signées, chacune entre 0 et 255. Le format d’entrée peut représenter au plus 255. Calcule la borne pour la somme ; aucune mesure réelle n’est invoquée."],
 'c-memoire':[
 'Pourquoi un tableau et une vue sur ses éléments ne répondent-ils pas seuls à la même question de taille ?',
 'Dans un dessin, distingue la zone qui contient les valeurs, un repère de départ et le nombre d’éléments traitables.',
 'Dessine un tableau de cinq valeurs et une vue sur les trois premières. Donne à une fonction la vue et le nombre 3 ; compare avec un contrat qui reçoit toute la collection.',
 'Dans une fonction de style C recevant une adresse d’élément, cette adresse ne fournit pas la longueur logique de la vue. La longueur doit faire partie du contrat, ou être encodée par une structure prévue pour cela. Sur papier, ne suivre que les trois valeurs déclarées.',
 'Un calcul doit comparer trois mesures d’une fenêtre de cinq avec une deuxième fenêtre de quatre. Que transmettre pour rendre les deux limites explicites ?',
 'Transmettre pour chaque fenêtre le début valide et le nombre d’éléments, vérifier ces informations auprès du code qui construit la vue, et refuser le calcul si le contrat exige des tailles égales.',
 'Pourquoi est-il utile de distinguer capacité disponible et nombre de valeurs valides ?',
 'Une allocation peut réserver davantage de place que le jeu de données. Le calcul ne doit prendre en compte que les valeurs présentes selon le contrat.',
 "Tableau [10,20,30,40,50], vue sur ses trois premières valeurs. Une fonction reçoit l’adresse de départ et la longueur logique 3 ; aucun autre élément ne fait partie de la vue."],
 'automates-evenements':[
 'Pourquoi le même événement peut-il produire des réponses différentes à deux moments ?',
 'Imagine un musée avec un atelier ouvert ou fermé. Prédis ce que signifie « demande d’entrée » dans chaque état.',
 'Trace atelier fermé, ouverture, demande, fermeture, demande. Sépare l’événement observé, l’état en cours et l’action attendue.',
 'La première demande après ouverture peut être acceptée. À l’état fermé, la demande doit être refusée ou mise en attente selon une règle explicite, sans ouvrir l’atelier par effet de bord. Un automate décrit le comportement comme une fonction de l’événement et de l’état.',
 'Une bibliothèque reçoit un paiement fictif après l’annulation d’une réservation. Quelle transition refuserais-tu et quelle trace garderais-tu ?',
 'Refuser le passage implicite d’annulé à confirmé. Enregistrer événement et raison du refus, puis appliquer le traitement de remboursement ou signalement prévu. Le retour après annulation ne doit pas contredire le contrat.',
 'Que faut-il écrire pour un événement possible dans un état où aucune action active n’est permise ?',
 'Une règle explicite de maintien, de rejet ou de signalement ; un cas oublié rend les traces ambiguës.',
 "Départ : atelier fermé. Événements : ouverture, demande d’entrée, fermeture, deuxième demande. Règle du dossier : si fermé, une demande n’ouvre pas l’atelier ; annonce si elle est refusée ou mise en attente."],
 'temps-sans-blocage':[
 'Si une animation attend une seconde, l’interface doit-elle devenir sourde aux clics pendant cette seconde ?',
 'Prévois ce qu’une attente bloquante ferait aux demandes arrivées avant l’échéance.',
 'Trace une animation toutes les 1 000 ms et un clic arrivé à 300 ms. Compare une attente continue à une boucle qui vérifie régulièrement les échéances et laisse traiter les autres événements.',
 'Le clic peut être traité avant l’image suivante si on mémorise une échéance et que la boucle continue. Une solution non bloquante ne garantit pas une précision infinie : la durée d’un autre traitement et la fréquence de passage comptent.',
 'Un tableau de bord rafraîchit ses chiffres chaque seconde mais doit rester réactif aux changements de page. Propose un test qui distingue attente bloquante et déclenchement par échéance.',
 'Injecter un changement de page au milieu de l’intervalle et comparer le temps de prise en compte. Mesurer séparément retard de l’événement et délai de rafraîchissement ; vérifier aussi que la boucle n’exécute pas la même échéance plusieurs fois.',
 'Pourquoi comparer un temps écoulé à une période ne signifie-t-il pas que l’action part à la milliseconde exacte ?',
 'La décision n’est prise qu’au prochain passage de la boucle, qui peut lui-même prendre du temps.',
 "Une image est prévue chaque 1 000 ms ; un clic arrive à 300 ms. Compare une attente continue à une boucle qui peut traiter le clic avant de remettre l’image à jour."],
 'cpp-boucle-embarquee':[
 'Deux tâches rapides séparément peuvent-elles se gêner quand elles partagent la même boucle ?',
 'Établis quel temps il faut observer pour juger la réactivité d’un affichage simulé.',
 'Trace trois services fictifs : lire un bouton, calculer une moyenne et afficher. Si un rafraîchissement prend 80 ms, situe une demande arrivée juste après son départ.',
 'Une boucle traite les tâches successivement si elle n’est pas interrompue ; une étape longue retarde les autres. Séparer lecture, calcul et rendu aide à mesurer le point de blocage. Cela ne transforme pas à lui seul un programme en système temps réel.',
 'Un graphique se rafraîchit souvent alors que les données ne changent presque jamais. Quelles deux hypothèses testerais-tu pour expliquer un délai de réponse ?',
 'Comparer un rendu conditionné au changement et un traitement par lots plus courts, en mesurant la durée de chaque étape. Un essai à charge normale ne suffit pas à établir une borne de délai dans tous les cas.',
 'Quel indicateur regarder en plus du temps moyen d’un tour de boucle ?',
 'Un retard maximal observé ou un quantile élevé, en précisant la charge. Une moyenne courte peut cacher des blocages occasionnels.',
 "Simulation : lire un bouton, calculer une moyenne et afficher sont trois étapes successives. Le rafraîchissement dure 80 ms et ne peut pas être interrompu ; considère une demande survenant juste après son départ."],
 'trames-telemetrie':[
 'Un message qui a une longueur correcte est-il forcément interprétable ?',
 'Repère les autres éléments du contrat de lecture avant de considérer les valeurs numériques.',
 'Compare deux messages virtuels de trois champs : version connue en degrés et version inconnue avec le même nombre de valeurs. Vérifie versions, unités et bornes sur papier.',
 'La longueur vérifie la forme, pas le sens. Il faut reconnaître la version puis interpréter chaque unité et vérifier les valeurs selon le schéma. Un contrôle d’intégrité simple détecte certaines erreurs accidentelles, pas la signification ni la provenance d’un message.',
 'Deux appareils d’un simulateur envoient la même valeur brute, l’un en entier Celsius, l’autre en dixièmes. Comment éviter une moyenne incohérente sans deviner le format ?',
 'Déclarer la version ou l’unité dans un contrat vérifié et réserver un rejet aux formats inconnus. Tester la même valeur brute avec les deux contrats pour confirmer la conversion ou le refus prévu.',
 'Pourquoi un message intact peut-il rester inutilisable pour le programme qui le reçoit ?',
 'Son format ou sa version peut être inconnu. L’intégrité du transport ne garantit pas la compatibilité des données.',
 "Deux triplets fictifs [version, valeur, contrôle] : [1,22,23] et [2,22,24]. Seule la version 1 est admise : valeur entière de 0 à 40 °C, contrôle = (version + valeur) modulo 256. Ne suppose pas que la version 2 a la même unité."],
 'integration-relecture':[
 'Un tableau final est faux alors que tous les tests unitaires passent. Quelle jonction vérifier d’abord ?',
 'Décris une trace courte qui rende visibles les transformations entre les modules.',
 'Imagine une lecture qui renvoie 250 cm, un calcul qui attend des mètres, et un afficheur qui ajoute « m ». Suis la valeur et l’unité à chaque frontière plutôt que de regarder seulement l’écran.',
 'Chaque module peut satisfaire son contrat isolément alors que les conventions entre eux diffèrent. On vérifie l’interface sur un cas complet, puis le module ou l’adaptation où la convention est rompue. Un test de bout en bout ne remplace pas les tests isolés, il met d’autres défauts en évidence.',
 'Dans un système de médiathèque fictif, le rapport donne un prêt de trop après une reprise d’import. Quels deux contrôles permettent de localiser l’écart ?',
 'Vérifier le nombre d’identifiants uniques sortant de l’import, puis celui reçu par le calcul de synthèse. Répéter avec un petit lot où la ligne frontière est connue ; observer si le doublon naît avant ou après la jonction.',
 'Pourquoi conserver aussi un test de bout en bout quand chaque transformation est déjà testée ?',
 'Il vérifie le passage effectif des données et conventions entre modules, pas seulement la correction interne des modules.',
 "Le lecteur renvoie 250 cm, le calcul attend des mètres et l’afficheur ajoute « m ». Suis la valeur et l’unité à chaque jonction."]
}});

/* Le quiz renvoie au raisonnement qui le justifie, pas à une section fixe. */
registerA1CharterInstaller(()=>{
 const quizTargets={python:1,tests:1,embarque:0,'python-journal':0,'c-types-echantillons':3,
  'cpp-boucle-embarquee':3,'modules-purs':3,'exceptions-contrats':1,'structures-index':2,
  'fichiers-csv':1,'cout-algorithmes':0,'tests-contrat':1,'recherche-dichotomique':1,
  'tris-invariants':1,'piles-files':0,'graphes-bfs':3,'sql-integrite':1,
  'projet-reproductible':3,'octets-formats':0,'c-memoire':1,'automates-evenements':2,
  'temps-sans-blocage':1,'trames-telemetrie':1,'integration-relecture':2};
 const prerequisites={
  'recherche-dichotomique':'Lire une liste triée et savoir que les indices de n éléments vont de 0 à n−1. Ici [g, d[ signifie que g est inclus et d exclu.',
  'graphes-bfs':'Savoir ajouter en fin et retirer en tête dans une file. Une arête est une liaison entre deux sommets ; le cours précise quand compter chaque arête pour une unité.',
  'sql-integrite':'Lire un tableau avec en-têtes et distinguer un identifiant unique d’une valeur mesurée. Aucune syntaxe SQL à mémoriser avant le cours.',
  'octets-formats':'Savoir multiplier par 2 et lire un entier naturel. Un bit a deux valeurs ; un octet du dossier en regroupe huit. L’hexadécimal est introduit dans le cours.',
  'c-memoire':'Savoir qu’un tableau de n éléments est indexé de 0 à n−1. Un pointeur est une valeur qui désigne un objet ; un pointeur non nul n’est pas à lui seul une taille.'
 };
 for(const [id,index] of Object.entries(quizTargets)){
  const lesson=locateLesson('informatique',id)?.lesson;
  if(!lesson?.sections[index])throw Error('Renvoi manquant Informatique : '+id);
  lesson.assessmentGuide.quiz=index;
  if(prerequisites[id])lesson.prerequisite=prerequisites[id];
 }
});
registerA1CharterCases({informatique:{
 'modules-purs':[
  'Tutoriel officiel Python Software Foundation, §6.1.1, consulté le 4 décembre 2026',
  'Modules · Executing modules as scripts','https://docs.python.org/3/tutorial/modules.html#executing-modules-as-scripts',
  'Le tutoriel distingue l’exécution directe et l’import. Pour le vérifier sans fichier de mesures, place un appel d’affichage dans une fonction main gardée par le test du nom du module. Compare l’import dans un processus neuf et le lancement du même module comme script : seul le second doit appeler main.',
  'L’import peut tout de même exécuter des instructions de niveau supérieur hors de cette garde. Paraphrase et exemple original ; lien vers la documentation, aucun extrait reproduit.'
 ],
 'fichiers-csv':[
  'Documentation de référence Python Software Foundation, module csv, consultée le 4 décembre 2026',
  'csv.reader et DictReader','https://docs.python.org/3/library/csv.html#csv.reader',
  'La documentation traite séparément le dialecte, les guillemets et la lecture. Dans notre ligne fictive « Hall, nord » suivie d’une mesure, la virgule dans le nom appartient au champ si celui-ci est cité correctement. La virgule après le guillemet ferme le premier champ. Une conversion numérique vient ensuite.',
  'Une ligne correctement découpée ne prouve ni la présence du bon en-tête, ni la validité de la mesure. Paraphrase et cas inventé ; lien, sans reproduction.'
 ],
 'sql-integrite':[
  'Documentation officielle de SQLite, sections 1 et 2, consultée le 4 décembre 2026',
  'SQLite Foreign Key Support','https://www.sqlite.org/foreignkeys.html',
  'La documentation illustre le lien entre un morceau et son artiste. Transpose-le à un relevé et son capteur : dans notre tableau fictif, un relevé du capteur A17 ne peut être rattaché à un capteur absent. Si la colonne accepte NULL, l’absence explicite reste distincte d’un identifiant inconnu ; ajoute une obligation de valeur si ton contrat l’exige.',
  'Dans SQLite, vérifier l’activation des clés étrangères pour la connexion ; ne pas supposer que le comportement d’un autre moteur est le même. Paraphrase et cas inventé ; lien, sans reproduction.'
 ],
 'tris-invariants':[
  'Guide officiel Python Software Foundation, « Sort Stability and Complex Sorts », consulté le 4 décembre 2026',
  'Sorting Techniques · Stabilité','https://docs.python.org/3/howto/sorting.html#sort-stability-and-complex-sorts',
  'Le tri Python documente la stabilité : deux éléments de clé égale gardent leur ordre relatif. Sur trois fiches fictives F1(7), F2(3), F3(7), demande ce que l’on peut conclure en triant par note : F2 arrive en tête et F1 doit rester avant F3. Explique pourquoi regarder seulement les notes ne détecterait pas leur inversion.',
  'C’est une garantie de l’outil documenté, pas de tout algorithme de tri. Paraphrase et données fictives ; lien, sans reproduction.'
 ]
}});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "informatique": {
    "fichiers-csv": [
      "Une virgule dans un nom n’ajoute pas une colonne",
      "Fichier fictif avec séparateur virgule et guillemets : en-tête site,valeur,unite ; ligne 1 : \"Salle, nord\",205,dixieme_C ; ligne 2 : Sud,21,C. Le contrat impose de normaliser en degrés Celsius.",
      "La première virgule est entre guillemets : le site vaut « Salle, nord » ; la ligne contient trois champs, pas quatre. Un lecteur CSV respecte cette règle, alors que découper à chaque virgule échoue. Convertis ensuite 205 dixièmes en 20,5 °C et laisse 21 °C inchangé. La moyenne des deux observations valides est (20,5+21)/2 = 20,75 °C. Un en-tête correct et un fichier lisible ne garantissent pas la validité de l’unité : en cas d’unité inconnue, signale le rejet plutôt que de deviner.",
      "Documentation Python, module csv · dialectes et guillemets",
      "https://docs.python.org/3/library/csv.html"
    ],
    "sql-integrite": [
      "Compter les mesures sans inventer une lecture",
      "Table fictive Stations : A, B. Table Mesures : (id 1, station A, valeur 0) et (id 2, station A, valeur NULL), aucune ligne B. On joint les mesures à droite par LEFT JOIN, puis on regroupe par station.",
      "A garde deux lignes ; B reste affichée avec une ligne de jointure aux colonnes droites NULL. Pour A, COUNT(*) = 2, COUNT(id de mesure) = 2, COUNT(valeur) = 1 et AVG(valeur) = 0. Pour B, ces résultats valent 1, 0, 0 et NULL. Une moyenne nulle pour A est un résultat ; pour B, aucune moyenne ne peut être calculée. Le groupe de B est conservé sans créer une mesure réelle.",
      "SQLite, fonctions d’agrégation · COUNT et AVG",
      "https://www.sqlite.org/lang_aggfunc.html"
    ],
    "tests-contrat": [
      "Écrire la sortie attendue avant de lancer le test",
      "Dans un catalogue fictif, le rapport ne doit afficher que les titres disponibles, par titre croissant. Données : Atlas indisponible, Zèbre disponible, Boréal disponible, dans cet ordre. Aucune égalité de titres ici.",
      "Écris d’abord la sortie attendue : Boréal, puis Zèbre. Une variante qui oublie le filtre sort Atlas, Boréal, Zèbre ; une variante qui oublie le tri sort Zèbre, Boréal. La liste choisie distingue donc les deux erreurs. Une liste déjà rangée et entièrement disponible passerait dans les deux variantes défectueuses. Pour une égalité de titre, un autre cas doit éprouver le départage effectivement prévu.",
      "Documentation Python, Sorting HOWTO · clé et stabilité",
      "https://docs.python.org/3/howto/sorting.html"
    ]
  }
});

// Approfondissement : ajouter au raisonnement sans déplacer les sections annotées.
const informatiqueA1WorkedCases={
 "python": [
  "Fonctions",
  "Exemple guidé. Avec [0, None, 6], la règle « garder les nombres et écarter seulement None » donne deux valeurs : 0 et 6. La moyenne est 3, avec un rejet. Un test Python if x supprimerait aussi le vrai zéro : la somme resterait 6 mais la moyenne deviendrait 6. Dans ce modèle, teste explicitement x is not None et renvoie une absence de moyenne s’il ne reste aucune valeur."
 ],
 "tests": [
  "Jeu de tests",
  "Exemple guidé. Contrat : un score est accepté de 0 à 100 inclus. Les cas −1, 0, 100 et 101 attendent respectivement refus, acceptation, acceptation, refus. Si <= 100 devient < 100, c’est 100 seul qui distingue les deux versions dans ce jeu. Écris les réponses attendues avant de lancer le programme : recopier sa condition dans le test peut reproduire la même faute."
 ],
 "embarque": [
  "Boucle de contrôle",
  "Exemple guidé. Dans une interface simulée, la touche A est relâchée, pressée pendant trois relevés, puis relâchée. Une notification par relevé donne trois messages ; une notification par passage relâché → pressé donne un message. La comparaison suppose l’état initial connu et des relevés assez fréquents pour observer les passages ; elle ne vérifie pas les rebonds d’un bouton physique."
 ],
 "python-journal": [
  "Exercice corrigé : ordre et doublons",
  "Exemple guidé. Journal fictif : identifiant t7 à 20, t8 à 20, puis t7 à 20 après relance. La clé stable donne deux événements distincts, pas un seul relevé. Si t7 revient à 21, signale un conflit de données plutôt que de choisir silencieusement le premier ou le dernier. Garde la trace brute et distingue répétition identique et collision sur la clé."
 ],
 "c-types-echantillons": [
  "Dimensionner l’accumulateur",
  "Exemple guidé. Pour huit échantillons de 0 à 255, le maximum est 8 × 255 = 2 040. Une valeur tient sur 8 bits non signés, la somme exige au moins 11 bits : 2¹¹ − 1 = 2 047. Un accumulateur uint16_t, s’il est disponible, couvre donc cette somme. Sans borne sur le nombre d’échantillons, le choix du type ne garantit plus l’absence de dépassement."
 ],
 "cpp-boucle-embarquee": [
  "Exercice corrigé : budget temporel",
  "Exemple guidé. Dans une boucle fictive sans interruption, un rendu commence à t=20 ms, dure 65 ms, et le clavier est interrogé juste après. Une touche arrive à t=21 ms : première détection possible à t=85 ms, soit 64 ms plus tard. Ce calcul repère le blocage dans cette trace, pas une latence maximale garantie pour tous les systèmes."
 ],
 "modules-purs": [
  "Une fonction et son contrat",
  "Exemple guidé. Une fonction reçoit (2 ; 4) en mètres et renvoie la moyenne 3. L’écran peut afficher « 3 m » ou « 300 cm » sans modifier le résultat du calcul ni relire un fichier. Teste aussi [] : le contrat doit prévoir une absence de moyenne ou une erreur explicite. Le test du calcul n’atteste ni la bonne lecture d’un fichier ni la bonne unité affichée."
 ],
 "exceptions-contrats": [
  "Capturer à la bonne frontière",
  "Exemple guidé. Pour une distance numérique finie de 0 à 4000 mm, float(\"nan\") réussit : le problème n’est pas un échec de conversion. Rejette le résultat après math.isfinite, et distingue ce motif du champ vide et du 4001 hors borne. 0 et 4000 sont valides. Une exception de conversion levée par « abc » ne doit pas faire passer une erreur sans rapport pour un rejet ordinaire."
 ],
 "structures-index": [
  "Dictionnaire : une clé, une valeur",
  "Exemple guidé. Après C:3, C:3 et D:8, le journal contient trois arrivées et l’index {C:3, D:8} décrit seulement le dernier état. Pour compter les événements, lis les trois entrées ; pour compter les appareils, lis deux clés ; pour connaître le dernier D, consulte sa clé. Si les deux C ont des identifiants d’événement différents, la répétition de valeur n’autorise pas leur fusion."
 ],
 "fichiers-csv": [
  "Lire les champs sans découper naïvement",
  "Exemple guidé. La ligne 18,\"salle, est\",0.00 contient trois champs, pas quatre. Un lecteur CSV renvoie 18, « salle, est » et « 0.00 ». La validation vient ensuite : si le schéma dit « distance en mètres », 0.00 est un zéro valide sous une borne inclusive ; si le champ est vide, c’est un manque. Conserver le nom d’unité dans le schéma évite d’utiliser des millimètres comme des mètres."
 ],
 "cout-algorithmes": [
  "Une borne ne donne pas une seconde",
  "Exemple guidé. Un catalogue de 200 lignes reçoit 50 recherches absentes. Sans index, 10 000 lignes lues ; avec index, 200 à la construction et 50 recherches par clé sous le modèle annoncé. Ces nombres ne donnent pas un rapport de temps : une lecture et une recherche n’ont pas le même coût, et l’index occupe de la mémoire. Avec une seule recherche, construire l’index ne fait pas économiser ce balayage initial."
 ],
 "tests-contrat": [
  "Vérifier le test lui-même",
  "Exemple guidé. Contrat : renvoyer le dernier relevé valide d’une liste. (8 ; 8) ne distingue pas un retour systématique du premier d’un retour du dernier. (4 ; 9) attend 9 et détecte précisément cette régression. Garde aussi un test sur liste vide si le contrat l’autorise : c’est un comportement distinct que le deuxième cas ne suffit pas à vérifier."
 ],
 "recherche-dichotomique": [
  "Tracer avant d’écrire",
  "Exemple guidé. Pour chercher la première position dont la valeur est au moins 5 dans (2 ; 5 ; 5 ; 9), pars de [0,4[. Le milieu 2 vaut 5 : fixe droite à 2. Le milieu 1 vaut 5 : droite à 1. Le milieu 0 vaut 2 : gauche à 1. Résultat : indice 1. Pour chercher 10, la position serait 4, hors liste ; teste cette borne avant de vérifier l’égalité."
 ],
 "tris-invariants": [
  "Pourquoi garder un ordre entre ex æquo ?",
  "Exemple guidé. Trier [('Lina',2), ('Sam',1), ('Jo',2)] par la deuxième valeur donne Sam, Lina, Jo avec un tri stable. Sam, Jo, Lina est aussi trié par nombre, mais a inversé les ex æquo. Écris un test qui compare les identifiants, pas seulement (1 ; 2 ; 2) : sinon il ne peut pas vérifier la stabilité."
 ],
 "piles-files": [
  "Même contenu, ordre différent",
  "Exemple guidé. Avec les actions ouvrir A, ouvrir B, ouvrir C, une file de traitement sert A en premier ; une pile d’annulation retire C en premier. Après deux retraits, il reste respectivement C ou A. Définis la réponse d’une structure vide séparément ; ne suppose pas qu’une valeur inventée représente un élément réel."
 ],
 "graphes-bfs": [
  "Ne pas généraliser à des poids",
  "Exemple guidé. Dans un plan fictif, X→Z coûte 9 minutes et X→Y→Z coûte 2 puis 3 minutes. Une exploration par couches privilégie une arête, mais le détour dure 5 minutes. Si chacune des trois arêtes coûtait 2 minutes, le chemin direct serait aussi le plus rapide. Annonce la mesure à optimiser avant d’adopter un algorithme."
 ],
 "sql-integrite": [
  "Déclarer ce que l’on attend",
  "Exemple guidé. Dans SQLite, avec PRAGMA foreign_keys=ON, un prêt pour le lecteur 2 existant est permis ; pour 99 absent, l’insertion échoue. La clé étrangère vérifie la référence, pas l’identité de la personne qui a réellement emprunté. Si le contrat du lot est « tout ou rien », annule la transaction après le rejet pour ne pas conserver le prêt précédent seul."
 ],
 "projet-reproductible": [
  "Tracer sans révéler les données",
  "Exemple guidé. Un tableau final dit « 2,5 m ». La recette archivée indique (200 ; 300) en cm, division de chaque valeur par 100, moyenne simple. On peut refaire le calcul et trouver 2,5 m ; la capture seule ne permet pas de vérifier la conversion. Un jeu synthétique peut documenter le test sans partager de données personnelles ; vérifier la recette ne prouve pas l’exactitude des mesures de départ."
 ],
 "octets-formats": [
  "L’ordre des octets change la valeur",
  "Exemple guidé. La suite 02 10 en hexadécimal donne 2 × 256 + 16 = 528 en poids fort d’abord, et 16 × 256 + 2 = 4 098 dans l’autre ordre. Le signe et l’échelle ne sont pas déduits de ce calcul. Pour vérifier une lecture, confronte-la à une valeur témoin dont l’ordre et la convention sont documentés."
 ],
 "c-memoire": [
  "Vérifier la borne avant de lire",
  "Exemple guidé. Une vue de longueur 3 sur (2 ; 4 ; 6 ; 8 ; 10) autorise les indices 0, 1 et 2. La valeur 8 pourrait exister dans le tableau d’origine, mais l’indice 3 est hors du contrat de cette vue. Vérifie la borne avant toute lecture et traite la vue vide sans essayer d’accéder au premier élément. L’adresse utile seule ne prouve ni la longueur ni la durée de vie."
 ],
 "automates-evenements": [
  "Écrire une table avant de coder",
  "Exemple guidé. Au départ fermé, une demande est refusée. Après ouvrir, une demande est acceptée ; après fermer, la même demande est refusée. La demande ne change pas l’état dans cet automate. Écrire ces trois lignes distingue la décision d’un effet de bord, et tester seulement le cas ouvert laisserait passer une acceptation fautive en état fermé."
 ],
 "temps-sans-blocage": [
  "Tester sans temporisation réelle",
  "Exemple guidé. Horloge simulée : images dues à 2 000 et 3 000 ms, clic à 2 400 ms. Si la boucle consulte l’horloge et traite le clic à 2 410 ms, il attend 10 ms ; si elle dort jusqu’à l’image suivante, il peut attendre 600 ms. Inscris des temps de test dans le programme plutôt que d’attendre réellement ; un rendu long peut encore retarder la boucle."
 ],
 "trames-telemetrie": [
  "Vérifier dans un ordre défini",
  "Exemple guidé. Contrat papier : triplet version, valeur, contrôle ; version attendue 1, valeur de 0 à 100, contrôle = (version + valeur) modulo 256. (1 ; 0 ; 1) est valide ; (2 ; 0 ; 2) a un contrôle cohérent mais une version inconnue ; (1 ; 101 ; 102) est hors plage. Un contrôle arithmétique ne remplace ni le schéma ni l’authentification."
 ],
 "integration-relecture": [
  "Tester aux frontières",
  "Exemple guidé. Le lecteur fournit 180 cm ; la fonction de calcul reçoit des mètres et la sortie multiplie par deux. Attendu du test complet : 3,6 m. Si le lecteur envoie directement 180, les tests isolés peuvent passer mais la sortie devient 360 m. Tester une valeur où la conversion change le nombre repère cette erreur, contrairement à un scénario composé seulement de zéros."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==='informatique')?.lessons||[];
 for(const lesson of lessons){
  const example=informatiqueA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre d’informatique indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
