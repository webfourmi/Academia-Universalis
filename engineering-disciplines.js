const engineeringDisciplines = [
  {
    key:'informatique', subject:'Informatique', title:'Informatique · Programmer et tester',
    introduction:'Construire puis tester un programme Python, traiter un journal de mesures et découvrir la programmation embarquée.',
    lessons:[
      engineeringLesson('python','Python : calculs, conditions et fonctions',{
        goal:'Écrire une fonction, utiliser une boucle pour traiter des mesures et exprimer les unités dans le programme.',
        prerequisite:'Nombres décimaux et conditions logiques.',
        sections:[
          ['Types et données','Un booléen représente une condition, un entier un compteur et un flottant une approximation numérique. Une liste conserve un ordre de mesures. Les noms distance_m et temps_s rendent les unités explicites.'],
          ['Séquence, condition et boucle','Une affectation associe un nom à une valeur. Une condition if choisit une branche et une boucle for parcourt une collection [1]. Contrôler que chaque branche traite un cas défini.'],
          ['Fonctions','Une fonction reçoit des arguments et renvoie un résultat par return. Définis la convention des entrées invalides avant d’implémenter. Un dictionnaire peut regrouper les résultats libellés, comme moyenne_m et nombre.'],
          ['Exemple et limites','Le programme ci-dessous calcule la moyenne de mesures supposées déjà converties en mètres et valides. Une moyenne peut masquer un obstacle fugace. Les capteurs exigent des contrôles de validité avant le calcul.']
        ],
        code:`def moyenne_m(distances_m):
    """Renvoie la moyenne en mètres de mesures valides."""
    if not distances_m:
        raise ValueError("Aucune mesure")
    total_m = 0.0
    for distance_m in distances_m:
        total_m += distance_m
    return total_m / len(distances_m)

print(moyenne_m([0.2, 0.3, 0.4]))`,
        dossier:'Consulter les supports de cours sur les branchements, itérations et fonctions du MIT [1]. Les exemples AU utilisent Python 3.',
        activity:'Une fonction calcule la moyenne de la liste de distances (0,2 ; 0,3 ; 0,4) m et signale une erreur si la liste est vide. 1. Donne la moyenne. 2. Remplace 0,4 m par 0,1 m et recalcule. 3. Que fait la fonction si on lui donne une liste vide ?',
        correction:'1. La somme initiale vaut 0,9 m. Divisée par 3, elle donne environ 0,30 m. 2. La somme modifiée vaut 0,6 m, d’où 0,20 m. 3. La liste vide déclenche ValueError avant toute division. Une valeur comme 0,30000000000000004 représente l’arrondi du flottant.',
        quiz:['Quelle construction parcourt les éléments d’une liste ?',['return','for','len'],1,'for effectue une itération, len donne la taille et return termine une fonction.'],
        seminar:'Décris une fonction qui retourne seulement les distances valides entre deux limites fixées et écris trois cas d’essai.',
        seminarAnswer:'Boucler sur les distances, filtrer les valeurs hors plage ou non finies, puis retourner une nouvelle liste. Tester une valeur intermédiaire, une valeur à chaque borne et une valeur rejetée.',
        glossary:[['Fonction','Bloc paramétré qui réalise un calcul ou une action.'],['Type','Catégorie qui détermine les valeurs et opérations admissibles.']],
        sources:['python']
      }),
      engineeringLesson('tests','Décomposer, tester et diagnostiquer un programme',{
        goal:'Distinguer preuve par raisonnement, essai unitaire et essai d’intégration.',
        prerequisite:'Python : fonctions et conditions.',
        sections:[
          ['Contrat','Fixe d’abord l’interface et le comportement aux bornes. Pour une distance en mètres et un seuil positif, l’exemple autorise l’avance seulement si la distance est finie et strictement au-dessus du seuil.'],
          ['Jeu de tests','Choisir un cas nominal, une égalité et des valeurs hors contrat. Un test unitaire compare une réponse observée à une réponse attendue [1]. Un test d’intégration vérifie le passage des mesures, unités et états jusqu’à la décision.'],
          ['Tests reproductibles','Injecte des distances déterministes pour tester la fonction. Si un essai échoue, reproduis le cas minimal, relève les entrées, formule une cause et vérifie-la en ne changeant qu’un paramètre.'],
          ['Couverture et limites','Un programme qui passe quatre tests peut échouer pour une autre combinaison. Un test unitaire ne vérifie ni la portée du capteur ni le freinage du châssis.']
        ],
        code:`import math
import unittest

def avance(distance_m, seuil_m):
    return math.isfinite(distance_m) and distance_m > seuil_m

class DecisionTest(unittest.TestCase):
    def test_distance_suffisante(self):
        self.assertTrue(avance(0.30, 0.20))
    def test_distance_au_seuil(self):
        self.assertFalse(avance(0.20, 0.20))
    def test_capteur_invalide(self):
        self.assertFalse(avance(float("nan"), 0.20))

if __name__ == "__main__":
    unittest.main()`,
        dossier:'Lire le premier exemple de unittest [1] et repérer le lien entre le nom du test et le comportement attendu.',
        activity:'Le capteur renvoie 180 mm. La fonction reçoit une distance en mètres et donne ARRÊT si elle est inférieure ou égale à 0,20 m. Écris un test de la chaîne de conversion qui révèle l’oubli de convertir les millimètres en mètres.',
        correction:'1. Convertir 180 mm en 0,180 m en divisant par 1000. 2. Comme 0,180 ≤ 0,20, l’arrêt est attendu. 3. Injecter 180 mm à l’entrée du composant de conversion, jamais 180 m à l’entrée de la fonction seule. 4. Tester aussi 200 mm et 201 mm pour vérifier la convention de frontière.',
        quiz:['Quel test distingue < de ≤ au seuil ?',['Une mesure égale au seuil','Une mesure très éloignée','Une absence de mesure'],0,'Les deux comparateurs donnent des résultats différents à l’égalité.'],
        seminar:'Établis une matrice de tests pour une lecture valide, absente, périmée ou hors plage.',
        seminarAnswer:'Préciser les entrées, l’horodatage, la sortie attendue et la raison de l’arrêt. Tester chaque faute isolément et une combinaison de deux fautes.',
        glossary:[['Test unitaire','Vérification d’une partie de logiciel isolable.'],['Test d’intégration','Vérification du comportement de plusieurs composants assemblés.']],
        sources:['testing','python']
      }),
      engineeringLesson('embarque','Microcontrôleur : entrées, PWM et boucle d’essai',{
        goal:'Décrire une boucle embarquée déterministe simple et calculer un rapport cyclique.',
        prerequisite:'Algèbre de Boole, fonctions et courant continu.',
        sections:[
          ['Entrées et sorties','Un microcontrôleur exécute un programme récurrent. Une broche reçoit ou envoie un signal selon sa configuration. Vérifier la tension admissible et le brochage de la carte réelle [1].'],
          ['PWM','Le rapport cyclique D est la durée à l’état haut divisée par la période. Sur l’exemple Arduino à 8 bits, une commande 64 donne une approximation de 25 %. La documentation identifie les broches compatibles [2].'],
          ['Boucle de contrôle','Lire et horodater le capteur, vérifier la validité, calculer la demande, appliquer la sortie et enregistrer l’état. Le débit série doit permettre de consigner les essais sans bloquer la boucle.'],
          ['Premier essai','Vérifier la logique d’abord avec la LED présente sur la carte ou en observation série. Pour un actionneur, utiliser un pilote approprié et une alimentation dimensionnée. La PWM ne transforme pas directement un pourcentage en vitesse réelle.']
        ],
        code:`// Banc d'essai : observe uniquement la sortie série.
void setup() {
  Serial.begin(9600);
}

void loop() {
  // La décision de marche reste désactivée sur ce banc.
  const bool mesureValide = false;
  Serial.println(mesureValide ? "OK" : "ARRET");
  delay(200); // Exemple de journal lent, hors commande de mouvement.
}`,
        dossier:'Identifier la carte et ses broches dans [1], puis comparer la résolution et les broches dans [2].',
        activity:'Une PWM passe 1,5 ms à l’état haut sur une période de 5 ms. Calcule D et la fréquence.',
        correction:'D = 1,5/5 = 0,30, soit 30 %. La fréquence est 1/(0,005 s)=200 Hz. Les millisecondes s’annulent dans D. Le courant moteur et la vitesse dépendent du pilote, de la charge et du moteur.',
        quiz:['Une broche logique peut-elle alimenter directement un moteur ?',['Oui si D vaut 50 %','Non, prévoir un pilote adapté','Oui quand la boucle est lente'],1,'Le besoin en courant et les transitoires inductifs dépassent le rôle d’une sortie logique.'],
        seminar:'Propose une séquence de tests pour un capteur absent, une mesure périmée et un pilote en défaut.',
        seminarAnswer:'Tester chaque défaut sur un banc sans mouvement, consigner le temps de détection et vérifier que la sortie demandée reste à l’arrêt. Vérifier séparément le comportement électrique du pilote.',
        glossary:[['Rapport cyclique','Proportion d’une période où le signal est à l’état haut.'],['Horodatage','Instant associé à l’acquisition d’une valeur.']],
        sources:['board','pwm','drive']
      })
    ]
  },
  {
    key:'conception-numerique', subject:'Conception et fabrication numérique', title:'Conception numérique · Du dessin à la pièce',
    introduction:'Définir, modéliser et contrôler le châssis du premier robot.',
    lessons:[engineeringLesson('chassis','Du dessin coté à un châssis paramétrique',{
      goal:'Définir des références de mesure, paramétrer une pièce dans FreeCAD et contrôler une éprouvette imprimée.',
      prerequisite:'Géométrie plane, mesures en millimètres et connaissances de base de l’imprimante.',
      sections:[
        ['Dessin et interfaces','Fixe l’origine au centre du châssis et nomme les plans de symétrie. Cote les interfaces avec les supports de moteur et de carte. Représente le passage des câbles et la zone autour des roues.'],
        ['Esquisse paramétrique','Dans FreeCAD, créer un corps, tracer l’esquisse sur le plan XY, fixer ses relations géométriques et ses cotes, puis extruder la forme. Contrôler le nombre de degrés de liberté et modifier une dimension pour tester la robustesse du modèle [1].'],
        ['Tolérance','Pour chaque interface, indique une cible, les limites acceptables et la méthode de mesure. Le jeu réel est la différence entre le plus petit logement et la plus grande pièce à assembler. Le comparer à une éprouvette faite avec le même profil.'],
        ['Fabrication et essai','Pour l’Ender-3 V3 Plus [2], vérifier l’échelle dans le trancheur et imprimer un coupon avant le châssis complet. Attendre le refroidissement, tenir les mains hors des parties en mouvement et suivre les consignes constructeur. Tester les points de fixation sans forcer.']
      ],
      dossier:'Consulter les fonctions de modélisation de FreeCAD [1], la fiche de la machine [2] et la démarche de prototypage du MIT [3].',
      activity:'Une patte mesure de 9,90 à 10,05 mm et son logement de 10,20 à 10,45 mm. Calcule les jeux extrêmes.',
      correction:'1. Jeu minimal : 10,20 − 10,05 = 0,15 mm. 2. Jeu maximal : 10,45 − 9,90 = 0,55 mm. 3. Comparer les deux valeurs au jeu fonctionnel admissible. 4. Les cotes du coupon doivent préciser l’orientation et le profil d’impression.',
      quiz:['Que contrôle un coupon imprimé avant le châssis ?',['L’origine du modèle seule','L’écart entre les cotes prévues et les cotes obtenues','L’autonomie électrique'],1,'Le coupon isole l’interface mécanique et les effets du profil d’impression.'],
      seminar:'Prépare le plan d’un coupon pour trois jeux nominaux et définis une règle pour retenir le meilleur.',
      seminarAnswer:'Utiliser un support commun et des jeux distincts, imprimés dans la même orientation. Mesurer les cotes, essayer trois assemblages et retenir le jeu qui remplit les critères de montage et de maintien.',
      glossary:[['Tolérance','Intervalle de dimensions admissibles.'],['Esquisse contrainte','Esquisse dont les relations et cotes fixent des degrés de liberté.']],
      sources:['freecad','printer','design']
    })]
  },
  {
    key:'materiaux', subject:'Chimie et sciences des matériaux', title:'Matériaux · Choisir et mettre à l’épreuve',
    introduction:'Choisir une matière et raisonner sur la capacité énergétique.',
    lessons:[
      engineeringLesson('polymeres-structure','Métaux, PLA et PETG : choisir par essais',{
        goal:'Relier les propriétés recherchées aux efforts et proposer un essai comparatif reproductible.',
        prerequisite:'Forces, masses et emploi du trancheur.',
        sections:[
    ["Structure et choix du matériau","Les polymères sont constitués de macromolécules ; leur organisation et leur mobilité influencent leur comportement. Les propriétés d’une pièce imprimée dépendent aussi du procédé, de la porosité et de l’orientation. Comparer les fiches du filament exact et les éprouvettes, sans attribuer une valeur universelle au PLA ou au PETG."],
    ["Fluage et fatigue","Le fluage est une déformation qui évolue sous charge maintenue ; la fatigue correspond à une dégradation sous sollicitations répétées. Un support peut réussir un essai statique et échouer en service. Prévoir des essais de maintien et de cycles à charge et température documentées."],
          ['Du besoin au matériau','Une pièce qui reprend une charge doit satisfaire une limite de déformation, une masse et un encombrement. Les catégories « métal » et « polymère » ne suffisent pas à prédire les performances d’une pièce.'],
          ['Deux filaments','PLA et PETG sont des familles de filaments thermoplastiques. Les températures recommandées et l’adhérence dépendent de la formulation et du fabricant [1]. Lire la fiche spécifique et consigner le profil utilisé.'],
          ['Orientation et fabrication','Comparer les filaments avec la même géométrie, le même critère et des réglages adaptés documentés. Les couches, périmètres et défauts d’adhésion influencent la rupture. Ne transpose pas directement un résultat à une autre orientation.'],
          ['Essai relatif','Commence par une flexion à charge légère, avec des appuis stables et une protection contre la chute des masses. Mesure la flèche et arrête l’essai si des marques ou fissures apparaissent. La pièce finale exige un essai représentatif de ses fixations.']
        ],
        dossier:'Utiliser [1] pour préparer une fiche de conditions. Le cours de conception [2] donne le cadre besoin, prototype et essai.',
        activity:'Deux coupons de même géométrie fléchissent de 0,7 et 1,1 mm sous 5 N. Quelle conclusion minimale peux-tu tirer ?',
        correction:'À 5 N et dans ce montage, le premier coupon se déforme moins. La raideur apparente vaut F/δ, soit environ 7,1 N/mm et 4,5 N/mm. On ne déduit ni charge de rupture, ni comportement à température élevée, ni supériorité générale de la famille de matériau.',
        quiz:['Quel résultat est directement étayé ?',['La résistance à toutes les températures','La flèche à 5 N dans ce montage','Le meilleur filament pour tous les châssis'],1,'La conclusion suit l’essai défini et ses limites.'],
        seminar:'Conçois un plan d’essai séparant l’effet du filament et celui de l’orientation.',
        seminarAnswer:'Réaliser quatre groupes filament × orientation, avec répétitions, géométrie et mesure communes. Comparer les groupes et documenter les réglages qui diffèrent.',
        glossary:[['Raideur','Rapport entre effort et déplacement dans un cadre défini.'],['Thermoplastique','Polymère ramollissant lorsqu’il est chauffé dans sa plage de transformation.']],
        practice:[["TD 1 · Raideur apparente","Deux coupons fléchissent de 0,5 et 0,8 mm sous 4 N. Indice : F/δ.","8 et 5 N/mm. Le premier est plus raide dans ce montage, sans conclusion sur la rupture."],["TD 2 · Fluage","Sous charge constante, la flèche passe de 0,4 à 0,7 mm en une heure. Calculer l’augmentation relative.","(0,7−0,4)/0,4=75 %. Vérifier température et stabilité du montage ; ne pas confondre avec fatigue."],["TD 3 · Plan factoriel","Comparer deux filaments et deux orientations avec trois coupons par combinaison. Combien de coupons ?","2×2×3=12. Documenter les profils adaptés, randomiser l’ordre si possible et comparer les répétitions."],["TD 4 · Projet","Proposer des critères de choix pour un support imprimé AU-01.","Fixer masse, flèche admissible, durée sous charge et conditions thermiques avant essais. Comparer les pièces représentatives ; ne pas déduire une résistance universelle du nom PLA ou PETG."]],
        sources:['polymer','design'],lab:'fluage'
      }),
      engineeringLesson('energie-stockee','Batteries : capacité, énergie et autonomie',{
        goal:'Estimer l’autonomie à partir de la capacité et d’un budget de puissance, avec une marge explicite.',
        prerequisite:'Conversions, puissance électrique et moyenne.',
        sections:[
    ["Énergie disponible et bilan","L’énergie délivrée vaut l’intégrale de U(t)I(t) dt. Une batterie hypothétique de 7,4 V et 2 Ah représente environ 14,8 Wh nominaux. Si seulement 80 % sont utilisables et le rendement global vaut 85 %, l’énergie utile estimée est 10,064 Wh, soit environ 2,0 h à 5 W utiles constants. Ces hypothèses ne constituent pas une consigne de décharge ; respecter les limites et protections du fabricant."],
          ['De la chimie au courant','Une batterie convertit de l’énergie chimique en énergie électrique. Les batteries rechargeables sont conçues pour permettre la réaction inverse sous conditions de charge contrôlées [1].'],
          ['Capacité et énergie','La capacité nominale Q en Ah décrit une quantité de charge. Pour une tension nominale U en V, E≈UQ donne une approximation en Wh. La tension varie en fonctionnement.'],
          ['Consommation du robot','Additionner les puissances moyennes des sous-systèmes en tenant compte des phases d’arrêt et de mouvement. Estimer t≈E_utilisable/P_moyenne, en heures. Évaluer séparément les pointes de courant.'],
          ['Utilisation prudente','Employer uniquement une alimentation ou un bloc compatible avec la charge et le chargeur prévus par leur fabricant. Intégrer au banc une coupure accessible. Les essais débutants se font en simulation ou avec une alimentation basse tension adaptée, sans modifier des cellules.']
        ],
        dossier:'Dans [1], repérer la différence entre batteries primaires et secondaires. Vérifier dans [2] les limites électriques du pilote.',
        activity:'Bloc nominal de 6 V, 2 Ah. 75 % de l’énergie nominale est utilisable au scénario. Consommation moyenne de 3 W. Estime l’autonomie.',
        correction:'E_nom≈6 × 2 = 12 Wh. E_utile≈0,75 × 12 = 9 Wh. t≈9/3 = 3 h. Si la consommation augmente durant la traction, cette estimation baisse. Comparer le courant de pointe aux limites de l’alimentation.',
        quiz:['Que représentent 2 Ah ?',['Une énergie','Une capacité en charge','Une puissance'],1,'L’énergie approchée nécessite aussi une tension.'],
        seminar:'Compare l’autonomie théorique à 3 W et 4,5 W. Choisis un protocole pour estimer la puissance moyenne.',
        seminarAnswer:'Avec 9 Wh utiles, 3 h contre 2 h. Enregistrer courant et tension pendant plusieurs cycles représentatifs, calculer la puissance instantanée puis sa moyenne temporelle.',
        glossary:[['Capacité','Charge nominale fournie dans des conditions données.'],['Wattheure','Énergie équivalente à une puissance de 1 W pendant 1 h.']],
        practice:[["TD 1 · Énergie","Bloc fictif 6 V, 1,5 Ah. Convertir en Wh et J.","9 Wh≈32400 J, estimation nominale. 1 Wh=3600 J."],["TD 2 · Cycle de service","Puissance utile 6 W pendant 40 % du temps et 2 W sinon. Calculer la moyenne.","0,4×6+0,6×2=3,6 W. Ne pas prendre la moyenne arithmétique simple."],["TD 3 · Rendement","Énergie nominale 12 Wh, fraction utilisable supposée 0,75, rendement 0,8, charge utile 3 W.","12×0,75×0,8=7,2 Wh utiles ; autonomie 2,4 h. Ne pas appliquer deux fois le rendement."],["TD 4 · Projet","Avec 7,2 Wh utiles et une mission de 2 h à 3 W, calculer la réserve théorique.","6 Wh consommés, 1,2 Wh restants dans le modèle. Vérifier séparément pointes, compatibilité et protections du bloc constructeur ; aucune modification de cellules."]],
        sources:['battery','drive'],lab:'energie'
      })
    ]
  }
];

engineeringDisciplines.push(
  {
    key:'electronique', subject:'Génie électrique et électronique', title:'Électronique · Circuits et commande',
    introduction:'Analyser et vérifier les circuits basse tension du banc robotique.',
    lessons:[
      engineeringLesson('circuits','Courant continu, résistance et réseaux simples',{
        goal:'Calculer les courants, les tensions et la puissance dissipée dans un circuit résistif.',
        prerequisite:'Unités de tension, courant et résistance, et équations du premier degré.',
        sections:[
    ["Analyse nodale et conservation","Dans un réseau résistif idéal, fixer le potentiel de référence à 0 V. Un nœud V relié à 6 V par 100 Ω et à la masse par 200 Ω vérifie (V−6)/100+V/200=0. On obtient V=4 V et I=20 mA. Le signe négatif d’un courant calculé signifie que son sens réel est opposé au sens choisi. Référence consultée : OpenStax, University Physics 2, §10.3, https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules."],
    ["Bilan de puissance","Dans cet exemple, la source fournit 0,12 W. Les résistances dissipent 0,04 W et 0,08 W ; le bilan est cohérent. Ce contrôle indépendant permet de détecter certaines erreurs de signe ou d’unité."],
          ['Trois grandeurs','La tension est une différence de potentiel en volts, le courant un débit de charge en ampères et la résistance s’exprime en ohms. Pour une résistance ohmique, U=RI [1].'],
          ['Série et parallèle','En série, le courant est commun aux éléments. En parallèle, la tension est commune aux branches. La loi des nœuds impose un bilan des courants et la loi des mailles un bilan des tensions [2].'],
          ['Mesure et puissance','Mesurer la tension en parallèle et le courant avec une méthode adaptée qui ne court-circuite pas la source. Pour une résistance, P=UI=I²R, en watts. Comparer à la puissance admissible du composant.'],
          ['Limites et procédure','Utiliser un modèle résistif pour les exercices. Une LED a une relation courant-tension non ohmique, et un moteur peut produire une force contre-électromotrice. Commencer en simulation avant tout montage.']
        ],
        dossier:'Dans [2], annoter une branche et une maille. Dans [1], expliquer pourquoi une résistance idéale a une caractéristique linéaire.',
        activity:'Sous 6 V, une branche comporte 100 Ω, l’autre 200 Ω, en parallèle. Calcule les courants et la puissance totale.',
        correction:'1. Chaque branche reçoit 6 V. 2. I₁=6/100=0,060 A et I₂=6/200=0,030 A. 3. I_total=0,090 A. 4. P_total=6×0,090=0,54 W, dont 0,36 W dissipé par 100 Ω. Vérifie la puissance admissible avant un montage physique.',
        quiz:['Dans deux branches en parallèle, quelle grandeur est commune ?',['Le courant toujours','La tension','La puissance'],1,'Les branches relient les deux mêmes nœuds, ce qui fixe leur différence de potentiel.'],
        seminar:'Refais le calcul en série. Explique la variation de consommation et le résultat d’un branchement accidentel en parallèle.',
        seminarAnswer:'En série, R=300 Ω, I=20 mA et P=0,12 W. Les deux branches parallèles demandent 90 mA au total. La topologie modifie la résistance vue par la source.',
        glossary:[['Nœud','Ensemble de points attenant au même potentiel dans le modèle de circuit.'],['Maille','Chemin fermé dans un réseau électrique.']],
        practice:[["TD 1 · Série","Source idéale 9 V, résistances 100 et 200 Ω en série. Calculer I et les tensions. Indice : additionner R.","I=30 mA ; 3 et 6 V. La somme vaut 9 V."],["TD 2 · Parallèle","Sous 6 V, branches 120 et 240 Ω. Calculer courants et puissance totale.","50 et 25 mA ; total 75 mA ; P=0,45 W. Les branches dissipent 0,30 et 0,15 W."],["TD 3 · Analyse nodale","Un nœud V relié à 6 V par 100 Ω, à 3 V par 200 Ω et à 0 V par 100 Ω. Écrire le bilan des courants sortants.","(V−6)/100+(V−3)/200+V/100=0 ; V=3 V. Courants sortants −30,0,+30 mA. Contrôler leur somme."],["TD 4 · Projet","Une alimentation idéale 5 V fournit 0,4 A sur une charge équivalente. Calculer puissance et résistance équivalente.","P=2 W, R=12,5 Ω au point étudié. Un moteur n’est pas une résistance constante."]],
        sources:['ohm','kirchhoff'],lab:'circuits'
      }),
      engineeringLesson('commande-et-protection','Transistors, pont en H et protections du banc',{
        goal:'Expliquer l’emploi d’un étage de puissance et choisir les vérifications minimales avant de commander un moteur.',
        prerequisite:'Courant continu, lois de Kirchhoff et PWM.',
        sections:[
    ["Modèle électrique du moteur","Pour un moteur continu à aimants permanents, le modèle simplifié est U=Ri+L di/dt+keω. En régime établi à vitesse nulle, i=U/R si aucune limitation n’intervient. Le courant de démarrage évolue avec l’inductance et la vitesse : ne pas confondre courant instantané initial et courant de blocage établi."],
    ["Budget et protections","Deux moteurs hypothétiques de 0,25 A chacun et une électronique de 0,15 A sur le même rail demandent 0,65 A en régime établi. Deux courants de blocage de 1,4 A conduiraient à 2,95 A au total sans limitation. Ce calcul ne prescrit pas un calibre de fusible : vérifier transitoires, conducteurs, source, pilote et coordination des protections à partir des fiches exactes."],
          ['Commande et puissance','La sortie du microcontrôleur demande un état à un pilote. Dans un modèle de commutation, le transistor coupe ou établit un trajet de courant. Son échauffement dépend notamment du courant traversant et de la résistance à l’état passant.'],
          ['Pont en H','Un pont en H permet d’inverser la polarité appliquée à un moteur. Les modes repos, frein ou roue libre dépendent du pilote et de ses commandes. Utilise sa table de vérité [1].'],
          ['Défaillances','Vérifie tension admissible, courant de démarrage, limites thermiques et découplage. L’inductance empêche une variation instantanée du courant. Le montage doit proposer les chemins de recirculation prévus dans sa documentation [1].'],
          ['Test au banc','Utiliser une source protégée basse tension avec coupure accessible. Déconnecter avant de modifier le câblage, contrôler continuité et polarité, puis tester sans roues au sol. Examiner tension et courant sous charge admissible.']
        ],
        dossier:'Relever dans [1] les tableaux de modes, les conditions des courants annoncés et les protections du composant.',
        activity:'Un moteur exige 0,25 A en régime établi et sa documentation indique 1,4 A au blocage. Pourquoi le premier courant ne suffit-il pas pour choisir le pilote ?',
        correction:'1. Au démarrage, la vitesse initiale est nulle et la force contre-électromotrice faible. 2. Le courant peut être nettement supérieur au courant nominal et se rapprocher de la valeur au blocage. 3. Vérifier la tension, les limites de crête et leur durée, la limite thermique et les protections. Les valeurs d’un pilote nu ne garantissent pas celles du module monté.',
        quiz:['Quelle valeur consulter pour estimer un démarrage difficile ?',['Courant à vide uniquement','Courant de blocage pour la tension étudiée','Vitesse de la LED'],1,'Elle renseigne sur une condition de vitesse nulle à tension spécifiée.'],
        seminar:'Propose deux vérifications électriques et deux protections avant le premier essai des roues.',
        seminarAnswer:'Contrôler la polarité aux bornes à l’arrêt et la compatibilité des niveaux logiques. Prévoir une coupure accessible et une limitation de courant adaptée. Le premier essai moteur se fait châssis immobilisé, roues dégagées.',
        glossary:[['Pont en H','Étage de commutation qui peut inverser la polarité appliquée à une charge.'],['Découplage','Réduction locale des variations d’alimentation liées aux courants transitoires.']],
        practice:[["TD 1 · Courant de blocage","Moteur fictif R=4 Ω sous 6 V, vitesse nulle en régime établi, sans limitation. Indice : U/R.","1,5 A. Ce n’est pas le courant instantané initial avec inductance."],["TD 2 · Force contre-électromotrice","Même moteur, régime établi, force contre-électromotrice 4 V. Calculer I.","(6−4)/4=0,5 A."],["TD 3 · Bilan de puissance","Dans le cas précédent, calculer puissance électrique, pertes Joule et puissance électromagnétique convertie.","3 W ; 1 W ; 2 W. La puissance mécanique utile est moindre si pertes mécaniques."],["TD 4 · Projet","Deux moteurs sur le même rail consomment chacun 0,3 A en régime établi, 1,5 A au blocage ; électronique 0,2 A. Calculer les deux budgets.","0,8 A et 3,2 A sans limitation, sous hypothèses données. Vérifier fiches du bloc, pilote, conducteurs et protections ; ne pas choisir un fusible sur ce seul calcul."]],
        sources:['drive','pwm'],lab:'moteur-cc'
      })
    ]
  },
  {
    key:'genie-mecanique', subject:'Génie mécanique', title:'Génie mécanique · Assemblages et transmissions',
    introduction:'Du modèle d’une liaison au dimensionnement de la transmission.',
    lessons:[engineeringLesson('transmissions','Liaisons, axes, roulements et engrenages',{
      goal:'Choisir une liaison de roue, calculer vitesse et couple après réduction et identifier les pertes.',
      prerequisite:'Moments, vitesse angulaire et équilibre.',
      sections:[
    ["Transmission à plusieurs étages","Pour deux étages de réduction i₁=3 et i₂=4, le rapport total est 12. Avec des rendements de 0,90 et 0,85, le rendement total est 0,765. À 1200 tr/min et 0,02 N·m en entrée, la sortie tourne à 100 tr/min et fournit environ 0,184 N·m. La puissance de sortie est environ 1,92 W contre 2,51 W en entrée."],
    ["Démonstration énergétique","Pour une rotation autour d’un axe fixe, dW=τ dθ, donc P=τ dθ/dt=τω. La relation explique le compromis couple-vitesse d’une transmission. Référence contrôlée : OpenStax University Physics 1 §10.8, équation 10.31, https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion."],
        ['Liaison et guidage','Une rotation guidée permet un mouvement relatif autour d’un axe. Le montage de roue prévoit l’axe, le guidage, le maintien axial et un support assez rigide. Documenter les efforts radiaux et axiaux, qui dépendent de la géométrie.'],
        ['Rapports','Pour deux roues dentées externes de même module, le rapport de réduction i=z_sortie/z_entrée. Hors glissement, la norme de la vitesse de sortie vaut ω_entrée/i et son sens est opposé.'],
        ['Couple et rendement','En régime établi, P_sortie=ηP_entrée avec 0<η≤1. Puisque P=τω [1], la norme du couple utile est ηiτ_entrée. Les unités sont rad/s et N·m. La réduction ne crée pas de puissance.'],
        ['Montage et limites','Le rendement n’est pas constant en fonction de la charge, et le jeu des dentures affecte les inversions. Vérifie la rotation à la main hors alimentation avant un essai à faible charge [2].']
      ],
      dossier:'Utilise [1] pour retrouver la relation puissance-couple-vitesse et [2] pour placer le test de transmission dans les étapes de conception.',
      activity:'Un pignon de 12 dents entraîne une roue de 48 dents. L’entrée tourne à 800 tr/min avec 0,04 N·m et η=0,80. Calcule la vitesse et le couple.',
      correction:'1. i=48/12=4. 2. n_sortie=800/4=200 tr/min, de sens opposé. 3. Le couple utile vaut 0,80×4×0,04=0,128 N·m. 4. Vérifier la puissance avec la même unité de vitesse après conversion en rad/s. Le modèle ne valide ni le jeu ni la tenue de l’axe.',
      quiz:['Que fait une réduction de rapport 4 dans ce modèle ?',['Multiplie la puissance par 4','Divise la vitesse par 4','Divise le couple par 4 à rendement 1'],1,'Elle augmente le couple accessible en réduisant la vitesse de sortie.'],
      seminar:'Compare une réduction 2:1 et une 4:1 pour le même moteur au régime fixé. Propose un test si le robot peine à démarrer.',
      seminarAnswer:'À rendement égal, 4:1 donne la moitié de la vitesse et le double du couple de 2:1. Vérifier aussi frottements, courant disponible, accouplement et tension sous charge.',
      glossary:[['Réduction','Rapport entre la vitesse d’entrée et la vitesse de sortie en valeur absolue.'],['Liaison pivot','Liaison idéale autorisant une rotation relative autour d’un axe.']],
      practice:[["TD 1 · Réduction","Pignon 15 dents, roue 45 dents, entrée 900 tr/min. Indice : rapport des dents.","i=3 ; sortie 300 tr/min en sens opposé."],["TD 2 · Couple utile","i=5, rendement 0,8, couple entrée 0,03 N·m.","Couple sortie 0,12 N·m. La réduction ne multiplie pas la puissance."],["TD 3 · Deux étages","Rapports 3 et 5, rendements 0,9 et 0,8, entrée 1500 tr/min et 0,02 N·m.","i=15, rendement 0,72, sortie 100 tr/min et 0,216 N·m ; puissance entrée 3,142 W, sortie 2,262 W."],["TD 4 · Projet","Roue rayon 40 mm, vitesse cible 0,2 m/s, moteur au point de service 100 rad/s. Trouver la réduction idéale.","ω roue=5 rad/s ; i=20. Vérifier ensuite couple, rendement, encombrement et courbe constructeur."]],
      sources:['mechanicalPower','design'],lab:'transmissions'
    })]
  },
  {
    key:'anglais-technique', subject:'Anglais scientifique et technique', title:'Anglais scientifique · Lire et documenter',
    introduction:'Lire des références techniques et rédiger des observations reproductibles.',
    lessons:[engineeringLesson('datasheet','Lire une fiche technique et rédiger un rapport d’essai',{
      goal:'Extraire une valeur avec son unité et sa condition, puis écrire une conclusion d’essai en anglais.',
      prerequisite:'Lecture de nombres et d’unités SI.',
      sections:[
    ["Lecture critique des limites","Distinguer absolute maximum ratings, recommended operating conditions et electrical characteristics. Une limite absolue n’est pas une condition normale de fonctionnement. Pour chaque valeur, noter la page, la révision, la température et les conditions du tableau. Si une donnée manque, écrire not specified plutôt que l’inventer."],
        ['Structure','Une datasheet décrit le composant, ses limites, ses conditions et parfois un montage de référence. Commence par identifier le modèle et la révision [1].'],
        ['Lire les colonnes','Minimum, typical et maximum qualifient des valeurs différentes. Associe chaque nombre à l’unité et aux conditions. La colonne typical correspond à un comportement typique dans le cadre annoncé.'],
        ['Écrire une observation','Les rubriques setup, test procedure, result et limitation séparent le montage, la procédure, la mesure et le domaine de validité. Ex. “Under indoor lighting, the sensor reported 298 mm for a target placed at 300 mm.”'],
        ['Écrire une décision','Exprime le critère avant le résultat. “The deviation was −2 mm and met the ±5 mm acceptance criterion for this setup.” La formulation laisse les conditions visibles et évite une généralisation à une autre cible.']
      ],
      dossier:'Retrouve une table de portée et ses conditions dans [1]. Sur [2], relève une désignation liée aux broches et vérifie l’objet auquel elle s’applique.',
      activity:'Rédige trois phrases en anglais pour des mesures à 200 mm, résultat moyen 202 mm, marge admissible ±4 mm, éclairage intérieur.',
      correction:'“The target was placed 200 mm from the sensor under indoor lighting.” “The mean reading was 202 mm, a deviation of +2 mm.” “The mean deviation met the ±4 mm criterion under these conditions.” La moyenne n’établit pas à elle seule que chaque lecture est admissible.',
      quiz:['Que faut-il transcrire en plus d’une valeur lue ?',['L’unité et les conditions du tableau','Uniquement le titre','Uniquement le mot typical'],0,'Une valeur n’est interprétable qu’avec sa dimension et ses conditions.'],
      seminar:'Rédige le compte rendu d’une mesure non valide. Distingue observation et hypothèse.',
      seminarAnswer:'“The controller recorded an invalid reading at 30 Hz under bright ambient light.” Puis “Ambient light is a possible cause. We will repeat the test at a lower light level.”',
      glossary:[['Acceptance criterion','Critère annoncé pour juger la conformité.'],['Operating conditions','Conditions de fonctionnement couvertes par une donnée.']],
      practice:[["TD 1 · Vocabulary","Traduire recommended operating conditions et absolute maximum ratings.","Conditions de fonctionnement recommandées ; limites absolues. Les secondes ne sont pas des consignes d’utilisation."],["TD 2 · Typical vs maximum","Table fictive : current typical 20 mA, maximum 35 mA à 25 °C. Quelle valeur utiliser pour un budget conservateur dans ces conditions ?","35 mA ; vérifier les autres conditions et transitoires. Typical ne garantit pas un maximum."],["TD 3 · Traceability","Construire une fiche de relevé pour une caractéristique électrique.","Modèle exact, révision, page, tableau, valeur, unité, conditions et statut min/typ/max. Écrire not specified si absent."],["TD 4 · AU-01","Comparer deux pilotes à partir de leurs fiches exactes, sans inventer les données manquantes.","Tableau tension recommandée, courant et durée, conditions thermiques, niveaux logiques, protections, module réel. Justifier le choix ou reporter la décision si une donnée critique manque."]],
      sources:['sensor','board']
    })]
  }
);

const engineeringRobotics = [
  engineeringLesson('mobile-differentiel','Robot différentiel : roues, vitesse et trajectoire',{
    goal:'Passer des vitesses des roues au mouvement du châssis et vérifier un scénario de déplacement.',
    prerequisite:'Vecteurs, radians et rotation.',
    sections:[
    ["Pose et contrainte cinématique","Dans un repère fixe, la pose est (x,y,θ). Sans glissement latéral, x′=v cos θ, y′=v sin θ, θ′=ω. Le robot ne peut pas imposer indépendamment trois composantes de vitesse. Voir Lynch et Park, Modern Robotics §13.1, transcription consultée : https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/."],
    ["Intégration exacte et odométrie","Pour v et ω constants et ω non nul, Δx=(v/ω)[sin(θ+ωΔt)−sin θ], Δy=(v/ω)[cos θ−cos(θ+ωΔt)]. Pour ω=0, utiliser Δx=vΔt cos θ et Δy=vΔt sin θ. Exemple : θ=0, v=0,15 m/s, ω=0,5 rad/s, Δt=2 s donnent Δx≈0,252 m et Δy≈0,138 m. Une estimation par encodeurs accumule les erreurs de rayon et de glissement."],
      ['Géométrie','Deux roues motrices sont séparées par une voie b en mètres, et leurs vitesses tangentielle gauche vG et droite vD sont signées en m/s. Avec des roues de rayon r et une rotation Ω, la vitesse périphérique vaut rΩ.'],
      ['Modèle différentiel','Sur le plan sans glissement latéral, v=(vD+vG)/2 et ω=(vD−vG)/b [1]. Les unités sont m/s et rad/s. Le cap augmente dans le sens inverse des aiguilles d’une montre.'],
      ['Trois cas','À vitesses égales, ω=0 et la trajectoire est une droite. À vitesses opposées, v=0 et le robot tourne sur place. Sinon, le rayon signé du centre du châssis est R=v/ω.'],
      ['Mesure et limite','L’odométrie estime le mouvement à partir des roues [2]. Dimension effective, jeu et patinage causent des écarts. Comparer cap et distance à des mesures indépendantes lors d’un essai court.']
    ],
    dossier:'Dans [1], repérer la contrainte latérale. Dans [2], identifier la grandeur estimée et ce qui peut dériver.',
    activity:'b=0,20 m, vG=0,10 m/s et vD=0,20 m/s. Calcule v, ω, R et le changement de cap en 2 s.',
    correction:'1. v=(0,20+0,10)/2=0,15 m/s. 2. ω=0,10/0,20=0,50 rad/s. 3. R=0,15/0,50=0,30 m. 4. Δθ=1 rad après 2 s, à vitesses constantes. La roue droite est à l’extérieur du virage gauche.',
    quiz:['Que donne vD=−vG avec des vitesses non nulles ?',['Une droite','Une rotation sur place','Un arrêt complet'],1,'La moyenne est nulle et la différence des vitesses est non nulle.'],
    seminar:'Inverse les vitesses gauche et droite. Explique le changement géométrique et propose trois observations mesurables.',
    seminarAnswer:'v reste 0,15 m/s. ω passe à −0,50 rad/s et R à −0,30 m. Observer l’angle, la distance parcourue sur l’arc et le sens du virage.',
    glossary:[['Voie','Distance entre les traces des roues gauche et droite.'],['Odométrie','Estimation du mouvement à partir des déplacements mesurés.']],
    practice:[["TD 1 · Translation","vG=vD=0,12 m/s pendant 5 s. Indice : moyenne et différence.","v=0,12 m/s, ω=0, déplacement 0,60 m."],["TD 2 · Rotation","b=0,24 m, vG=−0,06 et vD=0,06 m/s.","v=0, ω=0,5 rad/s ; demi-tour en 2π s."],["TD 3 · Arc","b=0,20 m, vG=0,10, vD=0,20 m/s, pose initiale nulle, durée 2 s.","v=0,15, ω=0,5, R=0,30 m ; x=0,30 sin(1)≈0,252 m, y=0,30(1−cos(1))≈0,138 m, θ=1 rad."],["TD 4 · Projet","Imposer v=0,12 m/s et ω=−0,5 rad/s avec b=0,24 m. Indice : inverser les équations.","vG=v−bω/2=0,18 m/s ; vD=v+bω/2=0,06 m/s. Vérifier les limites des roues et le glissement."]],
    sources:['mobile','odometry'],lab:'odometrie-erreur'
  }),
  engineeringLesson('capteurs-obstacles','Détecter un obstacle et maîtriser l’arrêt',{
    goal:'Construire une règle d’arrêt à partir de mesures, latence, distance d’arrêt et marge.',
    prerequisite:'Conditions logiques, mouvement à accélération constante et unités.',
    sections:[
    ["Inverser le budget de distance","Dans le modèle de freinage constant, si la distance disponible après marge vaut D≥0, résoudre vT+v²/(2a)≤D donne v≤−aT+√((aT)²+2aD), pour a>0. Cette borne théorique ne constitue pas une vitesse sûre ; elle dépend notamment de la détection et d’une décélération effectivement garantie dans les conditions étudiées."],
      ['Mesure et validité','Une distance ponctuelle décrit ce que le capteur perçoit dans un champ et sous des conditions données [1]. Consigner la portée, la couleur ou réflectance de la cible, la lumière et la fréquence de lecture.'],
      ['Latence et freinage','Pour une vitesse v en m/s, un délai T en secondes et une décélération constante de norme a en m/s², d=vT+v²/(2a). Le premier terme couvre le déplacement avant freinage, le second la distance freinée [2].'],
      ['Marge et décision','Augmenter ce calcul d’une marge qui tient compte des erreurs et de la géométrie du capteur. Traiter les mesures invalides ou périmées comme des motifs d’arrêt. Un capteur frontal seul ne couvre pas forcément les angles.'],
      ['Essai progressif','Vérifier la logique en simulation puis sur banc immobilisé. Pour l’essai au sol, utiliser une zone dégagée et un obstacle inerte, commencer lentement et consigner distances et échecs.']
    ],
    dossier:'Lire le tableau de performances de [1] et associer deux conditions au chiffre annoncé. Relier la formule de [2] à la phase de décélération.',
    activity:'Pour v=0,20 m/s, T=0,15 s, a=0,50 m/s² et une marge de 0,04 m, calcule le seuil minimal du modèle.',
    correction:'1. Avant freinage, 0,20×0,15=0,030 m. 2. Au freinage, 0,20²/(2×0,50)=0,040 m. 3. Ajouter 0,040 m de marge : 0,110 m, soit 11 cm. 4. Le seuil suppose un freinage constant et une cible effectivement perçue. Il ne garantit pas la sécurité : inclure les délais de traitement et d’actionnement dans le délai total, et contrôler les conditions défavorables de freinage. Vérifie-le expérimentalement à l’allure choisie.',
    quiz:['Quelle commande convient si la mesure n’est plus valide ?',['Conserver la dernière avance','Demander l’arrêt','Doubler la vitesse pour confirmer'],1,'L’absence de mesure exploitable ne justifie pas une avance.'],
    seminar:'Propose deux cas d’arrêt à la frontière et un essai qui révèle un angle mort.',
    seminarAnswer:'Comparer une mesure juste au-dessous et juste au-dessus du seuil, puis simuler une mesure périmée. Déplacer la cible de côté sur banc et relever les angles pour lesquels elle sort du champ.',
    glossary:[['Latence','Temps entre l’événement observé et la réaction effective.'],['Angle mort','Zone que le dispositif n’observe pas dans la configuration étudiée.']],
    practice:[["TD 1 · Latence","v=0,15 m/s, délai total 0,2 s. Calculer le déplacement avant freinage.","0,03 m."],["TD 2 · Freinage","v=0,15 m/s, décélération constante 0,5 m/s².","Distance 0,0225 m ; durée 0,3 s."],["TD 3 · Budget","Ajouter une marge de 0,04 m aux deux distances précédentes.","0,0925 m. Ce seuil est théorique et suppose une détection effective."],["TD 4 · Projet","D=0,08 m après marge, T=0,2 s, a=0,5 m/s². Calculer la borne de vitesse du modèle.","−0,1+√(0,01+0,08)=0,20 m/s. Ce n’est pas une vitesse certifiée sûre ; vérifier les hypothèses, les angles morts et les délais réels."]],
    sources:['sensor','motion'],lab:'capteur-bruit'
  })
];

engineeringSources.pid = engineeringText(
  'Franz S. Hover et Michael S. Triantafyllou · Engineering LibreTexts',
  'System Design for Uncertainty, 11.6 · PID Controllers','s. d.',
  'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/System_Design_for_Uncertainty_(Hover_and_Triantafyllou)/11%3A_Control_Fundamentals/11.06%3A_PID_Controllers',
  'Rôles proportionnel, intégral et dérivé en boucle fermée. Texte de la section consulté directement.'
);
engineeringDisciplines.push({
  key:'automatique',year:2,subject:'Automatique',title:'Automatique · Commander en boucle fermée',
  introduction:'Régler une boucle de contrôle en simulation et analyser sa stabilité expérimentale.',
  lessons:[engineeringLesson('pid','Régulation PID : erreur, saturation et suivi',{
    goal:'Calculer les contributions P, I et D puis observer la réponse d’un système du premier ordre.',
    prerequisite:'Fonctions, intégration et dérivation, ordre des unités.',
    sections:[
    ["Boucle proportionnelle : démonstration","Sans saturation, avec u=Kp(r−y) et une consigne constante, τy′+(1+KKp)y=KKp r. Pour τ>0 et 1+KKp>0, la constante de temps vaut τ/(1+KKp) et la sortie finale KKp r/(1+KKp). Pour K=0,5 m/s, Kp=2 s/m, τ=0,7 s et r=0,3 m/s, on obtient 0,15 m/s et 0,35 s. La commande initiale vaut 0,6 si y=0, donc reste dans les bornes du modèle."],
    ["Discrétisation et dérivée","À pas h constant, une approximation rectangulaire donne Iₖ=Iₖ₋₁+h eₖ. Pour limiter le saut dérivé lors d’un changement de consigne, on peut dériver la mesure avec signe opposé : Dₖ=−Kd(yₖ−yₖ₋₁)/h. Cela diffère de la dérivée de l’erreur lorsque la consigne varie. Documenter le pas, le filtrage, la saturation et la règle anti-accumulation."],
      ['Erreur et modèle','Pour une consigne r et une sortie y, e=r−y. Un modèle simple de vitesse est τy′ + y = Ku, où τ est en secondes, y en m/s, u est normalisé entre 0 et 1, et K s’exprime en m/s pour une commande unité.'],
      ['Calcul du régulateur','On calcule u₀=Kp e + Ki ∫e dt + Kd de/dt [1], puis on limite u₀ aux valeurs réalisables. Les unités des gains compensent celles de leurs termes. Une dérivation amplifie les variations rapides, dont le bruit.'],
      ['Saturation','Si u est au maximum et e positif, continuer à intégrer augmente la commande interne sans effet sur la sortie. Suspendre cette intégration pendant la saturation dans le même sens aide à limiter l’accumulation.'],
      ['Réglage raisonné','Partir d’une commande proportionnelle, comparer erreur finale et dépassement au même échelon. Ajouter l’intégrale progressivement. La simulation suppose un modèle et un pas donnés. Un modèle stable ne garantit pas la stabilité sur le matériel.']
    ],
    dossier:'Dans [1], associer chaque terme à l’aspect de la réponse qu’il peut modifier.',
    activity:'Dans une simulation avec commande normalisée entre 0 et 1, e=0,20 m/s, ∫e dt=0,08 m et de/dt=−0,10 m/s². Pour u₀=Kp e+Ki∫e dt+Kd de/dt, calcule la commande brute et la commande appliquée avec Kp=1,5 s/m, Ki=2 m⁻¹, Kd=0,10 s²/m.',
    correction:'1. P=0,30, I=0,16 et D=−0,01. 2. u₀=0,45, une commande normalisée sans unité. 3. La borne [0,1] ne change pas cette valeur. Le terme dérivé négatif traduit ici une erreur qui diminue.',
    quiz:['Quel terme peut supprimer un écart permanent lorsque la boucle est stable et la consigne atteignable ?',['Intégral','Dérivé seul','Un écrêtage seul'],0,'Une erreur durable fait évoluer l’intégrale jusqu’à une commande adéquate, sous les hypothèses données.'],
    seminar:'Décris un essai d’échelon qui pourrait différencier un gain trop agressif d’une saturation.',
    seminarAnswer:'Tracer simultanément consigne, mesure, commande interne et commande appliquée. En saturation, les deux commandes divergent avec un plateau sur la commande appliquée. Comparer à un essai sans saturation et mesurer les oscillations.',
    glossary:[['Échelon','Variation brusque et maintenue de la consigne.'],['Saturation','Limitation de la commande à la plage réalisable.']],
    practice:[["TD 1 · Proportionnel","r=0,3 m/s, y=0,2 m/s, Kp=2 s/m.","e=0,1 m/s, P=0,2."],["TD 2 · Intégrale","I précédent=0,04 m, h=0,1 s, e=0,2 m/s, Ki=2 m⁻¹.","I=0,06 m, contribution 0,12."],["TD 3 · Dérivée et saturation","Dans un modèle où D vaut l’opposé de Kd fois le taux de variation de la mesure, y passe de 0,10 à 0,15 m/s en 0,10 s ; Kd=0,20 s²/m, P=0,80 et I contribue pour 0,40. La commande appliquée est limitée à [0 ; 1]. Calculer D, la commande brute et la commande appliquée.","D sur mesure=−0,1 ; commande brute 1,1, appliquée 1. Suspendre l’intégration qui accentue la saturation selon la règle choisie."],["TD 4 · Modèle de boucle","Pour le modèle simulé τy′+y=Ku, avec u=Kp(r−y) et sans écrêtage, K=0,50 m/s, Kp=2 s/m, τ=0,60 s et r=0,20 m/s constante, calculer le gain statique y_final/r, la vitesse finale et la constante de temps.","Gain statique fermé 1/2, sortie finale 0,1 m/s, constante de temps 0,3 s. Vérifier les hypothèses ; la stabilité réelle n’est pas démontrée."]],
    sources:['pid'],lab:'pid'
  })]
});
