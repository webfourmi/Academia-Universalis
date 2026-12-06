registerA1CharterInstaller(()=>{
 const worked=id=>informatiqueA1WorkedCases[id][1];
 installEditorialChapters(campusCatalog().find(course=>course.key==='informatique').lessons,{
  python:{
   sections:{
    'Types et données':`Tu reçois trois distances d’un atelier. La première vaut 0 m, la deuxième manque et la troisième vaut 6 m. Pour analyser ce lot, il faut représenter une lecture nulle et une absence avec des valeurs distinctes. En Python, 0 représente ici une distance, tandis que None sert à signaler une lecture absente. La liste garde leur ordre d’arrivée et le nom distance_m rappelle l’unité attendue. [1]

Un entier convient à un compteur. Un nombre à virgule flottante permet de représenter une distance avec une précision limitée. Une valeur booléenne, True ou False, exprime une condition. Quand tu choisis un type, demande-toi à quelles opérations la valeur doit servir et quelle convention déclare les données manquantes.`,
    'Séquence, condition et boucle':`Pour traiter les trois lectures, commence avec une somme et un compteur à zéro. Une boucle for visite chaque élément une fois. À chaque tour, une condition décide si la lecture doit entrer dans le calcul. Pour 0, la condition « la lecture est présente » est vraie. La somme reste à 0, mais le compteur passe à 1. Pour None, les deux valeurs restent inchangées. Pour 6, la somme atteint 6 et le compteur 2.

La trace permet de voir où corriger le programme. Avec if x, le zéro et None sont tous deux traités comme faux. Une condition x is not None exprime le choix précis de conserver les zéros lorsqu’on a déjà vérifié que les autres valeurs sont des mesures valides. [1]`,
    'Fonctions':`Une fonction reçoit les données par ses arguments, puis rend un résultat à l’appelant par return. Pour pouvoir la tester, fixe son contrat avant d’écrire le corps. Déclare ce qui entre, l’unité du résultat et ce qui arrive si aucune valeur ne reste. Un appel de calcul peut alors être repris dans un rapport ou dans un programme qui affiche un écran sans répéter la logique.

${worked('python')}`,
    'Exemple et limites':`Dans le programme exécutable ci-dessous, les distances reçues sont déjà valides et exprimées en mètres. Rejoue le calcul pour 0,2, 0,3 et 0,4 m. La somme atteint successivement 0,2, 0,5 et 0,9 m. La longueur de la liste vaut 3, donc la moyenne vaut 0,3 m. Essaie ensuite une liste vide pour observer l’exception prévue par le contrat. Une moyenne décrit un niveau global. Pour savoir si une mesure isolée est descendue sous un seuil, il faut examiner les valeurs individuellement.`
   },
   questions:[
    ['Les données sont 0 m, None et 6 m. Seule None doit être écartée. Quelle moyenne obtient-on ?', ['6 m','3 m','2 m'],1,'On garde deux mesures, 0 et 6. La somme vaut 6 et le diviseur vaut 2.','Séquence, condition et boucle'],
    ['Les entrées valides sont des distances ou None. Quel test garde explicitement le zéro ?', ['if x is not None:','if x:','if x > 0:'],0,'Zéro est une distance présente. La condition teste seulement la valeur réservée aux absences.','Séquence, condition et boucle'],
    ['Quel mot-clé transmet le résultat d’une fonction au programme qui l’appelle ?', ['for','if','return'],2,'return transmet la valeur et termine l’exécution de la fonction à cet endroit.','Fonctions'],
    ['Les séries (0, 6) et (3, 3) ont toutes deux une moyenne de 3 m. Que faut-il examiner pour repérer une lecture sous 1 m ?', ['Les mesures individuelles ou leur minimum.','Seulement la moyenne.','Seulement le nombre de lectures.'],0,'Le minimum distingue ici 0 m et 3 m, alors que la moyenne est identique.','Exemple et limites']
   ]
  },
  'modules-purs':{
   sections:{
    'Séparer les responsabilités':`Le même calcul de moyenne doit servir dans un fichier de rapport et dans un petit écran. Décompose alors le trajet des données. Une première partie lit et valide les entrées, une deuxième reçoit les distances en mètres et les combine, une troisième choisit comment les présenter. Si le format du fichier change, tu peux remplacer la lecture avant de vérifier, avec le même test, que le calcul reste correct.

Dans ce cours, on appelle pure une fonction qui dépend de ses arguments et n’a aucun effet observable sur son environnement. Par exemple, calculer une moyenne sur deux valeurs déjà fournies ne demande ni fichier ni affichage. Un test peut lui donner les valeurs directement.`,
    'Le rôle d’un module':`Un module Python regroupe du code dans un fichier importable. Si rapport.py importe une fonction définie dans analyse.py, Python exécute les instructions de niveau supérieur du module lors de son premier chargement normal. Les définitions rendent alors les fonctions disponibles. Un print placé seul à ce niveau déclenche déjà un affichage pendant l’import, avant tout appel à la fonction recherchée. [1]`,
    'Entrée du programme':`La condition if __name__ == "__main__" désigne le cas où le fichier est exécuté comme point d’entrée. Place sous cette condition l’appel à main, la fonction qui organise la lecture et l’affichage. Tu peux alors exécuter le fichier pour lancer l’application et l’importer dans un test pour appeler le calcul seul. Vérifie ces deux usages. [1]`,
    'Une fonction et son contrat':`La fonction du cours reçoit des distances déjà validées en mètres. Si l’appel contient deux valeurs, le compteur de données vaut deux et le résultat garde l’unité d’entrée. Quand la liste est vide, le contrat annonce ValueError. Ce choix donne à l’appelant une façon de traiter une absence de données avant de choisir son message.

${worked('modules-purs')}`
   },
   questions:[
    ['Quel rôle doit convertir l’affichage de 3 m en « 300 cm » si le calcul rend toujours des mètres ?', ['L’import du module.','Le test de fichier absent.','La présentation.'],2,'Le format et l’unité d’affichage relèvent de la présentation. Le contrat du calcul peut rester exprimé en mètres.','Séparer les responsabilités'],
    ['analyse.py contient un print au niveau supérieur. Que se passe-t-il lors de son premier import normal ?', ['print est toujours ignoré.','Le print s’exécute pendant le chargement.','Toute fonction définie dans le fichier est appelée.'],1,'Le chargement exécute les instructions de niveau supérieur. Une définition crée la fonction sans exécuter son corps.','Le rôle d’un module'],
    ['Où placer l’appel à main pour qu’il s’exécute quand on lance le fichier, tout en permettant de l’importer ?', ['Sous if __name__ == "__main__".','Avant toutes les définitions.','Dans la fonction de calcul elle-même.'],0,'Lors d’un import normal, __name__ vaut le nom du module. La condition sélectionne l’exécution comme point d’entrée.','Entrée du programme'],
    ['Le contrat de moyenne_m prévoit ValueError s’il n’y a aucune distance. Quel résultat contrôler pour une liste vide ?', ['Le signalement ValueError.','Un résultat arbitraire de 0 m.','Une lecture automatique dans un autre fichier.'],0,'Le résultat du test découle de la règle annoncée pour une entrée vide.','Une fonction et son contrat']
   ]
  },
  'exceptions-contrats':{
   sections:{
    'Cas nominal et contrat':`Un enregistreur reçoit du texte comme "250" et doit produire une distance en mètres. Dans cet exercice, la valeur écrite en millimètres doit être finie et comprise entre 0 et 4000 inclus. Pour "250", la conversion donne 250,0 mm et la division par 1000 donne 0,25 m. Le contrat précise donc le type d’entrée, le domaine autorisé et l’unité de sortie.`,
    'Une conversion réussie ne valide pas la mesure':`La fonction float reconnaît aussi certaines écritures de l’infini et de NaN. Convertir et valider sont deux opérations successives. Après la conversion, math.isfinite écarte ces valeurs particulières. On compare ensuite la valeur à 0 et 4000. Le texte "4000" passe et produit 4 m. "4001" est numérique et fini, mais dépasse la borne. [1]`,
    'Capturer à la bonne frontière':`Entoure de try l’opération dont tu veux expliquer l’échec. Si un texte invalide provoque ValueError dans float, tu peux enrichir le message avec le numéro de ligne. L’écriture raise … from erreur garde la cause accessible lors du diagnostic. Si un calcul placé plus loin échoue, un traitement trop large pourrait le présenter à tort comme une mauvaise cellule du fichier. [1]

${worked('exceptions-contrats')}`,
    'Rejet ou arrêt':`Une mauvaise cellule peut devenir une ligne rejetée avec sa position et son motif si le protocole autorise de continuer. Un fichier introuvable empêche d’examiner l’ensemble du lot. Fais remonter cette erreur de chargement pour que le rapport indique pourquoi il manque. La liste des mesures acceptées peut être vide dans les deux cas, mais le diagnostic et la suite du travail diffèrent.`
   },
   questions:[
    ['Le texte "250" respecte le contrat en millimètres. Que renvoie la conversion en mètres ?', ['0,25 m','25 m','250 m'],0,'Un mètre vaut 1000 millimètres. Il faut diviser 250 par 1000.','Cas nominal et contrat'],
    ['Pour un domaine fini de 0 à 4000 mm inclus, quel motif de rejet convient à "4001" ?', ['Le texte ne représente aucun nombre.','Le fichier est absent.','Le nombre dépasse la borne supérieure.'],2,'La valeur 4001 se convertit et reste finie. La vérification de l’intervalle échoue ensuite.','Une conversion réussie ne valide pas la mesure'],
    ['À quel endroit capturer ValueError pour signaler précisément un texte impossible à convertir ?', ['Autour de l’appel à float qui lit ce texte.','Autour de l’application entière.','Autour de l’écriture de l’en-tête du rapport.'],0,'Le bloc étroit rattache le message à l’opération qui peut réellement échouer pour ce motif.','Capturer à la bonne frontière'],
    ['Une ligne contient un champ incorrect et le protocole permet de poursuivre. Quelle trace est adaptée ?', ['Remplacer systématiquement le champ par zéro.','Consigner le numéro et le motif, puis poursuivre la lecture.','Déclarer le fichier absent.'],1,'Le lot peut continuer tout en gardant la trace de ce qui a été écarté et pourquoi.','Rejet ou arrêt']
   ]
  },
  'structures-index':{
   sections:{
    'La liste pour garder la trace':`Trois lectures arrivent dans cet ordre. A mesure 120 mm, B mesure 200 mm, puis A mesure 125 mm. Une liste conserve les trois couples et leur ordre. Elle permet de rejouer le journal ou de rechercher la mesure précédente. Pour atteindre toutes les lectures de A dans ce journal, un parcours simple vérifie la clé de chaque couple. [1]`,
    'L’ensemble pour la présence':`Pour savoir quels capteurs ont parlé au moins une fois, construis l’ensemble des noms rencontrés. L’ajout de A a lieu deux fois dans le journal, mais l’ensemble final contient deux noms, A et B. Il répond à une question de présence. Pour retrouver un ordre ou un nombre d’arrivées par capteur, il faut conserver d’autres données. [1]`,
    'Dictionnaire : une clé, une valeur':`Un dictionnaire relie chaque clé à une valeur. Si tu affectes 125 à A après lui avoir associé 120, la recherche de A rend 125. C’est utile pour consulter le dernier état. Pour retrouver toutes les lectures, la valeur associée à A peut être la liste (120, 125). La liste d’origine garde toujours l’ordre global entre A et B.

${worked('structures-index')}`,
    'Index et compromis':`Un index est une représentation complémentaire qui accélère une famille de recherches. Construire l’index par nom exige un premier parcours, occupe de la mémoire et crée un objet à actualiser si le journal évolue. Pour une requête ponctuelle, parcourir le journal peut être le choix le plus simple. Une application qui demande souvent le dernier état de chaque capteur peut profiter de l’index, à condition de vérifier sa mise à jour après chaque arrivée. [2]`
   },
   questions:[
    ['Après les lectures A:120, B:200 et A:125, combien d’événements le journal doit-il garder ?', ['2','1','3'],2,'Le journal enregistre des arrivées. Deux événements du même appareil restent deux événements.','La liste pour garder la trace'],
    ['Quelle structure rend directement l’ensemble des noms apparus au moins une fois ?', ['Un ensemble construit à partir des noms.','Un compteur unique de toutes les lignes.','Le dernier couple de la liste.'],0,'L’ensemble donne ici A et B une seule fois chacun.','L’ensemble pour la présence'],
    ['Après trois affectations successives A:120, B:200 et A:125, que vaut A dans l’index du dernier état ?', ['Le couple (120, 125).','125.','120.'],1,'Une affectation ultérieure à la même clé remplace sa valeur. Pour garder l’historique, il faut en plus le journal ou des listes par clé.','Dictionnaire : une clé, une valeur'],
    ['Un index du dernier état existe déjà, puis le journal reçoit A:130. Quel contrôle évite de lire une ancienne valeur ?', ['Effacer les anciennes lignes du journal.','Remplacer les noms par leur ordre alphabétique.','Vérifier que l’index associe aussi 130 à A après l’ajout.'],2,'Le nouvel enregistrement doit être pris en compte par l’index employé pour répondre à la requête.','Index et compromis']
   ]
  },
  'python-journal':{
   sections:{
    'Contrat et conservation des données':`Cinq lignes arrivent d’un instrument. On veut un rapport exploitable et la possibilité de revoir une décision d’exclusion. Garde donc le journal brut et produis un objet dérivé. Le contrat du programme accepte des distances numériques entières ou flottantes, finies, comprises entre 0 et 4000 mm. Le résultat comporte d’un côté les distances valides en mètres, de l’autre l’indice et le motif des rejets.

L’ordre du journal est un renseignement de provenance. Si un autre rapport doit être classé par temps, sorted construit une nouvelle liste. Son tri est stable. Deux événements portant la même clé de temps restent dans leur ordre de départ. Conserve cet ordre quand tu veux retracer l’acquisition. [1, 3]`,
    'Exercice corrigé : ordre et doublons':`Un journal reçoit (20 ms, 120 mm), (10 ms, 130 mm), puis (20 ms, 119 mm). Pour une vue classée, commence par placer la lecture de 10 ms. Les deux autres ont la même clé de temps. Le tri stable laisse 120 mm avant 119 mm. Une horloge peut attribuer la même date à deux événements distincts. Pour les rapprocher ou déceler une répétition, cherche une clé qui identifie réellement l’événement. [3]

${worked('python-journal')}`,
    'Structurer avant de calculer':`Une liste garde les lignes dans l’ordre d’arrivée. Dans une ligne exploitable, un dictionnaire associe distance_mm à la mesure. L’indice du parcours donne la position dans le lot, à partir de zéro dans le programme. Seul un nom de champ déclaré peut servir d’entrée au calcul. Relever l’unité avant toute validation explique pourquoi 250 devient 0,25 m. [1]`,
    'Décomposer l’algorithme':`Suis les événements du programme. La mesure de 250 mm est valide et fournit 0,25 m. La ligne suivante n’a pas de valeur et prend le motif « absent ». À l’indice 2, −10 est hors domaine. À l’indice 3, NaN est non fini. La dernière lecture, 0 mm, fournit 0 m. On obtient deux mesures et trois rejets, ce qui correspond aux cinq lignes brutes.

Le même passage explique pourquoi un booléen ne doit pas compter comme une distance. Le code retient exactement les types int et float. Ce contrôle évite de traiter True comme 1 dans un langage où les booléens participent à certains calculs.`,
    'Prévoir les cas de test':`Vérifie le rapport entier, y compris les motifs et les indices. Ajoute une liste vide pour vérifier qu’elle produit deux listes vides, puis une lecture de 0 pour t’assurer que la branche « absent » ne capture pas ce cas. Compare aussi le journal au contenu original après l’appel. Un calcul qui obtient les bonnes valeurs en modifiant le journal empêcherait d’examiner la provenance plus tard. [2]`,
    'Interpréter et export':`Communique les mesures et la couverture de leur collecte. Dans l’exemple, les deux valeurs valides proviennent de cinq lignes. Écrire « deux mesures exploitables sur cinq lignes » rend visible le nombre de rejets. Dans un rapport destiné à une autre personne, conserve l’unité, le numéro de ligne ou l’identifiant externe et le motif de chaque rejet.`
   },
   questions:[
    ['Un journal contient en ordre (20,120), (10,130), (20,119). Quel ordre de distances donne un tri stable par temps ?', ['130, 119, 120','130, 120, 119','120, 130, 119'],1,'10 vient avant 20. Les deux événements de temps 20 gardent leur ordre d’arrivée.','Exercice corrigé : ordre et doublons'],
    ['L’entrée comporte les distances 250, absente, −10, NaN et 0, en millimètres quand elles existent. Combien de valeurs ressortent valides ?', ['Deux.','Une seule.','Quatre.'],0,'250 et 0 satisfont le contrat. Les trois autres lignes respectent chacune une condition de rejet.','Décomposer l’algorithme'],
    ['Quelle trace permet de retrouver pourquoi la ligne d’indice 2, de valeur −10 mm, n’entre pas dans le résultat ?', ['Effacer cette ligne du journal.','Enregistrer simplement une mesure égale à zéro.','Conserver l’indice 2 et le motif « hors domaine ».'],2,'L’indice donne l’emplacement et le motif précise la règle qui a écarté la mesure.','Décomposer l’algorithme'],
    ['Que tester pour vérifier que l’on n’a pas réécrit les observations brutes ?', ['Consulter seulement la moyenne.','Comparer le journal après appel à une copie de référence faite avant traitement.','Trier le journal avant et après l’appel.'],1,'La comparaison doit conserver les valeurs et leur ordre d’origine, y compris les lignes écartées.','Prévoir les cas de test']
   ]
  },
  'fichiers-csv':{
   sections:{
    'Le format ne garantit pas le schéma':`Un CSV indique comment séparer des champs. Le schéma indique ce que ces champs devraient vouloir dire. Dans le journal étudié, l’en-tête attendu est capteur,distance_mm. Si le fichier annoncé contient distance_m, le lecteur CSV peut l’ouvrir, mais le traitement prévu pour les millimètres doit rejeter cet en-tête ou recevoir une autre spécification. Sans ce contrôle, le même nombre serait converti dans une mauvaise unité. [1]`,
    'Lire les champs sans découper naïvement':`Suis la ligne "Hall, nord",250. Le champ entre guillemets contient une virgule. Le parseur lit donc deux champs, le nom Hall, nord et le texte 250. Une découpe à chaque virgule en créerait trois. DictReader associe ensuite ces champs à l’en-tête. Quand tu ouvres un fichier réel avec Python, newline="" laisse au module CSV le traitement des fins de ligne et l’encodage annoncé aide à conserver les caractères. [1]

${worked('fichiers-csv')}`,
    'Pipeline de traitement':`Le programme commence par vérifier l’en-tête. Ensuite, il numérote les enregistrements à partir du premier après cet en-tête. Il vérifie leurs champs, convertit les distances acceptées et produit deux listes, les mesures et les rejets. Le parseur peut également lever une erreur de format en mode strict. Cette erreur se distingue d’un rejet décidé après lecture d’un enregistrement valide sur le plan syntaxique. [1]`,
    'Un zéro n’est pas une donnée manquante':`Vérifie les quatre lignes de l’exemple exécutable. Pour Hall, nord, 250 devient 0,25 m. La distance vide de A est absente, donc rejetée. À la ligne suivante, le texte "0" produit bien 0,0 m. Enfin, "nan" se convertit en une valeur particulière que le contrat écarte. Les numéros du rapport désignent les enregistrements après l’en-tête. Ils peuvent différer des numéros physiques de lignes si un champ cité contient lui-même un saut de ligne. [1]`
   },
   questions:[
    ['Le programme attend capteur,distance_mm. Que faire avec un fichier qui déclare capteur,distance_m ?', ['Appliquer la division par 1000 comme d’habitude.','Effacer l’en-tête et supposer que tout est en millimètres.','Signaler l’écart de schéma avant toute conversion.'],2,'Le schéma fixe l’unité. Une lecture CSV valide ne justifie pas une conversion prévue pour une autre unité.','Le format ne garantit pas le schéma'],
    ['Quel traitement applique-t-on au champ distance_mm vide, puis au champ qui contient "0" ?', ['Les deux deviennent 0 m.','Le premier est rejeté et le second donne 0 m.','Les deux sont rejetés comme absents.'],1,'Un texte vide représente ici une absence. La chaîne "0" est une distance finie admise.','Un zéro n’est pas une donnée manquante'],
    ['Quel nom de capteur lit le parseur dans la ligne "Hall, nord",250 ?', ['Hall','Hall, nord','nord'],1,'Les guillemets délimitent un seul champ, qui peut contenir une virgule.','Lire les champs sans découper naïvement'],
    ['Le programme signale le troisième enregistrement après l’en-tête. Dans quel cas le numéro de ligne physique peut-il différer, au-delà de l’en-tête ?', ['Un champ cité contient un saut de ligne.','La distance est nulle.','Le nom du capteur commence par la lettre A.'],0,'Un champ entre guillemets peut couvrir plusieurs lignes du fichier tout en appartenant à un seul enregistrement.','Un zéro n’est pas une donnée manquante']
   ]
  },
  'cout-algorithmes':{
   sections:{
    'Choisir ce que l’on compte':`Tu cherches le nom D dans un petit catalogue où figurent A, B et C. En lisant les lignes de haut en bas, tu compares D à chacune, puis tu conclus qu’il est absent. Cela fait trois comparaisons de clés. Si tu cherchais A et t’arrêtais à sa première occurrence, une seule comparaison suffirait. Pour expliquer le coût, nomme d’abord l’opération mesurée et le scénario. [1]`,
    'Une borne ne donne pas une seconde':`Pour n lignes, un parcours complet peut effectuer n comparaisons. Écrire Θ(n) pour son pire cas indique une croissance linéaire à des facteurs constants près. O(n) exprime une borne supérieure asymptotique. Un temps mesuré dépend aussi de l’ordinateur, du langage, de la taille des données et de la manière de les lire. [1]

${worked('cout-algorithmes')}`,
    'Comparer deux stratégies':`Sur 200 lignes, 50 recherches absentes par parcours donnent 50 × 200 = 10 000 comparaisons. Une autre stratégie lit les 200 lignes une seule fois pour former un index, puis lance 50 recherches par clé. Dans le modèle usuel d’un dictionnaire de hachage, la consultation a un coût moyen constant sous des hypothèses sur la répartition des clés. On ne peut pas convertir les deux décomptes directement en secondes, car lire, indexer et comparer ne sont pas la même opération. [1]`,
    'Tri et amortissement':`Si les données sont déjà triées et accessibles par indice, une recherche dichotomique réduit le nombre de comparaisons au pire cas. Sur des données brutes, il faut compter le tri initial. Répartir ce coût entre les recherches à venir explique pourquoi une préparation peut être intéressante pour de nombreuses requêtes ou démesurée pour une seule. À chaque comparaison, écris les hypothèses que la stratégie exige. [1]`
   },
   questions:[
    ['Dans le catalogue (A, B, C), on cherche B et on s’arrête au premier résultat. Combien de comparaisons ?', ['2','1','3'],0,'On compare d’abord B à A, puis B à B, où la recherche s’arrête.','Choisir ce que l’on compte'],
    ['Un catalogue de 200 lignes reçoit 50 recherches absentes par parcours linéaire. Combien de comparaisons de clés ?', ['250','50','10 000'],2,'Chaque recherche absente parcourt les 200 lignes, donc 50 × 200 = 10 000.','Comparer deux stratégies'],
    ['Que vaut O(n) dans une analyse de parcours ?', ['Une garantie de n secondes.','Une borne supérieure de croissance pour le coût modélisé.','La taille en octets du catalogue.'],1,'La notation décrit une croissance à un facteur constant près, pour la grandeur que l’on a décidé de compter.','Une borne ne donne pas une seconde'],
    ['Tu envisages de trier un fichier avant une seule recherche. Quelle dépense comparer au parcours direct ?', ['Le tri initial et la recherche après le tri.','Le seul temps de la recherche après le tri.','Le nombre de lettres dans la clé.'],0,'Le coût payé pour arriver aux données triées appartient à cette stratégie et peut dépasser son gain sur une seule requête.','Tri et amortissement']
   ]
  },
  tests:{
   sections:{
    'Contrat':`Suppose qu’une fonction prenne une distance en mètres et un seuil positif. Le programme du cours renvoie vrai si la distance est finie et strictement au-dessus du seuil. Avec un seuil de 0,20 m, on attend vrai pour 0,30 m et faux pour 0,20 m. Cette règle écrite donne le résultat attendu avant de lancer les tests.`,
    'Jeu de tests':`Pour interroger une frontière, choisis une valeur de chaque côté et la valeur exacte de la limite. À 0,19 m, les règles > et ≥ renvoient toutes deux faux. À 0,21 m, elles renvoient toutes deux vrai. À 0,20 m, elles se distinguent. Ajoute une distance non finie pour exercer la branche prévue par le contrat. [1]

${worked('tests')}`,
    'Tests reproductibles':`Un test unitaire peut appeler cette fonction directement avec une donnée imposée. L’entrée reste alors la même d’une exécution à l’autre. Si le test de l’égalité échoue, exécute uniquement ce cas pour localiser la décision qui diverge de l’attendu. Un test d’intégration peut ensuite assembler lecture, conversion et décision avec une source contrôlée. [1, 2]`,
    'Couverture et limites':`Voir réussir la suite signifie que les cas essayés se comportent comme attendu. Cela n’établit pas le comportement dans toutes les situations. Un essai avec un capteur physique apporterait une autre preuve, par exemple sur la qualité de la mesure. Les cas logiques du programme et les mesures de l’atelier répondent à des questions distinctes.`
   },
   questions:[
    ['Le contrat exige distance strictement supérieure à 0,20 m. Que doit renvoyer la fonction pour 0,30 m, si cette lecture est finie ?', ['Faux.','Vrai.','Une distance de 0,10 m.'],1,'0,30 m est fini et dépasse le seuil. Le contrat demande une décision booléenne.','Contrat'],
    ['Pourquoi imposer une distance connue dans un test unitaire de la décision ?', ['Pour mesurer la portée physique du capteur.','Pour éviter d’écrire un résultat attendu.','Pour reproduire la même entrée et isoler la fonction.'],2,'La valeur imposée permet de reproduire le résultat sans dépendre de l’état du monde physique.','Tests reproductibles'],
    ['Quelle entrée teste la règle qui refuse une distance non finie ?', ['NaN','0,30 m','0,20 m'],0,'NaN déclenche précisément le contrôle de finitude. Les deux autres valeurs sont finies.','Jeu de tests'],
    ['Le calcul et ses trois tests passent. Quelle conclusion directe est justifiée ?', ['Le capteur physique est étalonné.','La fonction rend les réponses attendues pour ces entrées.','Le programme est démontré correct pour toutes les entrées.'],1,'Une suite de tests apporte une preuve sur les cas exercés. Un étalonnage et une démonstration exigent d’autres démarches.','Couverture et limites']
   ]
  },
  'tests-contrat':{
   sections:{
    'Construire un oracle':`Tu veux vérifier une fonction qui convertit des millimètres en mètres. Avant d’exécuter le code, écris ce que tu attends et pourquoi. Pour 4000 mm, la définition de l’unité donne 4 m. Le résultat de référence s’appelle un oracle de test. S’il dépend du même programme que celui que tu testes, la même erreur de conversion peut se retrouver des deux côtés. [1]`,
    'Tester les frontières':`Le contrat de cette fonction porte sur des entiers compris entre 0 et 4000 inclus. Autour du maximum, 3999 renseigne le voisinage inférieur, 4000 la limite et 4001 le premier entier au-delà. Le zéro doit également être accepté. Un booléen reste hors contrat. Ces cas ciblent des erreurs différentes, d’un changement de signe dans la comparaison à une confusion de types.`,
    'Écrire puis automatiser':`Dans unittest, une méthode nommée test_… décrit le comportement à vérifier. Utilise assertEqual pour comparer un résultat exactement attendu, comme 4,0 ici. Pour un refus annoncé, assertRaises contrôle le type d’exception. Pour une grandeur flottante issue d’une approximation, fixe d’abord l’écart acceptable pour le problème. L’outil de test n’a aucun moyen de choisir cette précision à ta place. [1]`,
    'Vérifier le test lui-même':`Imagine que la condition autorisée devienne 0 ≤ mm < 4000. Le test de 4000 doit échouer. Si seule la valeur 3999 est utilisée, les deux programmes ont le même résultat et la suite ne détectera pas ce changement. Pour construire un test discriminant, écris les sorties de la bonne règle et de la règle fautive côte à côte, puis choisis une entrée où elles diffèrent.

${worked('tests-contrat')}`
   },
   questions:[
    ['D’où tirer un résultat de référence pour convertir 4000 mm en mètres ?', ['D’un appel au même code testé.','Du nombre de méthodes de test.','De la définition de l’unité, qui donne 4 m.'],2,'Un résultat calculé à partir de la définition est indépendant de l’implémentation.','Construire un oracle'],
    ['Pour un domaine entier de 0 à 4000 inclus, quel cas contrôle un refus juste après la limite haute ?', ['4001','3999','0'],0,'4001 est le premier entier extérieur au domaine par le haut.','Tester les frontières'],
    ['Quelle assertion vérifie qu’une fonction lève le type ValueError attendu ?', ['assertEqual','assertTrue','assertRaises'],2,'assertRaises vérifie qu’une exception du type annoncé s’est produite dans le bloc testé.','Écrire puis automatiser'],
    ['Un programme doit rendre le dernier relevé. Quel couple trahit une version qui renvoie toujours le premier ?', ['(8 ; 8) avec un résultat attendu de 8.','(4 ; 9) avec un résultat attendu de 9.','(0 ; 0) avec un résultat attendu de 0.'],1,'Le premier et le dernier diffèrent uniquement dans le premier des cas proposés.','Vérifier le test lui-même']
   ]
  },
  'recherche-dichotomique':{
   diagram:['Trace de la recherche de la première valeur ≥ 4 dans (2, 4, 4, 8)',['Candidats avant comparaison','Indice du milieu','Décision'],[
    ['[0, 4[','2','La valeur 4 convient. La borne droite devient 2.'],
    ['[0, 2[','1','La valeur 4 convient. La borne droite devient 1.'],
    ['[0, 1[','0','La valeur 2 est trop petite. La borne gauche devient 1.'],
    ['[1, 1[','—','La recherche s’arrête à l’indice 1.']
   ]],
   sections:{
    'Poser le contrat':`La liste contient 2, 4, 4 et 8 dans l’ordre croissant. On cherche la première position dont la valeur est supérieure ou égale à 4. Il faut donc renvoyer 1, l’indice du premier 4. Pour une cible de 5, l’indice 3 est aussi une réponse au problème de position, même si 5 est absent. Après avoir trouvé l’indice, vérifie qu’il existe dans la liste et que sa valeur est égale à la cible si tu veux tester la présence exacte. [1]`,
    'Garder un invariant':`Numérote les éléments à partir de zéro. Dans [gauche, droite[, la borne gauche est incluse et la borne droite exclue. Les indices sous gauche ont été reconnus trop petits. Ceux à partir de droite, s’ils existent dans la liste, ont une valeur suffisante. Ces deux propriétés constituent l’invariant, c’est-à-dire la règle préservée par chaque étape.

Si le milieu est trop petit, le tri garantit que tous les indices jusqu’au milieu sont trop petits. Avance gauche au premier indice suivant. Si le milieu convient, les valeurs à sa droite conviennent aussi, mais une valeur antérieure peut convenir. Fixe donc droite à milieu. Quand les bornes se rejoignent, les deux propriétés désignent exactement la première position convenable ou la longueur si aucune valeur ne convient. [1]`,
    'Tracer avant d’écrire':`Rejoue le tableau avec la cible 4. La première comparaison examine l’indice 2. Comme cet indice contient 4, elle conserve sa position comme borne droite et cherche plus tôt. La suivante examine l’indice 1 et fait de même. Enfin, la valeur 2 à l’indice 0 est trop petite. L’intervalle se ferme sur l’indice 1. À chaque tour, tu peux vérifier que les deux zones déjà reconnues restent valides.

${worked('recherche-dichotomique')}`,
    'Coût et limites':`La longueur de l’intervalle décroît à chaque tour, mais cela ne suffit pas à montrer qu’il se réduit vite. Le milieu coupe l’intervalle en deux parties de longueurs proches. En gardant la partie utile, la longueur est au plus divisée par deux à chaque tour. Il faut donc au pire un nombre logarithmique de comparaisons. Pour en déduire le coût du programme, il faut aussi pouvoir accéder directement au milieu. Sur un flux ligne par ligne, cet accès peut lui-même exiger un parcours. [1]`
   },
   questions:[
    ['Sur la liste triée (2, 4, 4, 8), quelle position, indices à partir de 0, est la première dont la valeur est au moins 5 ?', ['2','3','4'],1,'L’indice 3 contient 8. Les indices 0, 1 et 2 contiennent des valeurs inférieures à 5.','Poser le contrat'],
    ['La recherche d’une valeur au moins égale à 9 dans (2, 4) renvoie 2. Comment lire ce résultat ?', ['2 est la longueur et signale qu’aucune valeur ne convient.','Il faut lire la troisième valeur pour confirmer.','9 figure à l’indice 2.'],0,'Deux indices existent, 0 et 1. La longueur fournit une position de fin, sans case correspondante.','Poser le contrat'],
    ['Le milieu a une valeur strictement inférieure à la cible. Quelle mise à jour est sûre dans une liste triée ?', ['gauche = milieu','gauche = milieu + 1','droite = milieu'],1,'Le milieu et tous les indices antérieurs sont trop petits. La nouvelle borne doit exclure le milieu.','Garder un invariant'],
    ['Quelle propriété explique le nombre logarithmique de comparaisons ?', ['La recherche examine toutes les valeurs après le milieu.','La longueur diminue toujours d’exactement une case.','La longueur de l’intervalle est au plus divisée par deux à chaque tour.'],2,'Chaque décision écarte environ une moitié. Le nombre de divisions nécessaires pour atteindre zéro croît logarithmiquement.','Coût et limites']
   ]
  },
  'tris-invariants':{
   sections:{
    'Pourquoi garder un ordre entre ex æquo ?':`Deux équipes ont le même temps d’arrivée dans un journal. Tu souhaites trier par temps tout en conservant l’ordre d’enregistrement à temps égal. Un tri stable préserve l’ordre relatif des éléments dont la clé est la même. La clé fixe ce qui compte comme égal, ici le temps. Avant d’utiliser le tri dans un rapport, précise la règle qui doit départager les cas égaux ou laisser leur ordre d’origine. [2]

${worked('tris-invariants')}`,
    'Insérer dans un préfixe ordonné':`Le tri par insertion agrandit la partie déjà triée au début de la liste. Prends la première carte qui se trouve juste après cette partie. Garde sa valeur en mémoire, puis décale vers la droite les cartes de clé strictement supérieure. Insère la carte dans la place ainsi libérée. Les éléments qui la précèdent ont une clé inférieure ou égale et ceux que tu as décalés ont une clé supérieure. La partie triée a gagné une carte. [1]

Si deux clés sont égales, celle déjà présente dans la partie triée ne bouge pas. La nouvelle est insérée après elle. Le test strict > suffit ainsi à conserver l’ordre des cartes à clé égale dans cet algorithme.`,
    'Compter les décalages':`Pars de 3a, 2b, 2c et 1d. La carte 2b repousse 3a d’une case. La carte 2c repousse aussi 3a, mais s’arrête derrière 2b. Enfin, 1d repousse les trois cartes déjà classées. Le résultat est 1d, 2b, 2c, 3a, avec 1 + 1 + 3 = 5 décalages. Une comparaison qui s’arrête sur une clé égale peut être effectuée sans provoquer de décalage. Sois donc précis sur l’opération que tu comptes. [1]`,
    'Limiter le domaine d’emploi':`Si les n clés distinctes sont initialement en ordre décroissant, la deuxième carte franchit une carte, la troisième en franchit deux, et la dernière en franchit n − 1. La somme vaut n(n − 1) ÷ 2. Le nombre de décalages croît donc comme le carré de n dans ce cas. Le tri par insertion éclaircit l’idée de partie déjà triée et reste facile à rejouer sur de petites listes. Pour un lot beaucoup plus grand, compare son coût au tri disponible pour ton usage. [1, 2]`
   },
   questions:[
    ['On trie par la deuxième valeur (Lina, 2), (Sam, 1), (Jo, 2). Quel ordre respecte la stabilité ?', ['Sam, Lina, Jo','Sam, Jo, Lina','Lina, Jo, Sam'],0,'Sam, de clé 1, vient avant les clés 2. Lina reste avant Jo à clé égale.','Pourquoi garder un ordre entre ex æquo ?'],
    ['Dans 3a, 2b, 2c, 1d, combien de décalages produit l’insertion de 1d après le tri des trois premières cartes ?', ['1','5','3'],2,'La carte de clé 1 doit franchir chacune des trois cartes déjà classées. Cinq désigne le total de tous les tours.','Compter les décalages'],
    ['Que sait-on au début de l’étape qui traite la quatrième carte par tri par insertion ?', ['Les quatre cartes sont déjà triées.','Les trois premières cartes ont forcément des clés distinctes.','Les trois premières cartes constituent une partie triée.'],2,'L’invariant de l’algorithme concerne la partie déjà traitée, qui s’agrandit à chaque étape.','Insérer dans un préfixe ordonné'],
    ['Pour quatre clés distinctes déjà en ordre décroissant, combien de décalages effectue le tri par insertion ?', ['6','4','3'],0,'Les cartes suivantes franchissent respectivement une, deux et trois cartes. La somme vaut 6.','Limiter le domaine d’emploi']
   ]
  },
  'piles-files':{
   diagram:['File simulée de capacité 2',['Événement','File après événement','Bilan nouveau'],[
    ['Arrivée de A','A','A attend.'],['Arrivée de B','A, B','B attend.'],
    ['Arrivée de C','A, B','C est rejetée.'],['Service','B','A est servie.']
   ]],
   sections:{
    'Même contenu, ordre différent':`Une liste de demandes contient A, B et C dans leur ordre d’arrivée. Si chacune doit être traitée dans cet ordre, retire A en premier. C’est une file. Pour annuler des actions déjà exécutées, la plus récente doit en général être annulée d’abord. Retire donc C en premier dans cet autre usage. C’est une pile. Avant de coder, raconte quelle personne ou quelle action doit sortir en premier, puis vérifie cette décision sur un deuxième retrait.

${worked('piles-files')}`,
    'Coût des opérations':`La fin d’une liste Python convient aux opérations d’empiler et de dépiler. Pour une file, retirer à l’indice 0 d’une liste ordinaire oblige à déplacer les éléments suivants. Une deque est une structure qui offre des ajouts et retraits efficaces aux deux extrémités. Dans le programme, append ajoute une demande à droite et popleft retire celle qui attend à gauche. [2]`,
    'Choisir une politique de capacité':`Le petit simulateur accepte deux demandes simultanées. Après A et B, sa file est pleine. L’arrivée de C est comptée comme rejetée et les deux demandes déjà présentes restent dans la file. Au service suivant, A est retirée et B attend toujours. Une deque construite avec maxlen et un append quand elle est pleine évince l’élément de l’autre extrémité. Dans cet exercice, on vérifie la capacité avant l’ajout pour appliquer la règle annoncée. [2]`,
    'Réconcilier les compteurs':`Reviens au tableau. Trois demandes sont arrivées. Une a été servie, une reste en file et une a été rejetée. Le total 1 + 1 + 1 rend compte des trois arrivées. Un ordre de service donné alors que la file est vide ne doit ajouter aucune demande servie. Vérifie le bilan sur cette limite pour repérer les compteurs qui avancent sans traitement effectif.`
   },
   questions:[
    ['Après l’ajout dans l’ordre de A, B et C, quelle action une pile d’annulation retire-t-elle en premier ?', ['A','B','C'],2,'Une pile retire le dernier élément qui y est entré.','Même contenu, ordre différent'],
    ['Le simulateur refuse une arrivée quand les deux places sont prises. A et B attendent, puis C arrive. Quel est l’état de la file ?', ['B, C','A, B','A, C'],1,'Le refus porte sur la nouvelle arrivée. Les demandes déjà présentes gardent leur place.','Choisir une politique de capacité'],
    ['Une deque de longueur maximale 2 contient A puis B. Que contient-elle après append(C) sans contrôle préalable ?', ['B, C','A, B','A, C'],0,'L’ajout à droite sur une deque bornée pleine évince l’élément le plus à gauche.','Choisir une politique de capacité'],
    ['Trois demandes sont arrivées et une a été rejetée. Après un seul service effectif, combien restent en file ?', ['Deux.','Une.','Aucune.'],1,'Les trois arrivées se répartissent en une servie, une rejetée et une encore en attente.','Réconcilier les compteurs']
   ]
  }
 });
});
