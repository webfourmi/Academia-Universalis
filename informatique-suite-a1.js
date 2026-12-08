/* Suite annuelle : données synthétiques, simulations locales et exemples vérifiables. */
const infoAnnualDate='04/12/2026';
const infoAnnualSource=(author,title,edition,url,evidence,language='anglais')=>[author,title,edition,url,evidence+' Accès public.',language,infoAnnualDate];
Object.assign(engineeringSources,{
 infoAlgo:infoAnnualSource('E. Demaine, J. Ku et J. Solomon · MIT OpenCourseWare','6.006 · Introduction to Algorithms','2020','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/','Notes sur les structures, le tri, la recherche en largeur et les preuves de correction.'),
 infoDeque:infoAnnualSource('Python Software Foundation','Bibliothèque standard · collections','Python 3','https://docs.python.org/fr/3/library/collections.html','Interface de deque et méthodes append et popleft.','français'),
 infoSql:infoAnnualSource('Python Software Foundation','Bibliothèque standard · sqlite3','Python 3','https://docs.python.org/fr/3/library/sqlite3.html','Connexions, paramètres liés et transactions.','français'),
 infoSelect:infoAnnualSource('Projet SQLite','SELECT · Traitement de FROM et LEFT JOIN','s. d.','https://www.sqlite.org/lang_select.html','Une jointure externe gauche conserve un parent sans correspondance et remplit les colonnes de droite avec NULL.'),
 infoAggregate:infoAnnualSource('Projet SQLite','Built-in Aggregate Functions · avg et count','s. d.','https://www.sqlite.org/lang_aggfunc.html','COUNT(X) ne compte pas les NULL, COUNT(*) compte les lignes du groupe et AVG(X) vaut NULL sans valeur non nulle.'),
 infoForeign:infoAnnualSource('Projet SQLite','SQLite Foreign Key Support','s. d.','https://www.sqlite.org/foreignkeys.html','Intégrité référentielle et activation par connexion.'),
 infoStruct:infoAnnualSource('Python Software Foundation','Bibliothèque standard · struct','Python 3','https://docs.python.org/fr/3/library/struct.html','Taille standard, alignement, formats et ordre d’octets.','français'),
 infoArch:infoAnnualSource('MIT OpenCourseWare','6.004 · Computation Structures','2017','https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/','Repère universitaire sur la représentation numérique et les niveaux d’abstraction.'),
 infoC:infoAnnualSource('ISO/IEC JTC 1/SC 22/WG 14','N1570 · Projet public du standard C11','2011','https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf','Sections 6.2.4 (durée de vie), 6.3.2.1 (conversion de tableau) et 6.2.5 (arithmétique non signée).'),
 infoMillis:infoAnnualSource('Arduino','Blink Without Delay','s. d.','https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/','Comparer le temps écoulé sans bloquer la boucle principale.')
});

const infoAlgoIds=['recherche-dichotomique','tris-invariants','piles-files'];
const infoDataIds=['graphes-bfs','sql-integrite','projet-reproductible'];
const infoAppliedIds=['octets-formats','c-memoire','automates-evenements','temps-sans-blocage','trames-telemetrie','integration-relecture'];
const infoAnnualBlocks=[
 ['bases','Semestre I · Programmer, analyser, tester',infoPythonIds],
 ['algorithmes','Semestre I · Algorithmes et structures',infoAlgoIds],
 ['donnees','Semestre II · Graphes, données et reproductibilité',infoDataIds],
 ['embarque','Semestre II · Systèmes embarqués et intégration',[infoAppliedIds[0],infoEmbeddedIds[0],infoEmbeddedIds[1],infoAppliedIds[1],infoAppliedIds[2],infoAppliedIds[3],infoEmbeddedIds[2],infoAppliedIds[4],infoAppliedIds[5]]]
];

const infoAnnualDefinitions=[
{
 id:'recherche-dichotomique',title:'Recherche dichotomique : trouver la première occurrence', prerequisites:'Listes triées, comparaisons et coût d’une recherche.',
 goal:'Déterminer un point d’insertion à gauche, prouver la terminaison et gérer les doublons.',
 sections:[
  ['Poser le contrat','La fonction reçoit une liste triée par ordre croissant au sens large. Elle renvoie le premier indice contenant une valeur supérieure ou égale à la cible, ou la longueur si aucune ne convient. Une recherche exacte compare ensuite la valeur à cet indice. Une liste non triée ne respecte pas le contrat. [1]'],
  ['Garder un invariant','On conserve un intervalle de candidats [gauche, droite). À gauche de gauche, les valeurs sont strictement inférieures à la cible ; à partir de droite, elles sont supérieures ou égales. Si la valeur du milieu est trop petite, milieu est exclu. Sinon, milieu peut être la réponse et devient la borne droite.'],
  ['Tracer avant d’écrire','Pour 2, 4, 4, 8 et une cible 4 : milieu 2 vaut 4, donc droite devient 2. Le milieu 1 vaut 4, donc droite devient 1. Le milieu 0 vaut 2, donc gauche devient 1. La longueur de l’intervalle diminue à chaque décision, jusqu’à zéro.'],
  ['Coût et limites','Le nombre de comparaisons est logarithmique au pire avec un accès constant par indice. Sur un flux séquentiel sans index ni accès direct, atteindre le milieu n’est pas gratuit. Vérifier la précondition ou documenter qui assure le tri. [1]']
 ],
 code:`def premiere_ge(valeurs, cible):
    g, d = 0, len(valeurs)
    while g < d:
        m = g + (d - g) // 2
        if valeurs[m] < cible:
            g = m + 1
        else:
            d = m
    return g

assert premiere_ge([2, 4, 4, 8], 4) == 1
assert premiere_ge([2, 4, 4, 8], 5) == 3
assert premiere_ge([2, 4], 9) == 2
assert premiere_ge([], 4) == 0`,
 exercise:['Dans la liste triée [1, 3, 3, 7], indices à partir de 0, insère chaque cible avant la première valeur supérieure ou égale. Si aucune n’existe, l’indice d’insertion est la longueur de la liste. Sans modifier la liste entre les cas, donne le point d’insertion de 3, de 0 et de 8 et précise si chacun y figure.','Les indices sont 1, 0 et 4. À 1 on trouve 3 ; à 0 la valeur est 1 donc 0 est absent ; 4 est la longueur et ne doit jamais être lu. Séparer insertion et présence est essentiel.'],
 quiz:['Quelle mise à jour conserve le premier doublon si la valeur au milieu égale la cible ?',['gauche = milieu + 1','droite = milieu','Terminer avec milieu'],1,'On conserve milieu comme candidat tout en cherchant plus à gauche. Terminer tout de suite ne garantit pas la première occurrence.'],
 td:['Justifie la terminaison sans invoquer le tri.','Pour gauche < droite, milieu appartient à l’intervalle. La nouvelle borne gauche est au moins gauche+1, ou la nouvelle borne droite est strictement plus petite. La longueur entière décroît jusqu’à zéro. Le tri est requis pour la correction, pas pour cette terminaison.'],
 seminar:['Comment traiter la même requête sur un fichier lu ligne par ligne sans accès par indice ?','Un parcours unique peut s’arrêter à la première valeur assez grande si le flux est trié. Pour beaucoup de recherches, envisager un index donnant des positions accessibles, en comptant son coût de construction et les entrées/sorties.'],
 terms:[['Invariant','Propriété vraie avant et après chaque itération.'],['Point d’insertion','Position où insérer une valeur en conservant l’ordre.']],
 source:['infoAlgo'],doc:'Dans les notes du MIT [1], distingue modèle de coût et preuve de correction. Applique les deux à la trace ci-dessus.',lab:'info-binary'
},{
 id:'tris-invariants',title:'Tri par insertion et stabilité',prerequisites:'Listes, indices et invariant de boucle.',
 goal:'Tracer un tri, compter ses décalages et distinguer stabilité et ordre croissant.',
 sections:[
  ['Pourquoi garder un ordre entre ex æquo ?','Des mesures portant le même temps peuvent garder leur ordre d’acquisition au moment du tri. Un tri stable préserve l’ordre relatif sous la clé choisie. Il ne résout pas la question physique de deux horodatages égaux. [1, 2]'],
  ['Insérer dans un préfixe ordonné','À l’étape i, les i premières lignes sont déjà triées. On mémorise la ligne i, puis on décale à droite les clés strictement supérieures. La ligne rejoint le premier emplacement libre après les clés égales. Le préfixe grandit sans perdre de ligne. [1]'],
  ['Compter les décalages','Sur 3a, 2b, 2c, 1d : insertion de 2b, un décalage ; de 2c, un décalage ; de 1d, trois. Résultat 1d, 2b, 2c, 3a. Cinq décalages, à distinguer du nombre de comparaisons. Une séquence déjà triée ne demande aucun décalage.'],
  ['Limiter le domaine d’emploi','Un ordre inverse de n clés distinctes entraîne n(n−1)/2 décalages. Cet algorithme simple réalise un tri en O(n²) au pire. On l’étudie pour son invariant et non pour remplacer partout sorted. Ici on trie une copie de la liste de références, pas une copie profonde des enregistrements. [1, 2]']
 ],
 code:`def tri_insertion(lignes):
    resultat = list(lignes)
    for i in range(1, len(resultat)):
        ligne = resultat[i]
        j = i
        while j > 0 and resultat[j - 1][0] > ligne[0]:
            resultat[j] = resultat[j - 1]
            j -= 1
        resultat[j] = ligne
    return resultat

brut = [(3, "a"), (2, "b"), (2, "c"), (1, "d")]
assert tri_insertion(brut) == [(1, "d"), (2, "b"), (2, "c"), (3, "a")]
assert brut[0] == (3, "a")
assert tri_insertion([]) == []`,
 exercise:['Applique un tri par insertion croissant et stable aux couples (2,A), (1,B), (2,C), avec le nombre comme clé. Compte uniquement les éléments déjà dans le préfixe que tu décales pour faire place au nouveau, pas l’écriture du nouveau. Donne le nombre et l’ordre final.','B décale A d’une place. C arrive après A, de même clé, sans décalage supplémentaire. Résultat (1,B), (2,A), (2,C). Compter une comparaison n’est pas compter un déplacement.'],
 quiz:['Que risque un remplacement de > par >= dans la boucle interne ?',['Perdre la stabilité','Ne plus trier les clés distinctes','Ne jamais terminer'],0,'Une clé égale peut passer après la nouvelle ligne au lieu de rester avant. L’indice continue néanmoins à décroître.'],
 td:['Construis un test critique avec deux lignes de clé identique et deux étiquettes.','En entrée (2,A), (2,B), le résultat doit garder A avant B. Avec >=, A glisse et B passe devant. Ne teste pas uniquement deux nombres égaux : leur échange serait invisible.'],
 seminar:['Faut-il lancer un tri complet pour retrouver seulement la plus petite clé ?','Non : garder le plus petit élément vu à chaque visite donne une solution linéaire en temps et un état de taille constante. Le tri fournit un ordre global qui n’est pas requis. Préciser le traitement de l’égalité et du vide.'],
 terms:[['Tri stable','Tri qui préserve l’ordre relatif pour une clé égale.'],['Préfixe','Partie initiale de la liste.']],
 source:['infoAlgo','infoSorting'],doc:'Compare l’analyse des tris [1] à la garantie du tri Python [2] ; démontre la stabilité de l’algorithme présenté plutôt que de l’inférer de celle de Python.'
},{
 id:'piles-files',title:'Piles, files et capacité finie',prerequisites:'Listes, fonctions et contrats Python.',
 goal:'Choisir la bonne discipline de service et rendre les débordements explicites.',
 sections:[
  ['Même contenu, ordre différent','Une pile sert le dernier arrivé : utile pour annuler une action. Une file sert le premier arrivé : utile pour traiter des demandes dans l’ordre. Après les ajouts A, B, C, le prochain retrait est C dans une pile, A dans une file. [1]'],
  ['Coût des opérations','En Python, append et pop en fin de liste conviennent à une pile. Enlever à l’indice 0 décale les éléments restants. deque offre des ajouts et retraits efficaces aux deux extrémités ; append et popleft réalisent la discipline de file. [2]'],
  ['Choisir une politique de capacité','Ici la capacité vaut deux. Une demande qui arrive quand la file est déjà pleine est rejetée et comptée ; les demandes existantes sont conservées. Un deque à maxlen fixe évince automatiquement à l’autre bout lors d’un append en file pleine : ce n’est pas le même contrat. [2]'],
  ['Réconcilier les compteurs','Chaque arrivée finit soit servie, soit encore en file, soit rejetée. Un retrait à vide n’est pas une demande servie. Ce bilan permet de déceler une perte silencieuse. Pour plusieurs producteurs réels, la suite vérifier+pousser demanderait une synchronisation, hors du modèle séquentiel.']
 ],
 code:`from collections import deque

def simuler(evenements):
    file, servies, rejetees = deque(), [], []
    for action, demande in evenements:
        if action == "ajouter":
            if len(file) == 2:
                rejetees.append(demande)
            else:
                file.append(demande)
        elif action == "servir":
            if file:
                servies.append(file.popleft())
        else:
            raise ValueError("événement inconnu")
    return servies, list(file), rejetees

assert simuler([("ajouter","A"), ("ajouter","B"), ("ajouter","C"),
                ("servir",None)]) == (["A"], ["B"], ["C"])`,
 exercise:['La file est vide, contient au plus 2 demandes, sert la plus ancienne et rejette la nouvelle arrivée si elle est pleine. Joue dans l’ordre : ajouter A, servir, ajouter B, ajouter C, ajouter D, servir. Donne les demandes servies, celles encore en attente et celles rejetées.','A est servie, puis B et C remplissent la file. D est rejetée ; le dernier retrait sert B. Servies A,B ; en attente C ; rejetées D. Quatre arrivées = deux servies + une en attente + une rejetée.'],
 quiz:['Quelle opération d’une deque retire la demande la plus ancienne après append ?',['pop','popleft','appendleft'],1,'append ajoute à droite, popleft retire à gauche. pop donnerait ici une pile.'],
 td:['Propose un test qui distingue « rejeter le nouveau » et « évincer l’ancien ».','Ajouter A, B, C, puis servir. Notre politique sert A et rejette C. Une éviction du plus ancien servirait B et perdrait A. Le rapport, pas seulement la taille, identifie la politique.'],
 seminar:['Une file sature lors d’un pic. Compare augmenter la capacité et accélérer le traitement.','Une capacité supplémentaire absorbe certains pics mais allonge potentiellement l’attente ; elle ne résout pas un débit moyen d’arrivée durablement supérieur au service. Mesurer taux de rejet et temps d’attente sur la charge ciblée, sans confondre simulation et mesure réelle.'],
 terms:[['FIFO','Premier arrivé, premier servi.'],['LIFO','Dernier arrivé, premier servi.']],
 source:['infoAlgo','infoDeque'],doc:'Vérifie dans la documentation de deque [2] ce que fait append quand la longueur maximale est atteinte.'
},{
 id:'graphes-bfs',title:'Graphes et parcours en largeur',prerequisites:'Files FIFO, dictionnaires et ensembles.',
 goal:'Trouver un chemin de longueur minimale en nombre d’arêtes dans un graphe non pondéré.',
 sections:[
  ['Représenter un réseau','Un graphe contient des sommets et des arêtes. Une liste d’adjacence donne les voisins directement accessibles depuis chaque sommet. Ici les arcs sont orientés et tous ont le même coût unitaire. Le sens A vers B n’implique pas B vers A. [1]'],
  ['Explorer par couches','On enfile le départ et le marque découvert. Puis chaque retrait explore les voisins non découverts. On les marque dès leur mise en file pour ne pas les enfiler deux fois. En mémorisant le parent de chacun, on peut reconstruire un chemin. [1, 2]'],
  ['Pourquoi c’est minimal','Tous les sommets de distance d sont retirés avant ceux de distance d+1 : leurs voisins non découverts rejoignent la fin de la file. La première découverte d’un sommet fixe donc une distance minimale en nombre d’arêtes. Plusieurs chemins peuvent être également courts. [1]'],
  ['Ne pas généraliser à des poids','Une arête de 10 minutes peut être plus lente que deux arêtes de 1 minute. Le BFS minimise le nombre d’arêtes, pas un coût pondéré. Avec des listes d’adjacence, le coût d’exploration est O(V+E) si les accès au dictionnaire sont en moyenne constants. L’inaccessibilité est un résultat distinct du chemin de longueur zéro. [1]']
 ],
 code:`from collections import deque

def chemin(graphe, debut, fin):
    parents, file = {debut: None}, deque([debut])
    while file:
        origine = file.popleft()
        if origine == fin:
            parcours = []
            while origine is not None:
                parcours.append(origine)
                origine = parents[origine]
            return parcours[::-1]
        for voisin in graphe.get(origine, ()):
            if voisin not in parents:
                parents[voisin] = origine
                file.append(voisin)
    return None

g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["A"], "E": []}
assert chemin(g, "A", "D") == ["A", "B", "D"]
assert chemin(g, "A", "E") is None
assert chemin(g, "A", "A") == ["A"]
for cible in ("D", "E", "A"):
    trajet = chemin(g, "A", cible)
    if trajet is None:
        print(f"{cible} : Inaccessible")
    else:
        longueur = len(trajet) - 1
        unite = "arc" if longueur <= 1 else "arcs"
        print(f"{' → '.join(trajet)} ({longueur} {unite})")`,
 exercise:['Départ A dans ce graphe orienté : A→B puis A→C, B→D, C→D et D→A. En largeur, examine les voisins dans cet ordre et marque chaque sommet dès sa première mise en file. Donne l’ordre des mises en file et le nombre d’arêtes d’un plus court chemin de A à D.','A, puis B et C, puis D depuis B. D est déjà marqué quand C l’examine. D→A ramène à un sommet déjà découvert. Le chemin A,B,D a deux arêtes ; A,C,D est aussi minimal.'],
 quiz:['Dans quel cas faut-il changer de méthode pour chercher le moins de minutes ?',['Tous les arcs prennent 1 min','Les arcs prennent des durées différentes','Le graphe est orienté'],1,'L’orientation est déjà intégrée aux voisins. C’est la différence de poids qui rompt l’équivalence entre distance et nombre d’arêtes.'],
 td:['Dessine un contre-exemple à « BFS donne le chemin le plus rapide ».','A→C prend 10 min. A→B et B→C prennent chacune 1 min. BFS trouve A→C (une arête), alors que A→B→C coûte 2 min. Préciser le critère avant de chercher un optimum.'],
 seminar:['L’ordre des voisins change-t-il les distances ? Donne une preuve ou une limite.','Il peut changer le parent retenu et le chemin affiché si des trajets sont ex æquo. La preuve par couches impose cependant la même distance minimale pour tout ordre des voisins, à poids unitaires.'],
 terms:[['Adjacence','Relation d’accès direct entre deux sommets.'],['BFS','Parcours en largeur qui explore par couches.']],
 source:['infoAlgo','infoDeque'],doc:'Dans les notes du MIT [1], retrouve la recherche en largeur. Retiens ce que coût unitaire veut dire dans le modèle.',lab:'info-bfs'
},{
 id:'sql-integrite',title:'SQLite : relier et vérifier des données',prerequisites:'Dictionnaires, lecture de fichiers et validation des données.',
 goal:'Structurer deux tables, vérifier leur intégrité et répondre à une question avec une requête paramétrée.',
 sections:[
  ['Séparer identité et observation','La table capteur contient une ligne par capteur. La table mesure contient une ligne par événement accepté. Répéter un capteur dans mesure n’est pas un doublon de clé primaire : c’est la relation un-à-plusieurs. Des millimètres entiers bornés facilitent le contrôle dans cet exemple. [1, 2]'],
  ['Déclarer ce que l’on attend','La clé étrangère empêche une mesure d’indiquer un capteur absent. Ici on active PRAGMA foreign_keys=ON sur la connexion avant la transaction. NOT NULL et CHECK vérifient des contraintes différentes ; CHECK seul ne suffit pas à interdire NULL. [2]'],
  ['Écrire une requête portable','WHERE m.capteur_id = ? sépare la valeur recherchée de la requête ; le code lie la valeur avec un tuple à un élément. Pour une moyenne de mesures, AVG ignore les valeurs NULL. Si on veut garder chaque capteur, même sans mesure, partir de capteur puis LEFT JOIN mesure. Pour B sans mesure, la jointure produit une ligne où mesure.mm vaut NULL. COUNT(m.mm)=0 mesure non nulle, COUNT(*)=1 ligne après jointure, AVG(m.mm)=NULL. Un vrai relevé de 0 mm n’est pas NULL : il compte et peut donner une moyenne de 0. [1, 3, 4]'],
  ['Vérifier et conserver les rejets','Une contrainte n’explique pas la qualité de la source. Conserver le fichier brut et le motif avant de décider de réessayer un import. Pour une série atomique, valider l’ensemble ou faire un rollback à l’erreur ; ne pas présenter une série partiellement écrite comme complète. [1, 2]']
 ],
 code:`import sqlite3

with sqlite3.connect(":memory:") as db:
    db.execute("PRAGMA foreign_keys = ON")
    db.execute("CREATE TABLE capteur(id TEXT PRIMARY KEY NOT NULL)")
    db.execute("""CREATE TABLE mesure(
        id INTEGER PRIMARY KEY,
        capteur_id TEXT NOT NULL REFERENCES capteur(id),
        mm INTEGER NOT NULL CHECK(typeof(mm) = 'integer' AND mm BETWEEN 0 AND 4000)
    )""")
    db.executemany("INSERT INTO capteur VALUES (?)", [("A",), ("B",)])
    db.execute("INSERT INTO mesure(capteur_id, mm) VALUES (?, ?)", ("A", 0))
    assert db.execute("SELECT COUNT(*), AVG(mm) FROM mesure WHERE capteur_id = ?", ("A",)).fetchone() == (1, 0.0)
    assert db.execute("SELECT COUNT(*), AVG(mm) FROM mesure WHERE capteur_id = ?", ("B",)).fetchone() == (0, None)
    lignes = db.execute("""
        SELECT c.id, COUNT(m.mm), AVG(m.mm), COUNT(*)
        FROM capteur AS c LEFT JOIN mesure AS m ON c.id = m.capteur_id
        GROUP BY c.id ORDER BY c.id
    """).fetchall()
    assert lignes == [("A", 1, 0.0, 1), ("B", 0, None, 1)]
    for capteur, nombre, moyenne, _ in lignes:
        resultat = "NULL" if moyenne is None else f"{moyenne:g} mm"
        print(f"{capteur} : effectif {nombre}, moyenne {resultat}")

# Le contexte précédent a validé le relevé initial.
try:
    with db:
        db.execute("INSERT INTO mesure(capteur_id, mm) VALUES (?, ?)", ("B", 100))
        db.execute("INSERT INTO mesure(capteur_id, mm) VALUES (?, ?)", ("X", 50))
except sqlite3.IntegrityError:
    assert db.execute("SELECT COUNT(*) FROM mesure").fetchone() == (1,)
else:
    raise AssertionError("capteur absent accepté")
finally:
    db.close()`,
 exercise:['Les capteurs A et B doivent tous deux figurer dans le résultat. Les seules mesures sont 100 et 300 mm pour A. Donne pour chaque capteur le nombre de mesures non nulles (COUNT sur la colonne des mesures, pas COUNT(*)) et leur moyenne (AVG). Si aucune mesure n’existe, ne remplace pas l’absence par zéro.','Après la jointure, les lignes de mesure sont (A,100), (A,300) et (B,NULL). Puis le regroupement donne une ligne par capteur : A a deux mesures non nulles, moyenne (100+300)/2 = 200 mm ; B a zéro mesure non nulle, moyenne NULL. COUNT(*) aurait compté la ligne laissée à B par la jointure ; il n’aurait pas compté ses mesures.'],
 quiz:['Que vérifie surtout la clé étrangère ?',['Qu’une mesure n’est jamais répétée','Que le capteur référencé existe','Que toute mesure vaut au moins 1'],1,'La contrainte lie la mesure à un parent existant ; ce n’est ni une contrainte d’unicité ni une borne numérique.'],
 td:['Comment tester que la contrainte de référence est réellement active ?','Créer une base de test neuve, activer les clés sur cette connexion et tenter d’insérer une ligne pour un capteur absent. Attendre IntegrityError, puis vérifier un cas valide. Tester un schéma qui déclare une clé mais ne l’applique pas ne suffit pas.'],
 seminar:['Garder le journal brut ou seulement la base validée ?', 'Conserver les deux si la traçabilité l’exige : le brut garde le contexte et les rejets, la base sert les analyses. Documenter minimisation, durée de conservation et source. Un projet de démonstration utilise ici des données synthétiques.'],
 terms:[['Clé étrangère','Référence dont la valeur désigne une ligne d’une autre table.'],['Transaction','Ensemble de changements validés ou annulés comme une unité.']],
 source:['infoSql','infoForeign','infoSelect','infoAggregate'],doc:'Vérifie les paramètres dans sqlite3 [1] et l’activation par connexion des clés étrangères [2]. Pour expliquer le cas B, la section FROM de [3] décrit la ligne conservée par LEFT JOIN ; les entrées avg et count de [4] décrivent son traitement. L’exemple et sa correction suffisent hors connexion.'
},{
 id:'projet-reproductible',title:'Rendre un traitement reproductible',prerequisites:'CSV, SQL, modules et tests de contrat.',
 goal:'Livrer un traitement dont on peut retracer les entrées, la version, les rejets et la sortie.',
 sections:[
  ['Une recette indépendante de la machine','Consigne les prérequis, la commande, les fichiers attendus et les sorties. N’utilise ni chemin personnel ni correction manuelle non notée. Sépare fixtures de test, rapport généré et données brutes. Vérifie depuis une copie neuve plutôt que ton seul dossier de travail. [1]'],
  ['Fixer ce qui varie','Les entrées, la règle de domaine, l’ordre de sortie et les conventions d’arrondi doivent être explicites. Une date courante dans le rapport fait varier le texte ; elle peut être passée comme paramètre ou placée dans un journal séparé. Pour les nombres flottants, préciser si l’on compare une tolérance ou un affichage.'],
  ['Tracer sans révéler les données','Le rapport peut indiquer source, version du contrat et effectifs sans recopier des informations sensibles. Un identifiant ou une somme de contrôle ne valide pas la qualité des observations. Deux moteurs peuvent produire le même rapport avec des causes différentes ; garder les cas limites.'],
  ['Vérifier un nouveau jeu','Comparer sorties attendues et effectifs avec un fichier jamais employé pour écrire le premier exemple. Tester une entrée vide et un CSV incompatible. Une sortie identique pour la même entrée démontre une propriété locale, pas l’exactitude générale du programme. [2]']
 ],
 code:`import json

def rapport(source, mesures_mm, rejets):
    return json.dumps(
        {"source": source, "contrat": "mm-v1", "valides": len(mesures_mm),
         "rejets": len(rejets), "somme_mm": sum(mesures_mm)},
        sort_keys=True, ensure_ascii=False
    )

attendu = {"source":"lot-A","contrat":"mm-v1","valides":2,"rejets":1,"somme_mm":500}
assert json.loads(rapport("lot-A", [0, 500], [2])) == attendu
assert rapport("lot-A", [0, 500], [2]) == rapport("lot-A", [500, 0], [2])

def moyenne_m_depuis_cm(lectures_cm):
    """Calcule sur une liste de lectures déjà validées."""
    if not lectures_cm:
        return None
    lectures_m = [lecture / 100 for lecture in lectures_cm]
    return sum(lectures_m) / len(lectures_m)

assert moyenne_m_depuis_cm([200, 300]) == 2.5
assert moyenne_m_depuis_cm([100, 100, 400]) == 2.0
assert moyenne_m_depuis_cm([0]) == 0.0
assert moyenne_m_depuis_cm([]) is None
for lectures in ([200, 300], [100, 100, 400], [0], []):
    moyenne = moyenne_m_depuis_cm(lectures)
    resultat = "absente" if moyenne is None else f"{moyenne:g} m"
    print(f"{lectures} cm : moyenne {resultat}")`,
 exercise:['Le fichier lot-B contient quatre enregistrements sous le contrat mm-v1 : deux mesures valides (0 et 320 mm) et deux rejets. Donne la source, le contrat, le nombre de mesures valides, le nombre de rejets et la somme en mm. Écris un invariant de comptage.','source lot-B, contrat mm-v1, deux valides, deux rejets, somme 320 mm. Comptage : 2+2=4 si le rapport couvre bien les quatre enregistrements. La somme zéro ne distinguerait pas une liste vide d’un ensemble de zéros.'],
 quiz:['Que ne démontre pas à elle seule une sortie reproductible ?',['Que le programme peut donner le même texte','Que le programme applique un contrat scientifiquement juste','Que les deux exécutions ont produit la même chaîne comparée'],1,'Un programme peut reproduire la même erreur. Les oracles et la revue du contrat restent nécessaires.'],
 td:['Écris l’acceptation d’une commande de rapport sur un environnement neuf.','Avec Python 3 documenté et un lot synthétique livré, lancer la commande décrite. Comparer champs et effectifs au rapport attendu, vérifier que les sources n’ont pas été modifiées et tester aussi un échec au schéma. Tracer version et commande utilisées.'],
 seminar:['Pourquoi séparer sortie analytique et événements de traitement ?','La sortie réutilisable reste stable et documente les effectifs ; les événements datés aident au diagnostic du lot. Ne pas supprimer la traçabilité et ne pas imposer des dates dynamiques au comparateur qui teste la sortie analytique.'],
 terms:[['Fixture','Jeu de données préparé pour un essai.'],['Reproductibilité','Possibilité de reproduire un résultat sous des conditions explicites.']],
 source:['infoStanford','infoUnittest'],doc:'Compare la place de l’organisation du programme [1] et des fixtures [2]. Identifie les preuves indépendantes du rapport.'
},
{
 id:'octets-formats',title:'Bits, entiers et ordre des octets',prerequisites:'Puissances de deux et fonctions Python.',
 goal:'Lire un mot de 16 bits et distinguer représentation, valeur et unité physique.',
 sections:[
  ['Donner un sens aux bits','Un octet contient huit bits. Deux octets forment 16 bits et, sans signe, peuvent représenter les entiers de 0 à 65 535. Les mêmes bits peuvent représenter une autre valeur selon que le champ est signé, selon son ordre d’octets, ou selon son échelle. [1, 2]'],
  ['L’ordre des octets change la valeur','Pour les octets 01 puis 02 en hexadécimal, lire le premier comme poids fort donne 1×256+2=258. Lire le premier comme poids faible donne 1+2×256=513. Ni l’un ni l’autre n’est correct sans le schéma convenu. [2]'],
  ['Distinguer entier et échelle','Un champ 258 au pas de 0,1 millimètre vaut 25,8 mm. L’encodage impose le pas, pas la précision réelle de l’instrument. Si un autre protocole réserve certaines valeurs aux erreurs, le décodeur doit les signaler séparément, pas les convertir en mètres.'],
  ['Vérifier aux bornes','Tester 00 00, 00 FF, 01 00, et FF FF dans un format non signé. 00 FF puis 01 00 vérifient le changement d’octet. Ne pas lire deux octets à partir d’un seul : le modèle ci-dessous refuse toute longueur différente de 2. [2]']
 ],
 code:`import struct

def u16_be(brut):
    if len(brut) != 2:
        raise ValueError("deux octets requis")
    return struct.unpack(">H", brut)[0]

assert u16_be(bytes([1, 2])) == 258
assert u16_be(bytes([0, 255])) == 255
assert u16_be(bytes([1, 0])) == 256
assert u16_be(bytes([255, 255])) == 65535`,
 exercise:['Lis 02 00 en hexadécimal, dans les deux ordres, puis applique l’échelle de 0,1 mm pour l’ordre poids fort d’abord.','Poids fort d’abord : 2×256=512, soit 51,2 mm. Poids faible d’abord : 2. Inverser les octets ne change pas seulement la présentation.'],
 quiz:['Quelle valeur non signée code FF FF sur 16 bits ?',['255','65 535','65 536'],1,'Il existe 65 536 valeurs, mais on commence à zéro : la dernière vaut 65 535.'],
 td:['Pourquoi tester 01 02 plutôt que seulement 00 00 pour l’ordre ?','Zéro se lit dans les deux ordres. 01 02 donne 258 ou 513 et distingue les stratégies. Ajouter un test de longueur avec un seul octet.'],
 seminar:['Propose le schéma d’un signal de température synthétique par dixième de degré, incluant des valeurs négatives.','Déclarer un champ signé de 16 bits en complément à deux, par exemple poids fort d’abord. Indiquer l’échelle 0,1 °C et la plage physique admise séparément. Tester −1, 0 et les bornes ; prévoir un indicateur séparé pour l’absence.'],
 terms:[['Bit de poids fort','Bit de plus grand poids dans un champ.'],['Boutisme','Convention d’ordre des octets d’une valeur.']],
 source:['infoArch','infoStruct'],doc:'Dans la documentation struct [2], repère la différence de taille et d’alignement entre un format natif et >H.',lab:'info-boutisme'
},{
 id:'c-memoire',title:'C : tableaux, pointeurs et durée de vie',prerequisites:'Types C, fonctions et tableaux bornés.',
 goal:'Passer un tableau et sa longueur, vérifier les bornes et garder les données d’entrée intactes.',
 sections:[
  ['Adresse et objet','Un pointeur permet de désigner un objet. Un paramètre const uint16_t * ne permet pas de modifier les éléments à travers ce pointeur ; il ne rend pas l’objet immuable par ailleurs. Un tableau passé à une fonction ne transmet pas automatiquement sa longueur. [1]'],
  ['Vérifier la borne avant de lire','Pour n éléments, les indices valides vont de 0 à n−1. Le pointeur juste après la fin peut servir de borne, jamais de case à lire. Une longueur et une adresse ne prouvent pas que la zone existe : l’appelant doit garantir au moins n éléments accessibles. [1]'],
  ['Ne pas rendre une adresse locale périmée','Un tableau automatique déclaré dans une fonction cesse d’exister quand on quitte ce bloc. Retourner son adresse serait incorrect. Passer un tampon de sortie appartenant à l’appelant est une solution ; retourner un résultat de taille fixe par valeur en est une autre. [1, 2]'],
  ['Faire de l’échec un résultat distinct','Un maximum de zéro est une lecture valide. Pour un tableau vide, la fonction renvoie false et ne touche pas à la sortie. Le garde-fou teste seulement que les deux pointeurs sont non nuls et que n est supérieur à zéro. Il ne prouve ni la durée de vie ni la taille d’une zone. L’appelant garantit n éléments lisibles et une sortie encore accessible en écriture ; la fonction ne peut pas découvrir cette capacité à partir du pointeur.']
 ],
 language:'c',
 code:`#include <assert.h>
#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

bool maximum(const uint16_t *valeurs, size_t n, uint16_t *sortie) {
    if (!valeurs || !sortie || n == 0) return false;
    uint16_t pic = valeurs[0];
    for (size_t i = 1; i < n; ++i) {
        if (valeurs[i] > pic) pic = valeurs[i];
    }
    *sortie = pic;
    return true;
}

int main(void) {
    const uint16_t mesures[] = {2, 4, 1};
    uint16_t pic = 99;
    assert(!maximum(mesures, 0, &pic) && pic == 99);
    assert(maximum(mesures, 3, &pic) && pic == 4);
    assert(!maximum(NULL, 3, &pic));
    assert(!maximum(mesures, 3, NULL));
    return 0;
}`,
 exercise:['Une fonction recherche un maximum dans un tableau C bien formé de n valeurs, aux indices 0 à n−1. Si n=0, elle renvoie false et ne modifie pas la sortie. Quel indice peut-elle lire si n=1 ? Que renvoie-t-elle et que vaut la sortie pour n=0 si elle contenait 17 ?','Pour n=1, on ne lit que l’indice 0. Pour n=0, on quitte tôt avec false et 17 reste inchangé. Tester le statut avant d’interpréter la sortie.'],
 quiz:['Avec n éléments, pourquoi ne pas utiliser i <= n ?',['L’indice n ne désigne pas un élément du tableau','La fonction parcourt deux fois les indices','L’indice 0 doit être ignoré'],0,'i=n est hors limites ; i=0 est valide quand n>0.'],
 td:['Un appelant passe une longueur de 4 pour un tableau réel de 3 valeurs. Le test du pointeur détecte-t-il cela ?','Non. Un pointeur non nul ne transporte ni taille ni preuve de durée de vie. Déduire la taille au lieu de créer un nombre indépendant ; conserver la dimension ou un type conteneur au niveau de l’interface.'],
 seminar:['Comparer un résultat booléen et un code d’erreur pour une fonction de validation.','Le booléen suffit si plusieurs erreurs appellent la même réaction. Un code distinct peut aider au diagnostic (vide, pointeur invalide, longueur hors contrat). Dans les deux cas, documenter comment initialiser la sortie et vérifier le statut.'],
 terms:[['Durée de vie','Période pendant laquelle un objet existe.'],['Déréférencement','Accès à l’objet que le pointeur désigne.']],
 source:['infoC','infoArch'],doc:'Repère la durée de vie et la conversion des tableaux dans le projet C11 [1]. La représentation de la mémoire se situe à un autre niveau d’abstraction [2].'
},{
 id:'automates-evenements',title:'Automates et événements : un enregistreur simulé',prerequisites:'Conditions, fonctions et cas de test.',
 goal:'Écrire une table de transitions totale et tester l’état après chaque événement.',
 sections:[
  ['Distinguer entrée et mémoire','Un automate conserve un état, ici REPOS ou ENREGISTRE. Un événement DEMARRER, ARRETER ou MESURE arrive à un instant. Deux événements MESURE identiques n’ont pas le même effet en REPOS et en ENREGISTRE. Le nombre de mesures est un compteur séparé de l’état. [1]'],
  ['Écrire une table avant de coder','REPOS + DEMARRER ouvre l’enregistrement ; ENREGISTRE + ARRETER retourne au repos ; MESURE garde l’état et ne compte que si l’on enregistre. Répéter DEMARRER ou ARRETER ne réinitialise pas le compteur. Déclarer ce choix évite une réinitialisation surprise.'],
  ['Isoler la transition','Écrire pas(état, événement) indépendamment du calendrier et des entrées/sorties. Charger des séquences déterministes rend le résultat testable sans capteur. Pour des événements de même date, fixer une règle d’ordre avant l’analyse ; notre simulation conserve l’ordre du journal.'],
  ['Raisonner sur les cas ignorés','Un événement ignoré n’est pas une donnée perdue si le contrat le dit et si l’on peut en expliquer la raison. Dans un système réel il faut définir séparément la gestion d’erreur ; ce modèle d’enregistreur n’active ni moteur ni matériel.']
 ],
 code:`def pas(etat, evenement):
    if etat not in ("REPOS", "ENREGISTRE") or evenement not in ("DEMARRER", "ARRETER", "MESURE"):
        raise ValueError("symbole inconnu")
    if evenement == "DEMARRER":
        return "ENREGISTRE", False
    if evenement == "ARRETER":
        return "REPOS", False
    return etat, etat == "ENREGISTRE"

etat, compte = "REPOS", 0
for event in ["MESURE", "DEMARRER", "MESURE", "DEMARRER", "MESURE", "ARRETER", "MESURE"]:
    etat, accepte = pas(etat, event)
    compte += int(accepte)
assert (etat, compte) == ("REPOS", 2)`,
 exercise:['Le compteur part de 0 et l’automate est au REPOS. DEMARRER le met en ENREGISTRE ; ARRETER le remet au REPOS. Une MESURE n’est comptée qu’en ENREGISTRE et les transitions ne remettent pas le compteur à zéro. Joue DEMARRER, MESURE, ARRETER, MESURE, DEMARRER et donne le compte et l’état final.','La première mesure est acceptée. Après ARRETER, la seconde est ignorée. Dernier DEMARRER ouvre de nouveau : état ENREGISTRE, compteur 1. L’ouverture ne produit pas de mesure.'],
 quiz:['Quel test distingue une transition d’un effet ?',['Vérifier état final et compteur','Vérifier seulement le nom de la fonction','Relire seulement le dernier événement'],0,'Un automate peut atteindre le bon état tout en ayant ajouté à tort une mesure en cours de route.'],
 td:['Deux événements simultanés MESURE et ARRETER arrivent pendant l’enregistrement. Comment décider du résultat ?','Fixer explicitement l’ordre ou une priorité. MESURE puis ARRETER accepte une observation ; ARRETER puis MESURE ne l’accepte pas. Le test doit reprendre la convention annoncée.'],
 seminar:['Propose un état PAUSE sans confondre arrêt et pause.','Définir l’effet de MESURE en PAUSE, les transitions autorisées et ce que devient le compteur. Tester reprise et arrêt depuis PAUSE, et préciser les répétitions. Une autre solution modélise le mode et le compteur séparément.'],
 terms:[['Transition','Évolution de l’état sous un événement.'],['État','Information conservée qui influence les décisions ultérieures.']],
 source:['infoMillis'],doc:'Repère dans l’exemple Arduino [1] ce qui est une variable d’état et ce qui est un événement d’horloge. L’automate d’enregistrement proposé est original.',lab:'info-automate'
},{
 id:'temps-sans-blocage',title:'Cadencer une boucle sans la bloquer',prerequisites:'Automates, entiers non signés et conditions.',
 goal:'Comparer le temps écoulé, traiter l’enroulement du compteur et expliquer les échéances manquées.',
 sections:[
  ['Une horloge n’est pas une attente','Une attente bloquante empêche la boucle de traiter d’autres entrées pendant sa durée. Dans un modèle coopératif, on lit l’horloge, compare l’écoulement à la période puis revient à la boucle. Cela n’offre pas une garantie de temps réel : la boucle peut être prête trop tard. [1]'],
  ['Temps écoulé en compteur cyclique','Sur un compteur uint32_t, une différence convertie en uint32_t récupère l’écoulement modulo 2³². Si 0xFFFFFFF0 précède 0x00000014, l’écoulement sur un seul passage vaut 36 unités. Si tout un tour est passé entre observations, ce calcul ne peut pas le deviner. [2]'],
  ['Choisir ce que signifie rater une échéance','Une mise à jour du dernier horodatage à maintenant évite un rattrapage et peut faire dériver la phase. Une mise à jour basée sur l’ancienne échéance préserve la phase mais demande une décision sur les échéances ratées. L’exemple répond seulement « dû ou non ».'],
  ['Tester sans temporisation réelle','Injecte des instants synthétiques : une unité avant, à l’échéance, puis au-delà et autour de l’enroulement. Une mesure de gigue sur un appareil devrait relever la durée des traitements et la résolution de l’horloge ; elle n’est pas déduite des essais hôte. [1]']
 ],
 language:'c',
 code:`#include <assert.h>
#include <stdbool.h>
#include <stdint.h>

bool est_du(uint32_t maintenant, uint32_t dernier, uint32_t periode) {
    uint32_t ecoule = (uint32_t)(maintenant - dernier);
    return periode != 0 && ecoule >= periode;
}

int main(void) {
    assert(!est_du(109, 100, 10));
    assert(est_du(110, 100, 10));
    assert(est_du(0x14u, 0xfffffff0u, 36));
    assert(!est_du(0x14u, 0xfffffff0u, 37));
    assert(!est_du(0, 0, 0));
    return 0;
}`,
 exercise:['Le dernier tic traité est 100 ms et la période est de 20 ms. La boucle ne s’exécute qu’à 118 puis à 125 ms et déclare l’échéance si le temps écoulé atteint la période. À quelle observation la déclare-t-elle et de combien de millisecondes est-elle en retard ?','À 118, 18<20, donc non. À 125, 25≥20, donc oui : la détection est en retard de 5 ms, par rapport à l’instant idéal 120 ms. Le test n’établit pas à lui seul combien d’événements traiter.'],
 quiz:['Pourquoi comparer l’écoulement plutôt que maintenant ≥ dernier + période ?',['L’heure absolue ne varie jamais','La somme d’échéance peut s’enrouler et rendre une comparaison ordinaire trompeuse','La différence supprime les délais de traitement'],1,'La différence modulo retrouve le temps écoulé sous l’hypothèse de moins d’un tour. Elle ne corrige pas la gigue.'],
 td:['Montre pourquoi un tour entier entre deux observations est indétectable ici.','Si les deux lectures valent 42, la différence vaut 0. L’écoulement réel peut être zéro, un tour ou davantage. Imposer une fréquence d’observation ou conserver une horloge plus large.'],
 seminar:['Choisis une politique pour un journal synthétique mesuré avec retard, sans inventer des mesures.','Déclarer les créneaux manqués et prendre au plus une mesure à maintenant, ou conserver la phase en avançant l’échéance sans fabriquer rétroactivement de mesures. Séparer timestamp attendu et instant observé.'],
 terms:[['Enroulement','Retour du compteur au début de sa plage après sa borne.'],['Gigue','Variation de l’écart entre l’instant prévu et observé.']],
 source:['infoMillis','infoC'],doc:'Observe la boucle de l’exemple Arduino [1]. L’utilisation de uint32_t et le scénario d’enroulement sont explicités séparément dans le cours.'
},{
 id:'trames-telemetrie',title:'Décoder une trame de télémétrie documentée',prerequisites:'Octets, boutisme, contrats et tests de données.',
 goal:'Vérifier un petit message local de longueur fixe et isoler les rejets sans lire au-delà de son format.',
 sections:[
  ['Écrire un format avant de lire','Notre journal pédagogique est fait de messages isolés de quatre octets : version, deux octets de distance (poids fort d’abord, en mm), puis une somme de contrôle. Il ne décrit aucun protocole matériel. Teste le nombre d’octets avant tout accès. [1]'],
  ['Vérifier dans un ordre défini','Version attendue = 1 ; contrôle = somme des trois premiers octets modulo 256 ; distance 0…4000 mm. Vérifier version puis contrôle puis plage donne un premier motif reproductible. Une autre priorité peut être légitime si elle est annoncée.'],
  ['Ce que garantit le contrôle','Il détecte certaines erreurs accidentelles ; deux changements opposés peuvent compenser leur somme. Ce n’est ni une preuve d’origine ni une garantie d’intégrité face à une modification volontaire. Une mesure passée au contrôle peut rester physiquement invraisemblable. [2]'],
  ['Ne pas confondre message et flux','Un fichier peut arriver en morceaux. Cette fonction reçoit déjà exactement un message. Pour une lecture progressive il faut un contrat d’assemblage, gérer le tampon et traiter explicitement une fin de fichier incomplète. Ne saute pas des octets sans règle si le format ne donne pas de synchronisation.']
 ],
 code:`import struct

def decoder(trame):
    if len(trame) != 4:
        return None, "longueur"
    if trame[0] != 1:
        return None, "version"
    if sum(trame[:3]) % 256 != trame[3]:
        return None, "contrôle"
    mm = struct.unpack(">H", trame[1:3])[0]
    if mm > 4000:
        return None, "plage"
    return mm, None

assert decoder(bytes([1, 1, 2, 4])) == (258, None)
assert decoder(bytes([1, 1, 2, 5])) == (None, "contrôle")
assert decoder(bytes([2, 1, 2, 5])) == (None, "version")
assert decoder(bytes([1, 16, 0, 17])) == (None, "plage")
assert decoder(bytes([1, 0, 0, 1])) == (0, None)
assert decoder(bytes([1, 1, 2])) == (None, "longueur")`,
 exercise:['Une trame contient exactement quatre octets décimaux : version (seule 1 est admise), poids fort et poids faible d’une distance non signée en mm, puis contrôle (somme des trois premiers modulo 256). On accepte de 0 à 4 000 mm inclus. Pour 1 ; 1 ; 2 ; 4, puis 1 ; 1 ; 2 ; 5, donne la distance acceptée ou le motif de rejet.','La somme 1+1+2=4 passe, la distance 1×256+2=258 mm est admise. À 5 le contrôle échoue ; ne produis pas une lecture nulle.'],
 quiz:['Que faire avec trois octets ?',['Rejeter pour longueur','Ajouter un zéro et valider','Lire les deux octets de distance et ignorer la fin'],0,'Le format exige quatre octets, et le code ne connaît pas la valeur manquante.'],
 td:['Pourquoi un message accepté ne suffit-il pas à prouver que l’instrument a mesuré correctement ?','Le test confirme des propriétés de forme et une plage, pas l’étalonnage ni la qualité du mesurage. Comparer à une référence instrumentale est un autre essai, hors de la simulation.'],
 seminar:['Le décodeur doit-il lever une exception pour chaque message rejeté ?','Cela dépend de la frontière : une suite où les rejets sont prévus peut retourner une valeur absente et un motif. Une configuration de format inconnue peut faire échouer le chargement. L’appelant ne doit jamais confondre zéro et absence.'],
 terms:[['Trame','Message dont la structure est définie par un format.'],['Somme de contrôle','Valeur calculée pour détecter certaines erreurs accidentelles.']],
 source:['infoStruct','infoArch'],doc:'Les références décrivent l’encodage et la représentation [1, 2], pas le petit format inventé pour le cours.',lab:'info-trame'
},{
 id:'integration-relecture',title:'Relier acquisition simulée, validation et rapport',prerequisites:'Automates, trames, SQL et tests.',
 goal:'Justifier le chemin d’une donnée, écrire un test de bout en bout et préparer une revue.',
 sections:[
  ['Relier les contrats','On part d’événements synthétiques ; l’état d’enregistrement décide si une donnée doit arriver à la validation. Le décodeur distingue valeur et rejet, et le rapport réconcilie les événements. Dessine les points où unité, absence et type doivent être interprétés. [1]'],
  ['Séparer quatre compteurs','Dans l’exemple, les mesures reçues se répartissent en acceptées, rejetées pour données invalides, ou ignorées au repos. Les événements d’état ne sont pas des mesures. Enregistrées = mesures acceptées ; le nombre d’enregistrements ne prouve pas l’exactitude des valeurs.'],
  ['Tester aux frontières','Les tests unitaires isolent la transition, le domaine et le format. L’intégration rejoue une séquence réaliste d’événements sur des fixtures figées. Teste le cas où l’état est correct et le compte faux : il révèle un filtre branché au mauvais endroit. [2]'],
  ['Relire les preuves','Un dossier utile livre code, contrats, entrée de test, sortie attendue et limites. Lors d’une reprise, comparer copies initiale et révisée avec le même barème. Documenter les essais simulés comme tels, sans prétendre avoir vérifié un appareil réel ni transférer des données privées.']
 ],
 code:`def rejouer(evenements):
    actif = False
    mesures, rejets, ignores = [], [], []
    for i, (action, valeur) in enumerate(evenements, 1):
        if action in ("ouvrir", "fermer"):
            actif = action == "ouvrir"
        elif action != "lecture":
            raise ValueError("action inconnue")
        elif not actif:
            ignores.append(i)
        elif type(valeur) is not int or not 0 <= valeur <= 4000:
            rejets.append((i, "donnée invalide"))
        else:
            mesures.append(valeur)
    return mesures, rejets, ignores

assert rejouer([("lecture", 400), ("ouvrir", None), ("lecture", 0),
               ("lecture", 4001), ("fermer", None), ("lecture", 5)]) == (
               [0], [(4, "donnée invalide")], [1, 6])`,
 exercise:['Au départ, le journal est fermé. S’il est ouvert, on accepte les distances entières de 0 à 4 000 mm inclus et on rejette les données absentes ou hors plage ; s’il est fermé, on ignore toute lecture. Joue ouvrir, lire 4 000 mm, lire une donnée absente, fermer, lire 0 mm. Donne les mesures retenues et les nombres de lectures acceptées, rejetées et ignorées.','Une mesure acceptée (4000 mm), un rejet (absence en activité), une lecture ignorée (0 au repos). L’égalité mesures reçues = 1+1+1 vérifie le comptage, pas la précision.'],
 quiz:['À quoi sert le test qui place une lecture valide après la fermeture ?',['Vérifier le nombre de décimales','Détecter une étape qui enregistre malgré l’état de repos','Valider le branchement physique du capteur'],1,'La lecture doit être ignorée au repos. Aucun matériel n’intervient dans ce test.'],
 td:['Écris les assertions pour un scénario sans événement, puis un scénario avec zéro valide et un rejet.','Vide : trois listes vides, pas de mesure inventée. Puis ouvrir, lire 0, lire None : une mesure 0, un rejet à la ligne 3, aucun ignoré. Ajouter un test avec le repos pour vérifier une troisième branche.'],
 seminar:['Un programme a toutes ses notes de test au vert. Quelles preuves te manquent avant un essai réel ?','Les contrats d’interface, la revue du code du banc, une vérification d’étalonnage et une procédure supervisée adaptée au matériel. Le logiciel simulé confirme le traitement de ses entrées, pas le comportement d’un appareil.'],
 terms:[['Test de bout en bout','Vérification d’un scénario traversant plusieurs composants.'],['Traçabilité','Capacité à rattacher un résultat aux entrées, règles et étapes.']],
 source:['infoStanford','infoUnittest'],doc:'Relie la décomposition du cours Stanford [1] et l’indépendance des tests [2]. L’exemple rejoue des mesures locales, sans acquisition réelle.'
}
];

/* Rappels du parcours historique : mêmes champs, une question différente du TD. */
const infoAnnualRecall={
 'recherche-dichotomique':['Deux listes sont déjà triées : [2, 5, 5] et []. Pourquoi leur point d’insertion à gauche de 5 est-il utilisable comme position mais pas toujours comme indice de lecture ?','Il vaut 1 dans la première liste et 0 dans la seconde. Dans cette dernière, 0 est la longueur et aucune case ne peut être lue. Contrôler indice < longueur avant de tester une égalité.'],
 'tris-invariants':['Un programme rend les couples (2,A), (1,B), (2,C) sous la forme (1,B), (2,A), (2,A). Il est trié par le nombre. Quelle propriété est déjà violée, indépendamment de la stabilité ?','La sortie doit être une permutation de l’entrée. Ici C a été perdu et A dupliqué. Vérifier la conservation de chaque enregistrement avant de conclure sur leur ordre relatif.'],
 'piles-files':['Au départ la file est vide. En fin d’essai, 7 demandes sont arrivées, 4 ont été servies et 2 sont encore en file. Selon un contrat sans perte silencieuse, combien ont été rejetées ?','Une : 7 − 4 − 2 = 1. Un retrait tenté dans une file vide ne correspond pas à une demande servie.'],
 'graphes-bfs':['Un graphe orienté non pondéré a les arcs H→J, H→K, J→L et K→L ; M est isolé. Si tu visites K avant J, qu’est-ce qui peut changer pour L et M ?','Le parent choisi pour L peut être K plutôt que J, mais la distance minimale reste deux arcs. M demeure inaccessible ; ce n’est pas une distance de zéro, qui correspondrait au départ H.'],
 'sql-integrite':['Le capteur P a exactement un relevé de 0 mm ; Q n’en a aucun. Une jointure gauche garde les deux capteurs. Quelles paires (nombre de relevés non NULL, moyenne) les distinguent ?','P donne (1, 0 mm) et Q donne (0, NULL). La ligne ajoutée par la jointure pour Q n’est pas un relevé et le zéro de P est une valeur numérique.'],
 'projet-reproductible':['Deux résumés ont le même total à partir de fichiers aux versions différentes. Que conserver pour reconstruire une sortie précise plutôt que seulement retrouver le total ?','Garder la référence exacte du fichier ou son empreinte, les règles et la version du programme, la configuration, les exclusions et la sortie associée. Un total égal ne prouve pas l’identité des entrées ou du traitement.'],
 'octets-formats':['Deux octets 0x02 et 0x00 forment un entier non signé de 16 bits. Effectue la lecture avec l’octet de poids fort d’abord, puis avec l’octet de poids faible d’abord.','Poids fort d’abord : 2×256+0=512. Poids faible d’abord : 2+0×256=2. Les données seules ne donnent pas la convention ; le format la fixe.'],
 'c-memoire':['Une valeur de sortie existait avant un appel qui renvoie false et promet de ne pas la modifier. Pourquoi ne pas réutiliser cette valeur comme résultat du nouvel appel ?','Elle appartient à l’ancien état. Tester le statut avant de lire la sortie comme résultat du nouvel appel ; zéro peut être un résultat valide mais ne remplace pas un statut.'],
 'automates-evenements':['Dans une porte virtuelle, la commande fermer est sans effet quand la porte est déjà fermée. Ce cas doit-il disparaître de la table des transitions ?','Non. On peut déclarer une transition de l’état fermé vers lui-même, sans effet, pour que le comportement attendu soit explicite et testable.'],
 'temps-sans-blocage':['Pour un compteur fictif qui revient à zéro après 15, le dernier tic traité est 14 et le nouveau tic est 1. Combien d’unités ont passé si un tour entier est exclu ?','Trois : 14→15→0→1, soit (1−14) modulo 16. Sans l’hypothèse sur le nombre de tours, le compteur seul ne donne pas une durée unique.'],
 'trames-telemetrie':['Dans un registre de classe, deux messages ont la longueur requise et la même distance. Le premier porte la version attendue ; le second porte une version inconnue. Pourquoi faut-il distinguer leurs verdicts avant d’interpréter les mesures ?','La version indique comment lire les octets. On ne peut pas attribuer une distance au second message selon le format connu sans vérifier sa version. Le rejeter pour version préserve la différence avec une mesure réelle dont la distance est hors plage.'],
 'integration-relecture':['Sur un journal fictif, deux sorties contiennent les mêmes trois mesures mais une seule mentionne un relevé rejeté. Quel invariant vérifier dans chaque sortie si la source comptait quatre lectures ?','Chaque lecture doit être comptée comme acceptée, rejetée ou ignorée selon le contrat. Trois acceptées + une rejetée donnent quatre ; l’autre sortie a besoin d’expliquer la quatrième lecture.']
};
const infoAnnualLessons=infoAnnualDefinitions.map(def=>{
 const {id,title,goal,prerequisites,sections,doc,exercise,quiz,td,seminar,terms,source,code,lab}=def;
 const lesson=engineeringLesson(id,title,{
  goal,prerequisite:prerequisites,sections,dossier:doc,activity:exercise[0],correction:exercise[1],quiz,
  seminar:seminar[0],seminarAnswer:seminar[1],glossary:terms,sources:source,code,lab,
  practice:[['TD · Vérifier et transférer',td[0],td[1]]],recall:infoAnnualRecall[id]
 });
 lesson.assessmentGuide.exercise=[0,1,2,3];
 lesson.assessmentGuide.rubric=['Contrat et hypothèses · 6 points','Raisonnement et vérification · 8 points','Interprétation et limites · 6 points'];
 lesson.plan=sections.map(([heading],i)=>[i,heading]);
 lesson.review='À J+2, refais l’exercice sans corrigé. À J+7, fais varier une hypothèse et propose un cas limite. À J+30, applique la méthode à un nouvel exemple et justifie ce que le test ne couvre pas.';
 return lesson;
});

function installInfoAnnualLabs(){
 Object.assign(engineeringLabs,{
  'info-binary':{
   title:'Suivre les bornes d’une recherche dichotomique',
   model:'L’intervalle de candidats est semi-ouvert. Liste fixe : 2, 4, 4, 8.',
   parameters:[['cible','Valeur cherchée',0,10,1,4]],
   calculate({cible}){
    const l=[2,4,4,8],trace=[];
    let g=0,d=l.length;
    while(g<d){const m=g+Math.floor((d-g)/2);trace.push(g+'≤i<'+d+' : milieu '+m+', valeur '+l[m]);if(l[m]<cible)g=m+1;else d=m;}
    return {metrics:[['Point d’insertion',g],['Cible présente',l[g]===cible?'Oui':'Non'],['Comparaisons',trace.length]],series:trace.join(' ; ')};
   },
   task:'Prédis l’indice et la présence pour 4 puis pour 5.',
   answer:'4 → indice 1 et présent ; 5 → indice 3 et absent. La recherche retourne la première valeur assez grande, ce qui ne suffit pas à prouver l’égalité.',
   references:['infoAlgo']
  },
  'info-bfs':{
   title:'Explorer un graphe par couches',
   model:'Les arcs A→B, A→C, B→D, C→D et D→A ont tous un coût unitaire. E est isolé.',
   parameters:[['objectif','Sommet cible',[['0','A'],['1','B'],['2','D'],['3','E']],'2']],
   calculate({objectif}){
    const cible=['A','B','D','E'][objectif], g={A:['B','C'],B:['D'],C:['D'],D:['A'],E:[]};
    const parents={A:null},file=['A'],visites=[];
    for(let i=0;i<file.length;i++){
     const x=file[i];visites.push(x);
     if(x===cible)break;
     for(const y of g[x])if(!Object.hasOwn(parents,y)){parents[y]=x;file.push(y);}
    }
    const chemin=[];
    if(Object.hasOwn(parents,cible)){for(let x=cible;x!==null;x=parents[x])chemin.unshift(x);}
    return {metrics:[['Ordre des retraits',visites.join(' → ')],['Chemin',chemin.join(' → ')||'Inaccessible'],['Longueur',chemin.length?chemin.length-1:'Non définie']]};
   },
   task:'Compare A→A et A→E. Pourquoi les résultats diffèrent-ils ?',
   answer:'A→A existe et utilise zéro arête. E n’est jamais découvert ; sa distance n’est pas nulle. Le cycle D→A ne réenfile pas A.',
   references:['infoAlgo']
  },
  'info-boutisme':{
   title:'Lire un mot de deux octets',
   model:'Le même couple d’octets est lu selon les deux conventions, en entier non signé.',
   parameters:[['a','Premier octet (décimal)',0,255,1,1],['b','Second octet (décimal)',0,255,1,2]],
   calculate:({a,b})=>({metrics:[['Poids fort d’abord',256*a+b],['Poids faible d’abord',a+256*b],['Poids fort d’abord à 0,1 mm par pas',(256*a+b)/10,'mm']]}),
   task:'Compare 1,2 puis 255,255. Le deuxième cas suffit-il pour tester l’ordre ?',
   answer:'1,2 donne 258 ou 513 unités. 255,255 donne 65 535 dans les deux ordres, donc il ne révèle pas l’inversion.',
   references:['infoStruct','infoArch']
  },
  'info-automate':{
   title:'Rejouer les événements d’un automate',
   model:'Enregistreur simulé, aucun matériel. O ouvre, F ferme, M fournit une mesure.',
   parameters:[['scenario','Séquence',[['0','M, O, M, M, F, M'],['1','O, M, F, O, M'],['2','M, F, M']],'0']],
   calculate({scenario}){
    const ev=['MOMMFM','OMFOM','MFM'][scenario];
    let actif=false,recues=0,retenues=0;
    const trace=[];
    for(const action of ev){
     if(action==='O')actif=true;
     if(action==='F')actif=false;
     if(action==='M'){recues++;if(actif)retenues++;}
     trace.push(action+' → '+(actif?'enregistrement':'repos'));
    }
    return {metrics:[['État final',actif?'Enregistrement':'Repos'],['Mesures reçues',recues],['Mesures enregistrées',retenues],['Mesures ignorées',recues-retenues]],series:trace.join(' ; ')};
   },
   task:'Prédis l’état et le compte final de O, M, F, O, M.',
   answer:'Le premier et le dernier M sont pris en compte ; le dernier O laisse l’enregistreur ouvert. Les transitions O/F ne produisent pas de mesure.',
   references:['infoMillis']
  },
  'info-trame':{
   title:'Vérifier une trame de télémétrie synthétique',
   model:'Quatre octets décimaux : version, poids fort, poids faible, somme modulo 256. Ce modèle ne communique pas avec un équipement.',
   parameters:[['cas','Trame',[['0','1, 1, 2, 4'],['1','1, 1, 2, 5'],['2','1, 16, 0, 17'],['3','1, 0, 0, 1'],['4','1, 1, 2']],'0']],
   calculate({cas}){
    const octets=[[1,1,2,4],[1,1,2,5],[1,16,0,17],[1,0,0,1],[1,1,2]][cas];
    const [v,haut,bas,lu]=octets, somme=(v+haut+bas)%256, mm=haut*256+bas;
    const statut=octets.length!==4?'Rejet : longueur':v!==1?'Rejet : version':lu!==somme?'Rejet : contrôle':mm>4000?'Rejet : plage':'Acceptée';
    return {metrics:[['Verdict',statut],['Distance',statut==='Acceptée'?mm:'Non renseignée',statut==='Acceptée'?'mm':'']]};
   },
   task:'La trame 1, 16, 0, 17 passe-t-elle le contrôle ? En déduit-on une mesure valide ?',
   answer:'La somme vaut bien 17. Mais 16×256 = 4096 mm dépasse 4000 mm ; la trame est rejetée pour plage, non pour contrôle.',
   references:['infoStruct']
  }
 });
}

const infoOpeningAndSummary={
 python:['Comment passer d’une liste de lectures à une moyenne dont l’unité et les limites sont claires ?','Nommer l’unité, séparer la validation du calcul et traiter le vide avant la division. Une moyenne ne décrit pas les événements individuels.'],
 tests:['Comment savoir si le programme teste la règle attendue plutôt qu’un cas favorable ?','Isoler le contrat, tester au seuil et autour du seuil, puis vérifier l’intégration des composants, notamment les unités.'],
 'python-journal':['Comment garder la trace des lectures rejetées sans modifier le journal brut ?','Distinguer validation de distance et validation temporelle ; conserver indices, motifs et unités. Deux horodatages égaux ne permettent pas un quotient temporel.'],
 embarque:['Comment décrire une boucle embarquée sans confondre rapport cyclique et comportement mécanique ?','Une PWM spécifie une fraction du temps. La vitesse réelle dépend du système ; une trace série n’atteste pas le mouvement.'],
 'c-types-echantillons':['Comment des types entiers et un tableau borné influencent-ils un calcul d’échantillons ?','Vérifier la capacité du tableau, les types intermédiaires et la règle d’arrondi avant d’interpréter une conversion.'],
 'cpp-boucle-embarquee':['Comment garder une trace temporelle exploitable pour distinguer une valeur fraîche d’une valeur périmée ?','Horodater, vérifier la fraîcheur sur l’écoulement et séparer le diagnostic du traitement. Une trace ne mesure pas à elle seule le comportement physique.'],
 'modules-purs':['Comment modifier un fichier d’entrée sans devoir retoucher le calcul qui l’exploite ?','Séparer lecture, calcul et affichage ; un gardien d’exécution évite les effets de bord à l’import.'],
 'exceptions-contrats':['Comment distinguer une donnée manquante, illisible ou numériquement hors domaine ?','Une conversion réussie ne valide pas toute entrée. Détecter le cas et traiter l’exception à la frontière qui connaît son contexte.'],
 'structures-index':['Comment retrouver les lectures d’un capteur sans perdre leurs répétitions ?','Garder le journal ordonné et indexer les positions par clé. Une valeur scalaire par capteur écrase l’historique.'],
 'fichiers-csv':['Comment tirer un rapport vérifiable d’un CSV sans inventer des mesures absentes ?','Lire avec le dialecte approprié, vérifier le schéma et rendre les rejets numérotés séparément. Zéro peut être une mesure valide.'],
 'cout-algorithmes':['Quelle opération compter pour comparer deux stratégies indépendamment de la machine ?','Nommer la taille, le coût et le scénario ; ne pas assimiler nombre d’opérations et secondes. Évaluer le temps, la mémoire et le nombre de requêtes.'],
 'tests-contrat':['Comment prouver qu’un test remarque une faute déjà connue ?','Écrire un oracle indépendant du code, varier les frontières et vérifier que le test échoue si on introduit délibérément une variante incorrecte.'],
 'recherche-dichotomique':['Comment retrouver le premier doublon sans parcourir toute une liste triée ?','Garder un intervalle semi-ouvert qui rétrécit ; une égalité maintient le milieu comme borne droite. Tester séparément l’existence de la cible.'],
 'tris-invariants':['Un tri croissant doit-il garder l’ordre des lignes portant la même clé ?','L’insertion ne décale que les clés strictement supérieures pour rester stable. Les décalages donnent une mesure du travail mais pas les temps d’exécution.'],
 'piles-files':['Quelle demande doit être servie quand plusieurs attendent et que la capacité est bornée ?','La pile retire le dernier arrivé, la file le premier. Un débordement exige une politique et un bilan explicites.'],
 'graphes-bfs':['Pourquoi la première découverte d’un sommet fixe-t-elle une distance minimale ici ?','La file explore des couches de coût unitaire. Elle ne minimise pas une durée arbitraire, et un sommet inaccessible n’a pas une distance de zéro.'],
 'sql-integrite':['Comment une mesure reste-t-elle rattachée à un capteur sans répéter ses informations partout ?','Relier les tables avec une clé contrôlée et interroger à paramètres liés. Une moyenne SQL sans ligne correspond à NULL.'],
 'projet-reproductible':['Que faut-il fournir pour qu’une autre personne reproduise le résultat sans ton ordinateur ?','Livrer contrats, version, commandes, données de test et résultat attendu. Le même texte ne suffit pas à prouver que le calcul est juste.'],
 'octets-formats':['Pourquoi deux machines pourraient-elles lire des valeurs différentes dans la même paire d’octets ?','Documenter le signe, la longueur, l’ordre et l’unité. Vérifier les bornes et utiliser une paire asymétrique pour tester l’ordre.'],
 'c-memoire':['Que faut-il connaître en plus d’une adresse pour lire un tableau sans sortir de sa zone ?','Vérifier les bornes et la durée de vie, et faire vérifier la longueur par l’appelant. Un pointeur non nul ne garantit ni l’une ni l’autre.'],
 'automates-evenements':['Pourquoi le même événement produit-il parfois un résultat différent ?','L’effet dépend de l’état courant. Une table explicite et des séquences déterministes testent séparément transitions et effets.'],
 'temps-sans-blocage':['Comment détecter une échéance lorsque le compteur a franchi zéro ?','Comparer une différence modulo sous l’hypothèse de moins d’un tour. Une boucle non bloquante ne garantit pas à elle seule un horaire réel.'],
 'trames-telemetrie':['Comment distinguer un message bien formé d’une mesure acceptable ?','Vérifier longueur, version, contrôle et domaine, puis annoncer les limites. Un contrôle simple ne garantit ni origine ni étalonnage.'],
 'integration-relecture':['Comment établir qu’une mesure de zéro n’a pas été confondue avec un rejet ou une observation ignorée ?','Réconcilier acceptations, rejets et ignorés. Rejouer une fixture complète et conserver les résultats attendus, sans confondre simulation et essai réel.']
};

function completeInfoCourseStructure(lessons){
 for(const lesson of lessons){
  const [question,synthese]=infoOpeningAndSummary[lesson.id];
  lesson.overview='<h3>Question de départ</h3><p>'+question+'</p><p>'+lesson.goal+'</p>';
  lesson.learningSummary=synthese;
  lesson.plan=lesson.sections.map(([heading],i)=>[i,heading]);
  if(!lesson.revisionQuestions.length)lesson.revisionQuestions=[{
   kind:'recall',prompt:question,answer:synthese,notionIds:[lesson.glossary[0][0]],difficulty:'application',remediation:lesson.sections[0][0]
  }];
 }
}
