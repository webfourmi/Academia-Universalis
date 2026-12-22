const mathFoundationSources = {
  logique: ['Exo7 · Logique et raisonnements', 'https://exo7.emath.fr/cours/ch_logique.pdf', 'français', 'Connecteurs, quantificateurs et méthodes de preuve', 'Arnaud Bodin, Benjamin Boutin et Pascal Romon · date non indiquée'],
  reels: ['Exo7 · Les nombres réels', 'https://exo7.emath.fr/cours/ch_reels.pdf', 'français', 'Ensembles numériques et calcul dans ℝ', 'Arnaud Bodin, Niels Borne et Laura Desideri · date non indiquée'],
  ensembles: ['Exo7 · Ensembles et applications', 'https://exo7.emath.fr/cours/ch_ensembles.pdf', 'français', 'Opérations sur les ensembles, applications et relations', 'Arnaud Bodin, Benjamin Boutin et Pascal Romon · date non indiquée'],
  diagnostic: ['OpenStax (Rice University) · Prealgebra 2e', 'https://openstax.org/books/prealgebra-2e/pages/1-introduction', 'anglais', 'Calcul de base, équations et coordonnées', 'Lynn Marecek, MaryAnne Anthony-Smith et Andrea Honeycutt Mathis · 2020 · CC BY-NC-SA']
};

const mathFoundationLessons = [
  // BEGIN GENERATED MATH PILOT
  {
    "id": "fondements-1",
    "title": "Qu’est-ce que les mathématiques ?",
    "revision": 3,
    "source": "logique",
    "prerequisite": "Rappel facultatif : Savoir reconnaître un nombre entier pair.",
    "objective": "Distinguer définition, axiome, conjecture et théorème. Identifier ce qui permet de passer d’une observation à une preuve.",
    "sections": [
      [
        "Modèle et preuve",
        "Un modèle mathématique commence par un choix. Sur une feuille quadrillée, un point n’a pas d’épaisseur et une unité peut représenter un mètre. Ces règles permettent de calculer. Pour expliquer le mouvement d’un objet, il faut ensuite vérifier la correspondance entre le modèle et des mesures.\n\nDans ce cours, la question est plus élémentaire : comment une idée tirée de quelques exemples devient-elle un résultat général ? On suivra le cas de la parité, puis une construction géométrique où le dessin aide à repérer une étape qui demande sa propre justification."
      ],
      [
        "Définir et poser les règles",
        "Une définition fixe le sens d’un terme et donne souvent un outil de travail. Dire que n est pair signifie qu’il existe un entier k tel que n = 2k. On peut ainsi expliquer pourquoi −6 est pair : choisir k = −3 suffit. Pour démontrer qu’un entier est impair, on peut chercher à l’écrire sous la forme 2k + 1. Par exemple −5 = 2 × (−3) + 1.\n\nUn axiome est un point de départ admis dans une théorie. En géométrie euclidienne, l’existence d’un segment joignant deux points sert de point de départ à une construction. Selon le résultat que l’on cherche, la preuve peut aussi invoquer une propriété déjà établie, comme la distributivité de la multiplication sur l’addition dans les entiers."
      ],
      [
        "Observer puis démontrer",
        "Une salle est aménagée en deux blocs de sièges. Dans chaque bloc, toutes les places vont par paires. Est-il possible que le total soit impair ? Avec 4 et 8 places on en compte 12. Avec 6 et 10 on en compte 16. Ces essais suggèrent une conjecture. Pour en faire un théorème, il faut expliquer ce qui garantit le résultat, y compris pour des tailles que personne n’a essayées.\n\nNommons k le nombre de paires du premier bloc et m celui du second. Écrire 2k + 2k imposerait deux blocs de même taille et laisserait de côté le cas 4 + 8. Les lettres k et m permettent toutes les tailles, y compris deux tailles égales.\n\nLe total vaut 2k + 2m. En distribuant le facteur 2 à l’envers, on trouve 2(k + m). Pourquoi ajouter que k + m est entier ? Parce que 7 aussi s’écrit 2 × 3,5. Seule la nature entière du facteur permet de conclure à la parité. La preuve vaut même pour des entiers négatifs, bien que l’image des sièges ne les représente pas.\n\nEssaie maintenant une différence de deux impairs. On obtient (2k + 1) − (2m + 1) = 2k + 1 − 2m − 1 = 2(k − m). Les unités se compensent. Pour une somme, surveille plutôt ce que deviennent les deux unités quand elles se rencontrent. Dans les deux opérations, termine en indiquant l’entier qui multiplie 2."
      ],
      [
        "Contrôler la portée",
        "Les paramètres k et m peuvent être négatifs, nuls ou positifs. Le raisonnement a donc la portée annoncée, même pour les entiers pairs négatifs. Pour obtenir un résultat sur une autre famille, il faut reprendre ses hypothèses. Si le premier entier est pair et le second impair, la somme s’écrit 2k + (2m + 1) = 2(k + m) + 1. Cette fois, la définition obtenue est celle d’un impair.\n\nEn relisant une preuve, souligne la première ligne où les objets sont choisis et la dernière où la conclusion se rattache à une définition ou à un théorème. Entre les deux, vérifie que chaque opération est autorisée dans le domaine. En géométrie, ce même contrôle oblige à expliquer pourquoi un point que l’on voit sur le dessin existe dans la construction."
      ]
    ],
    "prompt": "Démontre que la somme de deux entiers impairs est paire. Explique pourquoi les exemples 3 + 5 et 7 + 9 ne suffisent pas.",
    "solution": "Deux entiers impairs quelconques s’écrivent 2k + 1 et 2m + 1 avec k et m entiers. Leur somme vaut 2(k + m + 1). Comme k + m + 1 est entier, la somme est paire. Les deux exemples n’examinent que deux couples parmi tous les couples possibles.",
    "criterion": "J’ai pris deux entiers impairs quelconques et ramené la conclusion à la définition de la parité.",
    "transfer": "La somme d’un entier pair et d’un entier impair peut-elle être paire ? Justifie.",
    "transferSolution": "Avec 2k et 2m + 1, la somme est 2(k + m) + 1, donc toujours impaire.",
    "recall": [
      "Comment passe-t-on d’une conjecture à un théorème ?",
      "Une démonstration qui déduit l’énoncé des hypothèses et des résultats admis ou prouvés."
    ],
    "recallIdentity": {
      "id": "conjecture-theoreme",
      "legacyPrompts": [
        "Quel travail transforme une conjecture en théorème ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "Démontrez que la somme de deux entiers impairs est paire.",
        "answer": "1. Prendre deux entiers impairs quelconques a = 2k + 1 et b = 2m + 1, avec k et m entiers.\n2. Additionner : a + b = 2k + 1 + 2m + 1 = 2k + 2m + 2.\n3. Factoriser : a + b = 2(k + m + 1).\n4. k + m + 1 est entier, donc la somme est paire par définition. Des exemples numériques seuls ne prouvent pas le résultat pour tous les entiers.",
        "notionIds": [
          "Démonstration et parité"
        ],
        "difficulty": "application",
        "remediation": "Relire Observer puis démontrer ; Exo7, Logique et raisonnements.",
        "id": "somme-deux-impairs",
        "legacyPrompts": [
          "Démontrez que la somme de deux entiers impairs est paire."
        ]
      }
    ]
  },
  {
    "id": "fondements-2",
    "title": "Nombres, opérations et structures numériques",
    "revision": 3,
    "source": "reels",
    "prerequisite": "Rappel facultatif : Savoir comparer et simplifier des fractions.",
    "objective": "Classer des nombres dans ℕ, ℤ, ℚ et ℝ, puis vérifier si une opération conserve un ensemble.",
    "sections": [
      [
        "Irrationalité et approximation",
        "La diagonale d’un carré de côté 1 a pour longueur √2, puisque son carré vaut 1² + 1². On peut approcher cette longueur par 1,41 ou 1,414. Une question reste ouverte : existe-t-il deux entiers a et b, avec b non nul, tels que la longueur soit exactement a/b ? Un nombre qui possède cette écriture est rationnel. Pour tester √2, il faut un argument qui porte sur toutes les fractions possibles.\n\nSupposons √2 = a/b, avec b > 0 et la fraction simplifiée. Simplifiée signifie que a et b n’ont aucun diviseur commun supérieur à 1. En élevant au carré et en multipliant par b², on obtient a² = 2b². Le carré de a est pair. Si a était impair, il s’écrirait 2k + 1 et son carré vaudrait 4k²+4k+1, un entier impair car 4k² + 4k est pair. Donc a est pair. Posons a = 2m. On obtient 4m² = 2b² et donc b²=2m². Le même test montre que b est pair. La divisibilité commune par 2 contredit le choix d’une fraction simplifiée.\n\nLa racine √2 existe comme longueur réelle et aucune fraction d’entiers ne lui est égale. L’écriture décimale approchée reste utile pour mesurer. Par exemple, 1,41² = 1,9881 et 1,42² = 2,0164 : puisque ces nombres sont positifs, on en déduit 1,41 < √2 < 1,42 sans confondre l’encadrement et la valeur exacte. Pour un réglage plus fin, 1,414² = 1,999396 reste inférieur à 2."
      ],
      [
        "Des ensembles emboîtés",
        "Nous prenons ici ℕ = {0, 1, 2, …}. L’ensemble ℤ réunit tous les entiers, en ajoutant les négatifs. L’ensemble ℚ contient tous les quotients a/b d’entiers avec b non nul. L’ensemble ℝ contient les rationnels et les irrationnels, dont √2. En notant ⊂ l’inclusion stricte, on écrit ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ : chaque ensemble est inclus dans le suivant, qui possède au moins un élément de plus. Pour le vérifier, prends −1, puis 1/2, puis √2.\n\nPour classer un nombre, simplifie son écriture avant de choisir le plus petit ensemble. Par exemple 16/4 = 4 relève de ℕ et appartient aussi aux trois ensembles plus grands. Le décimal 0,15 vaut 15/100 = 3/20, un rationnel non entier. Une notation avec une racine peut elle aussi désigner un entier, comme √9 = 3.\n\nPour comprendre ce que coûte un arrondi, compare 0,333 et 1/3. Multiplier le premier par 3 donne 0,999. Multiplier le second par 3 donne 1. Les deux écritures désignent donc deux rationnels distincts. Pour déterminer l’ensemble le plus petit, commence par la valeur exacte. Ainsi −18/6 = −3 appartient à ℤ et échoue au test de ℕ. À l’inverse, 0,375 = 375/1 000 = 3/8 reste non entier.\n\nReviens à la preuve sur √2. Un élève s’arrête dès qu’il trouve que le numérateur est pair. Essaie sa conclusion sur 4/7. La fraction est irréductible malgré son numérateur pair. L’étape décisive consiste à remplacer a par 2m dans l’égalité des carrés pour obtenir une information sur b. C’est la présence du même diviseur supérieur à 1 des deux côtés de la barre de fraction qui rend le choix initial impossible."
      ],
      [
        "Stabilité d’une opération",
        "Un ensemble est stable par une opération lorsque chaque couple autorisé donne un résultat dans cet ensemble. Une opération interne exige en plus qu’elle soit définie pour tous les couples du domaine retenu. L’addition dans ℕ est interne. La soustraction peut faire sortir de ℕ : 2 et 5 sont naturels, mais 2 − 5 = −3 ne l’est pas.\n\nExamine maintenant la division dans ℚ avec un diviseur non nul. Si a/b et c/d sont rationnels et c ≠ 0, alors (a/b) ÷ (c/d) = ad/(bc). Le dénominateur bc est non nul et le résultat est un quotient d’entiers. Cela établit la stabilité pour les couples autorisés. La même méthode échoue dans ℤ : il suffit de 1 ÷ 2 pour réfuter la stabilité, avec un diviseur bien autorisé. La condition de non-nullité est indispensable : 1 ÷ 0 n’est défini dans aucun des ensembles étudiés. En effet, multiplier par zéro donne toujours zéro et ne peut pas redonner 1."
      ],
      [
        "Propriétés de calcul",
        "La commutativité permet de permuter les termes d’une somme ou les facteurs d’un produit. L’associativité permet de déplacer les parenthèses sans changer leur ordre. La soustraction ne possède pas ces propriétés : (8 − 3) − 2 = 3, tandis que 8 − (3 − 2) = 7.\n\nLa distributivité permet de développer a(b + c) en ab + ac, ou de factoriser en sens inverse. Dans la preuve de parité du chapitre précédent, elle permettait de reconnaître 2k + 2m comme le double d’un entier. Quand tu choisis une opération pour une preuve, vérifie les trois points dans l’ordre : les entrées sont dans le domaine, l’écriture est définie et le résultat possède la forme requise."
      ]
    ],
    "prompt": "Donne le plus petit ensemble parmi ℕ, ℤ, ℚ et ℝ contenant chacun de ces nombres. −15/3, 0, √9 et 0,125. Explique ensuite pourquoi ℤ n’est pas stable par division de deux entiers dont le diviseur est non nul.",
    "solution": "−15/3 = −5 relève de ℤ. 0 et √9 = 3 relèvent de ℕ. 0,125 = 1/8 relève de ℚ. Enfin, 1 et 2 appartiennent à ℤ et 1/2 n’y appartient pas.",
    "criterion": "J’ai simplifié chaque écriture et donné un contre-exemple avec un diviseur autorisé.",
    "transfer": "Une brochure prétend que √3 est rationnel : « Si √3=a/b en fraction simplifiée, alors 3 divise a, ce qui contredit l’hypothèse. » On admet ici : si 3 divise le carré d’un entier, alors 3 divise cet entier. Quelle étape manque ? Rétablis le raisonnement.",
    "transferSolution": "La divisibilité de a seule n’est pas contradictoire : 3/2 est déjà simplifiée. De a²=3b², le lemme donne a=3m. En remplaçant, 9m²=3b², donc b²=3m². Le lemme donne que 3 divise aussi b. Ce facteur commun contredit la forme simplifiée : √3 est irrationnel.",
    "recall": [
      "Que veut dire qu’un ensemble est stable par multiplication ?",
      "Le produit de deux éléments de l’ensemble appartient encore à cet ensemble."
    ],
    "recallIdentity": {
      "id": "stabilite-produit",
      "legacyPrompts": [
        "Que signifie « stable par multiplication » ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "Prouvez que la somme de deux rationnels est rationnelle.",
        "answer": "1. Écrire x=a/b et y=c/d avec a,b,c,d entiers et b,d non nuls.\n2. Mettre au même dénominateur : x+y=(ad+bc)/(bd).\n3. ad+bc et bd sont entiers et bd est non nul.\n4. Par définition, x+y est rationnel.",
        "notionIds": [
          "Stabilité de ℚ"
        ],
        "difficulty": "application",
        "remediation": "Stabilité d’une opération",
        "id": "somme-rationnels",
        "legacyPrompts": [
          "Prouvez que la somme de deux rationnels est rationnelle."
        ]
      }
    ]
  },
  {
    "id": "fondements-3",
    "title": "Ensembles, relations et applications",
    "revision": 3,
    "source": "ensembles",
    "prerequisite": "Rappel facultatif : Reconnaître une égalité et savoir lire une paire ordonnée.",
    "objective": "Calculer une union et une intersection, puis déterminer si une relation est une application.",
    "sections": [
      [
        "Composition et inverse",
        "Un club remet un numéro à chaque inscrit, puis utilise ce numéro pour retrouver son groupe. On peut décrire les deux correspondances séparément. Si f va de l’ensemble des inscrits vers les numéros et g des numéros vers les groupes, la composition g ∘ f applique f d’abord, puis g. La formule (g ∘ f)(x) = g(f(x)) permet de suivre le même inscrit jusqu’au groupe. Elle suppose que chaque numéro produit par f appartient au domaine sur lequel g est définie.\n\nPour lire la correspondance en sens inverse, la situation change. Plusieurs inscrits peuvent avoir le même groupe. Connaître ce groupe ne détermine alors pas un inscrit unique. Ce petit exemple pose les questions que l’on va formaliser : quel est le domaine, qu’atteint-on et à quelles conditions peut-on revenir du résultat au point de départ ?"
      ],
      [
        "Appartenance et inclusion",
        "Un ensemble rassemble des éléments selon un critère. On écrit x ∈ A si x est un élément de A. On écrit A ⊆ B si tout élément de A appartient à B. Pour A = {1, 2}, 1 ∈ A et {1} ⊆ A. L’objet 1 et l’ensemble {1} jouent des rôles différents dans ces écritures.\n\nSi B = {2, 4}, l’intersection A ∩ B comprend les éléments communs, donc {2}. L’union A ∪ B contient les éléments de l’un ou l’autre, donc {1, 2, 4}, sans répéter 2. La différence A ∖ B conserve les éléments de A absents de B, donc {1}. On obtient B ∖ A = {4} en inversant les ensembles. Ces opérations répondent à des questions distinctes, même lorsque les listes d’éléments se ressemblent."
      ],
      [
        "Des couples aux applications",
        "Une relation de A vers B peut être décrite par des couples (a, b), où a est dans A et b dans B. Une application exige que chaque a de A soit associé à exactement un b dans B. Avec A = {a, b, c}, les couples (a, 1) et (b, 2) ne suffisent pas : c n’a pas d’image. Ajouter (c, 2) répare cette difficulté. Ajouter ensuite (a, 2) ferait échouer l’unicité pour a.\n\nLe nombre de flèches qui partent de chaque élément contrôle ainsi l’existence et l’unicité de son image. Une fois l’application définie, on examine les flèches qui arrivent dans B pour répondre à une autre question. Le tableau du chapitre effectue ces deux lectures sur le même exemple. Donner une image à c répare un élément manquant, pas une collision entre a et b si leurs images sont déjà égales."
      ],
      [
        "Comparer les images",
        "L’application est injective quand deux éléments distincts du départ ont des images distinctes. Elle est surjective quand chaque élément de l’ensemble d’arrivée est atteint. Si f(a) = 1, f(b) = 1 et f(c) = 2 dans B = {1, 2, 3}, la collision en 1 exclut l’injectivité, et l’absence de 3 exclut la surjectivité. L’ensemble des valeurs atteintes, appelé image, est {1, 2}. En prenant ce seul ensemble pour arrivée, la surjectivité est établie, mais la collision demeure.\n\nUne application à la fois injective et surjective est bijective. Toute valeur de l’arrivée possède alors exactement un antécédent. L’application inverse renvoie chaque valeur vers cet antécédent. Vérifie les deux conditions sur la correspondance du club : connaître un groupe commun à plusieurs inscrits ne permet pas de désigner exactement l’un d’eux.\n\nPeut-on réparer l’application sans changer B ? Compte les flèches reçues par 1, 2 et 3. Le bilan est (2, 1, 0). Déplacer la flèche de c vers 3 donnerait (2, 0, 1). On a seulement déplacé le manque. Il faut prendre une flèche là où il y en a deux. En envoyant b sur 3, on obtient (1, 1, 1). En déplaçant a à sa place, on aurait aussi réussi. Le corrigé d’une telle question peut donc présenter une solution parmi plusieurs.\n\nChange maintenant l’arrivée en ajoutant 4. Même en réorganisant toutes les flèches, trois éléments de départ ne peuvent atteindre quatre valeurs. Ce qui paraissait être un problème de placement devient un problème de taille. Préciser l’ensemble d’arrivée fait partie de la définition de l’application."
      ]
    ],
    "prompt": "Soient A = {1, 2, 3} et B = {2, 3, 4}. Donne A ∩ B et A ∪ B. Les couples (1, 2), (2, 2), (3, 4) définissent-ils une application A → B ? Est-elle injective ou surjective ?",
    "solution": "A ∩ B = {2, 3} et A ∪ B = {1, 2, 3, 4}. Chaque élément de A a une image unique dans B. L’application n’est pas injective puisque 1 et 2 ont la même image. Elle n’est pas surjective puisque 3 dans B n’a pas d’antécédent.",
    "criterion": "J’ai contrôlé chaque élément de départ, puis identifié une collision et un élément d’arrivée non atteint.",
    "transfer": "Soit l’application de {1,2,3} vers {2,3,4} donnée par 1↦2, 2↦2 et 3↦4. Change l’image d’un seul élément pour la rendre bijective.",
    "transferSolution": "Remplace (2, 2) par (2, 3). Les trois images sont alors distinctes et couvrent B.",
    "recall": [
      "À quelles conditions une relation définit-elle une application ?",
      "Chaque élément de départ a une image, et cette image est unique."
    ],
    "recallIdentity": {
      "id": "relation-application",
      "legacyPrompts": [
        "Quelles conditions distinguent une relation et une application ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "L’application de {1,2,3} vers {2,3,4} donnée par 1↦2, 2↦2, 3↦4 est-elle bijective ?",
        "answer": "1. Chaque élément de départ possède exactement une image : c’est une application.\n2. Les éléments 1 et 2 ont la même image 2 : elle n’est pas injective.\n3. L’élément 3 de l’arrivée n’a aucun antécédent : elle n’est pas surjective.\n4. Elle n’est donc pas bijective. Remplacer 2↦2 par 2↦3 rend les trois images distinctes et couvre l’arrivée.",
        "notionIds": [
          "Injectivité et surjectivité"
        ],
        "difficulty": "application",
        "remediation": "Comparer les images",
        "id": "bijection-table",
        "legacyPrompts": [
          "L’application de {1,2,3} vers {2,3,4} donnée par 1↦2, 2↦2, 3↦4 est-elle bijective ?"
        ]
      }
    ]
  },
  {
    "id": "fondements-4",
    "title": "Logique et quantificateurs",
    "revision": 3,
    "source": "logique",
    "prerequisite": "Rappel facultatif : Savoir lire les symboles ∈ et ⊆.",
    "objective": "Nier une proposition quantifiée et distinguer implication, réciproque et contraposée.",
    "sections": [
      [
        "Conditions nécessaires et suffisantes",
        "Un étudiant soutient que « si un entier est multiple de 10, il est multiple de 5 ». Il connaît ensuite un multiple de 5. Peut-il remonter à la première propriété ? Prenons 15 : 15 = 5 × 3, mais 15 n’est pas un multiple de 10. Un seul exemple suffit ici parce que le raisonnement proposé promettait de fonctionner pour tous les entiers.\n\nÉcrire P ⇒ Q signifie que dans les cas où P est vraie, Q doit être vraie. On dit que P est suffisante pour Q et Q nécessaire pour P. Ainsi être multiple de 10 suffit pour être multiple de 5, puisque 10k = 5(2k). Être multiple de 5 reste nécessaire pour être multiple de 10. Le nombre 15 montre pourquoi permuter P et Q change l’affirmation."
      ],
      [
        "Quantifier",
        "Le symbole ∀ se lit « pour tout ». Il exige qu’une propriété vaille pour chaque élément du domaine indiqué. Le symbole ∃ se lit « il existe ». Il demande au moins un témoin. Sur les entiers naturels, « pour tout n, il existe un m tel que m > n » est vrai : après avoir reçu n, prends m = n + 1.\n\nChange l’ordre et demande « il existe un m tel que, pour tout n, m > n ». Il faudrait choisir m avant d’examiner n. On peut alors prendre n = m et constater l’échec. La même inégalité donne deux propositions différentes parce que l’ordre détermine le moment où le témoin est choisi."
      ],
      [
        "Nier sans changer le domaine",
        "Pour nier « tous les éléments de A sont strictement positifs », cherche un élément de A qui échappe à la règle. La négation est « il existe un élément de A inférieur ou égal à zéro ». Zéro compte comme témoin. Dire que tous les éléments sont négatifs demanderait bien davantage et écarterait zéro sans raison.\n\nLa négation d’une existence doit écarter tous les témoins. Par exemple « il existe un a dans A tel que a² = 4 » se nie en « pour tout a dans A, a² ≠ 4 ». En prenant A = {1, 2, 3}, le témoin 2 rend l’existence vraie et la négation fausse. Note les domaines avant de déplacer la négation. Pour « tout a dans A admet un b dans B plus grand », la contestation demande un a dans A pour lequel tous les b dans B sont inférieurs ou égaux à a. Dans un exemple de tutorat, pour réfuter « chaque élève a au moins un mentor accessible », il faudrait trouver un élève sans aucun mentor accessible, parmi les élèves concernés.\n\nÉcris deux colonnes de scores, A = {2, 5} et B = {3, 5}. Est-ce que chaque score de A est battu par au moins un score de B ? La ligne 2 a deux témoins possibles. Pour la ligne 5, aucun score de B ne convient, car une égalité ne suffit pas. Une seule ligne sans témoin rend la phrase entière fausse.\n\nAjoute 6 à B. La négation s’écrit toujours de la même façon, « il existe un score de A qui est supérieur ou égal à tous ceux de B ». Cette fois elle est fausse. Bien écrire une négation et établir qu’elle est vraie sont deux tâches séparées. Sur un domaine infini, remplace le balayage du tableau par une règle qui construit le témoin demandé à partir de la valeur reçue."
      ],
      [
        "Relier deux propositions",
        "En logique classique, une implication P ⇒ Q n’échoue que si P est vraie et Q fausse. Sa réciproque Q ⇒ P peut échouer dans un autre cas. Sa contraposée ¬Q ⇒ ¬P échoue exactement quand Q est fausse et P vraie, c’est-à-dire sur la même ligne que l’implication. Le symbole ¬ indique la négation.\n\nOn retrouve ainsi que, si un entier n’est pas multiple de 5, il ne peut pas être multiple de 10. Cette conclusion est la contraposée de la règle de départ. Le tableau du chapitre explique leur équivalence par les valeurs de vérité. La démarche suivante consiste à utiliser cette équivalence pour choisir le point de départ d’une preuve."
      ]
    ],
    "prompt": "Nie la phrase « Pour tout entier n, il existe un entier m tel que m > n ». Écris ensuite la réciproque de « si n est divisible par 6, alors n est divisible par 3 » et teste-la.",
    "solution": "La négation est « il existe un entier n tel que, pour tout entier m, m ≤ n ». La réciproque affirme que tout multiple de 3 est multiple de 6, ce que contredit n = 9.",
    "criterion": "J’ai inversé les deux quantificateurs dans le même ordre, nié correctement l’inégalité et testé la réciproque.",
    "transfer": "Écris la contraposée de l’implication sur la divisibilité et explique pourquoi elle est vraie.",
    "transferSolution": "Si n n’est pas divisible par 3, alors il n’est pas divisible par 6. En effet, tout n = 6k s’écrit aussi n = 3(2k).",
    "recall": [
      "Comment nier « ∀x ∈ A, ∃y ∈ B, P(x,y) » ?",
      "∃x ∈ A, ∀y ∈ B, ¬P(x,y)."
    ],
    "recallIdentity": {
      "id": "nier-quantificateurs",
      "legacyPrompts": [
        "Comment nier « ∀x ∈ A, ∃y ∈ B, P(x,y) » ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "Niez : pour tout entier n, il existe un entier m tel que m>n.",
        "answer": "1. Conserver les domaines et l’ordre des variables.\n2. Remplacer le premier quantificateur universel par un existentiel.\n3. Remplacer le second existentiel par un universel.\n4. Nier m>n : m≤n.\nConclusion : il existe un entier n tel que pour tout entier m, m≤n. Cette négation est fausse : m=n+1 la contredit pour chaque n.",
        "notionIds": [
          "Négation des quantificateurs"
        ],
        "difficulty": "application",
        "remediation": "Nier sans changer le domaine",
        "id": "nier-proposition-entiere",
        "legacyPrompts": [
          "Niez : pour tout entier n, il existe un entier m tel que m>n."
        ]
      }
    ]
  },
  {
    "id": "fondements-5",
    "title": "Démonstrations et contre-exemples",
    "revision": 3,
    "source": "logique",
    "prerequisite": "Rappel facultatif : Manier l’implication et sa contraposée.",
    "objective": "Choisir entre une preuve directe, une contraposée, un raisonnement par l’absurde et un contre-exemple.",
    "sections": [
      [
        "Démontrer une inégalité",
        "On veut prouver que, pour deux réels a et b, la quantité a² + b² est au moins égale à 2ab. Quelques essais indiquent que cela fonctionne même lorsque l’un des nombres est négatif. Pour expliquer pourquoi, cherchons la différence entre les deux membres. En développant (a − b)², on obtient a² − 2ab + b². Or le carré d’un réel est positif ou nul. Donc a² + b² − 2ab ≥ 0, et ajouter 2ab aux deux membres donne l’inégalité.\n\nLa condition d’égalité apparaît au même endroit. Elle demande un carré nul, donc a − b = 0, soit a = b. Le choix de la différence transforme une comparaison en une propriété déjà connue, avec un cas d’égalité que les essais auraient pu laisser caché."
      ],
      [
        "Preuve directe",
        "Dans une preuve directe de P ⇒ Q, on suppose P et on enchaîne des étapes jusqu’à Q. Pour montrer que tout entier divisible par 4 est pair, soit n = 4k, avec k entier. Le produit 2k est entier, donc n = 2(2k) satisfait la définition de pair. La conclusion est lue dans l’écriture finale.\n\nContrôle d’abord le premier choix de la preuve. Si tu commences en écrivant directement n = 2m « puisque n est pair », tu as admis le résultat recherché. Si tu commences par n = 4k, tu traduis la seule divisibilité qui a été donnée. Dans une preuve, le sens du raisonnement compte autant que le calcul."
      ],
      [
        "Contraposée et absurde",
        "La contraposée de P ⇒ Q est ¬Q ⇒ ¬P. On l’utilise quand la négation de la conclusion donne une écriture commode. Pour « si n² est impair, alors n est impair », suppose n pair. Il existe un entier k avec n = 2k. Alors n² = 4k² = 2(2k²), donc n² est pair. Cette preuve établit la contraposée et donc l’énoncé initial.\n\nPar l’absurde, supposons que n² soit impair et n pair. L’écriture précédente donne n² pair. Un entier ne peut pas être à la fois pair et impair. La situation supposée est donc impossible. Le calcul est commun aux deux preuves. Les hypothèses au départ diffèrent : la seconde maintient n² impair pour obtenir explicitement la contradiction. Tout entier relève bien de l’un de ces cas, pair ou impair : dans la division par 2, le reste vaut 0 ou 1.\n\nUne difficulté surgit si la conclusion contient « et ». Pour nier « les deux lampes sont allumées », une seule lampe éteinte suffit. Les deux peuvent aussi être éteintes. De même, si la conclusion exige que a et b soient tous deux impairs, sa négation couvre le cas où a est pair ou b est pair. Il faudra traiter les deux possibilités ou expliquer pourquoi le calcul est symétrique.\n\nAttention au sens de l’implication sur les carrés. Pour déduire que n est pair de la parité de n², il faut encore prouver que si n est impair, son carré est impair. Développons (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. La contraposée autorise maintenant la déduction. Une fois n écrit 2k, son carré vaut 4k². Tu sais donc davantage que sa seule parité."
      ],
      [
        "Réfuter un énoncé universel",
        "Pour réfuter « tout entier positif impair est premier », on cherche un entier à la fois positif, impair et composé, c’est-à-dire égal à un produit de deux entiers strictement supérieurs à 1. Le nombre 9 convient, puisque 9 = 2 × 4 + 1 et 9 = 3 × 3. Le nombre 2 ne conviendrait pas : il est hors du domaine des entiers impairs. Le nombre 7 appartient au domaine, mais satisfait la conclusion.\n\nQuand tu relis un argument, contrôle le domaine, l’hypothèse et la conclusion. Une preuve directe part de l’hypothèse, une contraposée part de la conclusion niée, et un contre-exemple garde l’hypothèse vraie tout en faisant échouer la conclusion. Choisis ensuite la méthode qui donne une première étape exploitable."
      ]
    ],
    "prompt": "Prouve par contraposée que si le produit ab de deux entiers est impair, alors a et b sont impairs. Donne ensuite un contre-exemple à « si ab est pair, alors a et b sont pairs ». ",
    "solution": "Si a ou b est pair, le produit est pair, car un facteur s’écrit 2k et ab est donc un multiple de 2. Cela prouve la première implication par contraposée. Avec a = 2 et b = 3, ab est pair et b est impair, ce qui réfute le second énoncé.",
    "criterion": "J’ai bien nié « a et b sont impairs » et vérifié les hypothèses de mon contre-exemple.",
    "transfer": "En utilisant le résultat sur n², montre par l’absurde qu’il n’existe pas d’entiers n et k tels que n² = 4k + 2.",
    "transferSolution": "Cette égalité rend n² pair, donc n pair. Alors n = 2m et n² = 4m². L’égalité imposerait 4(m² − k) = 2, ce qui est impossible dans ℤ.",
    "recall": [
      "Que doit vérifier un contre-exemple à « pour tout x, P(x) ⇒ Q(x) » ?",
      "Il doit appartenir au domaine, vérifier P et rendre Q fausse."
    ],
    "recallIdentity": {
      "id": "choisir-contre-exemple",
      "legacyPrompts": [
        "Que doit vérifier un contre-exemple à « pour tout x, P(x) ⇒ Q(x) » ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "Prouvez par contraposée que si ab est impair, a et b sont impairs.",
        "answer": "1. Nier la conclusion : a ou b est pair.\n2. Si a=2k, alors ab=2(kb), pair puisque kb est entier.\n3. Si b=2k, alors ab=2(ak), également pair.\n4. La contraposée est établie : si un facteur est pair, le produit est pair. L’implication initiale est donc vraie.",
        "notionIds": [
          "Contraposée"
        ],
        "difficulty": "application",
        "remediation": "Contraposée et absurde",
        "id": "prouver-par-contraposee",
        "legacyPrompts": [
          "Prouvez par contraposée que si ab est impair, a et b sont impairs."
        ]
      }
    ]
  },
  {
    "id": "fondements-6",
    "title": "Récurrence, conjectures et résolution de problèmes",
    "revision": 3,
    "source": "logique",
    "prerequisite": "Rappel facultatif : Comprendre les implications et calculer avec des expressions littérales.",
    "objective": "Établir une conjecture par récurrence et expliquer le rôle du premier rang.",
    "sections": [
      [
        "Invariant et algorithme",
        "Un algorithme additionne les entiers en les parcourant dans l’ordre. Le total après le rang n doit être la somme des termes effectivement lus. Une relation que l’on montre vraie au départ puis conservée à chaque étape s’appelle un invariant. Son intérêt est de donner une raison valable à chaque rang, même si on ne peut pas essayer toutes les entrées.\n\nOn va suivre la somme Sₙ = 1 + 2 + ⋯ + n pour n entier au moins égal à 1. Entre les rangs n et n + 1, le total reçoit exactement un nouveau terme, n + 1. Cette petite règle donne le passage sur lequel reposera la démonstration par récurrence."
      ],
      [
        "Explorer un motif",
        "Les premières sommes valent S₁ = 1, S₂ = 3, S₃ = 6 et S₄ = 10. Ces nombres comptent les points d’un triangle rempli par rangées de longueurs 1, 2, …, n. Deux triangles de ce type peuvent former un rectangle de n rangées et n + 1 colonnes. Son nombre de points est n(n + 1), d’où la conjecture Sₙ = n(n + 1)/2.\n\nLes quatre premiers calculs permettent de contrôler la conjecture. Pour n = 4, la formule donne 4 × 5 ÷ 2 = 10. Ils ne couvrent que quatre rangs. La preuve doit expliquer comment obtenir la formule au rang suivant à partir de la formule au rang précédent."
      ],
      [
        "Initialiser et transmettre",
        "Écrivons P(n) pour « Sₙ = n(n + 1)/2 ». Initialiser signifie vérifier le premier rang annoncé. Pour n = 1, la somme vaut 1 et la formule donne 1 × 2 ÷ 2 = 1. Pour l’hérédité, fixe un entier n quelconque avec n ≥ 1 et suppose P(n). En utilisant la relation entre les sommes, on obtient Sₙ₊₁ = Sₙ + (n + 1) = n(n + 1)/2 + (n + 1).\n\nMets les deux termes au même dénominateur puis factorise : n(n + 1)/2 + 2(n + 1)/2 = (n + 1)(n + 2)/2. C’est la formule attendue quand on remplace n par n + 1. L’hypothèse s’utilise au rang n. La ligne de calcul démontre la propriété au rang suivant. L’initialisation et cette implication pour tout n ≥ 1 établissent la formule sur le domaine annoncé. Le calcul clé se lit aussi comme une seule ligne : n(n + 1)/2 + 2(n + 1)/2 = (n + 1)(n + 2)/2."
      ],
      [
        "Repérer une chaîne sans départ",
        "Considère l’énoncé P(n) : n ≥ 10. Si P(n) est vraie, alors P(n + 1) est vraie. L’hérédité est donc acquise pour les entiers à partir de 1. Pourtant P(1) est fausse. La chaîne de vérifications ne démarre qu’au rang 10 si on vérifie P(10). Ce raisonnement illustre le rôle indépendant de l’initialisation.\n\nPour rédiger une récurrence, indique d’abord le premier rang et la formule exacte. Vérifie ensuite ce rang. Dans l’hérédité, n’est autorisée que la formule déjà supposée au rang n. Isole le dernier terme ou le changement d’état, puis montre que l’expression obtenue est celle du rang suivant. Dans une somme, repère le nouveau terme. Pour une puissance, cherche le facteur qui permet de passer au rang suivant.\n\nUn passage au rang suivant peut aussi conserver une inégalité. Montrons que 2ⁿ ≥ n + 1 pour tout entier n ≥ 0. À zéro, 2⁰ = 1 et 0 + 1 = 1. Fixons n ≥ 0 et supposons 2ⁿ ≥ n + 1. Avant tout calcul, écris la cible du rang suivant, 2ⁿ⁺¹ ≥ n + 2.\n\nMultiplier l’hypothèse par 2 conserve l’ordre car 2 est positif. On obtient 2ⁿ⁺¹ ≥ 2n + 2. Il manque un lien avec la cible. La différence (2n + 2) − (n + 2) vaut n, donc elle est positive ou nulle. Ainsi 2ⁿ⁺¹ ≥ 2n + 2 ≥ n + 2. L’initialisation et cette transmission prouvent la propriété pour tout entier n ≥ 0.\n\nRefais le passage en couvrant la dernière ligne. Quelle expression vient de l’hypothèse ? Laquelle vient de l’objectif ? Les séparer évite de supposer ce qu’il reste à prouver."
      ]
    ],
    "prompt": "Démontre par récurrence que 2 + 4 + ⋯ + 2n = n(n + 1) pour tout entier n ≥ 1.",
    "solution": "Pour n = 1, 2 = 1 × 2. Supposons l’égalité vraie au rang n. En ajoutant 2(n + 1), on obtient n(n + 1) + 2(n + 1) = (n + 1)(n + 2). C’est exactement l’égalité au rang n + 1. On conclut par récurrence.",
    "criterion": "J’ai donné le premier rang, annoncé l’hypothèse au rang n et obtenu exactement la formule au rang n + 1.",
    "transfer": "Démontre que 3ⁿ ≥ 1 + 2n pour tout entier n ≥ 0.",
    "transferSolution": "Pour n = 0, les deux membres valent 1. Si 3ⁿ ≥ 1 + 2n, alors 3ⁿ⁺¹ ≥ 3 + 6n ≥ 3 + 2n = 1 + 2(n + 1), car n ≥ 0.",
    "recall": [
      "Quelles sont les deux vérifications d’une récurrence simple ?",
      "Prouver le premier rang, puis établir P(n) ⇒ P(n + 1) pour un n arbitraire à partir de ce rang."
    ],
    "recallIdentity": {
      "id": "etapes-recurrence",
      "legacyPrompts": [
        "Quelles sont les deux vérifications d’une récurrence simple ?"
      ]
    },
    "revisionQuestions": [
      {
        "kind": "recall",
        "prompt": "Démontrez par récurrence que la somme des n premiers entiers impairs positifs vaut n² pour n≥1.",
        "answer": "1. Initialisation : pour n=1, U₁=1=1².\n2. Hypothèse : pour un entier n≥1 arbitraire, Uₙ=n².\n3. Ajouter le prochain impair, 2n+1 : Uₙ₊₁=n²+2n+1=(n+1)².\n4. L’hérédité est démontrée. Par récurrence, la formule vaut pour tout entier n≥1.",
        "notionIds": [
          "Récurrence"
        ],
        "difficulty": "application",
        "remediation": "Reprendre l’initialisation et l’hérédité du cours",
        "id": "somme-impairs-recurrence",
        "legacyPrompts": [
          "Démontrez par récurrence que la somme des n premiers entiers impairs positifs vaut n² pour n≥1."
        ]
      }
    ]
  },
  // END GENERATED MATH PILOT
];

const mathDiagnosticItems = [
  ['Fractions', 'Combien vaut 1/2 + 1/3 ?', ['2/5', '5/6', '1/6'], 1, 'Pour additionner, exprime les deux fractions en sixièmes. 3/6 + 2/6 = 5/6.', 'Calcule 1/4 + 1/6.', '5/12'],
  ['Puissances', 'Combien vaut 2³ × 2² ?', ['32', '64', '16'], 0, 'Même base et produit de puissances. On additionne les exposants, donc 2⁵ = 32.', 'Calcule 3² × 3³.', '243'],
  ['Racines', 'Combien vaut √49 ?', ['−7', '−7 ou 7', '7'], 2, 'La racine carrée donne le nombre positif ou nul dont le carré vaut 49. L’équation x² = 49 admet deux solutions.', 'Calcule √81.', '9'],
  ['Pourcentages', 'Combien vaut 15 % de 80 ?', ['12', '15', '68'], 0, 'Multiplie la quantité par 15/100. 80 × 0,15 = 12.', 'Calcule 25 % de 60.', '15'],
  ['Calcul littéral', 'Quelle expression est égale à 3(x − 2) + x ?', ['3x − 6', '4x − 6', '4x − 2'], 1, 'Distribue 3 à chacun des deux termes, puis regroupe 3x et x.', 'Développe et réduis 2(x + 3) − x.', 'x + 6'],
  ['Équations', 'Résous 3x − 4 = 8.', ['12', '4/3', '4'], 2, 'Ajoute 4 aux deux membres, puis divise les deux membres par 3.', 'Résous 2x + 5 = 13.', '4'],
  ['Lecture graphique', 'Sur le graphique, quelle est l’ordonnée du point d’abscisse 2 ?', ['2', '3', '4'], 1, 'Repère 2 sur l’axe horizontal, rejoins le point A puis lis la hauteur 3 sur l’axe vertical.', 'Quelle est l’ordonnée de B, d’abscisse 1 ?', '1']
];

function mathFoundationSource(key) {
  const [title,url,language,scope,credit] = mathFoundationSources[key];
  return `<p>${readingBadge(url)}<a href="${url}" target="_blank" rel="noopener">${title}</a> · ${credit} · ${language} · accès libre, connexion requise · ${scope} · consulté le 28/11/2026.</p>`;
}

function showMathFoundationIndex(content) {
  const foundations=mathFoundationLessons.filter(({id})=>/^fondements-/.test(id));
  const done = foundations.filter(({id})=>S.done['math-'+id]).length;
  const lessons=foundations.map(({id,title,revision})=>{
    const review=S.reviews?.['math-'+id+'-rappel'];
    const reminder=review ? (reviewDue(review) ? ' · Rappel à faire' : ' · Rappel le '+e(reviewDate(review))) : '';
    const key='math-'+id;
    const updated=(S.lessonPaths?.[key]?.level!==undefined||S.done[key])&&(revision??1)>(S.lessonRevisions?.[key]??1);
    const status=pathBadge(key,S.done[key])+(updated?' <small class="lesson-updated">À réviser</small>':'');
    return `<li><button type="button" class="title-action" data-math-open="${id}">${curriculumBadge("math",id)}${title}${status}</button>${reminder}</li>`;
  }).join('');
  content.innerHTML = `<article class="card"><h3>Explorer les mathématiques</h3>
    <p>Choisis librement une notion. Aucun ordre de validation n’est imposé.</p>
    <details open><summary>Domaines disponibles</summary>
    <ul><li><button type="button" data-math-domain="fondements-1">Nature des mathématiques</button></li><li><button type="button" data-math-domain="fondements-2">Nombres et structures</button></li><li><button type="button" data-math-domain="fondements-3">Ensembles et applications</button></li><li><button type="button" data-math-domain="fondements-4">Logique</button> · <button type="button" data-math-domain="fondements-5">Démonstrations</button> · <button type="button" data-math-domain="fondements-6">Récurrence</button></li></ul></details>
    <p><button type="button" data-math-open="accueil">Voir les six cycles du programme</button></p>
    <details><summary>Quatre profondeurs, au choix</summary><dl><dt>Découverte</dt><dd>Introduction, objectifs et exemples.</dd><dt>Fondements</dt><dd>Cours, quiz et exercice rédigé.</dd><dt>Approfondissement</dt><dd>Transfert, séminaire et recherche facultative.</dd><dt>Spécialisation</dt><dd>Futurs modules autonomes, non encore disponibles.</dd></dl></details>
    <p>Apprendre à formuler un énoncé précis, à vérifier un raisonnement et à rédiger une preuve. Le diagnostic est facultatif. Toutes les leçons sont accessibles.</p>
    <button type="button" data-math-open="diagnostic">Faire le diagnostic</button>
    <p>${done} / ${foundations.length} leçons autoévaluées</p>
    <ol>${lessons}</ol>
    <p>Pour une séance, lis le cours, fais le quiz puis rédige l’exercice. Le parcours universitaire ajoute le transfert et le séminaire. Chaque leçon propose aussi une recherche facultative.</p></article>`;
  mountFoundationMock(content);
  content.querySelectorAll('[data-math-open],[data-math-domain]').forEach(button=>button.onclick=()=>showMath(button.dataset.mathOpen||button.dataset.mathDomain));
}

function showMathDiagnostic(content) {
  const key = 'math-diagnostic';
  const saved = (S.notes[key]||'').split(',');
  const graph = `<figure><svg viewBox="0 0 220 176" width="220" style="max-width:100%" role="img" aria-label="Repère gradué. A est à l’intersection de la verticale x égale 2 et de l’horizontale y égale 3. B est à l’intersection de x égale 1 et y égale 1.">
    <path d="M40 145H205 M40 155V13" stroke="currentColor" fill="none"/>
    <path d="M75 145V110H40 M110 145V40H40" stroke="currentColor" stroke-dasharray="4 4" fill="none"/>
    <circle cx="75" cy="110" r="4" fill="currentColor"/><circle cx="110" cy="40" r="4" fill="currentColor"/>
    <g font-size="14" fill="currentColor"><text x="70" y="166">1</text><text x="105" y="166">2</text><text x="26" y="114">1</text><text x="26" y="44">3</text><text x="118" y="36">A</text><text x="83" y="105">B</text><text x="198" y="136">x</text><text x="46" y="23">y</text></g>
  </svg></figure>`;
  content.innerHTML = `<article class="card"><h3>Sept repères pour démarrer</h3>
    <p>Réponds aux questions que tu peux traiter. Les questions laissées vides donnent aussi accès à une remise à niveau.</p>
    <form>${mathDiagnosticItems.map(([topic,prompt,choices],i)=>`<fieldset style="min-inline-size:0"><legend>${topic}</legend><p>${prompt}</p>${i===6?graph:''}
      ${choices.map((choice,j)=>`<p><label><input type="radio" name="q${i}" value="${j}" ${saved[i]===String(j)?'checked':''}> ${choice}</label></p>`).join('')}</fieldset>`).join('')}
      <button type="submit">Voir mon bilan</button></form><p role="status"></p><div data-diagnostic-result></div>
      ${mathFoundationSource('diagnostic')}</article>`;
  const form = content.querySelector('form');
  const result = content.querySelector('[data-diagnostic-result]');
  function showResult(answers, stored) {
    const revision = mathDiagnosticItems.filter((item,i)=>answers[i]!==String(item[3]));
    content.querySelector('[role="status"]').textContent = `${mathDiagnosticItems.length-revision.length} / ${mathDiagnosticItems.length} repères acquis.${stored?'':' Le bilan n’a pas pu être enregistré.'}`;
    result.innerHTML = revision.map(([topic,,,,explanation,retry,answer])=>`<details><summary>Revoir ${topic.toLowerCase()}</summary>
      <p>${explanation}</p><p>${retry}</p><details><summary>Vérifier</summary><p>${answer}</p></details></details>`).join('');
  }
  if (S.notes[key]!==undefined) showResult(saved,true);
  bindChoiceQuiz(form,{key:'math:diagnostic',items:mathDiagnosticItems.map(([,prompt,choices,expected,explanation])=>[prompt,choices,expected,explanation]),
    names:mathDiagnosticItems.map((_,i)=>'q'+i),feedback:content.querySelector('[role=status]'),allowBlank:true,
    fields:choices=>({notes:{...S.notes,[key]:choices.join(',')}}),
    onResult:choices=>showResult(choices.map(n=>n===null?'':String(n)),true),
    onReset:()=>result.replaceChildren()
  });
}

const mathExplorationItems=[["fondements-1","Une conjecture à éprouver","La somme de deux impairs est paire. Quel argument établit la règle ?",["Tester 3 + 5","Écrire (2a+1)+(2b+1)=2(a+b+1)","Tester cent couples"],1,"La factorisation vaut pour tous les entiers a et b."],["fondements-2","Explorer les nombres","Quel est le plus petit ensemble contenant 7/2 ?",["ℕ","ℤ","ℚ"],2,"7/2 est rationnel et non entier."],["fondements-3","Explorer une application","f(a)=1, f(b)=1, f(c)=2, arrivée {1,2}. Quelle propriété ?",["Injective seulement","Surjective seulement","Bijective"],1,"Les deux valeurs sont atteintes, mais a et b ont la même image."],["fondements-4","Table de vérité","P est vraie, Q est fausse. Que vaut P ⇒ Q ?",["Vrai","Faux"],1,"C’est le seul cas où l’implication est fausse."],["fondements-5","Laboratoire de contre-exemples","Tout entier positif impair est premier. Quel cas réfute cette règle ?",["2","7","9"],2,"9 est impair, positif et composé."],["fondements-6","Construire une récurrence","Si Sₙ=n² pour la somme des n premiers impairs, quel terme ajouter ?",["2n−1","2n","2n+1"],2,"Le terme suivant est 2(n+1)−1. La somme devient (n+1)²."]];
function mathVisualLab(lesson){
 if(lesson.id==='fondements-2')return '<section class="card" data-math-visual><h3>Explorer les rationnels</h3><label>Numérateur <input type="range" min="-12" max="12" value="7" data-num></label><label>Dénominateur <input type="range" min="1" max="12" value="2" data-den></label><p data-result role="status"></p><p>Convention : 0 appartient à ℕ. Ce laboratoire ne génère que des rationnels.</p></section>';
 if(lesson.id==='fondements-5')return '<section class="card" data-math-visual><h3>Chercher un contre-exemple</h3><p>Énoncé : tout entier positif impair est premier.</p><label>Entier <input type="range" min="1" max="51" value="9" data-counter></label><p data-result role="status"></p><p>Un cas favorable ne suffit pas à démontrer la règle.</p></section>';
 if(lesson.id==='fondements-1')return '<section class="card" data-math-visual><h3>Explorer la somme de deux impairs</h3><label>a <input type="range" min="-5" max="5" value="1" data-odd-a></label><label>b <input type="range" min="-5" max="5" value="2" data-odd-b></label><p data-result role="status"></p><details><summary>Passer des exemples à la preuve</summary><p>(2a+1)+(2b+1)=2(a+b+1), avec a+b+1 entier.</p></details></section>';
 if(lesson.id==='fondements-4')return '<section class="card" data-math-visual><h3>Table de vérité manipulable</h3><label><input type="checkbox" data-p> P vraie</label><label><input type="checkbox" data-q> Q vraie</label><p data-result role="status"></p></section>';
 if(lesson.id==='fondements-6')return '<section class="card" data-math-visual><h3>Les carrés et les nombres impairs</h3><label>Rang n <input type="range" min="1" max="10" value="3" data-n></label><p data-result role="status"></p><svg viewBox="0 0 220 220" width="220" style="max-width:100%" role="img" aria-label="Carré et bord ajouté" data-square></svg><p>Le bord ajouté contient 2n+1 cases. Le dessin illustre la preuve algébrique, il ne la remplace pas.</p></section>';
 if(lesson.id==='fondements-3')return '<section class="card" data-math-visual><h3>Diagramme d’application</h3><p>Choisis les images de a, b et c dans {1,2,3}.</p>'+['a','b','c'].map((x,i)=>'<label>'+x+' → <select data-image><option>1</option><option>2</option><option>3</option></select></label>').join('')+'<svg viewBox="0 0 240 160" width="240" style="max-width:100%" role="img" aria-label="Diagramme des images" data-diagram></svg><p data-result role="status"></p></section>';
 return '';
}
function bindMathVisualLab(content){
 const root=content.querySelector('[data-math-visual]');if(!root)return;
 const out=root.querySelector('[data-result]');
 const p=root.querySelector('[data-p]'),q=root.querySelector('[data-q]'),n=root.querySelector('[data-n]'),images=[...root.querySelectorAll('[data-image]')];
 const draw=()=>{
 const num=root.querySelector('[data-num]'),den=root.querySelector('[data-den]'),counter=root.querySelector('[data-counter]'),oa=root.querySelector('[data-odd-a]'),ob=root.querySelector('[data-odd-b]');
 if(num){const a=Number(num.value),b=Number(den.value);out.textContent=a+'/'+b+' : '+(a%b!==0?'ℚ, non entier':a/b>=0?'ℕ, donc aussi ℤ et ℚ':'ℤ, donc aussi ℚ');}
 if(counter){const k=Number(counter.value),factor=Array.from({length:Math.max(0,Math.floor(Math.sqrt(k))-1)},(_,i)=>i+2).find(d=>k%d===0);out.textContent=k+' : '+(k%2===0?'hors hypothèse':k===1?'contre-exemple : 1 n’est pas premier':factor?'contre-exemple : '+factor+' × '+k/factor:'premier, cas favorable mais pas une preuve');}
 if(oa){const a=Number(oa.value),b=Number(ob.value);out.textContent='a = '+a+', b = '+b+' : '+(2*a+1)+' + '+(2*b+1)+' = '+2*(a+b+1)+' = 2 × '+(a+b+1);}

 if(p){out.textContent='P ⇒ Q : '+(!p.checked||q.checked?'vraie':'fausse')+' ; Q ⇒ P : '+(!q.checked||p.checked?'vraie':'fausse')+' ; ¬Q ⇒ ¬P : '+(q.checked||!p.checked?'vraie':'fausse');}
 if(n){const k=Number(n.value),size=200/(k+1);out.textContent=k+'² + '+(2*k+1)+' = '+(k+1)+'²';root.querySelector('[data-square]').innerHTML=Array.from({length:(k+1)**2},(_,i)=>{const x=i%(k+1),y=Math.floor(i/(k+1));return '<rect x="'+(10+x*size)+'" y="'+(10+y*size)+'" width="'+(size-1)+'" height="'+(size-1)+'" fill="'+(x===k||y===k?'#d18b36':'#397c76')+'"/>';}).join('');}
 if(images.length){const vals=images.map(x=>Number(x.value));const bij=new Set(vals).size===3;out.textContent=bij?'Injective et surjective : bijective.':'Ni injective ni surjective : collision et valeur non atteinte.';root.querySelector('[data-diagram]').innerHTML=vals.map((x,i)=>'<path d="M45 '+(30+i*50)+' L195 '+(30+(x-1)*50)+'" stroke="currentColor" fill="none"/>').join('')+['a','b','c'].map((x,i)=>'<text x="20" y="'+(35+i*50)+'" fill="currentColor">'+x+'</text><text x="205" y="'+(35+i*50)+'" fill="currentColor">'+(i+1)+'</text>').join('');}
 };root.querySelectorAll('input,select').forEach(x=>x.oninput=draw);draw();
}
function mathExplorationPanel(lesson){
 const item=mathExplorationItems.find(x=>x[0]===lesson.id);
 if(!item)return '';
 return '<section class="card" data-math-exploration><h3>'+e(item[1])+'</h3><p>'+e(item[2])+'</p><fieldset><legend>Choisis puis justifie mentalement</legend>'+item[3].map((x,i)=>'<p><label><input type="radio" name="math-explore" value="'+i+'"> '+e(x)+'</label></p>').join('')+'</fieldset><button type="button" data-explore-check>Vérifier</button><p role="status"></p><button type="button" data-explore-reset>Recommencer</button></section>';
}
function bindMathExploration(content,lesson){
 const root=content.querySelector('[data-math-exploration]');if(!root)return;
 const item=mathExplorationItems.find(x=>x[0]===lesson.id),status=root.querySelector('[role="status"]');
 root.querySelector('[data-explore-reset]').remove();
 bindChoiceQuiz(root,{key:lessonQuizKey('math',lesson.id,'exploration'),
   items:[[item[2],item[3],item[4],item[5]]],names:['math-explore'],submit:root.querySelector('[data-explore-check]'),feedback:status,
   onResult:(_,score)=>{status.textContent=(score?'Correct. ':'À revoir. ')+item[5];}});
}
function mathTransferFeedback(lesson) {
  const relevant=lesson.id==='fondements-1'?[2,3]:mathFoundationGuides[lesson.id].exercise;
  return `<details><summary>Consulter le corrigé du transfert</summary><p>${lesson.transferSolution}</p>
    <p>Pour comprendre une erreur, reprends la méthode dans ${mathSectionLinks(relevant)}.</p></details>`;
}

/* Maintient les anciennes tentatives attachées au texte qui les a suscitées. */
const mathLegacyTransfer={
 "fondements-2": [
  "Justifie que la somme de deux rationnels est rationnelle, même si les dénominateurs diffèrent.",
  "Si b et d sont non nuls, a/b + c/d = (ad + bc)/(bd), quotient de deux entiers dont le dénominateur est non nul."
 ],
 "math-a1-08": [
  "Détermine l’image de x↦√(x−1) sur [1;5].",
  "La racine est croissante sur [0;4] et tous les y∈[0;2] s’obtiennent avec x=y²+1. Image [0;2]."
 ],
 "math-a1-13": [
  "Distance du point (3,1) à la droite y=x.",
  "Le résidu entre u et son projeté (2,2) vaut (1,−1), de norme √2."
 ],
 "math-a1-14": [
  "Résous x+2y=3 et 2x+4y=6.",
  "La seconde est le double de la première. Avec y=t, x=3−2t, t réel. Il ne faut pas conclure qu’il n’y a pas de solution."
 ],
 "math-a1-21": [
  "Approxime (2,1)² autour de 2 et compare à la vraie valeur.",
  "4+4×0,1=4,4 ; valeur 4,41, erreur 0,01. Le terme carré est négligé, pas nul."
 ],
 "math-a1-24": [
  "Le modèle de refroidissement est T′=−k(T−Tₐ) avec Tₐ=20 °C, T(0)=80 °C et k=0,1 min⁻¹. Quand T atteint-elle 50 °C ?",
  "T−20=60exp(−0,1t). Résoudre 30=60exp(−0,1t) : t=10 ln2≈6,93 min. La valeur est au-dessus de l’équilibre."
 ],
 "math-a1-27": [
  "S’il n’y a aucun signal, que vaut P(défaut|signal) selon la formule ?",
  "Elle n’est pas définie : on conditionne sur un événement de probabilité nulle. Rien n’autorise à la poser à zéro ici."
 ]
};
const mathLegacyInquiry={
 "math-a1-21": [
  "transfer",
  "Un fabricant veut estimer la surface d’une plaque carrée de côté proche de 20 cm grâce à une règle locale. Pour 20,3 cm, quel résultat rapide peut-il annoncer et est-il sûr de sous-estimer ?",
  "Surface de référence 400 cm² ; la pente locale vaut 2×20=40 cm² par cm. Approximation 412 cm². L’écart exact est le terme (0,3)²=0,09 cm² positif, donc le résultat rapide sous-estime dans ce modèle."
 ],
 "math-a1-27": [
  "recall",
  "Quand la probabilité conditionnelle P(A sachant B) est-elle ici non définie ?",
  "Si P(B)=0 : le quotient P(A∩B)/P(B) divise par zéro dans ce modèle élémentaire."
 ],
 "math-a1-30": [
  "transfer",
  "Un atelier double chaque lecture à l’aide du même instrument et observe moins d’écart entre ses moyennes. Pourtant l’étalon est systématiquement mesuré 2 g trop haut. Comment séparer les deux constats et améliorer le protocole ?",
  "La répétition peut réduire le bruit d’une moyenne, mais ne supprime pas le décalage. Vérifier plusieurs mesures d’étalons, recalibrer ou corriger et annoncer l’incertitude résiduelle ; la précision d’une moyenne ne démontre pas son exactitude."
 ],
 "math-a1-33": [
  "transfer",
  "Une table doit trouver à quelle valeur un capteur continu traverse une consigne. Les deux valeurs d’entrée 2 et 6 encadrent un changement de signe ; l’erreur maximale souhaitée pour le milieu est 0,25 en unité d’entrée. Combien de coups de division suffisent sans connaître la loi exacte ?",
  "Largeur initiale 4. Chaque bisection divise par deux en conservant le changement de signe, sauf si la racine est trouvée avant. Après trois divisions largeur 0,5, donc erreur du milieu ≤0,25. La continuité et la fiabilité des signes sont essentielles."
 ]
};
function mathLegacyInquiryArchive(lesson){
  const pair=mathLegacyInquiry[lesson.id];
  if(!pair)return '';
  const [stage,prompt,answer]=pair;
  const previous=a1InquiryRecord('math:'+lesson.id)[stage];
  if(!previous?.attempt&&!previous?.draft)return '';
  return `<details class="card"><summary>Consulter l’ancienne question de cette activité</summary>
    <p>Cette activité a été remaniée. Si ta réponse conservée porte sur l’ancien sujet, le voici pour la relire dans son contexte.</p>
    <p>${e(prompt)}</p>${previous.attempt?`<p><strong>Ancien corrigé :</strong> ${e(answer)}</p>`:''}</details>`;
}

function mathLegacyTransferArchive(lesson,key){
  const pair=mathLegacyTransfer[lesson.id];
  if(!pair)return '';
  const draft=S.notes[key+'-transfert'], attempt=S.notes[key+'-transfert-tentative'];
  if(!(draft||attempt))return '';
  return `<details class="card"><summary>Relire l’ancien exercice et ta réponse conservée</summary>
    <p>${e(pair[0])}</p>${attempt?`<p><strong>Première tentative :</strong> ${e(attempt)}</p>`:''}
    ${draft&&draft!==attempt?`<p><strong>Dernier brouillon :</strong> ${e(draft)}</p>`:''}
    ${attempt?`<p><strong>Ancien corrigé :</strong> ${e(pair[1])}</p>`:''}</details>`;
}

function showMathFoundationLesson(content,lesson,{archived=false}={}) {
  const key='math-'+lesson.id;
  const model=lesson.id==='fondements-1';
  const guide=mathFoundationGuides[lesson.id];
  const quiz=model ? mathModelQuiz : guide.quiz;
  const complement=mathFoundationQuizComplements[lesson.id];
  const cards=mathFoundationCards(lesson);
  const foundation=/^fondements-[1-6]$/.test(lesson.id);
  const algebra=lesson.cycle===2 && /^math-a1-(0[789]|1[012])$/.test(lesson.id);
  const rank=Number(lesson.id.slice(-2));
  const geometry=lesson.cycle===3 && rank>=14 && rank<=18 && !archived;
  const calculus=lesson.cycle===4 && rank>=19 && rank<=24 && !archived;
  const figure=calculus?calculusPanel(rank):geometry?geometryPanel(rank):algebra?algebraPanel(rank):mathVisualLab(lesson);
  const lab=figure+((foundation||algebra||geometry||calculus)?'<section class="card" data-foundation-trial></section>':'')+mathExplorationPanel(lesson);
  const initial=S.notes[key+'-tentative'] || '';
  const reading=`<div id="a1-inquiry-reading" tabindex="-1">${a1InquiryCard('math',lesson.id,'opening')}</div>
    <nav aria-label="Passerelles mathématiques"><details><summary>Explorer une autre notion</summary>${mathFoundationLessons.filter(item=>item.id!==lesson.id).map(item=>`<p><button type="button" data-math-bridge="${item.id}">${e(item.title)}</button></p>`).join("")}</details></nav>
    ${model ? mathModelCourse(lesson) : mathFoundationCourse(lesson,guide)}
`;
  const supplement=algebra?algebraModels[rank-7].slice(7):calculus?calculusModels[rank-19].slice(5):null;
  const documents=`    <h3 id="math-documents" tabindex="-1">Lecture guidée et bibliographie</h3>${mathFoundationSource(lesson.source)}${a1CharterDocument('math',lesson.id)}
    ${supplement?`<p><a target="_blank" rel="noopener" href="https://exo7.emath.fr/cours/ch_${supplement[0]}.pdf">Exo7 · ${supplement[1]}</a> · PDF en français · connexion requise</p>`:''}
    ${lesson.id==='fondements-6'?mathSource('recurrence'):''}
    ${lesson.engineeringExtension?`<section class="card"><h3>${curriculumBadge('math',lesson.id)}${e(lesson.engineeringExtension[0])}</h3>
      <p>${e(lesson.engineeringExtension[1])}</p><p>${readingBadge(lesson.engineeringExtension[2][3])}<a href="${e(lesson.engineeringExtension[2][3])}" target="_blank" rel="noopener">${e(lesson.engineeringExtension[2][1])}</a> · consulté le ${engineeringSourceDate}</p></section>`:''}
`;
  const method=calculus?calculusModels[rank-19][3]:geometry?[2,1,1,3,2][rank-14]:algebra?[2,2,1,2,2,2][rank-7]:foundation?[2,2,4,3,3,4][Number(lesson.id.slice(-1))-1]:null;
  const proof=learningSection('exercice-1',exerciseHeading(1,'Exercice rédigé','',
    S.done[key]?'Autoévalué':initial?'Réponse enregistrée':'À faire'),
    `    <h3>Exercice rédigé</h3><p>${lesson.prompt}</p>
    ${method?'<p>Besoin d’un exemple avant de rédiger ? '+mathSectionLinks([method])+'</p>':''}
    <p>${model?'Objectif 2':'Objectifs 1 et 2'} · ${mathSectionLinks(model?[3]:guide.exercise)}</p>
    <form data-math-proof><label for="math-reasoning">Mon raisonnement</label><textarea id="math-reasoning" name="reasoning" required maxlength="12000">${e(S.notes[key+'-brouillon'])}</textarea>
    <button type="submit">Comparer au corrigé</button><p role="status"></p></form>
    <details data-math-solution hidden><summary>Corrigé et autoévaluation</summary><h4>Corrigé</h4><p>${lesson.solution}</p>
    <details><summary>Retrouver ma première tentative</summary><p data-math-first style="white-space:pre-wrap"></p></details>
    <p>Relis ton raisonnement à partir de ce critère.</p>
    ${model?'<ul><li>Écritures des impairs correctes.</li><li>Factorisation justifiée.</li><li>Conclusion générale et portée des exemples expliquées.</li></ul><p><a href="#math-section-2" data-math-jump>Revoir la portée de la preuve (section 2)</a></p>':''}
    <label><input type="checkbox" data-math-assessed ${S.done[key]?'checked':''}> ${lesson.criterion}</label>
    <p data-math-assessment-status role="status"></p></details>
`,{inner:true});
  const transferKey=key+(mathLegacyTransfer[lesson.id]?'-transfert-v064':'-transfert');
  const transferFirst=S.notes[transferKey+'-tentative'] || '';
  const transferSection=learningSection('exercice-2',exerciseHeading(2,'Problème de transfert','',
    S.notes[transferKey]?'Brouillon enregistré':'À faire'),`    <h3>Problème de transfert</h3><p>${lesson.transfer}</p>
    ${method?'<p>Revoir la méthode de transfert · '+mathSectionLinks(calculus?[calculusModels[rank-19][4]]:geometry?[[3],[2],[2,3],[2,3],[3]][rank-14]:algebra?[[1,3],[3],[2,3],[3],[3],[1]][rank-7]:lesson.id==='fondements-4'?[4]:[method])+'</p>':''}
    <label for="math-transfer">Mon essai de transfert</label><textarea id="math-transfer" data-math-transfer maxlength="12000">${e(S.notes[transferKey])}</textarea>
    <button type="button" data-math-transfer-submit>Enregistrer mon essai et comparer</button><p data-math-transfer-status role="status"></p>
    <div data-math-transfer-feedback>${transferFirst?mathTransferFeedback(lesson):''}</div>
    ${mathLegacyTransferArchive(lesson,key)}
`,{inner:true});
  const further=`    <h3>Révision espacée</h3>
    ${cards.map(({key:cardKey,question,answer},i)=>{
      const review=S.reviews?.[cardKey];
      return `<section data-math-card="${i}"><p>${question}</p>
        <details><summary>Révéler la réponse</summary><p>${answer}</p>
        <button type="button" data-math-recall="yes">Retrouvée de mémoire</button>
        <button type="button" data-math-recall="no">À revoir</button></details>
        <p data-math-review-status role="status">${review?'Prochain rappel le '+e(reviewDate(review)):'Carte à découvrir'}</p></section>`;
    }).join('')}
    ${model||guide.research?`<details data-path-research><summary id="lesson-research">Travail de recherche</summary>
      <p data-research-prompt></p><label>Ma production de recherche <textarea rows="6" maxlength="12000"></textarea></label></details>`:''}
    <details><summary>Bilan éditorial</summary><p>Contrôle interne des raisonnements, des renvois et de la couverture des objectifs. Les lectures externes sont facultatives. ${model?'La proposition d’Euclide est citée par lien et reformulée dans le cours.':'Les tableaux et les cas calculés sont des supports pédagogiques originaux. Les lectures mathématiques sont citées par lien.'} Relecture indépendante à organiser.</p></details>
`;
  content.innerHTML=`
    ${learningSection('objectifs','Objectifs, prérequis et parcours',`<section class="learning-path" data-learning-path aria-label="Parcours de validation"></section>
      <p>${e(lesson.objective)}</p>${a1CharterStudyTiming()}${prerequisiteDetails(lesson)}`,{open:true})}
    ${learningSection('cours','Cours et connaissances',reading,{open:true})}
    ${learningSection('documents','Documents et sources',documents)}
    ${learningSection('exercices','Exercices d’application',proof+transferSection+a1InquiryTransfer('math',lesson.id)+mathLegacyInquiryArchive(lesson))}
    ${lab?learningSection('laboratoire','Laboratoire interactif',lab):''}
    ${learningSection('quiz','Quiz',mathModelQuizMarkup(quiz,false,mathFoundationQuizContexts[lesson.id])+(complement?mathModelQuizMarkup(complement,true):''))}
    ${learningSection('travaux','Séminaire',model?mathModelSeminar():guide.excellenceSeminar?mathFoundationSeminar(key,guide,true)+'<details class="card"><summary>Sujet précédent, réponses et notes conservées</summary>'+mathFoundationSeminar(key,guide)+'</details>':mathFoundationSeminar(key,guide))}
    ${learningSection('recherche','Approfondissement et recherche',further)}
    <div data-lesson-tutor-slot></div>
    ${learningSection('annotations','Mes annotations',`<label for="math-lesson-note">Mes notes</label>
      <textarea id="math-lesson-note" rows="6" maxlength="12000">${e(S.notes['math:'+lesson.id])}</textarea>`)}`;
  bindA1Inquiry(content,'math',lesson.id);
  content.append(glossaryPanel({courseKey:'math'}));
  installSavedAnswer(content.querySelector('#math-lesson-note'),'math:'+lesson.id);

  content.querySelectorAll("[data-math-bridge]").forEach(button=>button.onclick=()=>showMath(button.dataset.mathBridge));
  const mastery=document.createElement('section');mastery.innerHTML=historyMasteryPanel({goal:lesson.objective});content.querySelector('[data-learning-section=recherche] .lesson-group-body').append(mastery);bindHistoryMastery(content,key);
  const source=mathFoundationSources[lesson.source];
  const sources=[[source[4],source[0],'',source[1],source[3]]];
  if(lesson.engineeringExtension?.[2])sources.push(lesson.engineeringExtension[2]);
  content.querySelector('[data-lesson-tutor-slot]').replaceWith(tutorPanel({key:'math',title:'Mathématiques'}, {
    ...lesson,goal:lesson.objective,activity:lesson.prompt,correction:lesson.solution,
    seminar:lesson.transfer,review:lesson.recall.join(' — '),sources
  }));
  bindMathVisualLab(content);
  if(calculus)bindCalculusPanel(content,rank);
  if(geometry)bindGeometryPanel(content,rank);
  if(algebra)bindAlgebraPanel(content,rank);
  bindFoundationTrial(content,lesson);
  bindMathExploration(content,lesson);
  bindMathAssessments(content,quiz,key);
  if(complement)bindMathLessonQuiz(content.querySelector('#math-quiz-complement'),complement,lessonQuizKey('math',lesson.id,'complement'));
  bindSeminarGrades(content);
  bindPathResearch(content,key,model?'Comparez la proposition d’Euclide et les conditions du cours. Expliquez dans quels cas la construction de C demande une justification supplémentaire.':guide.research);
  if(!archived)bindLessonPath(content,{key:'math'},lesson,quiz.map(([,,question,options,correct,explanation])=>[question,options,correct,explanation]));
  if(validReadingTools(S.readingTools)&&S.readingTools)applyLessonAppearance(content,S.readingTools);
  bindSeminarGuides(content);
  for(const seminarField of content.querySelectorAll('#math-seminar,#math-seminar-v064')){
  const archive=document.createElement('section');
  archive.className='card';
  archive.innerHTML='<h3>Historique du séminaire</h3><label>Étape du rendu <select data-stage><option value="first">Premier rendu</option><option value="revised">Après révision</option></select></label><label>Retour reçu ou mes remarques (facultatif) <textarea data-feedback maxlength="12000"></textarea></label><button type="button" data-archive>Archiver cette version</button><p role="status"></p><div data-entries></div>';
  seminarField.parentElement.append(archive);
  const archiveKey=seminarField.closest('[data-seminar-key]')?.dataset.seminarKey||key+'-seminaire';
  const entries=()=>Array.isArray(S.seminarArchive?.[archiveKey])?S.seminarArchive[archiveKey]:[];
  const renderArchive=()=>{archive.querySelector('[data-entries]').innerHTML=entries().map(x=>'<details><summary>'+e(x.stage==='first'?'Initiale':'Révisée')+' · '+e(x.date.slice(0,10))+' · '+e(x.grade===null?'Non noté':String(x.grade)+'/6')+'</summary><p style="white-space:pre-wrap">'+e(x.text)+'</p><p style="white-space:pre-wrap">'+e(x.feedback)+'</p></details>').join('');};
  archive.querySelector('[data-archive]').onclick=()=>{const stage=archive.querySelector('[data-stage]').value,text=seminarField.value,feedback=archive.querySelector('[data-feedback]').value,grade=S.seminarGrades?.[archiveKey]?.[stage]??null,status=archive.querySelector('[role="status"]');if(!text.trim()){status.textContent='Rédige une réponse avant de l’archiver.';return;}const prior=entries(),last=prior[prior.length-1];if(last&&last.stage===stage&&last.text===text&&last.feedback===feedback&&last.grade===grade){status.textContent='Cette version est déjà archivée.';return;}if(auditSave({seminarArchive:{...S.seminarArchive,[archiveKey]:[...prior,{date:new Date().toISOString(),stage,text,feedback,grade}]}})){renderArchive();status.textContent='Version archivée.';}else status.textContent='Enregistrement impossible.';};
  renderArchive();
  }
  const form=content.querySelector('[data-math-proof]');
  const reasoning=form.elements.reasoning;
  const status=form.querySelector('[role="status"]');
  const solution=content.querySelector('[data-math-solution]');
  const first=content.querySelector('[data-math-first]');
  const assessed=content.querySelector('[data-math-assessed]');
  if(archived){
    assessed.disabled=true;
    content.querySelector('[data-math-assessment-status]').textContent='Version précédente : la progression du cours actuel ne change pas.';
  }
  function reveal(attempt) {
    renderScientificText(first,attempt);
    solution.hidden=false;
  }
  if(initial) reveal(initial);
  reasoning.oninput=()=>{status.textContent=storeMathRecord('notes',key+'-brouillon',reasoning.value)?'Brouillon enregistré.':'Enregistrement impossible sur cet appareil.';};
  form.onsubmit=event=>{
    event.preventDefault();
    const attempt=reasoning.value.trim();
    if(!attempt){status.textContent='Rédige ton raisonnement avant de consulter le corrigé.';return;}
    const original=S.notes[key+'-tentative'] || attempt;
    if(!storeMathRecord('notes',key+'-tentative',original)){status.textContent='La tentative n’a pas pu être enregistrée.';return;}
    reveal(original);
    solution.open=true;
    form.closest('.lesson-item').querySelector('[data-exercise-state]').textContent='Réponse enregistrée';
    status.textContent='Tentative enregistrée. Le corrigé est disponible ci-dessous.';
  };
  assessed.onchange=()=>{
    const revisions={...S.lessonRevisions};
    if (assessed.checked) revisions[key]=lesson.revision??1;
    else delete revisions[key];
    const saved=auditSave({done:{...S.done,[key]:assessed.checked},lessonRevisions:revisions});
    if(!saved) assessed.checked=Boolean(S.done[key]);
    else form.closest('.lesson-item').querySelector('[data-exercise-state]').textContent=assessed.checked?'Autoévalué':'Réponse enregistrée';
    content.querySelector('[data-math-assessment-status]').textContent=saved?'Autoévaluation enregistrée.':'Enregistrement impossible.';
  };
  const transfer=content.querySelector('[data-math-transfer]');
  transfer.oninput=()=>{
    const saved=storeMathRecord('notes',transferKey,transfer.value);
    content.querySelector('[data-math-transfer-status]').textContent=saved?'Brouillon enregistré.':'Enregistrement impossible.';
  };
  const transferFeedback=content.querySelector('[data-math-transfer-feedback]');
  content.querySelector('[data-math-transfer-submit]').onclick=()=>{
    const report=content.querySelector('[data-math-transfer-status]');
    const attempt=transfer.value.trim();
    if(!attempt){report.textContent='Propose une démarche avant de consulter le corrigé.';return;}
    const stored=S.notes[transferKey+'-tentative'] || attempt;
    if(!storeMathRecord('notes',transferKey+'-tentative',stored)){report.textContent='La tentative n’a pas pu être enregistrée.';return;}
    transferFeedback.innerHTML=mathTransferFeedback(lesson);
    transferFeedback.querySelector('details').open=true;
    transferFeedback.querySelectorAll('[data-math-jump]').forEach(link=>link.onclick=event=>{event.preventDefault();jumpToStudySection(link.hash.slice(1));});
    report.textContent='Tentative enregistrée. Compare maintenant au corrigé.';
  };
  content.querySelectorAll('[data-math-recall]').forEach(button=>button.onclick=()=>{
    const card=button.closest('[data-math-card]');
    const reviewKey=cards[Number(card.dataset.mathCard)].key;
    const next=nextMemoryReview(S.reviews?.[reviewKey],button.dataset.mathRecall==='yes',localStudyDate());
    card.querySelector('[data-math-review-status]').textContent=storeMathRecord('reviews',reviewKey,next)
      ? 'Prochain rappel le '+reviewDate(next) : 'Le rappel n’a pas pu être enregistré.';
  });
}

const mathModelObjectives = [
  'Classer un énoncé parmi définition, axiome, conjecture et théorème, puis justifier ce classement.',
  'Expliquer la différence entre des exemples et une preuve générale, puis rédiger une preuve de parité.'
];

const mathModelQuiz = [
  [0, 1, '« Un entier pair est un entier de la forme 2k » fixe le sens du mot pair. De quel type d’énoncé s’agit-il ?',
    ['Définition', 'Axiome', 'Théorème'], 0, 'La phrase précise le sens d’un terme.'],
  [0, 1, 'Une règle est admise comme point de départ d’une théorie. Quel est son rôle ?',
    ['Conjecture', 'Axiome', 'Théorème'], 1, 'Un axiome fournit une prémisse que la théorie admet.'],
  [0, 2, 'Après dix essais, une règle générale semble vraie. Aucune preuve n’a encore été donnée. Quel est son statut ?',
    ['Théorème', 'Définition', 'Conjecture'], 2, 'Les essais motivent une conjecture. Une démonstration est nécessaire pour en faire un théorème.'],
  [0, 2, 'La somme de deux entiers pairs a été démontrée paire pour tous les entiers pairs. Quel est désormais le statut de ce résultat ?',
    ['Conjecture', 'Théorème', 'Axiome'], 1, 'Le résultat découle d’une preuve qui porte sur deux entiers pairs quelconques.'],
  [1, 3, 'Quelle démarche prouve que la somme de deux entiers impairs est paire ?',
    ['Vérifier trois sommes', 'Supposer les deux nombres positifs', 'Écrire les deux entiers 2k + 1 et 2m + 1, puis factoriser la somme'], 2,
    'Les paramètres entiers k et m sont quelconques. La somme vaut 2(k + m + 1), ce qui vérifie la définition.']
];

function mathFoundationCards(lesson) {
  if (lesson.id === 'fondements-1') return mathModelCards(lesson);
  const key='math-'+lesson.id+'-rappel';
  return [lesson.recall,...mathFoundationGuides[lesson.id].terms].map(([question,answer],i)=>({
    key:key+(i ? '-notion-'+i : ''),question,answer
  }));
}

function mathModelCards(lesson) {
  const key='math-'+lesson.id+'-rappel';
  return [
    {key,question:lesson.recall[0],answer:lesson.recall[1]},
    {key:key+'-definition',question:'Quel rôle joue une définition ?',answer:'Elle fixe le sens d’un terme. Par exemple, être pair signifie être de la forme 2k avec k entier.'},
    {key:key+'-axiome',question:'À quoi reconnaît-on un axiome dans une théorie ?',answer:'Il y est admis comme point de départ pour déduire des résultats.'},
    {key:key+'-conjecture',question:'Quel statut donner à une règle suggérée par quelques exemples et encore à démontrer ?',answer:'C’est une conjecture.'},
    {key:key+'-portee',question:'Comment faire apparaître la portée générale d’une preuve de parité ?',answer:'Partir d’entiers quelconques satisfaisant les hypothèses, les écrire avec des paramètres entiers, puis déduire la conclusion sans fixer leurs valeurs.'},
    {key:key+'-transfert',question:'Quelle expression justifie que deux entiers impairs ont une somme paire ?',answer:'(2k + 1) + (2m + 1) = 2(k + m + 1), où k + m + 1 est entier.'}
  ];
}

function mathCourseParagraphs(body,escaped=false){
  return body.split('\n\n').map(paragraph=>`<p>${escaped?paragraph:e(paragraph)}</p>`).join('');
}

function mathModelCourse(lesson) {
  return `<section aria-labelledby="math-problem"><h3 id="math-problem">Problématique</h3>
    ${mathCourseParagraphs(lesson.sections[0][1])}
    <p><strong>Objectifs</strong></p><ol>${mathModelObjectives.map(text=>`<li>${text}</li>`).join('')}</ol>
    <nav aria-label="Plan de la leçon"><h3>Plan</h3><ol>
      <li><a href="#math-section-1" data-math-jump>Définir et poser les règles</a></li>
      <li><a href="#math-section-2" data-math-jump>Passer de l’observation à la preuve</a></li>
      <li><a href="#math-section-3" data-math-jump>Contrôler la portée d’une preuve</a></li>
      <li><a href="#math-section-4" data-math-jump>Étudier une construction d’Euclide</a></li>
      <li><a href="#math-section-5" data-math-jump>Synthèse</a></li>
    </ol></nav></section>
    <p><strong>Socle essentiel · 30 à 45 min</strong> · Sections 1 à 3 et synthèse, quiz et exercice rédigé.</p>
    <section><h3 id="math-section-1" tabindex="-1">1. Définir et poser les règles</h3>
    ${mathCourseParagraphs(lesson.sections[1][1])}</section>
    <section><h3 id="math-section-2" tabindex="-1">2. Passer de l’observation à la preuve</h3>
    ${mathCourseParagraphs(lesson.sections[2][1])}</section>
    <section><h3 id="math-section-3" tabindex="-1">3. Contrôler la portée d’une preuve</h3>
    ${mathCourseParagraphs(lesson.sections[3][1])}</section>
    <p><strong>Approfondissement universitaire · 1 h 30 à 2 h au total</strong> · Ajoute l’étude du document, le problème de transfert et le séminaire.</p>
    <section><h3 id="math-section-4" tabindex="-1">4. Étudier une construction d’Euclide</h3>
    <p><strong>Document étudié</strong> · Euclide, <cite>Éléments</cite>, livre I, proposition 1. L’édition numérique commentée de David E. Joyce (Clark University) est citée par lien. Le résumé ci-dessous est une reformulation pédagogique. </p>
    <figure><svg viewBox="0 0 240 160" width="240" style="max-width:100%" role="img" aria-label="Deux cercles de même rayon. A et B sont leurs centres. Le point C est sur les deux cercles. Le triangle ABC relie ces trois points.">
      <g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="89" cy="80" r="62"/><circle cx="151" cy="80" r="62"/><path d="M89 80H151L120 26.306Z" stroke-width="2.8"/></g>
      <g fill="currentColor" font-size="12"><text x="78" y="94">A</text><text x="153" y="94">B</text><text x="116" y="20">C</text></g>
    </svg><figcaption>Schéma original. Construction idéale à partir du segment AB.</figcaption></figure>
    <p>À partir d’un segment AB de longueur positive, on trace deux cercles de rayon AB, centrés sur A et B. En choisissant un point commun C, on obtient AC = AB et BC = AB parce que C est sur les deux cercles. On déduit AC = BC et les trois côtés sont donc égaux. La construction illustre le rôle distinct d’une règle de tracé, des définitions et des déductions.</p>
    <p><strong>Limite</strong> · L’existence du point commun est utilisée. Le dessin peut guider l’intuition. La justification de cette intersection demande un argument supplémentaire dans une formalisation rigoureuse. Avec les coordonnées du plan euclidien, on peut le vérifier : si A = (0 ; 0) et B = (d ; 0) pour d &gt; 0, prends C = (d/2 ; √3 × d/2). Le carré de la distance AC vaut d²/4 + 3d²/4 = d². Pour BC, seul le signe du déplacement horizontal change, donc BC² = d² aussi. Comme d &gt; 0, C est bien à la distance d des deux centres. Cet argument emploie la formule de distance du plan euclidien.</p>
    <p><a href="https://mathcs.clarku.edu/~djoyce/elements/bookI/propI1.html" target="_blank" rel="noopener">Lire la proposition et son commentaire (anglais, connexion requise)</a> · Consulté le 28/11/2026.</p></section>
    <section><h3 id="math-section-5" tabindex="-1">5. Synthèse</h3>
    <dl><dt>Définition</dt><dd>Fixe le sens d’un terme.</dd><dt>Axiome</dt><dd>Fournit un point de départ admis dans la théorie.</dd>
    <dt>Conjecture</dt><dd>Énoncé proposé dont le statut reste à établir.</dd><dt>Théorème</dt><dd>Énoncé établi par une démonstration.</dd></dl>
    <p>Dans une preuve, indique le domaine, les hypothèses et la conclusion. Vérifie que chaque étape s’applique à tous les cas annoncés.</p></section>
    <section><h3>Recherche facultative · 3 à 5 h au total</h3>
    <p>Compare la proposition, les définitions et le commentaire de Joyce. Repère les étapes d’Euclide qui mobilisent une définition ou une règle initiale. Discute ce qu’il faudrait ajouter pour justifier l’existence de C. La recherche externe et cette extension sont facultatives.</p></section>`;
}

function mathModelQuizMarkup(quiz,complement=false,contexts={}) {
  return `<section><h3>${complement?'Questions complémentaires':'Quiz de compréhension'}</h3>
    <form ${complement?'id="math-quiz-complement"':'data-math-model-quiz id="math-main-quiz"'} tabindex="-1">
  ${quiz.map(([objective,section,question,options],i)=>`<fieldset style="min-inline-size:0"><legend>${i+1}. ${question}</legend>
    ${contexts[i]?`<p>${e(contexts[i])}</p>`:''}
    <p>Objectif ${objective+1} · <a href="#math-section-${section}" data-math-jump>Section ${section}</a></p>
    ${options.map((option,j)=>`<label class="quiz-option"><input required type="radio" name="item${i}" value="${j}"> ${option}</label>`).join('')}
    <p data-math-quiz-feedback role="status"></p></fieldset>`).join('')}
    <button type="submit">${complement?'Corriger les questions complémentaires':'Corriger le quiz'}</button><p data-math-quiz-score role="status"></p></form></section>`;
}

function mathModelSeminar() {
  const dossier='Ana affirme que la somme de deux impairs est paire parce que 3 + 5 = 8 et 5 + 7 = 12. Bilal pose deux entiers impairs quelconques et les écrit 2k + 1 et 2m + 1.';
  const question='Compare les deux démarches. Rédige l’argument de Bilal jusqu’à la conclusion, puis explique pourquoi l’hypothèse « deux nombres impairs » est importante en donnant un contre-exemple si l’un des deux est pair.';
  return `<section><h3>Séminaire · Évaluer une justification</h3>
  <p><strong>Dossier intégré</strong> · ${dossier} Les écritures de parité et la portée des exemples sont traitées aux sections 1 à 3.</p>
  <p>${question}</p>
  <label for="math-seminar">Ma réponse au séminaire</label><textarea id="math-seminar" aria-describedby="math-seminar-count" maxlength="12000">${e(S.notes['math-fondements-1-seminaire'])}</textarea><p id="math-seminar-count"></p><p data-math-seminar-status role="status"></p>
  ${seminarNextSteps('math-seminar',{question:dossier+' '+question,correction:'math-seminar-correction',max:6})}
  ${seminarGradeForm('math-fondements-1-seminaire', 6)}
  <details id="math-seminar-correction"><summary>Corrigé indicatif et barème sur 6</summary>
    <ol><li>2 points · Deux exemples soutiennent la conjecture. Ils ne vérifient que deux couples (section 2).</li>
    <li>2 points · Pour k et m entiers quelconques, (2k + 1) + (2m + 1) = 2(k + m + 1), avec k + m + 1 entier (sections 1 et 3).</li>
    <li>2 points · Par exemple, 2 + 3 = 5. Ce couple montre que la conclusion peut échouer si l’un des deux entiers est pair (section 3).</li></ol>
    <p>Une autre rédaction ou un autre contre-exemple correct reçoit les mêmes points.</p>
  </details></section>`;
}

function bindMathLessonQuiz(form,quiz,key) {
  const feedback=form.querySelectorAll('[data-math-quiz-feedback]');
  bindChoiceQuiz(form,{key,
    items:quiz.map(([,,question,options,correct,explanation])=>[question,options,correct,explanation]),
    names:quiz.map((_,i)=>'item'+i),feedback:form.querySelector('[data-math-quiz-score]'),
    onResult:(choices,score,status)=>{
      quiz.forEach(([,section,,options,expected,explanation],i)=>{
        feedback[i].textContent=`${choices[i]===expected?'Correct.':'À revoir.'} ${options[expected]}. ${explanation} Voir section ${section}.`;
      });
      status.textContent=`${score} / ${quiz.length} réponses correctes.`;
    },
    onReset:()=>feedback.forEach(node=>node.replaceChildren())
  });
}

function bindMathAssessments(content,quiz,key) {
  content.querySelectorAll('[data-math-jump]').forEach(link=>link.onclick=event=>{
    event.preventDefault();
    const heading=content.querySelector(link.getAttribute('href'));
    if(heading)jumpToStudySection(heading.id);
  });
  bindMathLessonQuiz(content.querySelector('[data-math-model-quiz]'),quiz,lessonQuizKey('math',key.slice(5)));
  for(const seminar of content.querySelectorAll('#math-seminar,#math-seminar-v064')){
    const storage=seminar.closest('[data-seminar-key]')?.dataset.seminarKey||key+'-seminaire';
    updateSeminarWordCount(seminar);
    seminar.oninput=()=>{
      updateSeminarWordCount(seminar);
      seminar.parentElement.querySelector('[data-math-seminar-status]').textContent=storeMathRecord('notes',storage,seminar.value)
        ? 'Brouillon enregistré.' : 'Enregistrement impossible.';
    };
  }
}

const mathFoundationGuides = {
  'fondements-2': {
    question: 'Pourquoi une opération familière peut-elle faire sortir d’un ensemble de nombres ?',
    objectives: ['Identifier le plus petit ensemble contenant un nombre donné après simplification.', 'Justifier une stabilité ou la réfuter par un contre-exemple admissible.'],
    exercise: [2, 3],
    method: ['Choisir le domaine avant de calculer', 'La fermeture doit être vérifiée pour tous les couples autorisés. Pour démontrer la stabilité de ℚ par addition, écris a/b + c/d = (ad + bc)/(bd). Les deux termes du quotient sont entiers et bd ≠ 0. Pour réfuter une stabilité, un seul résultat extérieur suffit. La division exige toujours un deuxième opérande non nul.'],
    table: [['Addition dans ℕ','2 + 3 = 5','La somme de deux naturels est toujours naturelle.'],['Soustraction dans ℕ','2 − 3 = −1','Ce résultat extérieur réfute la stabilité.'],['Division dans ℤ','1 ÷ 2 = 1/2','Le diviseur est autorisé, mais le quotient sort de ℤ.']],
    quiz: [
      [0,2,'Quel est le plus petit ensemble qui contient −12/4 ?',['ℕ','ℤ','ℚ'],1,'La fraction vaut −3, entier négatif.'],
      [1,3,'Quel calcul réfute la stabilité de ℕ par soustraction ?',['4 − 2','0 − 1','2 + 1'],1,'Les deux opérandes sont naturels et le résultat −1 ne l’est pas.'],
      [1,5,'Pourquoi la somme de deux rationnels reste-t-elle rationnelle ?',['Le dénominateur commun bd est non nul','Toute somme est entière','Les dénominateurs sont forcément égaux'],0,'La mise au même dénominateur donne un quotient d’entiers dont le dénominateur est non nul.']
    ],
    seminar: ['Un corrigé annonce que 0,75 appartient seulement à ℝ, que la soustraction est interne dans ℕ et que le produit de rationnels est rationnel. Examine séparément les trois affirmations.', ['0,75 = 3/4. Son plus petit ensemble dans la chaîne est ℚ (section 1).','0 − 1 = −1 réfute la stabilité par soustraction (section 2).','Le produit ac/bd est rationnel puisque a, b, c et d sont entiers et bd ≠ 0 (sections 2 et 4).']],
    research: 'À partir de la lecture Exo7, distingue les propriétés du produit dans ℝ et celles de la division restreinte aux diviseurs non nuls. Rédige un tableau et justifie deux propriétés.',
    terms: [['Ensemble ℚ','Quotients d’entiers a/b avec b non nul.'],['Opération interne','Opération définie sur tous les couples d’un ensemble et dont les résultats y restent.'],['Distributivité','Dans ℝ, a(b + c) = ab + ac.']]
  },
  'fondements-3': {
    question: 'Comment déterminer si un tableau de correspondances définit une application, et ce qu’elle atteint ?',
    objectives: ['Déterminer union, intersection et différence à partir d’ensembles donnés.', 'Contrôler l’existence et l’unicité des images, puis l’injectivité et la surjectivité.'],
    exercise: [2, 3, 4],
    method: ['Contrôler une correspondance dans les deux sens', 'Sur A = {a, b, c} et B = {1, 2, 3}, lis une fois chaque ligne du tableau. Après avoir constaté une image unique par élément de A, compte les antécédents par élément de B. Une image répétée réfute l’injectivité et une valeur de B absente des images réfute la surjectivité. Modifier B en {1, 2} rend cette application surjective, mais ne supprime pas la collision.'],
    table: [['a','1','1 possède deux antécédents.'],['b','1','La collision entre a et b réfute l’injectivité.'],['c','2','Aucune ligne ne donne 3 comme image.']],
    quiz: [
      [0,2,'Pour A = {1,2} et B = {2,4}, que vaut A ∩ B ?',['{1,2,4}','{2}','{4}'],1,'Seul 2 appartient simultanément à A et à B.'],
      [1,3,'Quand une relation de A vers B est-elle une application ?',['Chaque a de A a exactement une image dans B','Chaque b a un antécédent unique','Deux images par a sont nécessaires'],0,'L’existence et l’unicité concernent les éléments de départ.'],
      [1,4,'Quel changement rend la correspondance du tableau surjective sans la rendre injective ?',['Ajouter 4 à l’arrivée','Retirer 1 de l’arrivée','Prendre {1,2} comme ensemble d’arrivée'],2,'Chaque valeur restante est atteinte, et a et b ont toujours la même image.']
    ],
    seminar: ['Soit f de {0,1,2} vers {4,5,6}, donnée par f(0)=4, f(1)=5 et f(2)=4. Justifie que f est une application, détermine les propriétés qui échouent, puis modifie une image pour rendre f bijective.', ['Chaque élément initial possède exactement une image dans l’ensemble d’arrivée (section 2).','0 et 2 ont la même image, et 6 n’est jamais atteint (sections 3 et 4).','Poser f(2)=6 donne trois images distinctes et couvre l’arrivée (sections 3 et 4).']],
    research: 'Dessine deux diagrammes inspirés des définitions Exo7 : une injection non surjective et une surjection non injective. Explique pourquoi un ensemble d’arrivée explicite est indispensable.',
    terms: [['Intersection','Ensemble des éléments communs aux deux ensembles.'],['Image d’une application','Ensemble des valeurs effectivement atteintes.'],['Bijection','Application injective et surjective.']]
  },
  'fondements-4': {
    question: 'Comment contester précisément une affirmation contenant « tous », « il existe » ou « si » ?',
    objectives: ['Nier une proposition quantifiée sans changer les domaines.', 'Distinguer implication, réciproque et contraposée à partir de leur sens.'],
    exercise: [2, 3, 4],
    method: ['Chercher le cas qui décide', 'Pour nier « pour tout a de A, il existe b de B avec b > a », cherche un a dans A tel qu’aucun b de B ne soit plus grand. Avec A = {1,3} et B = {2,3}, a = 3 suffit, car les deux valeurs de B sont inférieures ou égales à 3. Pour réfuter P ⇒ Q, cherche le cas P vrai et Q faux indiqué dans le tableau.'],
    table: [['P vraie','Q vraie','P ⇒ Q vraie.'],['P vraie','Q fausse','P ⇒ Q fausse.'],['P fausse','Q vraie ou fausse','P ⇒ Q vraie dans les deux cas.']],
    quiz: [
      [0,2,'Quel ordre permet de choisir m = n + 1 ?',['Il existe m tel que, pour tout n, m > n','Pour tout n, il existe m tel que m > n','Pour tout m, pour tout n, m > n'],1,'m peut dépendre de n lorsqu’il est quantifié après n.'],
      [0,3,'Quelle est la négation de « tout entier de A est strictement positif » ?',['Tout entier de A est négatif','Un entier de A vaut nécessairement zéro','Il existe un entier de A inférieur ou égal à zéro'],2,'On échange ∀ et ∃, puis on nie strictement positif.'],
      [1,4,'Quelle formule est la contraposée de P ⇒ Q ?',['¬Q ⇒ ¬P','Q ⇒ P','¬P ⇒ ¬Q'],0,'La contraposée inverse l’ordre et nie les deux propositions.']
    ],
    seminar: ['Dans A = {1,4} et B = {2,3}, examine « tout a admet un b > a ». Écris sa négation et un témoin. Pour l’implication « multiple de 10 ⇒ multiple de 5 », écris la contraposée puis réfute la réciproque.', ['La négation est ∃a ∈ A, ∀b ∈ B, b ≤ a. Le témoin a = 4 convient (sections 2 et 4).','Si n n’est pas multiple de 5, alors n n’est pas multiple de 10 (section 3).','La réciproque échoue pour n = 5, multiple de 5 mais pas de 10 (section 3).']],
    research: 'Compare la table de vérité du cours avec celle d’Exo7. Construis les quatre lignes pour l’implication et sa contraposée, puis explique leur équivalence ligne par ligne.',
    terms: [['Quantificateur universel','∀x affirme la propriété pour chaque élément du domaine.'],['Quantificateur existentiel','∃x affirme qu’au moins un élément du domaine possède la propriété.'],['Réciproque','De P ⇒ Q, on obtient Q ⇒ P en inversant hypothèse et conclusion.']]
  },
  'fondements-5': {
    question: 'Quelle méthode choisir pour démontrer une implication ou réfuter une règle universelle ?',
    objectives: ['Construire une preuve directe ou une preuve par contraposée ou par l’absurde.', 'Construire un contre-exemple qui respecte les hypothèses et contredit la conclusion.'],
    exercise: [2, 3, 4],
    method: ['Rédiger et contrôler le point de départ', 'Pour prouver que n² impair entraîne n impair, le départ direct n = 2k + 1 supposerait déjà la conclusion. Par contraposée, on prend n pair, n = 2k. Alors n² = 4k² = 2(2k²), donc n² est pair. Par l’absurde, on ajoute à cette hypothèse n² impair et on obtient une contradiction. Le même calcul peut servir aux deux raisonnements si le rôle des hypothèses est correctement annoncé. Attention : une preuve par contraposée ne consiste pas à prouver la réciproque. Par exemple, être divisible par 4 implique être pair, mais 6 est pair sans être divisible par 4. Rappel : tout entier est pair ou impair par division euclidienne par 2. Dans le transfert, un carré d’un entier pair vaut 4m². Il ne peut différer d’un autre multiple de 4 de seulement 2.'],
    table: [['Preuve directe','Supposer P','Déduire Q.'],['Contraposée','Supposer ¬Q','Déduire ¬P.'],['Absurde','Supposer P et ¬Q','Déduire une contradiction.']],
    quiz: [
      [0,2,'Comment commencer une preuve directe de « divisible par 4 ⇒ pair » ?',['Écrire n = 4k pour un entier k','Écrire n = 2k + 1','Supposer n pair'],0,'La preuve directe traduit l’hypothèse de départ.'],
      [0,3,'Que suppose une preuve par l’absurde de P ⇒ Q ?',['Q seule','P et ¬Q','¬P et Q'],1,'On combine l’hypothèse et la négation de la conclusion.'],
      [1,4,'Quel nombre réfute « tout entier positif impair est premier » ?',['2','7','9'],2,'9 est positif, impair et composé.']
    ],
    seminar: ['Prouve de deux manières que n² impair entraîne n impair, puis teste la règle « tout entier composé est pair ». Explique le rôle de chaque hypothèse et donne un contre-exemple si nécessaire.', ['Par contraposée, n = 2k entraîne n² = 2(2k²), pair (sections 2 et 4).','Par l’absurde, supposer n² impair et n pair donne n² pair et impair (sections 2 et 4).','9 est composé (3 × 3) et impair. C’est un contre-exemple admissible (section 3).']],
    research: 'Compare deux démonstrations du chapitre Exo7. Pour chacune, écris le domaine, les hypothèses et la conclusion, puis explique le choix de méthode sans reprendre le texte.',
    terms: [['Contraposée','Preuve de ¬Q ⇒ ¬P pour établir P ⇒ Q.'],['Raisonnement par l’absurde','On suppose les hypothèses et le contraire de la conclusion pour obtenir une contradiction.'],['Contre-exemple','Cas autorisé qui satisfait l’hypothèse et contredit la conclusion.']]
  },
  'fondements-6': {
    question: 'Comment prouver une formule pour tous les rangs sans vérifier une infinité de cas ?',
    objectives: ['Rédiger une récurrence complète et annoncer son domaine de validité.', 'Repérer le rôle du premier rang et distinguer des essais d’une preuve.'],
    exercise: [2, 3, 5],
    method: ['Choisir la bonne expression au rang suivant', 'Pour une somme, isole son dernier terme. Si Tₙ = 2 + 4 + ⋯ + 2n, alors Tₙ₊₁ = Tₙ + 2(n + 1). Une fois l’hypothèse de récurrence substituée, factorise jusqu’à obtenir la formule attendue au rang n + 1. Pour une inégalité, vérifie aussi le signe des multiplicateurs et les conditions du rang.'],
    table: [['Motif','1, 3, 6','Ces premiers calculs suggèrent une formule.'],['Initialisation','S₁ = 1','Le premier rang est prouvé directement.'],['Hérédité','Sₙ₊₁ = Sₙ + n + 1','On déduit la propriété au rang suivant.']],
    quiz: [
      [0,3,'Pour prouver une propriété pour tout n ≥ 1, quels contrôles sont nécessaires ?',['P(1) et l’hérédité pour tout n ≥ 1','L’hérédité seule','P(1), P(2) et P(3) seulement'],0,'Le premier rang démarre la chaîne et l’hérédité la prolonge.'],
      [1,4,'Si P(n) signifie n ≥ 10, que constate-t-on à partir de 1 ?',['P(1) est vraie','L’hérédité est vraie mais P(1) est fausse','L’hérédité échoue pour n = 10'],1,'Dès que la propriété est vraie, elle reste vraie, mais la chaîne ne peut pas démarrer à 1.'],
      [0,5,'Quel terme ajouter à Tₙ = 2 + 4 + ⋯ + 2n pour obtenir Tₙ₊₁ ?',['2n','n + 1','2(n + 1)'],2,'Le nouveau dernier terme est le double du rang n + 1.']
    ],
    seminar: ['Les premières sommes 1, 1+3 et 1+3+5 valent 1, 4 et 9. Établis la formule Uₙ = n² pour les n premiers impairs positifs, puis explique pourquoi les trois essais ne suffisent pas.', ['Au premier rang, U₁ = 1 = 1² (section 2).','Si Uₙ = n², alors Uₙ₊₁ = n² + (2n + 1) = (n + 1)², pour un n ≥ 1 arbitraire (sections 2 et 4).','Les essais suggèrent la règle. L’initialisation et l’hérédité la prouvent pour chaque n ≥ 1 (sections 1 à 3).']],
    research: 'Compare la récurrence sur les sommes avec une preuve par récurrence de la lecture du MIT. Repère le rang initial, l’hypothèse utilisée et la transition.',
    terms: [['Initialisation','Vérification directe de la propriété au premier rang annoncé.'],['Hérédité','Pour un rang arbitraire autorisé, preuve de P(n) ⇒ P(n + 1).'],['Conjecture','Énoncé suggéré par l’exploration et qui reste à établir.']]
  }
};

function mathSectionLinks(sections) {
  return sections.map(section=>`<a href="#math-section-${section}" data-math-jump>Section ${section}</a>`).join(' · ');
}

function mathExcellenceTable(table,section){
  if(table?.section!==section)return '';
  return `<div class="lesson-table" tabindex="0" role="region" aria-label="${e(table.caption)}">
    <table><caption>${e(table.caption)}</caption><thead><tr>${table.columns.map(label=>`<th scope="col">${e(label)}</th>`).join('')}</tr></thead>
    <tbody>${table.rows.map(([label,...cells])=>`<tr><th scope="row">${e(label)}</th>${cells.map(cell=>`<td>${e(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div>`;
}

const mathFoundationQuizContexts = {
  'fondements-3':{2:'Le départ est {a, b, c}, l’arrivée {1, 2, 3} et les images sont a ↦ 1, b ↦ 1, c ↦ 2.'},
  'fondements-4':{0:'On cherche à comparer m et n dans l’inégalité m > n, pour des entiers naturels.'}
};

const mathFoundationQuizComplements = {
  'fondements-2': [
    [0,1,'Pour montrer que √2 est irrationnel, on suppose √2 = a/b avec une fraction simplifiée. Quelle conclusion contredit cette hypothèse de simplification ?',
      ['Le carré de a est pair.','a et b ont tous deux 2 pour diviseur.','b est strictement positif.'],1,'Le facteur 2 commun à a et b permettrait de réduire la fraction. La parité du seul numérateur n’est pas contradictoire.'],
    [1,3,'On divise deux rationnels a/b et c/d, avec b et d non nuls. Quelle autre condition suffit pour que la division soit définie et donne un rationnel ?',
      ['c doit être non nul.','a doit être différent de 1.','b et d doivent être égaux.'],0,'Si c ≠ 0, le diviseur c/d est non nul. Le quotient ad/(bc) a un numérateur entier et un dénominateur entier non nul.']
  ],
  'fondements-3': [
    [1,1,'On a f(a) = 2 pour une application des inscrits vers les numéros, et g(2) = « B » pour une application des numéros vers les groupes. Que vaut (g ∘ f)(a) ?',
      ['a','2','« B »'],2,'f fournit le numéro 2. g prend ce numéro et fournit le groupe « B ». La composition effectue ces deux opérations dans cet ordre.'],
    [1,4,'Une application de {a,b} vers {1,2,3} est définie par a ↦ 1 et b ↦ 3. Quelles sont ses propriétés ?',
      ['Injective et non surjective.','Surjective et non injective.','Bijective.'],0,'Les deux images sont distinctes, ce qui donne l’injectivité. La valeur 2 est dans l’arrivée et n’a aucun antécédent, ce qui exclut la surjectivité.']
  ],
  'fondements-4': [
    [1,1,'Pour un entier n, être multiple de 10 entraîne être multiple de 5. Comment qualifier la seconde condition pour la première ?',
      ['Suffisante, car 15 est un multiple de 5.','Nécessaire, car tout multiple de 10 est multiple de 5.','Équivalente, car 10 est plus grand que 5.'],1,'Pour que n soit multiple de 10, il faut qu’il soit multiple de 5. Le nombre 15 montre que cette condition ne suffit pas.'],
    [0,3,'On pose A = {1, 3} et B = {2, 3}. Quel a dans A permet de réfuter « pour tout a, il existe b dans B tel que b > a » ?',
      ['a = 1','a = 2','a = 3'],2,'Pour a = 3, aucun élément de B n’est strictement plus grand. Le nombre 2 ne peut pas être choisi comme témoin puisqu’il n’est pas dans A.']
  ],
  'fondements-5': [
    [0,1,'Pourquoi a² + b² ≥ 2ab pour deux réels a et b, et dans quel cas y a-t-il égalité ?',
      ['La différence vaut (a − b)², qui est positive ou nulle et s’annule exactement quand a = b.','La somme de a et b vaut toujours zéro.','La différence vaut (a + b)² et s’annule quand a = −b.'],0,'Développer (a − b)² donne a² − 2ab + b². Un carré réel est nul exactement quand sa base vaut zéro.'],
    [1,4,'On veut réfuter « tout entier positif dont le carré est supérieur à 20 est supérieur à 10 ». Quel entier convient ?',
      ['3','5','11'],1,'5 est positif et 5² = 25 dépasse 20. Pourtant 5 n’est pas supérieur à 10. Le nombre 3 échoue à l’hypothèse et 11 vérifie la conclusion.']
  ],
  'fondements-6': [
    [0,3,'Dans la récurrence pour Sₙ = 1 + 2 + ⋯ + n, on suppose Sₙ = n(n + 1)/2. Quand on ajoute n + 1, quelle expression factorisée obtient-on ?',
      ['n(n + 2)/2','(n + 1)²/2','(n + 1)(n + 2)/2'],2,'On écrit n(n + 1)/2 + 2(n + 1)/2. Mettre n + 1 en facteur donne (n + 1)(n + 2)/2.'],
    [1,4,'Une preuve vérifie P(3) puis P(n) ⇒ P(n + 1) pour tout entier n ≥ 3. Qu’a-t-elle établi ?',
      ['P(n) pour tout entier n ≥ 3.','P(n) pour tout entier n ≥ 1.','P(3) et P(4) seulement.'],0,'La chaîne démarre au rang 3 et atteint chaque entier suivant. Elle ne contient aucune étape qui remonte aux rangs 1 ou 2.']
  ]
};

const mathFoundationSummaries = {
  'fondements-2':'Simplifie l’écriture avant de classer le nombre. Pour une opération, vérifie le domaine des deux entrées, les cas où elle est définie et l’ensemble auquel appartient le résultat.',
  'fondements-3':'Lis d’abord les flèches qui partent et vérifie que chaque départ a une image unique. Lis ensuite les flèches qui arrivent pour repérer les collisions et les valeurs manquantes.',
  'fondements-4':'Fixe les domaines et le moment où chaque témoin est choisi. Pour contester un universel, cherche un témoin qui échoue. Pour une implication, examine le cas où l’hypothèse tient et la conclusion échoue.',
  'fondements-5':'Une preuve directe développe la prémisse, la contraposée part de la conclusion niée, et l’absurde repère deux conséquences incompatibles. Un contre-exemple garde l’hypothèse et contredit la conclusion.',
  'fondements-6':'Vérifie le premier rang, puis établis la transition d’un rang arbitraire au suivant. Ensemble, ces deux étapes couvrent tous les rangs du domaine.'
};

function mathFoundationCourse(lesson,guide) {
  const synthese = ['Synthèse et glossaire',mathFoundationSummaries[lesson.id]||lesson.objective];
  const sections = [...lesson.sections,guide.method,synthese];
  const foundation=/^fondements-/.test(lesson.id);
  const renderSection = ([title,body],index)=>`<section><h3 id="math-section-${index+1}" tabindex="-1">${index+1}. ${title}</h3>
    ${mathCourseParagraphs(body,!foundation)}${mathExcellenceTable(guide.excellenceTable,index+1)}${index===3?`<div class="lesson-table" tabindex="0" role="region" aria-label="Cas commentés">
      <table><caption>Tableau pédagogique original</caption><thead><tr><th scope="col">Cas</th><th scope="col">Repère</th><th scope="col">Interprétation</th></tr></thead>
      <tbody>${guide.table.map(([label,example,meaning])=>`<tr><th scope="row">${label}</th><td>${example}</td><td>${meaning}</td></tr>`).join('')}</tbody></table></div>`:''}
    ${index===sections.length-1?`<dl>${guide.terms.map(([term,definition])=>`<dt>${term}</dt><dd>${definition}</dd>`).join('')}</dl>`:''}</section>`;
  return `<h3>Introduction et problématique</h3><p>${guide.question}</p>
    <h3>Objectifs</h3><ol>${guide.objectives.map(objective=>`<li>${objective}</li>`).join('')}</ol>
    <nav aria-label="Plan de la leçon"><h3>Plan</h3><ol>
      <li>Notions du socle<ol>${lesson.sections.map(([title],i)=>`<li><a href="#math-section-${i+1}" data-math-jump>1.${i+1} ${title}</a></li>`).join('')}</ol></li>
      <li><a href="#math-section-${lesson.sections.length+1}" data-math-jump>${guide.method[0]}</a></li>
      <li><a href="#math-section-${sections.length}" data-math-jump>Synthèse et glossaire</a></li>
    </ol></nav>
    <p><strong>Socle essentiel · 30 à 45 min</strong> · Lis le cours, puis fais le quiz et l’exercice rédigé.</p>
    ${sections.map(renderSection).join('')}
    <p><strong>Approfondissement universitaire · 1 h 30 à 2 h au total</strong> · Ajoute le transfert et le séminaire.</p>
    <details><summary>Recherche facultative · 3 à 5 h au total</summary><p>${guide.research}</p></details>`;
}

function mathFoundationSeminar(key,guide,excellence=false) {
  const [prompt,rubric]=excellence?guide.excellenceSeminar:guide.seminar;
  const id=excellence?'math-seminar-v064':'math-seminar';
  const storage=key+(excellence?'-seminaire-v064':'-seminaire');
  const correction=id+'-correction';
  return `<section data-seminar-key="${e(storage)}"><h3>Séminaire · ${excellence?'Résoudre un dossier inédit':'Justifier une démarche'}</h3>
    <p><strong>Dossier intégré</strong> · ${prompt}</p><p>Repères · ${mathSectionLinks([1,2,3,4])}</p>
    <label for="${id}">Ma réponse au séminaire</label><textarea id="${id}" aria-describedby="${id}-count" maxlength="12000">${e(S.notes[storage])}</textarea>
    <p id="${id}-count"></p>
    <p data-math-seminar-status role="status"></p>
    ${seminarNextSteps(id,{question:seminarQuestionText(prompt),correction,max:6})}
    ${seminarGradeForm(storage, 6)}
    <details id="${correction}"><summary>Corrigé indicatif et barème sur 6</summary>
      ${excellence?'<p data-seminar-need-attempt>Rédige ta réponse pour consulter la démarche commentée.</p>':''}
      <div ${excellence?'data-seminar-model hidden':''}><ol data-seminar-rubric>
      ${rubric.map(item=>`<li>2 points · ${item}</li>`).join('')}
    </ol><p>Toute démarche équivalente, explicitement justifiée, vaut les mêmes points.</p></div></details></section>`;
}

/* Ateliers du cycle I. Les essais restent indépendants des quiz notés. */
function foundationTrial(n,round){
  const k=3+round%10, a=2*k+1;
  switch(n){
    case 1:return {
      title:'Reconstruire une démonstration',
      question:`Montre que la somme de deux multiples de ${k} est un multiple de ${k}. Sélectionne les étapes dans l’ordre logique.`,
      hint:['Commence par traduire « multiple » pour deux entiers quelconques.','Après la factorisation, il reste à vérifier la nature du facteur.'],
      chain:[`Posons x = ${k}u et y = ${k}v avec u et v entiers.`,`En additionnant, x + y = ${k}u + ${k}v.`,`En factorisant, x + y = ${k}(u + v).`,`Comme u + v est entier, la somme est un multiple de ${k}.`],
      why:'Deux indices permettent de traiter des multiples différents. La distributivité fait apparaître le diviseur commun.'};
    case 2:{
      const den=k+1, num=[-k*den,k*den,k*den+1][round%3];
      return {title:'Reconnaître un nombre',question:`Quel est le plus petit ensemble proposé qui contient ${num}/${den} ?`,
        choices:['ℕ','ℤ','ℚ','ℝ'],answer:[1,0,2][round%3],
        hint:['Cherche le quotient et le reste avant de classer.','Un entier négatif est dans ℤ. Ici, 0 appartient à ℕ.'],
        why:num%den?`${num} = ${k} × ${den} + 1. Le quotient vaut ${k} + 1/${den}, rationnel strictement entre deux entiers.`:
          `La division donne ${num/den}. ${num<0?'Ce nombre est entier et négatif, donc hors de ℕ.':'C’est un entier naturel.'}`};
    }
    case 3:{
      const A=[k,k+1,k+3],B=[k+1,k+2,k+3],union=round%2;
      return {title:'Construire un ensemble',question:`A = {${A.join(', ')}} et B = {${B.join(', ')}}. Sélectionne tous les éléments de ${union?'A ∪ B':'A ∩ B'}.`,
        choices:Array.from({length:5},(_,i)=>String(k+i)),answer:union?[0,1,2,3]:[1,3],
        hint:['Pour chaque nombre, pose deux questions. Est-il dans A ? Dans B ?',union?'Une seule présence suffit.':'Il faut deux présences.'],
        why:`${k+1} et ${k+3} sont communs. ${k} appartient seulement à A, ${k+2} seulement à B. ${k+4} est extérieur aux deux.`};
    }
    case 4:{
      const max=k+(round%3)-1;
      return {title:'Trouver un témoin',question:`A = {0, ${k}} et B = {1, ${max}}. La phrase « pour tout x de A, il existe y de B tel que y > x » est-elle vraie ? Si elle est fausse, indique la ligne sans témoin.`,
        choices:['Vraie','Fausse pour x = 0',`Fausse pour x = ${k}`],answer:max>k?0:2,
        hint:['Un même y peut servir plusieurs fois.','Compare le plus grand élément de B à chaque x.'],
        why:`Pour 0, 1 convient. Pour ${k}, le maximum de B vaut ${max}. ${max>k?'Il convient aussi.':'Aucune valeur ne dépasse strictement '+k+'.'}`};
    }
    case 5:return {title:'Réfuter avec précision',question:`« Si un entier positif est multiple de ${k}, alors il est multiple de ${2*k}. » Choisis tous les contre-exemples.`,
      choices:[k-1,k,2*k,3*k,4*k].map(String),answer:[1,3],
      hint:['Écarte d’abord les nombres qui ne vérifient pas l’hypothèse.','Écris chaque multiple sous la forme '+k+' × m. Que se passe-t-il si m est impair ?'],
      why:`${k} et ${3*k} conviennent. ${k-1} échoue dès l’hypothèse. ${2*k} et ${4*k} vérifient la conclusion.`};
    case 6:return {title:'Passer au rang suivant',
      question:`Pour Sₙ = 1 + 3 + … + (2n − 1), on suppose Sₙ = n². Au rang n = ${k}, quel terme faut-il ajouter pour atteindre le carré suivant ?`,
      choices:[a-2,a,a+2].map(String),answer:1,
      hint:['Écris le terme de rang n + 1 en remplaçant n dans 2n − 1.','Développe (n + 1)² et retranche n².'],
      why:`${k*k} + ${a} = ${(k+1)**2}. En général, n² + 2(n + 1) − 1 = (n + 1)². Avec S₁ = 1, le passage suffit pour conclure par récurrence.`};
  }
}
function bindFoundationTrial(content,lesson){
  const root=content.querySelector('[data-foundation-trial]');
  if(!root)return;
  const n=Number(lesson.id.split('-').pop());
  let round=0;
  function render(){
    const makeTrial=n>=19?calculusTrial:n>=13?geometryTrial:n>6?algebraTrial:foundationTrial;
    const t=makeTrial(n,round),multi=Array.isArray(t.answer);
    const order=t.chain?[2,0,3,1]:t.choices.map((_,i)=>i);
    for(let i=0;i<round%order.length;i++)order.push(order.shift());
    root.innerHTML=`<h3 tabindex="-1">${t.title}</h3>
      <p>Essai libre · Série ${round+1} · Sans effet sur tes notes</p>
      <fieldset style="min-inline-size:0"><legend>${t.question}</legend>
      ${order.map(i=>t.chain?`<p><button type="button" data-step="${i}">${t.chain[i]}</button></p>`:
        `<p><label><input type="${multi?'checkbox':'radio'}" name="foundation-choice" value="${i}"> ${t.choices[i]}</label></p>`).join('')}</fieldset>
      ${t.chain?'<ol></ol>':'<button type="button" data-verify>Vérifier mon choix</button>'}
      <p role="status"></p><button type="button" data-hint>Premier indice</button>
      <p data-clue aria-live="polite"></p>
      <details><summary>Voir la démarche</summary><p>${t.chain?t.chain.join(' '):'Réponse attendue · '+[t.answer].flat().map(i=>t.choices[i]).join(', ')+'.'}</p><p>${t.why}</p></details>
      <p><button type="button" data-next>Autre exercice</button></p>`;
    const status=root.querySelector('[role=status]');
    let hints=0;
    root.querySelector('[data-hint]').onclick=ev=>{
      root.querySelector('[data-clue]').textContent=t.hint.slice(0,++hints).join(' ');
      ev.currentTarget.textContent=hints===1?'Deuxième indice':'Indices affichés';
      ev.currentTarget.disabled=hints===2;
    };
    if(t.chain){
      const list=root.querySelector('ol');
      root.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{
        if(+btn.dataset.step!==list.children.length){
          status.textContent=['Il faut encore définir x et y.','Écris la somme avant de la transformer.','Fais apparaître le facteur commun.'][list.children.length];
          return;
        }
        const li=document.createElement('li');
        li.textContent=btn.textContent;
        list.append(li);
        btn.disabled=true;
        status.textContent=list.children.length===4?'Preuve complète. '+t.why:'Étape justifiée. Continue.';
      });
    }else{
      root.querySelector('[data-verify]').onclick=()=>{
        const selected=[...root.querySelectorAll('input:checked')].map(x=>+x.value).sort((a,b)=>a-b);
        status.textContent=!selected.length?'Sélectionne une réponse.':selected.join() === [t.answer].flat().join()?'Exact. '+t.why:'À reprendre. '+t.hint[0];
      };
      root.onchange=()=>{status.textContent='';};
    }
    root.querySelector('[data-next]').onclick=()=>{round++;render();root.querySelector('h3').focus();};
  }
  render();
}

const foundationMock=[
  ['Conjecture et preuve',3,'Un élève observe que 5 − 3 et 9 − 1 sont pairs. Prouve que la différence de deux impairs est toujours paire et explique la limite de ses essais.',
   'Les deux exemples ne couvrent que deux couples (1 pt). Pour k et m entiers quelconques, les impairs s’écrivent 2k + 1 et 2m + 1 (1 pt). La différence vaut 2(k − m), paire puisque k − m est entier (1 pt).'],
  ['Nombres',3,'Classe −12/4, 0,625 et √16 dans le plus petit ensemble possible parmi ℕ, ℤ, ℚ et ℝ. Justifie chaque choix.',
   'Un point par classement justifié. −12/4 = −3 appartient à ℤ et est négatif. 0,625 = 625/1 000 = 5/8 est rationnel non entier, donc dans ℚ. √16 = 4 appartient à ℕ.'],
  ['Applications',3,'De {a, b, c} vers {4, 5, 6}, les images respectives sont 5, 4, 5. Étudie injectivité et surjectivité. Rends la fonction bijective en modifiant une seule image.',
   'a et c ont la même image, ce qui exclut l’injectivité (1 pt). 6 manque, ce qui exclut la surjectivité (1 pt). Envoyer a ou c sur 6 donne exactement un antécédent par valeur (1 pt).'],
  ['Quantificateurs',3,'Pour tout entier relatif x, il existe un entier relatif y tel que 2y > x. Écris la négation puis décide si la phrase initiale est vraie.',
   'La négation dit qu’il existe un entier x tel que pour tout entier y, 2y ≤ x (1 pt pour les quantificateurs, 1 pt pour ≤). La phrase initiale est vraie. Si x est négatif, y = 0 suffit. Si x ≥ 0, prendre y = x + 1 donne 2x + 2 > x (1 pt pour un choix justifié couvrant tous les cas).'],
  ['Contraposée',3,'Pour un entier n, montre par contraposée que si n² est divisible par 4, alors n est pair. Réfute ensuite « si 4 divise ab, alors 4 divise a ou 4 divise b » pour des entiers a et b.',
   'Suppose n impair et vise que 4 ne divise pas n² (1 pt). Alors (2k + 1)² = 4(k² + k) + 1 laisse le reste 1 (1 pt). Avec a = b = 2, le produit vaut 4 mais aucun facteur n’est divisible par 4 (1 pt).'],
  ['Récurrence',5,'Démontre que 4ⁿ ≥ 1 + 3n pour tout entier n ≥ 0. Explique chaque comparaison.',
   'À zéro, 1 = 1 (1 pt). Fixe n ≥ 0 et suppose 4ⁿ ≥ 1 + 3n (1 pt). Multiplier par 4, positif, donne 4ⁿ⁺¹ ≥ 4 + 12n (1 pt). La cible est 1 + 3(n + 1) = 4 + 3n. La différence vaut 9n ≥ 0 (1 pt). L’initialisation et le passage prouvent l’inégalité pour tout n ≥ 0 (1 pt).']
];
function mountFoundationMock(content,cycle=1){
  const exercises=cycle===4?calculusMock:cycle===3?geometryMock:cycle===2?algebraMock:foundationMock;
  const [prefix,storage,numeral,minutes]=[
    ['foundation','fondements','I',30],['algebra','algebre','II',40],['geometry','geometrie','III',45],
    ['calculus','analyse','IV',45]
  ][cycle-1];
  const key='math-'+storage+'-blanc-v1';
  const field=prefix+'-copy';
  const root=document.createElement('section');
  root.className='card';
  root.dataset[prefix+'Mock']='';
  root.innerHTML=`<h3>${cycle>1?"S’entraîner au cycle "+numeral:"Évaluer son raisonnement"}</h3>
    <details><summary>Examen blanc · 45 min · 20 points</summary>
    <p>Rédige les six réponses avant de déplier les solutions. Enregistre ta copie avant de quitter. Ta note d’entraînement reste séparée de l’examen du cycle.</p>
    <ol>${exercises.map(([title,max,q])=>`<li><strong>${title} · ${max} points</strong><p>${q}</p></li>`).join('')}</ol>
    <label for="${field}">Ma copie d’entraînement</label>
    <textarea id="${field}" maxlength="16000" rows="9">${e(S.notes[key]||'')}</textarea>
    <details><summary>Corrigé et autoévaluation</summary>
    ${exercises.map(([title,max,,solution],i)=>`<h4>${i+1}. ${title}</h4><p>${solution}</p>
      <label>Points obtenus sur ${max} <select data-mark><option value="">À noter</option>${Array.from({length:max+1},(_,j)=>`<option>${j}</option>`).join('')}</select></label>`).join('')}
    <p role="status" data-total></p></details></details>
    <p><button type="button" data-official>Passer l’examen du cycle ${numeral+" · "+minutes} min</button></p>`;
  if(cycle>1)content.after(root);
  else content.append(root);
  installSavedAnswer(root.querySelector('textarea'),key);
  root.querySelector('[data-official]').onclick=()=>{showWrittenProjects();jumpToStudySection('project-math-cycle'+cycle+'-examen');};
  const marks=[...root.querySelectorAll('[data-mark]')];
  const saved=(S.notes[key+'-points']||'').split(',');
  function refresh(save){
    const values=marks.map(m=>m.value);
    const count=values.filter(Boolean).length;
    const total=values.reduce((sum,v)=>sum+Number(v),0);
    const ok=!save||auditSave({notes:{...S.notes,[key+'-points']:values.join(',')},noteDates:updatedNoteDates(key+'-points')});
    root.querySelector('[data-total]').textContent=(count===marks.length?'Autoévaluation · '+total+' / 20':count+' / 6 réponses évaluées')+(ok?'':' · Non enregistré');
  }
  marks.forEach((m,i)=>{
    if([...m.options].some(o=>o.value===saved[i]))m.value=saved[i];
    m.onchange=()=>refresh(true);
  });
  refresh(false);
}
