/* Socle Python A1 : exemples déterministes, bibliothèque standard, aucun code saisi exécuté dans le navigateur. */
const infoDate='03/12/2026';
const infoSource=(author,title,year,url,use,language='français')=>[author,title,year,url,use+' Accès public.',language,infoDate];
Object.assign(engineeringSources,{
  infoStanford:infoSource('Stanford University','CS106A · Syllabus','s. d.','https://web.stanford.edu/class/cs106a/syllabus','Repère de progression : fonctions, décomposition, texte, fichiers, débogage et performance.','anglais'),
  infoModules:infoSource('Python Software Foundation','Tutoriel · Modules','Python 3','https://docs.python.org/fr/3/tutorial/modules.html','Imports et exécution comme script avec __name__.'),
  infoSorting:infoSource('Python Software Foundation','Guide · Sorting Techniques','Python 3','https://docs.python.org/3/howto/sorting.html','Clés de tri, stabilité de sorted et de list.sort.','anglais'),
  infoErrors:infoSource('Python Software Foundation','Tutoriel · Erreurs et exceptions','Python 3','https://docs.python.org/fr/3/tutorial/errors.html','Exceptions ciblées, propagation et traitement.'),
  infoCSV:infoSource('Python Software Foundation','Bibliothèque standard · csv','Python 3','https://docs.python.org/fr/3/library/csv.html','DictReader, en-têtes, guillemets et dialectes.'),
  infoCollections:infoSource('Python Software Foundation','Tutoriel · Structures de données','Python 3','https://docs.python.org/fr/3/tutorial/datastructures.html','Listes, ensembles et dictionnaires.'),
  infoMIT:infoSource('E. Demaine, J. Ku et J. Solomon · MIT OpenCourseWare','6.006 · Introduction to Algorithms','2020','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/','Séances 1, 2 et 4 : modèle de coût, structures et hachage.','anglais'),
  infoUnittest:infoSource('Python Software Foundation','Bibliothèque standard · unittest','Python 3','https://docs.python.org/fr/3/library/unittest.html','TestCase, vérification des exceptions et automatisation.')
});

const infoPythonIds=['python','modules-purs','exceptions-contrats','structures-index','python-journal','fichiers-csv','cout-algorithmes','tests','tests-contrat'];
const infoEmbeddedIds=['embarque','c-types-echantillons','cpp-boucle-embarquee'];
const infoLessons=[
 {
  id:'modules-purs',title:'Décomposer un programme et organiser ses modules',goal:'Isoler calculs, lecture et affichage pour pouvoir les vérifier séparément.',
  prerequisite:'Python : calculs, conditions et fonctions.',
  sections:[
   ['Séparer les responsabilités','Dessine le flux : données brutes → conversion → calcul → affichage. Un changement de fichier ne doit pas obliger à réécrire le calcul. Une fonction pure dépend de ses arguments et n’a pas d’effet observable : pas d’écriture, pas de modification de la liste d’entrée. [1, 2]'],
   ['Le rôle d’un module','Un fichier Python est un module. Un fichier rapport.py peut importer moyenne_m depuis analyse.py. L’import donne accès aux définitions ; il exécute aussi les instructions de niveau supérieur lors du premier chargement. N’y place pas la lecture automatique d’un fichier. [1]'],
   ['Entrée du programme','Place lecture et affichage dans main. En lançant python analyse.py, __name__ vaut "__main__" ; lors d’un import normal, __name__ porte le nom du module. Le gardien final empêche l’affichage lors de l’import et préserve le test isolé. [1]'],
   ['Une fonction et son contrat','moyenne_m reçoit une séquence de distances finies déjà validées en mètres. Elle renvoie une distance en mètres ou signale l’absence de données par ValueError. L’étape de validation est distincte : le calcul n’invente pas une distance nulle lorsque la liste est vide.']
  ],
  code:`def moyenne_m(distances_m):
    if not distances_m:
        raise ValueError("au moins une mesure est nécessaire")
    return sum(distances_m) / len(distances_m)

def main():
    print(f"{moyenne_m([0.2, 0.4]):.2f} m")

if __name__ == "__main__":
    main()`,
  dossier:'Compare le comportement d’un module exécuté comme script et importé dans le tutoriel [1]. Marque les tâches de lecture, de transformation et de présentation dans l’exemple Academia.',
  activity:'Un programme affiche 0,30 m pendant son import. Indique où placer print et pourquoi la moyenne reste testable.',
  correction:'1. Repère print au niveau supérieur : Python exécute cette instruction au chargement du module. 2. Déplace-la dans main puis appelle main seulement sous le gardien __name__. 3. Importe moyenne_m : aucun rapport ne s’affiche. 4. Appelle la fonction avec 0,2 et 0,4 m : (0,2 + 0,4)/2 = environ 0,30 m. Reprends « Le rôle d’un module » si tu confonds import et exécution directe.',
  quiz:['Quel changement facilite un test sans lire de fichier ?',['Déplacer toute la logique dans print','Faire recevoir les mesures en argument à la fonction de calcul','Stocker les mesures dans une variable globale'],1,'Une entrée explicite rend le test indépendant du fichier. Une variable globale conserverait une dépendance cachée.'],
  seminar:'Sépare un programme qui lit trois mesures, calcule leur moyenne et compose une phrase. Donne le contrat de chaque partie.',
  seminarAnswer:'La lecture produit les mesures ou une erreur d’entrée. Le calcul reçoit les données validées en mètres et donne leur moyenne ou signale une liste vide. La présentation formate le résultat, sans recalculer la moyenne. Plusieurs découpages conviennent si les contrats restent explicites.',
  glossary:[['Module','Unité de code Python que l’on peut importer.'],['Fonction pure','Fonction dont le résultat dépend de ses entrées, sans effet observable.']],
  sources:['infoModules','infoStanford'],
  practice:[['TD · Import sans effet','Décris les étapes pour vérifier qu’importer analyse ne produit aucun affichage. Attention : une définition de fonction ne lance pas son corps.','Lancer un processus neuf et y faire import analyse ; la sortie standard attendue est vide. Puis lancer le module comme script : la sortie attendue est 0.30 m. Ces deux essais vérifient le gardien, pas toutes les entrées de moyenne_m.']],
  recall:['Quelle différence entre importer une fonction et l’appeler ?','L’import charge le module et rend la définition accessible ; seul l’appel de la fonction déclenche son corps.']
 },
 {
  id:'exceptions-contrats',title:'Contrats, exceptions et messages d’erreur',goal:'Distinguer manque de données, erreur de conversion et valeur hors domaine.',
  prerequisite:'Conditions, fonctions et modules Python.',
  sections:[
   ['Cas nominal et contrat','Ici l’entrée attendue est une chaîne contenant une distance en millimètres, avec point décimal éventuel ; sont admises les valeurs de 0 à 4000 inclus. Le résultat est une mesure en mètres. Un zéro explicite est valable, une chaîne vide ne l’est pas.'],
   ['Une conversion réussie ne valide pas la mesure','float convertit "250" en 250.0. Il convertit aussi "nan" et "inf" sans ValueError. Contrôle séparément math.isfinite, puis l’appartenance à l’intervalle. 4000 mm vaut 4 m, les deux bornes sont inclusives. [1]'],
   ['Capturer à la bonne frontière','Attrape ValueError autour de la conversion de texte si tu veux lui donner un contexte. Tu peux conserver la cause avec raise … from erreur. N’avale pas toute exception : un nom mal écrit ou une erreur de programmation doit rester visible. [1]'],
   ['Rejet ou arrêt','Dans un lot, une mesure invalide peut devenir un rejet avec numéro de ligne. Un fichier absent ne représente pas zéro mesure et doit faire échouer son chargement. La couche qui connaît le contexte prend cette décision, pas la simple fonction de conversion. [1, 2]']
  ],
  code:`from math import isfinite

def lire_distance_m(texte):
    try:
        mm = float(texte)
    except ValueError as exc:
        raise ValueError("distance illisible") from exc
    if not isfinite(mm) or not 0 <= mm <= 4000:
        raise ValueError("distance hors domaine")
    return mm / 1000

assert lire_distance_m("0") == 0
assert lire_distance_m("4000") == 4
for texte in ("", "nan", "inf", "-1", "4001"):
    try:
        lire_distance_m(texte)
    except ValueError:
        pass
    else:
        raise AssertionError(texte)`,
  dossier:'Lis la section consacrée à la gestion des exceptions [1]. Raconte ce qui se passe si la conversion échoue avant le contrôle de domaine.',
  activity:'Le programme convertit d’abord le texte en nombre, rejette les valeurs non finies ou hors de 0 à 4 000 mm (bornes incluses), puis convertit les mesures acceptées en mètres. Pour "250", "", "inf" et "4001", précise à quelle étape la chaîne est acceptée ou rejetée et donne la valeur en mètres si elle est acceptée.',
  correction:'1. "250" se convertit, est fini et dans le domaine : 0,250 m. 2. "" échoue dans float, avant le contrôle de domaine. 3. "inf" est convertible, mais non fini. 4. "4001" est fini, mais dépasse la borne. Ne te contente pas de try/except : reprends « Une conversion réussie ne valide pas la mesure ».',
  quiz:['Quelle entrée est convertible mais doit être rejetée comme non finie ?',['"0"','"4000"','"nan"'],2,'NaN n’est pas une distance. 0 et 4000 satisfont le contrat inclusif.'],
  seminar:'Un fichier absent et un fichier présent avec trois lignes invalides doivent-ils donner le même rapport ?',
  seminarAnswer:'Non. Un fichier absent donne une erreur de chargement, sans information sur les lignes. Le fichier lu peut donner zéro mesure valide et trois rejets traçables. Un résultat neutre unique détruirait cette distinction.',
  glossary:[['Exception','Signal d’un événement qui interrompt le déroulement normal.'],['Domaine','Ensemble des entrées acceptées et interprétables.']],
  sources:['infoErrors','infoStanford'],
  practice:[['TD · Cas frontières','Une chaîne représente une mesure comprise entre 0 et 4 000 mm inclus ; une chaîne vide doit être rejetée. Propose un test à la borne haute, un à 1 mm au-dessus et un pour l’entrée absente, et donne le résultat attendu en mètres ou le motif du rejet.','"4000" donne 4 m, "4001" provoque un rejet de domaine, "" provoque un rejet de conversion. Le test à la borne distingue < de ≤, les autres tests vérifient les deux étapes.']],
  recall:['Pourquoi ValueError ne suffit-il pas à filtrer "nan" ?','float("nan") renvoie une valeur flottante ; il faut contrôler la finitude.']
 },
 {
  id:'structures-index',title:'Choisir une liste, un ensemble ou un dictionnaire',goal:'Conserver l’ordre du journal et indexer des mesures sans écraser les doublons.',
  prerequisite:'Types et boucles Python.',
  sections:[
   ['La liste pour garder la trace','Une liste conserve l’ordre et les répétitions. Pour les lectures (A,120), (B,200), (A,125), trois lignes demeurent. Une liste convient à l’historique ; elle n’offre pas directement une recherche par identifiant de capteur. [1]'],
   ['L’ensemble pour la présence','Un ensemble de noms répond à « ce capteur apparaît-il ? » mais ne conserve pas le nombre de lectures. Ne lui demande pas de reproduire l’ordre du fichier. Les éléments doivent pouvoir servir de clés de hachage ; une liste mutable ne le peut pas. [1, 2]'],
   ['Dictionnaire : une clé, une valeur','associer A à 125 après avoir associé A à 120 écrase 120. Pour conserver toutes les lectures, la valeur associée à A est la liste contenant 120 puis 125. Garde les indices ou le journal brut si l’ordre global A, B, A est important. [1]'],
   ['Index et compromis','Un index s’ajoute au journal et coûte de la mémoire. Il peut éviter de rescanner chaque ligne pour des recherches répétées. Avec une seule petite recherche, une boucle suffit parfois. Un dictionnaire Python préserve l’ordre d’insertion des clés, pas l’entrelacement des valeurs de plusieurs clés. [1, 2]']
  ],
  code:`def indexer(lignes):
    index = {}
    for capteur, mm in lignes:
        index.setdefault(capteur, []).append(mm)
    return index

brut = [("A", 120), ("B", 200), ("A", 125)]
resultat = indexer(brut)
assert resultat == {"A": [120, 125], "B": [200]}
assert set(resultat) == {"A", "B"}
assert brut == [("A", 120), ("B", 200), ("A", 125)]`,
  dossier:'Dans le tutoriel [1], compare dictionnaires, ensembles et listes. Repère dans la leçon sur le hachage [2] la distinction entre clé et valeur.',
  activity:'Indexe (A,10), (B,8), (A,12). Explique pourquoi l’index ne permet pas de retrouver la position de B dans le journal.',
  correction:'1. A reçoit [10], B reçoit [8], puis on ajoute 12 à la liste de A. 2. A → [10,12], B → [8]. 3. Tu peux reconstituer l’ordre au sein de A, pas la position de B par rapport aux deux A : (A,10), (A,12), (B,8) produit le même index. Pour résoudre ce manque, garde le brut ou enregistre un numéro de ligne.',
  quiz:['Que faut-il pour conserver plusieurs mesures pour une même clé ?',['Une liste comme valeur du dictionnaire','Un ensemble des noms seulement','Un dictionnaire contenant une mesure scalaire par clé'],0,'Une valeur scalaire est remplacée au second enregistrement ; un ensemble des noms ne contient pas les mesures.'],
  seminar:'Conçois un index qui conserve l’ordre global sans stocker deux copies indépendantes des mesures.',
  seminarAnswer:'Garder une seule liste brute et associer à chaque capteur une liste d’indices. Dans l’exemple A → [0,2], B → [1]. L’adresse vers la liste doit rester cohérente : supprimer ou réordonner des lignes impose de reconstruire l’index ou d’utiliser des identifiants stables.',
  glossary:[['Index','Structure auxiliaire donnant accès aux données par une clé.'],['Clé','Identifiant unique dans un dictionnaire.']],
  sources:['infoCollections','infoMIT'],
  practice:[['TD · Tester les répétitions','Teste deux lectures identiques successives du même capteur. Faut-il les fusionner ?','indexer([("A",10),("A",10)]) donne {"A":[10,10]}. Elles restent deux observations. Les fusionner ne serait justifié que par un contrat et une preuve de doublon, comme un identifiant unique partagé.']],
  recall:['Pourquoi associer un capteur à une liste d’indices ?','Les indices gardent la trace de toutes les lectures et permettent de retrouver leur position dans le journal.']
 },
 {
  id:'fichiers-csv',title:'Lire un CSV et rendre les rejets vérifiables',goal:'Contrôler le schéma et séparer observations, unités et rejets.',
  prerequisite:'Dictionnaires, exceptions et journal de mesures.',
  sections:[
   ['Le format ne garantit pas le schéma','Un CSV décrit une suite de champs. Séparateur, guillemets et encodage relèvent du format ; les colonnes attendues relèvent du schéma. Ici l’en-tête est exactement capteur,distance_mm. Le jeu pédagogique est synthétique. [1]'],
   ['Lire les champs sans découper naïvement','csv.DictReader associe une clé à chaque champ. Un nom cité comme "Hall, nord" contient une virgule qui n’est pas un séparateur. Pour un fichier sur disque, ouvrir en lecture avec encoding="utf-8" et newline="". StringIO sert ici de fichier en mémoire. [1]'],
   ['Pipeline de traitement','Fichier brut → lecteur CSV → validation par enregistrement → conversion → mesures + rejets. Lever une exception pour un en-tête imprévu ; pour chaque ligne noter son numéro logique et le premier motif applicable. Garder la source sans la réécrire. [1, 2]'],
   ['Un zéro n’est pas une donnée manquante','Le texte "0" donne 0 m, une cellule vide est rejetée. Les champs en trop, capteurs vides, valeurs non finies ou hors de 0 à 4000 mm sont rejetés dans cet exemple. Le numéro logique compte les enregistrements à partir de 1 après l’en-tête, pas les lignes physiques si une cellule s’étend sur plusieurs lignes.']
  ],
  code:`import csv
from io import StringIO
from math import isfinite

def traiter_csv(source):
    lecteur = csv.DictReader(source, strict=True)
    if lecteur.fieldnames != ["capteur", "distance_mm"]:
        raise ValueError("en-tête inattendu")
    mesures, rejets = [], []
    for numero, ligne in enumerate(lecteur, 1):
        capteur, texte = ligne["capteur"], ligne["distance_mm"]
        if None in ligne or not capteur or not capteur.strip():
            motif = "structure"
        elif not texte or not texte.strip():
            motif = "absent"
        else:
            try:
                mm = float(texte)
            except ValueError:
                motif = "illisible"
            else:
                if isfinite(mm) and 0 <= mm <= 4000:
                    mesures.append((capteur.strip(), mm / 1000))
                    continue
                motif = "hors domaine"
        rejets.append((numero, motif))
    return mesures, rejets

source = StringIO('capteur,distance_mm\\n"Hall, nord",250\\nA,\\nA,0\\nA,nan\\n')
assert traiter_csv(source) == (
    [("Hall, nord", 0.25), ("A", 0.0)], [(2, "absent"), (4, "hors domaine")]
)`,
  dossier:'Lis DictReader et les exemples d’ouverture avec newline="" [1]. Dans le programme, entoure la validation de l’en-tête et la validation de chaque enregistrement.',
  activity:'Le fichier CSV a pour en-tête capteur,distance_mm, puis quatre enregistrements : A,500 ; B, ; C,0 ; D,4200. On accepte seulement de 0 à 4 000 mm inclus ; un champ vide est un rejet. Donne les mesures en mètres et les motifs des rejets, en numérotant les données de 1 à 4 sans compter l’en-tête.',
  correction:'1. Chaque couple représente un enregistrement : A, B, C, D. 2. A → 0,50 m, C → 0 m. 3. B est absent (n°2) et D hors domaine (n°4). 4. Le total est 2 valides + 2 rejets. Une conversion générale des absences en zéro aurait créé une mesure fictive ; relis « Un zéro n’est pas une donnée manquante ».',
  quiz:['Pourquoi lire "Hall, nord",250 avec un parseur CSV ?',['Pour convertir automatiquement 250 en mètres','Pour respecter les virgules à l’intérieur des champs cités','Pour ignorer l’en-tête'],1,'Les guillemets donnent un champ unique au nom. Ni l’unité ni le schéma ne sont validés par le parseur seul.'],
  seminar:'Que faire si une source donne distance_m au lieu de distance_mm ? Défends deux stratégies.',
  seminarAnswer:'Refuser le lot explicitement si seul distance_mm est au contrat ; ou reconnaître une variante documentée et appliquer le bon facteur. Ignorer l’en-tête multiplie les erreurs d’un facteur 1000. Confirmer avec deux jeux équivalents, par exemple 250 mm et 0,25 m.',
  glossary:[['Schéma','Colonnes, types, unités et contraintes attendus.'],['Dialecte CSV','Conventions de séparateur, guillemets et échappement.']],
  sources:['infoCSV','infoStanford'],
  lab:'info-journal-valide',
  practice:[['TD · Export reproductible','Propose un rapport pour un fichier de 100 lignes dont 3 lignes vides de mesure et 2 distances hors plage.','Distinguer 95 mesures acceptées, 3 absences et 2 rejets de domaine. Consigner les numéros logiques, la règle de domaine et le fichier utilisé. Si les catégories ne sont pas exclusives, préciser une règle de priorité pour que les totaux se recoupent.']],
  recall:['Pourquoi ne pas utiliser split(",") pour un CSV général ?','Une virgule citée peut faire partie d’un champ. Le parseur tient compte du dialecte et des guillemets.']
 },
 {
  id:'cout-algorithmes',title:'Mesurer le coût d’une recherche et d’un tri',goal:'Comparer des nombres d’opérations et expliquer quand construire un index.',
  prerequisite:'Boucles, listes, dictionnaires et tri du journal.',
  sections:[
   ['Choisir ce que l’on compte','Avec n enregistrements, une recherche linéaire d’un capteur absent fait n comparaisons de clés. Si le premier suffit, elle n’en fait qu’une. On compte une opération abstraite, pas la durée réelle sur le téléphone. [1]'],
   ['Une borne ne donne pas une seconde','O(n) décrit une borne supérieure asymptotique à un facteur constant près. Pour une recherche linéaire classique, le pire cas est aussi Θ(n). Deux boucles successives en n donnent 2n inspections, encore Θ(n). Deux boucles imbriquées qui inspectent tous les couples ordonnés font n² inspections. [1]'],
   ['Comparer deux stratégies','q requêtes absentes sans index donnent q×n comparaisons. Un index de hachage parcourt n lignes, puis les recherches coûtent typiquement un nombre constant d’opérations par clé de petite taille, en moyenne sous des hypothèses de hachage. Ne transforme pas cette moyenne en garantie au pire cas. [1]'],
   ['Tri et amortissement','Un tri général par comparaisons n’est pas équivalent à un seul parcours. Sur un ordre arbitraire, un tri de cette famille peut fournir O(n log n) comparaisons au pire, puis une recherche dichotomique utilise O(log n) comparaisons à chaque requête si l’accès à une position est constant. Pour une recherche unique, ne trie pas par réflexe. [1]']
  ],
  code:`def chercher_avec_compteur(identifiants, cible):
    comparaisons = 0
    for identifiant in identifiants:
        comparaisons += 1
        if identifiant == cible:
            return True, comparaisons
    return False, comparaisons

assert chercher_avec_compteur(["A", "B", "C"], "A") == (True, 1)
assert chercher_avec_compteur(["A", "B", "C"], "D") == (False, 3)
assert chercher_avec_compteur([], "D") == (False, 0)`,
  dossier:'Dans les notes 1, 2 et 4 du MIT [1], repère une opération élémentaire, le coût d’une séquence et la raison pour laquelle le hachage dépend du modèle.',
  activity:'Compare deux tailles, 100 puis 200 lignes, pour dix recherches absentes. Compare aussi un contrôle qui examine tous les couples ordonnés, y compris les paires où une ligne est associée à elle-même.',
  correction:'1. Dix balayages donnent 10×100 = 1000, puis 10×200 = 2000 comparaisons : doublement. 2. Les couples donnent 10 000 puis 40 000 inspections : facteur quatre. 3. Ne compare pas ces nombres en millisecondes ; les coûts d’une inspection et d’une comparaison peuvent différer. Reprends « Une borne ne donne pas une seconde » si tu annonces un temps exact.',
  quiz:['Avec une recherche absente, combien de comparaisons fait la boucle sur 500 éléments ?',['1','500','250 000'],1,'Chaque élément est comparé une fois. Le carré correspondrait à une boucle sur tous les couples d’éléments.'],
  seminar:'Une équipe veut trier un journal pour effectuer une seule recherche. De quelles informations as-tu besoin pour décider ?',
  seminarAnswer:'Type de recherche, ordre initial, nombre de requêtes, mémoire et existence d’un index réutilisable. Pour une égalité unique sur une liste non triée, un simple parcours évite typiquement le coût du tri. Un classement déjà exigé pour la sortie peut changer la décision.',
  glossary:[['Complexité asymptotique','Évolution d’un coût lorsque la taille de l’entrée augmente.'],['Pire cas','Plus grand coût parmi les entrées de même taille, pour un modèle donné.']],
  sources:['infoMIT'],
  lab:'info-comparaisons',
  practice:[['TD · Paramètres explicites','Pour 300 lignes et 4 recherches absentes, compare q×n au modèle simplifié n+q d’un index.','Le balayage fait 1200 comparaisons. L’index compte 300 insertions et 4 consultations, soit 304 opérations hétérogènes. Ce modèle motive la comparaison ; il ne prouve pas une accélération en secondes.']],
  recall:['Pourquoi préciser « au pire » ou « en moyenne » ?','On ne compare alors pas la même quantité. Une pose de borne doit nommer l’hypothèse et le type de coût.']
 },
 {
  id:'tests-contrat',title:'Automatiser les tests et prévenir les régressions',goal:'Écrire des tests indépendants et vérifier qu’ils détectent une régression connue.',
  prerequisite:'Contrat, exceptions, fonctions et premier cours sur les tests.',
  sections:[
   ['Construire un oracle','L’oracle est le résultat de référence, calculé ou dérivé indépendamment du programme testé. Pour 4000 mm, le résultat de référence est 4 m. N’utilise pas la même formule erronée pour l’implémentation et le test. [1, 2]'],
   ['Tester les frontières','Avec un domaine inclusif de 0 à 4000 mm, tester 3999, 4000 et 4001 interroge la frontière. Ajouter une absence, NaN et une valeur valide nulle distingue trois branches. Les cas déterministes sont préférables pour reproduire une panne.'],
   ['Écrire puis automatiser','Avec unittest, chaque méthode test_… annonce le comportement vérifié. assertRaises vérifie qu’une exception attendue se produit ; assertAlmostEqual convient aux approximations numériques. python -m unittest discover repère les modules test*.py depuis le projet. Un processus en échec doit rendre le contrôle visible. [1]'],
   ['Vérifier le test lui-même','Si on remplace mentalement ≤ 4000 par < 4000, le test qui exige 4 m pour 4000 doit échouer. Si aucun test ne le remarque, le passage au vert ne signifie pas que le contrat est couvert. Vérifier aussi l’intégration : texte CSV → conversion → rapport des rejets.']
  ],
  code:`import unittest

def convertir_mm(mm):
    if type(mm) is not int or not 0 <= mm <= 4000:
        raise ValueError("distance entière hors domaine")
    return mm / 1000

class ContratDistances(unittest.TestCase):
    def test_borne_haute_incluse(self):
        self.assertEqual(convertir_mm(4000), 4.0)

    def test_juste_au_dessus(self):
        with self.assertRaises(ValueError):
            convertir_mm(4001)

    def test_zero_valide(self):
        self.assertEqual(convertir_mm(0), 0.0)

    def test_booleen_interdit(self):
        with self.assertRaises(ValueError):
            convertir_mm(True)

if __name__ == "__main__":
    unittest.main()`,
  dossier:'Relie TestCase, suite et lanceur [1]. Compare ton jeu de cas à la progression par résolution de problèmes du cours Stanford [2].',
  activity:'La spécification accepte 0 à 4 000 mm inclus ; le test test_zero_valide attend la sortie 0 m pour une entrée de 0 mm. Le code est modifié et exige désormais 0 < mm ≤ 4 000. Quel test échoue et faut-il corriger le code ou la spécification ?',
  correction:'1. Le changement exclut 0, donc test_zero_valide échoue avec ValueError. 2. La spécification actuelle inclut zéro ; c’est le code qui a régressé. 3. Si le client change la spécification, décider et documenter d’abord le nouveau domaine, puis modifier le code et son oracle. Le test ne tranche pas seul une décision de domaine.',
  quiz:['Quel cas détecte une régression de ≤ 4000 à < 4000 ?',['2000 mm','4000 mm','4001 mm'],1,'Seul le comportement à 4000 change ; 2000 reste accepté et 4001 rejeté.'],
  seminar:'Propose deux tests unitaires et un test d’intégration qui empêchent de confondre absence et zéro.',
  seminarAnswer:'Au niveau convertisseur, tester zéro renvoyant 0 m et une valeur absente provoquant un rejet. Au niveau lot, vérifier dans un même CSV qu’une ligne est acceptée et que l’autre a un numéro et un motif. L’égalité d’un total ne teste pas la séparation des lignes.',
  glossary:[['Oracle de test','Résultat indépendant auquel comparer le résultat observé.'],['Régression','Comportement auparavant correct qui cesse de respecter le contrat.']],
  sources:['infoUnittest','infoStanford'],
  lab:'info-couverture',
  practice:[['TD · Provoquer une faute contrôlée','Prédis le comportement de la suite si la vérification de type accepte tous les entiers via isinstance(mm, int).','True est un booléen mais aussi une instance de int en Python. Il passe 0 ≤ True ≤ 4000 et donne 0,001 m : test_booleen_interdit doit échouer. Si le test passe, vérifier quelle implémentation a été chargée.']],
  recall:['Un test de régression doit-il reprendre le résultat produit par le code courant ?','Non : l’oracle vient du contrat. Vérifie que le test échoue quand la faute connue est présente.']
 }
].map(item=>{
 const {id,title,...props}=item;
 const lesson=engineeringLesson(id,title,props);
 lesson.assessmentGuide.exercise=[0,1,2,3];
 lesson.assessmentGuide.rubric=['Contrat et cas limites · 6 points','Raisonnement et essais reproductibles · 8 points','Interprétation et remédiation · 6 points'];
 if(id==='fichiers-csv')lesson.diagram=['Du journal brut au rapport', ['Étape','Entrée','Produit'], [
  ['Lire','Journal CSV original','Enregistrements avec champs texte'],
  ['Valider','Schéma et enregistrements','Mesures acceptées et motifs de rejet'],
  ['Convertir','Distances valides en mm','Distances en mètres'],
  ['Restituer','Mesures et rejets numérotés','Rapport vérifiable sans modifier le journal']
 ]];
 lesson.plan=props.sections.map(([name],i)=>[i,name]);
 lesson.review='À J+2, refais le TD sans corrigé. À J+7, change une hypothèse et écris un test qui distingue les deux contrats. À J+30, applique la méthode à un autre jeu de données et indique ce que le test ne couvre pas.';
 return lesson;
});

function installInfoLabs(){
 Object.assign(engineeringLabs,{
  'info-journal-valide':{
   title:'Diagnostiquer un journal de mesures',
   model:'Scénarios synthétiques ; le domaine de mesure est fixe, inclusif de 0 à 4000 mm. L’atelier simule la validation et ne pilote aucun matériel.',
   parameters:[['lot','Jeu de mesures',[['0','Nominal : 125, 0, 4000'],['1','Mixte : 500, absent, 0, 4200'],['2','Aucun valide : absent, −1, NaN']],'1']],
   calculate({lot}){
    const rows=[[125,0,4000],[500,null,0,4200],[null,-1,NaN]][lot];
    const accepted=[], rejected=[];
    rows.forEach((value,i)=>{
     if(Number.isFinite(value)&&value>=0&&value<=4000)accepted.push(value/1000);
     else rejected.push((i+1)+' : '+(value===null?'absent':Number.isNaN(value)?'non fini':'hors bornes'));
    });
    return {metrics:[['Mesures valides',accepted.length],['Mesures rejetées',rejected.length],['Distances en mètres',accepted.join(' ; ')||'Aucune'],['Numéros et motifs',rejected.join(' ; ')||'Aucun']]};
   },
   task:'Prédis le rapport du lot mixte, puis compare au lot sans aucune mesure valide. Pourquoi ne peut-on pas calculer sa moyenne ?',
   answer:'Lot mixte : 0,5 m et 0 m, rejets 2 (absent) et 4 (hors bornes). Dernier lot : aucun résultat valide, avec trois motifs. Une moyenne diviserait par zéro ; indiquer « aucune mesure » plutôt que 0 m.',
   references:['infoCSV','infoErrors']
  },
  'info-comparaisons':{
   title:'Compter les opérations d’une recherche',
   model:'Compare des recherches de clés absentes. Le modèle d’index suppose une opération par insertion et consultation ; les opérations ne sont pas des secondes.',
   parameters:[['n','Nombre de mesures',1,10000,1,100],['q','Nombre de recherches',1,100,1,10]],
   calculate:({n,q})=>({metrics:[['Balayages : comparaisons',n*q],['Index idéal : insertions puis consultations',n+q],['Inspection de tous les couples ordonnés',n*n]]}),
   task:'Double le nombre de mesures en conservant dix recherches. Compare les trois compteurs.',
   answer:'De 100 à 200 mesures, les balayages passent de 1000 à 2000, l’index de 110 à 210, et les couples de 10 000 à 40 000. Le q ajouté ne double pas ; le carré quadruple. Le modèle ne simule ni les collisions ni le coût mémoire.',
   references:['infoMIT']
  },
  'info-couverture':{
   title:'Choisir les tests qui détectent une régression',
   model:'Chaque variante est un défaut prédéfini. L’atelier ne lance pas de code écrit par l’élève.',
   parameters:[['defaut','Variante',[['0','Borne 4000 exclue à tort'],['1','Absence convertie en 0'],['2','Facteur de conversion oublié']],'0'],['jeu','Jeu d’essai',[['0','200 mm uniquement'],['1','200 et 4000 mm'],['2','200, 4000, 4001 et absence']],'2']],
   calculate({defaut,jeu}){
    const cases=[[200],[200,4000],[200,4000,4001,null]][jeu];
    const oracle=mm=>mm===null||mm>4000?'rejet':mm/1000;
    const observed=mm=>defaut===0&&mm===4000?'rejet':defaut===1&&mm===null?0:defaut===2&&oracle(mm)!=='rejet'?mm:oracle(mm);
    const failed=cases.filter(x=>oracle(x)!==observed(x));
    return {metrics:[['Cas vérifiés',cases.length],['Cas en échec',failed.length],['Entrées qui démasquent le défaut',failed.map(x=>x===null?'absence':x+' mm').join(' ; ')||'Aucune']]};
   },
   task:'Choisis le plus petit jeu proposé qui détecte le défaut de la borne, puis celui qui détecte la conversion de l’absence.',
   answer:'La borne exige le cas 4000 mm : le deuxième jeu est le plus petit qui le possède. L’absence exige la dernière suite. Pour un facteur de conversion oublié, 200 mm suffit : 200 n’est pas 0,2.',
   references:['infoUnittest']
  }
 });
}
