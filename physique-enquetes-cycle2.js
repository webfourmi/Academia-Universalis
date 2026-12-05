/* Cycle II : enquêtes de modèle, sans expérimentation risquée ni données présentées comme mesurées. */
const physicsInquiryCycle2={
 'forces':{
  question:'Le même livre est posé sur un plateau de pesée dans le hall, puis dans une cabine qui monte et ralentit. Que peut indiquer différemment le plateau sans que le livre change ?',
  setup:'Le livre de 0,50 kg est posé sur un plateau horizontal qui indique une force en newtons. Dans le hall, le plateau est immobile. Dans la cabine, la vitesse passe de +2,0 à +1,0 m/s en 1,0 s de façon régulière, en gardant le contact. Le haut est le sens positif ; prends g = 9,81 m/s².',
  prediction:'Choisis plus, autant ou moins que dans le hall. Dessine les forces sur le livre et indique séparément ses directions de vitesse et d’accélération.',
  test:'Cas entièrement virtuel. Garde le livre de 0,50 kg sur le plateau horizontal. Compare le hall au repos et une cabine animée d’une vitesse de +2,0 m/s puis +1,0 m/s après 1,0 s de ralentissement uniforme. Prends le haut positif et compare les indications théoriques du plateau en newtons.',
  result:'Résultats calculés, non mesurés : plateau à environ 4,91 N dans le hall, 4,41 N dans la cabine pendant son ralentissement.',
  explanation:'Le plateau exerce une force normale verticale N ; c’est l’intensité de cette force qu’indique un capteur de pesée exprimé en newtons. Le poids, lui, reste proche de 0,50 × 9,81 = 4,905 N. Dans le hall, l’accélération vaut zéro, donc N équilibre le poids. Dans la cabine le livre monte encore, mais sa vitesse perd 1,0 m/s en 1,0 s : son accélération vaut −1,0 m/s². En prenant le haut positif, N − mg = ma et N = 0,50 × (9,81 − 1,0) ≈ 4,41 N. Les deux forces sur le livre ne sont pas un couple action–réaction ; le partenaire de N agit sur le plateau. Ce modèle suppose un contact maintenu, un plateau horizontal et des frottements de l’air négligeables.',
  trap:'Confondre direction de la vitesse et direction de l’accélération : monter n’implique pas que la résultante pointe vers le haut.',
  prerequisite:'Repère vertical signé et accélération moyenne ; revoir « Vitesse et accélération » (cycle I) si le signe surprend.',
  source:['OpenStax · University Physics 1 · 5.3, deuxième loi de Newton','https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law']
 },
 'gravitation-chute':{
  question:'Deux feuilles de même masse, l’une plate et l’autre froissée, tombent-elles ensemble ? Qu’est-ce qui changerait sans air ?',
  setup:'Deux feuilles identiques sont lâchées en même temps, sans élan, à 0,30 m au-dessus d’une table : l’une reste plate, l’autre est froissée sans retirer de papier. Compare la situation dans l’air puis le modèle sans air, où g = 9,81 m/s². Tu peux raisonner sans faire l’essai.',
  prediction:'Annonce un ordre d’arrivée dans l’air puis sans air. Précise ce que tu garderais identique entre les essais et ce qui pourrait te tromper.',
  test:'Option ordinaire sans hauteur : au-dessus d’une table dégagée, lâche depuis la même petite hauteur (20 à 40 cm), sans pousser, deux feuilles identiques dont l’une est froissée. Répète et inverse les mains. L’essai sans air est seulement modélisé : g = 9,81 m/s², départ immobile et trajet de 0,30 m.',
  result:'Le calcul sans air donne environ 0,25 s pour les deux (simulation idéale, pas une mesure). Dans l’air, on s’attend souvent à voir la feuille plate arriver après la boule ; aucun résultat de classe n’est supposé.',
  explanation:'Peser les deux feuilles donne la même masse tant qu’aucun papier n’est enlevé ; les froisser ne change donc pas leur poids dans des conditions identiques. Sous la seule gravité, ma = mg et a = g : les deux trajectoires se superposent si hauteur, orientation de l’axe et vitesse initiale sont les mêmes. Pour h = 0,30 m, t = √(2h/g) ≈ 0,247 s, valeur modélisée. Dans l’air, une force de résistance s’ajoute généralement en sens opposé au mouvement relatif ; elle dépend notamment de la surface présentée et de l’orientation. La feuille plate peut aussi tournoyer et les lâchers ne sont pas parfaitement synchrones. Une différence d’arrivée sur la table ne contredit donc pas l’égalité des accélérations quand la gravité est la seule force significative.',
  trap:'Attribuer un écart observé à la masse : les deux feuilles ont la même masse, et la forme a changé le couplage avec l’air.',
  prerequisite:'Seconde loi de Newton et mouvement uniformément accéléré ; revoir les signes et les unités de g.',
  source:['OpenStax · University Physics 1 · 3.5, chute libre','https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall']
 },
 'frottements-equilibre':{
  question:'Une boîte immobile résiste à une traction horizontale constante. Une force supplémentaire vers le bas peut-elle changer sa réaction sans changer sa trajectoire ?',
  setup:'Boîte immobile, support horizontal, poids 10 N et coefficient de frottement statique μₛ = 0,30. Traction de 2 N vers la droite. Compare deux cas : sans force ajoutée vers le bas, puis avec une force verticale de 5 N vers le bas. Repose la question si la traction vaut 4 N.',
  prediction:'Avant de calculer, prévois ce qui changerait dans la force de contact perpendiculaire, le frottement effectivement exercé et la traction maximale supportée.',
  test:'Simulation uniquement, sans appuyer ni tirer sur du matériel. Boîte initialement immobile, poids 10 N, traction horizontale 2 N et μₛ = 0,30. Compare une pression ajoutée verticale de 0 N puis 5 N. Rejoue avec la même boîte et une traction horizontale de 4 N.',
  result:'Résultats du modèle de Coulomb : pour une traction de 2 N, frottement de 2 N dans les deux réglages ; seuils 3,0 et 4,5 N. À 4 N de traction, l’équilibre horizontal est impossible sans pression ajoutée mais possible avec la pression de 5 N.',
  explanation:'Sépare les deux axes. Quand le support est horizontal et que la boîte ne décolle pas, la normale équilibre le poids et la pression ajoutée : N passe de 10 à 15 N. Le seuil d’adhérence μₛN augmente alors de 3,0 à 4,5 N. Cette limite n’est pas le frottement réellement exercé. Sous une traction de 2 N, le frottement statique vaut 2 N en sens opposé pour que l’accélération horizontale soit nulle ; appuyer ne crée pas un déplacement ni une plus grande force tangentielle dans cet essai. À 4 N, la traction dépasse l’ancien seuil mais pas le nouveau. On conclut sur l’existence d’un équilibre d’un objet initialement au repos, pas sur une vitesse de glissement. Les coefficients sont des paramètres idéalisés, sans unité.',
  trap:'Écrire f = μₛN en permanence : c’est une borne qui n’est atteinte qu’à la limite d’adhérence.',
  prerequisite:'Savoir faire deux projections du bilan des forces sur un support horizontal.',
  source:['OpenStax · University Physics 1 · 6.2, frottement statique et cinétique','https://openstax.org/books/university-physics-volume-1/pages/6-2-friction']
 },
 'energie':{
  question:'Trois efforts de même intensité accompagnent le même déplacement d’un chariot : vers l’avant, de côté et vers l’arrière. Transfèrent-ils la même énergie au chariot ?',
  setup:'Le chariot se déplace de 1,5 m vers la droite. La force étudiée est constante et vaut 8 N dans chacun des trois cas. Les angles mesurés entre cette force et le déplacement sont 0°, 90° et 180°. Les autres forces ne sont pas données : on compare le travail de cette force seule.',
  prediction:'Classe les travaux de la force testée. Indique lesquels pourraient être négatifs et distingue travail de cette force et variation totale d’énergie cinétique.',
  test:'Schéma virtuel, sans chute ni montage. Sur une piste guidée, le point d’application suit toujours un déplacement de 1,5 m vers la droite. Calcule le travail de la force testée avec les trois angles fournis. Le guidage impose le trajet ; les autres forces ne sont pas spécifiées.',
  result:'Travaux calculés, non mesurés : +12 J à 0°, 0 J à 90°, −12 J à 180° pour la force testée. Les vitesses d’arrivée ne sont pas prédites sans bilan des autres travaux.',
  explanation:'Le travail dépend de la composante de la force dans la direction du déplacement ; connaître sa norme ne suffit pas. Pour une force constante, W = Fd cos θ. L’angle θ est mesuré entre les vecteurs force et déplacement ; à 0°, cos θ vaut +1, donc 8 × 1,5 = +12 N·m = +12 J. À 90°, la composante tangente est nulle. À 180°, elle vaut −8 N et le même déplacement donne −12 J. Un travail négatif est une contribution négative au bilan de l’énergie cinétique du chariot. Il ne dit pas, à lui seul, si le chariot ralentit : les autres forces peuvent produire ensemble un travail positif plus grand. Le théorème de l’énergie cinétique porte sur la somme des travaux ; dans ce modèle, le guidage impose la trajectoire, mais son rôle énergétique doit être vérifié avant de conclure sur la vitesse.',
  trap:'Conclure que la vitesse ne change pas parce que le travail d’une seule force vaut zéro : le travail total peut être différent.',
  prerequisite:'Composante d’un vecteur le long d’un axe ; 1 N·m de travail = 1 J.',
  source:['OpenStax · University Physics 1 · 7.1, travail et produit scalaire','https://openstax.org/books/university-physics-volume-1/pages/7-1-work']
 },
 'conservation-energie':{
  question:'Un pendule virtuel remonte moins haut pour deux réglages de résistance différents. Qu’a-t-on établi sur l’énergie et qu’ignore-t-on encore ?',
  setup:'Pendule modélisé : masse 0,50 kg, g = 9,81 m/s² et hauteurs mesurées depuis le point bas. Lâché sans élan à 0,20 m, il remonte de l’autre côté jusqu’à 0,18 m (réglage A) ou 0,12 m (réglage B). Sa vitesse est nulle à chaque sommet. Les valeurs sont fictives.',
  prediction:'Prévois quelle comparaison au sommet opposé aiderait à repérer une conversion ou un transfert. Indique ce qu’une simple lecture de hauteur ne te permettrait pas de déterminer.',
  test:'Pendule simulé uniquement. Origine des hauteurs au point bas, masse 0,50 kg, lâcher sans vitesse depuis 0,20 m. Compare deux remontées dont les sommets virtuels sont à 0,18 m (A) et à 0,12 m (B). Au sommet opposé, la vitesse est de nouveau nulle. Ces valeurs sont un jeu pédagogique, non un relevé de laboratoire.',
  result:'Bilans calculés : environ 0,10 J d’énergie mécanique en moins pour A et 0,39 J pour B. À eux seuls, les deux sommets ne donnent pas la répartition des autres formes d’énergie.',
  explanation:'Au départ et au sommet opposé, le pendule s’arrête instantanément : dans le modèle ponctuel ces deux états ont Ec = 0. Si le pendule et la Terre sont inclus dans le choix d’énergie mécanique, la différence de potentiel près du sol vaut mg(hfinal − hinitial). Pour A, 0,50 × 9,81 × (0,18 − 0,20) ≈ −0,098 J ; pour B, l’écart vaut environ −0,392 J. Le réglage B a donc moins d’énergie mécanique à l’arrivée, toutes autres données égales. On ne peut pas attribuer directement ces valeurs à la chaleur de l’air : un bilan complet inclurait frottements au pivot, air, son et éventuellement énergie transférée hors du système. Sur un essai réel, la précision des hauteurs et le lâcher devraient aussi être contrôlés.',
  trap:'Traiter la différence de potentiel entre sommets comme une mesure de température, ou en déduire une disparition d’énergie totale.',
  prerequisite:'Énergies cinétique et potentielle, système et variation signée en joules.',
  source:['OpenStax · University Physics 1 · 8.3, conservation de l’énergie','https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy']
 },
 'quantite-mouvement':{
  question:'Deux chariots virtuels se croiseraient sans interaction. S’ils restent accrochés après un choc, quel mouvement pourrait l’emporter : le plus rapide ou le plus massif ?',
  setup:'Sur l’axe positif vers la droite, un chariot de 1 kg arrive à +4 m/s et un autre de 3 kg arrive à −2 m/s. Ils restent accrochés. Le modèle suppose que l’impulsion des forces extérieures selon cet axe est négligeable pendant le choc.',
  prediction:'Prévois le sens du mouvement commun et explique ce que tu comparerais. Indique quelle autre grandeur tu vérifierais séparément.',
  test:'Collision horizontale entièrement virtuelle. Axe positif à droite ; le chariot de 1 kg arrive à +4 m/s, celui de 3 kg à −2 m/s. Le modèle les soude et suppose l’impulsion extérieure horizontale négligeable pendant le choc. Compare les sommes avant et après.',
  result:'Résultats calculés, non mesurés : vitesse commune −0,50 m/s, quantité de mouvement totale −2 kg·m/s, énergie cinétique 14 J avant et 0,50 J après.',
  explanation:'Pendant le choc bref, les forces entre les chariots ont des impulsions opposées. Elles changent les vitesses de chaque chariot, mais pas la quantité de mouvement du système des deux chariots si l’impulsion extérieure horizontale est négligeable. Sur l’axe choisi, 1 × (+4) + 3 × (−2) = −2 kg·m/s : la contribution négative a la plus grande norme même si sa vitesse est plus faible. Après accrochage, la masse totale est 4 kg, donc la vitesse commune est −2/4 = −0,50 m/s. Les énergies cinétiques s’additionnent sans signe : 8 + 6 = 14 J avant et 0,50 J après. La différence de 13,50 J n’est pas une perte d’énergie totale : elle est convertie notamment en énergie interne selon le modèle du choc.',
  trap:'Additionner les normes des quantités de mouvement ou mettre un signe moins devant l’énergie cinétique du chariot qui roule vers la gauche.',
  prerequisite:'Axe signé, produit masse × vitesse et énergie cinétique de translation.',
  source:['OpenStax · University Physics 1 · 9.4, types de collisions','https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions']
 }
};
