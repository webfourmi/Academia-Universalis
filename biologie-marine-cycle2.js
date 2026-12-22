// Les documents et les modèles sont autonomes. Les chiffres des TP sont fictifs.
const ecosystemSources=[
 [
  [
   "OFB",
   "Posidonie (Posidonia oceanica)",
   "s. d.",
   "https://ofb.gouv.fr/especes/posidonie-posidonia-oceanica",
   "",
   "français",
   "20/12/2026"
  ],
  [
   "OFB",
   "Les herbiers de posidonies",
   "s. d.",
   "https://ofb.gouv.fr/les-herbiers-de-posidonies",
   "",
   "français",
   "20/12/2026"
  ]
 ],
 [
  [
   "NOAA",
   "Coral reef ecosystems",
   "s. d.",
   "https://www.noaa.gov/education/resource-collections/marine-life/coral-reef-ecosystems",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "What is coral bleaching?",
   "s. d.",
   "https://oceanservice.noaa.gov/facts/coral_bleach.html",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NOAA",
   "What is a \"mangrove\" forest?",
   "s. d.",
   "https://oceanservice.noaa.gov/facts/mangroves.html",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "Adaptations to Life in the Estuary: Estuaries Tutorial",
   "s. d.",
   "https://oceanservice.noaa.gov/education/tutorial_estuaries/est07_adaptations.html",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NOAA",
   "What is the intertidal zone?",
   "s. d.",
   "https://oceanservice.noaa.gov/facts/intertidal-zone.html",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "What is a tide pool?",
   "s. d.",
   "https://oceanservice.noaa.gov/facts/tide-pool.html",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NOAA",
   "Kelp Forest",
   "s. d.",
   "https://sanctuaries.noaa.gov/visit/ecosystems/kelpdesc.html",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "What lives in a kelp forest",
   "s. d.",
   "https://oceanservice.noaa.gov/facts/kelplives.html",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NSIDC",
   "Why Sea Ice Matters",
   "s. d.",
   "https://nsidc.org/learn/parts-cryosphere/sea-ice/why-sea-ice-matters",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "Animals of the Ice: Antarctic Krill",
   "s. d.",
   "https://oceantoday.noaa.gov/animalsoftheice_krill/",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NASA",
   "What are Phytoplankton?",
   "s. d.",
   "https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NASA",
   "Ocean Crossroads",
   "s. d.",
   "https://science.nasa.gov/earth/earth-observatory/ocean-crossroads-49492/",
   "",
   "anglais",
   "20/12/2026"
  ]
 ],
 [
  [
   "NOAA",
   "What are abyssal plains?",
   "s. d.",
   "https://oceanexplorer.noaa.gov/ocean-fact/what-are-abyssal-plains/",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "What is \"marine snow\"?",
   "s. d.",
   "https://oceanexplorer.noaa.gov/ocean-fact/marinesnow/",
   "",
   "anglais",
   "20/12/2026"
  ],
  [
   "NOAA",
   "What is the difference between photosynthesis and chemosynthesis?",
   "s. d.",
   "https://oceanexplorer.noaa.gov/ocean-fact/photochemo/",
   "",
   "anglais",
   "20/12/2026"
  ]
 ]
];
const ecosystemCases=[
`herbier-mediterraneen|Méditerranée · Lire un herbier de posidonie|Distinguer couverture, densité et fragmentation pour interpréter une carte de suivi.|Une plante à fleurs peut vivre immergée. Revois les organes des plantes marines au cours 5.
Une prairie sous la surface|Au mouillage, des rubans verts alternent avec du sable. Chaque bouquet de feuilles peut être relié à ses voisins par une tige appelée rhizome. La posidonie est une plante à fleurs endémique de Méditerranée. [1]|Suis mentalement une feuille jusqu’à sa base. Un faisceau rassemble des feuilles, plusieurs faisceaux peuvent appartenir à la même plante. Un comptage de bouquets renseigne donc sur la structure de la prairie. Il ne donne pas le nombre d’individus génétiquement distincts. [1]|Choisis ton unité avant de compter.|Pourquoi dix bouquets ne prouvent-ils pas l’existence de dix individus ?
Le fond se construit|Les feuilles freinent localement les mouvements d’eau. Les particules se déposent entre les faisceaux. Rhizomes, racines et sédiments forment au fil du temps une structure appelée matte. [1, 2]|Les feuilles offrent des surfaces où se fixent d’autres organismes. Entre les faisceaux, de petits animaux trouvent des abris. Si des feuilles disparaissent, le refuge change immédiatement, tandis que des traces de l’ancienne matte peuvent subsister sous le fond. Une photographie du dessus ne renseigne donc que sur une partie du système. [2]|L’herbier transforme son propre habitat.|Quelle information perd-on en photographiant seulement la canopée ?
Mesurer une surface|Sur une photo verticale, pose une grille régulière. Compte une fois chaque point dont le centre tombe sur une feuille vivante. Divise ce nombre par le nombre total de points lisibles et multiplie par 100. Tu estimes le recouvrement.|Deux images peuvent couvrir la même surface verte. Dans la première, la végétation forme une seule tache. Dans la seconde, elle forme de petits îlots. Le pourcentage ignore cette fragmentation. Pour mesurer la densité, il faudrait compter les faisceaux par mètre carré en indiquant si le sable entre les taches est inclus.|Un même pourcentage peut cacher des paysages différents.|Comment représenter la continuité de la prairie sur la grille ?
Une trouée est-elle une cicatrice ?|Une ancre peut arracher des faisceaux. Une trouée peut aussi correspondre à un fond naturellement sableux. La forme seule ne date pas la perturbation. [2]|Retrouve les mêmes stations à profondeur et saison comparables. Confronte un secteur fréquenté et plusieurs secteurs de référence avant et après une modification du mouillage. Si tous les sites régressent, cherche un facteur commun comme une baisse de transparence. Garde les points illisibles dans un décompte séparé pour documenter l’incertitude.|La comparaison dans le temps complète la carte.|Quel résultat affaiblirait l’hypothèse d’un effet local du mouillage ?
Herbier=Prairie sous-marine de plantes à fleurs.|Rhizome=Tige assurant la croissance et la connexion de pousses.|Faisceau=Groupe de feuilles porté par une pousse.|Matte=Accumulation de rhizomes, racines et sédiments.|Recouvrement=Fraction du fond occupée en projection.|Densité=Nombre d’unités par surface définie.|Fragmentation=Division d’un habitat en taches séparées.
Recouvrement|Points sur feuilles|Points lisibles|36|60|60 % de la surface projetée sont couverts, avec la convention de la grille.|On ignore la densité des faisceaux et la cause des trouées.|Après avoir comparé A et B, imagine deux autres stations ayant le même recouvrement. Sont-elles nécessairement équivalentes ?|Compare un bloc continu et de petits îlots. Mesure longueur des bordures et densité en gardant la même échelle.|Le maintien d’une surface verte peut masquer une perte de continuité.
Quelle observation indique une plante à fleurs ?|Des rhizomes et des fleurs|Une couleur verte|Une vie sous l’eau|La reproduction florale distingue cette plante des algues.
Comment tester l’effet d’une interdiction de mouillage ?|Suivre zones réglementées et témoins avant et après|Compter les bateaux une seule fois|Photographier seulement une trouée|Le témoin renseigne sur les changements communs aux sites.
Avec 50 % de couverture, que faut-il ajouter pour décrire le morcellement ?|Une carte de la répartition des taches|Le nom du bateau|Le nombre de points seul|La position des taches conserve une information perdue dans le pourcentage.`,
`recifs-coralliens|Récifs · Quand le corail pâlit|Expliquer le blanchissement et construire un suivi qui distingue stress et mortalité.|Une symbiose associe durablement deux partenaires. Revois la photosynthèse et les cnidaires.
De l’animal au relief|Le polype est un petit animal muni de tentacules. Chez de nombreux coraux bâtisseurs, les polypes d’une colonie déposent un squelette de carbonate de calcium. Les constructions successives contribuent au relief du récif. [1]|Regarde le relief comme une archive. Sous la mince couche vivante peuvent se trouver des constructions bien plus anciennes. Les anfractuosités offrent des refuges à des organismes qui ne participent pas tous à leur fabrication. Un relevé du relief et un relevé de tissu vivant répondent donc à deux questions différentes. [1]|Une colonie vivante et le récif entier sont deux échelles distinctes.|Pourquoi un relief peut-il persister après une mortalité ?
Deux voies pour se nourrir|Dans les récifs tropicaux éclairés, des microalgues logées dans les tissus du corail utilisent la lumière. Une partie de leur production nourrit l’hôte. Le polype peut aussi capturer des proies. [1]|Le partenaire animal fournit un milieu protégé et des produits de son métabolisme. La photosynthèse dépend de la lumière. Cette association aide à comprendre comment les coraux se développent dans certaines eaux pauvres en nutriments. Il existe aussi des coraux profonds dont la nutrition repose sur d’autres voies. [1]|Le polype reste un animal, même quand sa nutrition dépend de la lumière.|Quelle voie alimentaire reste accessible si les symbiotes diminuent ?
Du stress au blanchissement|Un stress thermique peut rompre l’association. Quand les symbiotes ou leurs pigments deviennent rares, le squelette clair apparaît à travers le tissu. Un corail blanchi peut rester vivant. [2]|Si le stress cesse, une récupération est possible. S’il dure, la perte d’apports énergétiques peut conduire à la mortalité. Une baisse de salinité peut aussi provoquer un blanchissement. Une photo pâle motive donc une inspection du tissu et une consultation des mesures environnementales. [2]|Distingue le signe visible, sa cause possible et le devenir de l’animal.|Que vérifier après un épisode de fortes pluies ?
Le piège des survivants|Pour estimer la fréquence du blanchissement parmi les colonies vivantes, divise le nombre de colonies vivantes blanchies par toutes les colonies vivantes examinées. Note séparément les mortes et les absentes.|Si les colonies blanchies meurent avant la visite suivante, leur proportion parmi les vivantes peut diminuer sans aucune récupération. Numérote les colonies, revisite-les et distingue les transitions vers récupération, blanchissement persistant, mortalité ou disparition du champ. Compare ensuite les transitions à profondeur semblable.|Une baisse de fréquence peut cacher des pertes.|Quelle observation établit une récupération individuelle ?
Polype=Unité animale portant bouche et tentacules.|Colonie=Ensemble de polypes associés.|Récif=Construction en relief accumulée au cours du temps.|Symbiote=Partenaire d’une association durable.|Blanchissement=Décoloration liée à la perte de symbiotes ou de pigments.|Mortalité=Décès dans un groupe pendant une période donnée.|Cohorte=Groupe défini suivi au fil du temps.
Fréquence du blanchissement|Vivantes blanchies|Vivantes examinées|18|72|Une colonie vivante sur quatre est blanchie au moment du relevé.|Cette proportion ne prédit ni décès ni récupération.|Une baisse du blanchissement suffit-elle à déclarer le récif rétabli ?|Une colonie peut récupérer ou mourir. Retrouve les mêmes individus et consigne aussi les pertes de suivi.|Le dénominateur peut changer lorsque des colonies meurent.
Que perd un corail privé de ses algues ?|Une source de matière organique|Tous ses tentacules|Son squelette instantanément|Les symbiotes transfèrent une partie de leur production à l’animal.
Que prouve un tissu vivant mais blanc ?|Un blanchissement compatible avec une survie|Une mort certaine|Un rétablissement certain|Il faut suivre la colonie pour connaître son devenir.
Dix colonies pâles disparaissent du relevé. Comment les classer ?|Devenir inconnu avant vérification|Toutes rétablies|Toutes mortes|Une absence dans le relevé ne renseigne pas sur le devenir individuel.`,
`mangroves|Mangroves · Quand les racines modifient le rivage|Relier marée, manque d’oxygène et rôle des racines dans le dépôt de sédiments.|La respiration consomme du dioxygène. La diffusion des gaz est plus lente dans l’eau que dans l’air.
Entre terre et mer|Sur un rivage tropical abrité, la marée recouvre périodiquement le sol. Quand l’eau remplit les pores, l’oxygène atmosphérique y pénètre lentement. La respiration des organismes épuise une partie du stock. [1, 2]|Un arbre peut donc recevoir beaucoup de lumière et rencontrer une contrainte respiratoire dans ses racines. Salinité et oxygène varient avec les apports fluviaux et les marées. Pour séparer ces facteurs, relève la salinité et la durée d’inondation des mêmes placettes. [2]|Un sol humide peut manquer d’oxygène.|Pourquoi une feuille bien éclairée ne suffit-elle pas à diagnostiquer l’état des racines ?
Des architectures différentes|Les racines échasses s’écartent du tronc et contribuent au maintien de certains palétuviers. Chez d’autres, des racines dressées appelées pneumatophores émergent de la vase et facilitent les échanges gazeux. [1, 2]|À marée basse, les parties aériennes peuvent communiquer avec l’air. Une photographie prise à pleine mer peut masquer ces structures. Pour comparer deux espèces, recherche l’origine des racines et leur orientation sur une série d’images prises à différentes hauteurs d’eau. [2]|La fonction d’une racine dépend de sa structure et du moment de la marée.|Comment distinguer une racine échasse d’un pneumatophore sur deux clichés ?
La forêt transforme le courant|Dans un enchevêtrement de racines, l’eau peut ralentir. Des particules en suspension se déposent alors plus facilement. Les espaces entre racines offrent aussi des abris à de jeunes poissons. [1]|Pour comparer les dépôts, expose des collecteurs identiques pendant la même durée et rapporte la masse sèche à leur surface. Un dépôt recueilli aujourd’hui peut être remis en suspension demain. Mesurer un dépôt ponctuel ne permet donc pas de déduire le déplacement durable de la côte.|Distingue dépôt brut et accumulation nette.|Quelle observation montrerait une reprise des particules ?
Une nurserie à démontrer|Voir des juvéniles entre les racines indique qu’ils utilisent ce milieu. Pour savoir si ce milieu contribue au recrutement d’adultes, il faut aussi documenter survie et déplacements.|À durée égale, les poissons sont parfois plus difficiles à compter dans les racines. Associe répétitions, méthode identique et contrôle de visibilité. Une comparaison avec un bord dépourvu de racines doit tenir compte de la profondeur et de la force du courant. Sinon, l’effet attribué aux racines peut refléter la topographie.|Une abondance apparente dépend aussi de la détection.|Comment contrôler la visibilité lors du comptage ?
Palétuvier=Arbre ou arbuste constitutif de la mangrove.|Pneumatophore=Racine dressée favorisant les échanges gazeux.|Racine échasse=Racine oblique reliant le tronc au substrat.|Hypoxie=Faible disponibilité en dioxygène.|Sédimentation=Dépôt de particules initialement en suspension.|Remise en suspension=Retour de particules déposées dans l’eau.|Juvénile=Individu immature après les premiers stades de développement.
Dépôt en une marée|Masse sèche en g|Surface en m²|48|4|On a recueilli 12 g par mètre carré durant cette marée.|Le devenir du dépôt lors de la marée suivante reste inconnu.|Un dépôt élevé prouve-t-il que la forêt gagne du terrain ?|Comparer plusieurs marées, puis vérifier le niveau du sol sur des repères fixes et suivre les pertes.|Un dépôt ponctuel peut être compensé par une érosion ultérieure.
Pourquoi une vase saturée peut-elle devenir hypoxique ?|La respiration consomme le dioxygène plus vite qu’il ne revient|Le sel empêche toute respiration|Les feuilles interceptent tout le vent|Les échanges gazeux sont ralentis dans les pores inondés.
Comment comparer deux pièges de tailles différentes ?|Masse par surface à durée égale|Masse seule|Hauteur de l’arbre le plus proche|Il faut normaliser la surface et contrôler la durée.
Quel indice supplémentaire étaye un rôle de nurserie ?|La survie des jeunes jusqu’au recrutement|Une seule photo de racines|La couleur de la vase|La présence de jeunes ne mesure pas leur contribution à la population adulte.`,
`estran-rocheux|Littoral · Pourquoi les espèces forment-elles des étages ?|Distinguer exposition à l’air, interactions biologiques et biais d’échantillonnage.|Le benthos vit en relation avec le fond. Retrouve dans le cours 6 la fixation de la moule par le byssus.
Une côte qui change deux fois de milieu|Entre haute et basse mer, une bande du littoral alterne immersion et exposition à l’air. Sur un même rivage, un point haut reste souvent émergé plus longtemps qu’un point bas. [1]|La hauteur de marée varie avec la date et le site. Compare deux stations pendant le même intervalle. Si une station passe trois heures à l’air sur six heures de suivi, son temps relatif d’émersion vaut la moitié de la durée observée. Ce résultat décrit la fenêtre choisie, pas nécessairement la journée entière.|Repère toujours le début et la fin du suivi.|Pourquoi comparer des hauteurs sur un même rivage ?
La vie dans une fissure|À l’air libre, un organisme risque de perdre de l’eau. Une fissure ombragée peut conserver de l’humidité. Dans une cuvette, l’eau subsiste mais sa température et sa teneur en oxygène peuvent changer. [2]|Une moule peut resserrer ses valves et limiter les pertes d’eau. Elle réduit alors aussi le courant nécessaire à la filtration. La fixation par le byssus répond à une autre contrainte, l’arrachement par les vagues. Distingue les mécanismes avant de relier une forme à son milieu. [1, 2]|Résister à une contrainte peut limiter une autre fonction.|Quel coût alimentaire prévoir si une moule reste longtemps fermée ?
Deux limites à expliquer|La succession de bandes d’espèces selon la hauteur se nomme étagement. La dessiccation peut contribuer à la limite supérieure. Plus bas, l’espace occupé par des concurrents ou la consommation par des prédateurs peuvent aussi limiter une population. [1]|Deux mécanismes produisent parfois la même absence. Si l’humidité compte, une fissure humide en hauteur pourrait abriter davantage d’individus que la roche nue voisine. Si la compétition compte, la présence dépendra aussi de la place libre. Ces prédictions guident une observation sans déplacer les organismes.|Chaque explication doit conduire à un résultat observable.|Quel contraste permet de comparer deux degrés d’humidité à hauteur égale ?
Un transect reproductible|Imagine une ligne perpendiculaire au rivage. À intervalles réguliers, pose en pensée un cadre de même taille sur des photographies. Compte les individus selon une règle de bord constante et indique le temps d’émersion.|Répète la ligne en plusieurs points de la côte. Dix cadres côte à côte sur une seule ligne documentent surtout cette ligne. Si le haut est toujours ombragé et le bas toujours au soleil, l’effet de la hauteur reste confondu avec celui de l’ombre. Compare des sites où ces configurations diffèrent.|Répéter des mesures et répéter des sites répondent à deux questions différentes.|Comment distinguer un effet d’étage d’un effet d’exposition au soleil ?
Estran=Zone comprise entre les niveaux de basse et de haute mer.|Émersion=Intervalle pendant lequel le point étudié est hors de l’eau.|Dessiccation=Perte d’eau par dessèchement.|Étagement=Répartition en bandes selon la hauteur.|Transect=Ligne de référence pour une série d’observations.|Quadrat=Cadre de surface connue servant à échantillonner.|Compétition=Interaction liée à l’usage d’une ressource limitée commune.
Temps relatif d’émersion|Minutes à l’air|Minutes suivies|90|360|La station est émergée pendant un quart de la fenêtre étudiée.|Le résultat ne décrit pas toutes les marées et ne mesure pas directement le dessèchement.|La hauteur suffit-elle à prévoir la répartition des moules ?|Comparer à même hauteur des fissures et des surfaces nues, puis répéter à plusieurs hauteurs en relevant concurrence et exposition.|Un microhabitat humide peut atténuer la contrainte d’émersion.
Quel couple isole le mieux l’effet de l’ombre ?|Deux roches de même hauteur diversement éclairées|Une falaise haute et une mare basse|Deux côtes à des saisons différentes|On cherche à maintenir la hauteur constante.
Quelle conséquence accompagne la fermeture des valves ?|Une diminution de la filtration|Une augmentation du courant filtré|Une disparition du byssus|La fermeture limite le passage d’eau.
Une espèce manque en bas de l’estran. Que vérifier ?|La prédation et l’espace disponible|Uniquement le dessèchement du haut|Seulement la longueur de la côte|La présence dépend aussi des autres espèces.`,
`forets-kelp|Forêts de kelp · Que reste-t-il quand la canopée disparaît ?|Construire une chaîne d’effets indirects et tester une explication concurrente.|Dans un réseau trophique, distingue celui qui consomme de celui qui est consommé.
Une forêt sans arbres|Sur certaines côtes rocheuses tempérées, de grandes algues brunes forment une forêt sous-marine. Un crampon assure l’ancrage, un stipe soutient les lames. Chez le kelp géant, des flotteurs contribuent à les rapprocher de la surface. [1]|Le crampon et la racine d’une posidonie assurent tous deux un ancrage, mais le kelp absorbe les éléments dissous par sa surface. La ressemblance fonctionnelle ne permet donc pas de ranger les deux organismes dans le même groupe. Compare leur organisation plutôt que leur seule taille. [1]|Le mot forêt décrit une architecture.|Quelle partie comparer au feuillage pour sa fonction photosynthétique ?
Un habitat à trois dimensions|Entre les crampons, autour des stipes et sous la canopée, les abris et l’éclairement diffèrent. Des poissons peuvent trouver refuge dans les lames et des invertébrés vivre près du fond. [1, 2]|Une carte aérienne renseigne surtout sur la surface visible. Après une tempête, une partie des lames peut manquer alors que des structures restent en profondeur. Pour évaluer l’habitat, complète la surface de canopée par un relevé des stipes et des jeunes algues fixées.|Surface visible et biomasse totale ne sont pas interchangeables.|Que manque-t-il à une photo prise depuis la surface ?
Un prédateur qui favorise une algue|Dans certains réseaux du Pacifique Nord, la loutre consomme des oursins. Les oursins broutent les algues. En réduisant la pression de broutage, une prédation plus forte peut favoriser indirectement le kelp. [2]|Écris le signe de chaque effet sur l’organisme suivant. Plus de prédation tend à réduire les oursins, puis moins d’oursins tend à réduire les pertes de kelp. Cette double relation négative produit une influence indirecte positive. Elle suppose que le broutage limite effectivement la forêt et que les autres facteurs restent comparables.|Une cascade est une hypothèse sur plusieurs maillons.|Que prévois-tu si la pression de prédation diminue ?
Comparer des causes|Une baisse de la canopée peut aussi suivre un épisode de forte houle. Pour départager ces explications, cherche la chronologie des vagues, les traces de broutage et les effectifs d’oursins avant la perte. [1, 2]|Rapporte chaque comptage à la surface réellement parcourue. Puis compare des profondeurs et des substrats semblables. Une forte densité observée après la disparition des algues pourrait être une conséquence de leur concentration sur les dernières plaques. Une série temporelle aide à tester l’ordre des événements.|Un effet indirect exige des observations intermédiaires.|Quel résultat fragiliserait le scénario d’un broutage accru ?
Kelp=Grande algue brune formant parfois des forêts.|Crampon=Structure d’ancrage de l’algue.|Stipe=Axe reliant la base aux lames.|Lame=Partie aplatie photosynthétique de l’algue.|Canopée=Étage supérieur formé par les lames.|Broutage=Consommation du couvert végétal ou algal.|Cascade trophique=Effet indirect transmis entre plusieurs niveaux alimentaires.
Densité d’oursins|Oursins dénombrés|Surface en m²|84|12|Sept oursins ont été observés par mètre carré en moyenne.|La densité ne mesure pas la quantité consommée par individu.|Les loutres suffisent-elles à restaurer une forêt de kelp ?|Documenter les trois maillons, contrôler la houle et vérifier la présence de jeunes algues avant de prédire une reprise.|Même un broutage réduit ne garantit pas la croissance si une autre ressource manque.
Que fait le crampon ?|Il ancre le kelp|Il capture les oursins|Il produit un courant de marée|La fixation au substrat aide à résister aux mouvements d’eau.
Quel effet indirect attend-on si les loutres réduisent le broutage ?|Une possibilité de reprise du kelp|Une hausse obligatoire des oursins|La fin des tempêtes|L’effet dépend de la cause limitante.
La surface visible baisse après une tempête. Que mesurer sous l’eau ?|Stipes et jeunes algues encore présents|Uniquement la couleur du ciel|La taille des oiseaux|Le couvert de surface ne résume pas toute la forêt.`,
`banquise-australe|Régions polaires · Le calendrier de la banquise|Relier la durée d’un habitat de glace à la disponibilité saisonnière des ressources.|La photosynthèse exige de la lumière. Une ressource doit être disponible là où se nourrit le consommateur.
Quelle glace observe-t-on ?|La banquise se forme par congélation de l’eau de mer. Une glace issue d’un glacier continental peut aussi flotter après sa rupture. L’origine des deux glaces diffère. L’Arctique est un océan entouré de terres, l’Antarctique un continent bordé par l’océan Austral. [1]|Observe les dates avant de comparer deux cartes. Les saisons sont inversées entre hémisphères. Une faible extension en février n’a donc pas la même signification aux deux pôles. Pour chercher une évolution, compare des mesures définies de façon identique au même moment du cycle annuel. [1]|Une différence saisonnière ne suffit pas à établir une tendance.|À quel mois de l’autre hémisphère comparer approximativement février ?
La face inférieure de la glace|La glace de mer abrite des organismes microscopiques. Des algues associées à sa face inférieure peuvent alimenter le krill antarctique. Le phytoplancton de l’eau libre fournit aussi de la nourriture. [1, 2]|Le retour de la lumière modifie les conditions de production. La glace est à la fois un habitat et une barrière partielle à la lumière. Prévoir l’effet de sa disparition exige de distinguer algues liées à la glace et producteurs de pleine eau. Une hausse de production dans un compartiment ne garantit pas une substitution complète dans l’autre.|La localisation de la nourriture importe autant que son abondance.|Quel compartiment manque si on échantillonne exclusivement l’eau libre ?
Le krill relie plusieurs étages|Le krill antarctique est un crustacé. Des baleines, manchots, phoques et poissons s’en nourrissent. Une variation de la localisation des essaims peut donc modifier l’accès des prédateurs à la nourriture. [2]|Pour un prédateur qui nourrit un jeune depuis une colonie, une proie abondante au loin peut rester peu accessible. Distingue le stock régional du stock situé à portée. Une carte des essaims et des trajets d’alimentation peut départager manque de proies et déplacement des proies.|Une biomasse régionale stable peut masquer une pénurie locale.|Pourquoi une moyenne calculée sur tout l’océan est-elle insuffisante ?
Comparer deux calendriers|Imagine deux bandes de temps. L’une indique les jours où une ressource est disponible, l’autre ceux où le consommateur en a besoin. Compte les jours communs puis rapporte-les à la durée du besoin.|Avec des bornes incluses, du jour 4 au jour 9 il y a six jours. Si la ressource cesse au jour 6, seuls les jours 4, 5 et 6 coïncident. Cette mesure ignore la quantité consommée chaque jour et les proies de remplacement. Elle quantifie une occasion de rencontre.|La coïncidence temporelle ne mesure pas la ration.|Comment vérifier qu’une autre ressource compense le décalage ?
Banquise=Glace constituée à partir d’eau de mer.|Glacier=Masse de glace continentale issue de neige accumulée.|Algue de glace=Organisme photosynthétique lié à la glace.|Krill=Crustacé planctonique appartenant aux euphausiacés.|Essaim=Regroupement dense d’individus mobiles.|Phénologie=Étude du calendrier des événements biologiques.|Chevauchement=Durée commune à deux périodes définies.
Concordance des calendriers|Jours communs|Jours de besoin|12|30|La ressource est accessible pendant 40 % des jours de besoin.|Ce résultat ne donne ni la ration ni la survie du krill.|Une production annuelle stable peut-elle coïncider avec une pénurie ?|Décaler le pic de nourriture par rapport au besoin, puis examiner les solutions de remplacement à la bonne distance.|Un total annuel conserve la quantité et efface les dates.
Comment se forme la banquise ?|Par congélation d’eau de mer|Par rupture exclusive des glaciers|Par accumulation de coquilles|L’origine distingue banquise et glace continentale.
Quel régime est compatible avec le cours ?|Algues de glace et phytoplancton|Glace minérale uniquement|Manchots adultes|Le krill exploite plusieurs sources de nourriture.
Une ressource arrive après la période de besoin. Quel est le chevauchement ?|Zéro jour|Toute la période|La moitié de la période|Les deux intervalles ne partagent aucune date.`,
`haute-mer|Haute mer · Que voit le satellite ?|Interpréter une image de couleur de l’océan sans confondre pigment, biomasse et production.|Les producteurs du plancton utilisent lumière et nutriments. Un stock se mesure à un instant, un flux sur une durée.
Une mer bleue peut manquer de ressources|Le phytoplancton vit dans la couche éclairée. Une eau transparente laisse pénétrer la lumière, mais la croissance dépend aussi de la disponibilité en nutriments, notamment azote et phosphore. [1]|Quand les cellules assimilent les nutriments près de la surface, le stock dissous peut diminuer. Une partie de la matière organique coule puis se décompose plus bas. Les nutriments ainsi régénérés ne redeviennent accessibles aux cellules de surface que si le transport les y ramène. [1, 2]|Les maxima de lumière et de nutriments ne coïncident pas nécessairement.|Pourquoi une eau très claire peut-elle contenir peu de phytoplancton ?
Le paradoxe du mélange|Une superposition de couches de densités différentes freine les échanges verticaux. Le brassage peut apporter des nutriments vers la surface, mais aussi entraîner des cellules sous la zone bien éclairée. [1, 2]|Imagine deux saisons. Pendant la première, les réserves sont renouvelées, mais la lumière moyenne reçue par les cellules est faible. Pendant la seconde, la couche mélangée devient moins profonde. Les cellules peuvent alors profiter des réserves avant leur épuisement. L’effet du brassage dépend donc des conditions initiales.|Un apport de nutriments ne garantit pas une croissance immédiate.|Que mesurer en plus des nitrates après un coup de vent ?
Du signal au pigment|Un satellite mesure la lumière qui lui parvient. La couleur de l’eau permet d’estimer une concentration en chlorophylle dans la couche superficielle. Les observations de terrain aident à interpréter ce signal. [1, 2]|Deux populations peuvent contenir la même quantité de pigment et différer par la taille, le nombre ou la teneur en pigment des cellules. Une image ne donne pas directement la diversité des espèces ni la vitesse de fixation du carbone. Sous un nuage, la donnée peut manquer. Une case vide ne vaut pas zéro.|Précise ce qui est mesuré et ce qui est déduit.|Comment tester l’idée que deux taches vertes contiennent les mêmes espèces ?
Comparer deux stations|Pour comparer deux concentrations strictement positives, divise la valeur de la station A par celle de B dans la même unité. Un rapport de trois signifie que A contient trois fois la concentration de B. Il ne donne pas une vitesse.|Consulte la carte de l’Atlantique Nord de la NASA [2]. Recherche les fronts et les limites entre masses d’eau. Pour tester une hypothèse de mélange, compare des profils de température, de nutriments et de chlorophylle de part et d’autre du front, à date proche du passage du satellite.|Un contraste spatial ne décrit pas l’évolution d’une seule station.|Quel relevé mettrait en évidence un maximum sous la surface ?
Stratification=Superposition de couches de densités différentes.|Couche mélangée=Couche brassée aux propriétés relativement homogènes.|Nutriment=Élément assimilable nécessaire à la croissance.|Chlorophylle=Pigment impliqué dans la photosynthèse.|Biomasse=Quantité de matière vivante dans un espace défini.|Production primaire=Formation de matière organique par les producteurs pendant une durée.|Front=Zone de transition entre masses d’eau.
Rapport de chlorophylle|Station A en µg/L|Station B en µg/L|3|2|La concentration en A vaut 1,5 fois celle de B.|Le rapport ne mesure ni la production de carbone ni le nombre d’espèces.|Une carte de chlorophylle suffit-elle pour classer deux régions par productivité ?|Comparer des mesures de production sur une même durée et des profils verticaux. Contrôler date, nébulosité et différences de pigmentation.|Une forte concentration peut résulter d’une accumulation passée.
Que peut apporter le mélange vertical ?|Des nutriments régénérés en profondeur|Une lumière permanente|La disparition de toute perte|Le brassage remet en contact des couches différentes.
Une case est masquée par un nuage. Quelle valeur inscrire ?|Donnée manquante|Zéro cellule|La valeur maximale|L’absence de signal exploitable ne mesure aucune concentration.
Quel relevé estime directement une production ?|Du carbone fixé par surface et par jour|Une couleur à midi|Le nombre de pixels verts|Une production inclut une durée.`,
`plaines-abyssales|Abysses · D’où vient la nourriture ?|Distinguer le transfert de matière depuis la surface et la production chimiosynthétique locale.|Un producteur fixe du carbone minéral. Un consommateur se nourrit de matière organique déjà constituée.
Une plaine dans le noir|Les plaines abyssales sont de vastes étendues profondes souvent recouvertes de sédiments fins. La lumière solaire n’y permet pas la photosynthèse. On y observe pourtant des organismes sur le fond et dans le sédiment. [1]|Une vidéo de quelques mètres carrés ne montre qu’une fraction du peuplement. Les petits organismes enfouis échappent à la caméra. Pour comparer deux secteurs, note surface filmée, hauteur de caméra et résolution. Une absence à l’image peut venir de la taille des organismes ou de leur position dans le fond.|Un fond peu animé à l’écran peut héberger une faune discrète.|Quel type d’organisme une caméra tournée vers le fond détecte-t-elle mal ?
Une neige qui nourrit|Débris de plancton, pelotes fécales et autres particules s’agrègent et descendent. Des organismes interceptent cette neige marine. Les microbes transforment une partie de la matière organique pendant sa chute. [2]|Un piège à particules mesure ce qui franchit une profondeur par unité de surface et de temps. Le flux tend à diminuer lorsque la consommation et la décomposition retirent du carbone aux particules. Des courants peuvent aussi déplacer les particules latéralement. Deux pièges superposés ne suivent pas forcément le même paquet d’eau. [2]|La profondeur du piège fait partie du résultat.|Quelle hypothèse fais-tu en associant les deux pièges à une même colonne ?
Une autre source d’énergie|Au voisinage de certaines sources hydrothermales, des microorganismes utilisent l’énergie de réactions chimiques pour fabriquer de la matière organique à partir de carbone minéral. Le sulfure peut fournir des électrons. [3]|Distingue la source du carbone et celle de l’énergie. Un microorganisme chimiosynthétique et une algue peuvent utiliser du carbone minéral. Leurs sources d’énergie diffèrent. L’existence de foyers de production locale ne justifie pas d’étendre ce modèle à toutes les plaines profondes. [1, 3]|Les sources hydrothermales sont des habitats particuliers.|Pourquoi la seule profondeur ne permet-elle pas de conclure à la chimiosynthèse ?
Établir un bilan|Calcule le flux profond divisé par le flux supérieur, puis multiplie par 100. Tu obtiens une efficacité apparente de transfert entre ces niveaux. Pour calculer l’écart de flux, soustrais au contraire les deux mesures dans la même unité.|Le modèle suppose une collecte comparable, des fenêtres compatibles avec la durée de chute et peu d’apports latéraux. Si le piège du bas reçoit davantage, conserve le résultat. Examine transport horizontal, décalage temporel et efficacité des appareils. Une anomalie signale qu’il faut vérifier une hypothèse.|Un écart de flux ne désigne pas le processus qui l’a produit.|Pourquoi un rapport supérieur à 100 % mérite-t-il une enquête ?
Plaine abyssale=Vaste fond océanique profond à faible relief.|Neige marine=Ensemble de particules et agrégats en chute.|Détritivore=Consommateur de matière organique morte.|Flux particulaire=Quantité de particules traversant une surface par durée.|Reminéralisation=Transformation de matière organique en composés minéraux.|Chimiosynthèse=Production organique alimentée par une énergie chimique.|Source hydrothermale=Site de sortie de fluides chauffés dans le sous-sol océanique.
Transfert apparent|Flux profond en mg C/m²/j|Flux supérieur en mg C/m²/j|12|80|Le flux profond représente 15 % du flux supérieur.|L’écart de 68 mg C/m²/j ne peut être attribué en totalité à la consommation sans contrôler les transports.|La vie profonde est-elle indépendante de la surface ?|Distinguer un détritivore utilisant la neige marine et une communauté alimentée par production locale. Rechercher la provenance de la matière et celle des réactifs.|L’obscurité locale reste compatible avec des apports issus de la photosynthèse.
Que mesure un piège à particules ?|Une quantité collectée par surface et par durée|La population entière du fond|La profondeur de la photosynthèse|Le piège échantillonne une partie du flux descendant.
Quel mécanisme permet une production locale près de certaines sources ?|La fixation du carbone grâce à une énergie chimique|La photosynthèse solaire à toute profondeur|La seule chute de particules|La neige apporte une matière déjà produite.
Un rapport de flux dépasse 100 %. Que faire ?|Vérifier décalage temporel et apports latéraux|Remplacer le résultat par 100 %|Déduire une absence de respiration|Les pièges ne suivent pas nécessairement les mêmes particules.`
];

// Chaque expérience compare deux relevés. Les effectifs inclus dans le total ne peuvent le dépasser.
const ecosystemMeasures=[
 [100,' %',24,80,21,30,'Comparer deux grilles de taille différente','Conserve le nombre de points verts et double les points lisibles.'],
 [100,' %',6,40,12,40,'Recompter les survivantes','Garde le nombre de blanchies fixe et diminue le nombre de vivantes.'],
 [1,' g/m²',15,3,36,6,'Changer la surface des collecteurs','Double à la fois la masse et la surface.'],
 [100,' %',45,150,60,120,'Changer la fenêtre d’observation','Garde le temps à l’air fixe et ajoute une heure sous l’eau.'],
 [1,' individus/m²',20,5,45,9,'Changer la taille du quadrat','Double les effectifs et la surface, puis seulement les effectifs.'],
 [100,' %',9,12,8,16,'Décaler le pic de nourriture','Réduis les jours communs sans modifier la durée du besoin.'],
 [1,'',7,2,4,2,'Comparer les stations','Inverse les concentrations A et B puis multiplie les deux rapports.'],
 [100,' %',15,50,20,40,'Faire varier les pertes apparentes','Augmente le flux profond au-delà du flux supérieur.']
];
const ecosystemLabs={};
const ecoNumber=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
const ecosystemStudies=[
 [
  "Ceccherelli, Campo et Milazzo",
  "Short-term response of the slow growing seagrass Posidonia oceanica to simulated anchor impact.",
  2007,
  "https://pubmed.ncbi.nlm.nih.gov/17175019/",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Morais et coll.",
  "Dangerous demographics in post-bleach corals reveal boom-bust versus protracted declines",
  2021,
  "https://www.nature.com/articles/s41598-021-98239-7",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "USGS",
  "Differential rates of vertical accretion and elevation change among aerial root types in Micronesian mangrove forests",
  2003,
  "https://www.usgs.gov/publications/differential-rates-vertical-accretion-and-elevation-change-among-aerial-root-types",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Helmuth et Hofmann",
  "Microhabitats, Thermal Heterogeneity, and Patterns of Physiological Stress in the Rocky Intertidal Zone",
  2001,
  "https://www.journals.uchicago.edu/doi/10.2307/1543615",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Ecology Letters",
  "Alternations in the foraging behaviour of a primary consumer drive patch transition dynamics in a temperate rocky reef ecosystem",
  2022,
  "https://onlinelibrary.wiley.com/doi/10.1111/ele.14064",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Thorpe, Tarling et Murphy",
  "Circumpolar patterns in Antarctic krill larval recruitment: an environmentally-driven model",
  2019,
  "https://www.bas.ac.uk/data/our-data/publication/circumpolar-patterns-in-antarctic-krill-larval-recruitment-an-environmentally-driven-model/",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Mahadevan et coll.",
  "Eddy-driven stratification initiates North Atlantic spring phytoplankton blooms.",
  2012,
  "https://pubmed.ncbi.nlm.nih.gov/22767922/",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ],
 [
  "Deep Sea Research II",
  "Temporally-resolved mechanisms of deep-ocean particle flux and impact on the seafloor carbon cycle in the northeast Pacific",
  2020,
  "https://www.sciencedirect.com/science/article/pii/S0967064519302395",
  "Article de recherche · résumé ou texte selon accès.",
  "anglais",
  "20/12/2026"
 ]
];
const ecosystemEvidence=[
 ['Pourquoi simuler une ancre plutôt que comparer deux plages ?','Ceccherelli et ses collègues ont reproduit une perturbation d’ancrage à petite échelle. Cette approche permet de fixer le type de dommage et de suivre les pousses proches. Elle ne reproduit pas toutes les trajectoires des chaînes ni des mouillages répétés pendant des années. Pour interpréter une série de photos, sépare la surface retirée de la rupture de continuité entre pousses.'],
 ['Pourquoi faut-il retrouver les colonies individuellement ?','Sur la Grande Barrière, le suivi de 1 069 colonies appartenant à Acropora et aux Porites massifs a couvert trois épisodes de blanchissement sur une période allant jusqu’à cinq ans. Les stratégies de croissance, mortalité et recrutement diffèrent selon les groupes. Le retour d’une couverture élevée peut donc associer croissance des survivantes et apparition de nouvelles colonies.'],
 ['Pourquoi distinguer épaisseur déposée et altitude du sol ?','En Micronésie, les chercheurs ont placé des couches repères et des tiges pour comparer les dépôts et les variations de niveau du sol dans trois forêts. Une couche neuve peut s’ajouter pendant que le sol sous-jacent se tasse. Il faut une référence extérieure pour distinguer ces processus et interpréter l’évolution du rivage.'],
 ['La température de l’eau suffit-elle à prévoir la chaleur subie par une moule ?','Helmuth et Hofmann ont comparé des modèles de moule sur des surfaces orientées différemment et dans une cuvette. À marée basse, la température du corps simulé pouvait évoluer autrement que celle de l’eau. Les capteurs reproduisent une exposition thermique, tandis que le stress physiologique demande un indicateur biologique complémentaire.'],
 ['Voir plus d’oursins signifie-t-il que des jeunes viennent de naître ?','Dans le sud de la baie de Monterey, des adultes quittant leurs refuges ont pu expliquer une grande partie de la hausse initiale du nombre d’oursins visibles en 2014. Si les individus deviennent plus faciles à détecter, un comptage augmente même sans recrutement équivalent. Compare les tailles et inspecte les refuges avant de conclure.'],
 ['Une sortie de modèle équivaut-elle à un comptage de larves ?','Thorpe et ses collègues ont modélisé les conditions favorables au recrutement larvaire autour de l’Antarctique. Pour une ponte en janvier, leur modèle donne un recrutement dans le détroit de Bransfield neuf années sur douze. Ces résultats dépendent des hypothèses sur la survie hivernale. Un contrôle indépendant consisterait à comparer les prévisions à des observations régionales.'],
 ['La surface doit-elle nécessairement se réchauffer pour qu’une floraison débute ?','Dans l’Atlantique Nord subpolaire, Mahadevan et ses collègues ont confronté observations et modèle tridimensionnel. Des tourbillons peuvent organiser des couches de densités différentes avant le réchauffement saisonnier. Dans cette étude, la floraison en taches commence vingt à trente jours avant ce que donnerait le seul réchauffement. Ce délai ne constitue pas un calendrier universel.'],
 ['Que perd-on en regroupant les particules sur une longue période ?','Dans le Pacifique nord-est, des observations d’images à intervalles de deux heures ont été comparées à des collectes conventionnelles. Les images ont permis de mieux distinguer des arrivées brèves de matière et de les relier aux variations de consommation au fond. Le flux de carbone est estimé à partir des images, ce qui suppose une conversion entre apparence des agrégats et quantité de carbone.']
];

function marineInquiry(text,k,{cycle,measures,sourcesByLesson,evidenceByLesson,studies,comparisons,labs}){
 const [[id,title,goal,prerequisite],...rows]=text.split('\n').map(s=>s.split('|'));
 const steps=rows.slice(0,4);
 const glossary=rows[4].map(t=>t.split('='));
 const [metric,x,y,a,b,meaning,limit,seminar,argument,conclusion]=rows[5];
 const [factor,unit,m,n,u,v,lab,instruction]=measures[k];
 const bounded=factor===100&&(cycle!==2||k!==7);
 const calc=([num,den])=>bounded&&Number(num)>Number(den)?'Impossible ici. La partie ne peut pas dépasser le total.':
  ecoNumber(num/den*factor)+unit+(cycle===2&&k===7&&Number(num)>Number(den)?' · Examiner apports latéraux et synchronisation des pièges.':'');
 const formula=x+' ÷ '+y+(factor===100?' × 100':'');
 const work=(num,den)=>num+' ÷ '+den+(factor===100?' × 100':'')+' = '+calc([num,den]);
 const delta=value=>ecoNumber(value)+(factor===100?' points de pourcentage':Math.abs(value)===1?unit.replace('individus','individu').replace('suspects','suspect'):unit);
 const sources=sourcesByLesson[k];
 sources.forEach((s,j)=>s[4]=steps[j][3]+' '+steps[j][4]);
 const sections=steps.map(([heading,lead,detail],i)=>[(i+1)+'. '+heading,detail]);
 sections.push(['5. Vérifier son résultat',formula+'. '+work(m,n)+'. '+(bounded?'Une partie du total représente entre 0 et 100 %.':'Indique les unités des deux mesures avant de diviser.')],['6. Synthèse',conclusion+' '+limit]);
 marineReading[id]=steps.map(([heading,lead,,tip,q],i)=>[i,heading,lead,tip,q]);
 marineMethods[id]={title:metric,steps:[
 ['Définir les deux mesures','Le premier terme est « '+x+' ». La référence est « '+y+' ». Utilise un dénominateur strictement positif.',formula,work(m,n)+'.'],
 ['Comparer les deux relevés','Calcule chaque indicateur séparément. Un écart négatif signifie que le premier est inférieur au second.','Écart A moins B = premier indicateur − second indicateur', 'Le premier exemple donne '+calc([m,n])+'. Pour le second, '+work(2*u,2*v)+'. On obtient donc '+ecoNumber(m/n*factor)+' − '+ecoNumber(u/v*factor)+' = '+delta((m/n-u/v)*factor)+'. '+conclusion],
 ['Éprouver le résultat',steps[3][3],'Observation → hypothèse → vérification',steps[2][2]]
 ],check:['Si les deux mesures sont doublées, comment change le résultat ?',work(2*m,2*n)+'. Le rapport est inchangé.']};
 const [problem,evidence]=evidenceByLesson[k];
 if(cycle===2&&k===0)sources.push(['Parcs nationaux de France','Herbier de posidonie','s. d.','https://parcsnationaux.fr/explorer-comprendre/flore/herbier-de-posidonie','Identifier les organes et les enjeux de protection.','français','20/12/2026']);
 sources.push(studies[k]);
 const ref=sources.length;
 sections[3][1]+='\n\n'+problem+' '+evidence+' ['+ref+']';
 const reference=Number(a)/Number(b)*factor;
 const [other,total]=comparisons[k];
 const difference=reference-other/total*factor;
 const readingNote={
  'haute-mer':'A et B désignent ici deux relevés successifs. Dans chaque relevé, divise la concentration de la station A par celle de la station B. Compare ensuite ces deux rapports sans unité. ',
  'recifs-coralliens':'A et B désignent deux dates successives sur le même récif. Seules les colonies vivantes sont comptées à chaque date. ',
  'plaines-abyssales':'A et B correspondent à deux paires de pièges. Dans chaque paire, le piège profond est placé sous le piège supérieur. '
 }[id]||'';
 const interpretation={
  'herbier-mediterraneen':'A est plus couvert que B. À recouvrement égal, des îlots dispersés et une prairie continue peuvent avoir des longueurs de bordure différentes.',
  'recifs-coralliens':'La baisse peut résulter de la disparition de colonies blanchies du groupe des survivantes.',
  'haute-mer':'Le rapport entre les stations double entre le premier relevé et le second.',
  'plaines-abyssales':'Dans le relevé A, la différence de flux vaut 80 − 12 = 68 mg C/m²/j. Elle est distincte de la différence de 7 points entre les deux rapports.',
  'corail-carbone':'B fournit la masse la plus élevée, 45 mg contre 36 mg en A, soit 9 mg de plus malgré une fraction transférée plus faible.',
  'algues-materiaux':'A présente le meilleur rendement, mais B fournit 18 kg contre 15 kg en A. Le choix pour un même usage reste ouvert.',
  'fonds-sonar':'A montre la densité observée la plus élevée, même si B compte deux éponges de plus.',
  'suivi-littoral':'Les visites positives sont plus fréquentes en A. Une eau plus claire peut simplement faciliter le repérage.'
 }[id];
 const task=readingNote+'Relevé A · '+x+' = '+a+', '+y+' = '+b+'. Relevé B · '+x+' = '+other+', '+y+' = '+total+'.';
 const correction='A. '+work(a,b)+'. '+meaning+' B. '+work(other,total)+'. A moins B donne '+delta(difference)+'. '+(interpretation?interpretation+' ':'')+limit+' '+argument;
 labs[id]={title:lab,intro:'Simulation sur données fictives. '+instruction+' Prédis le résultat avant de déplacer les curseurs.',inputs:[['eco-x',x,cycle===2&&k===6?1:0,Math.max(100,2*a,2*m,other),1,m],['eco-y',y,1,Math.max(100,2*b,2*n,total),1,n]],calc,correction:work(m,n)+'. '+limit+' '+conclusion};
 function question([prompt,correct,d1,d2,explanation],i){
  const choices=[d1,d2],pos=(k*2+i)%3;choices.splice(pos,0,correct);return [prompt,choices,pos,explanation];
 }
 const term=glossary[1],alt=glossary[3];
 const quizItems=[question(rows[6],0),question(['Quel terme correspond à cette définition ? '+term[1],term[0],glossary[4][0],glossary[6][0],term.join(' — ')],1),
 question(rows[7],2),question([metric+' · '+x+' = '+u+', '+y+' = '+v+'. Quel résultat obtiens-tu ?',calc([u,v]),ecoNumber(u/v*factor/2)+unit,ecoNumber(u/v*factor*2)+unit,work(u,v)],3),
 question(['Quelle définition convient à « '+alt[0]+' » ?',alt[1],glossary[2][1],glossary[5][1],alt.join(' — ')],4)];
 const rubric=['Mécanisme écologique · 6 points','Appui sur les relevés · 4 points','Explication concurrente · 4 points','Protocole de vérification · 4 points','Conclusion nuancée · 2 points'];
 const seminarCorrection=conclusion+' '+steps[2][2]+' '+correction+' '+steps[3][2];
 marineDocumentGuides[id]=[[1,steps[0][4],steps[0][2]],[2,steps[1][4],steps[1][2]],[ref,problem,evidence]];
 return {id,title,goal,prerequisite,ecosystemLab:labs[id],sections,glossary,plan:steps.map(([t],i)=>[i,t]),sources,revision:1,cycle,
 campusSpaces:['Laboratoire','Atelier','Cabinet de recherche'],
 diagram:['Enquête simulée · '+metric,['Relevé',x,y],[['A',a,b],['B',String(other),String(total)]]],
 dossier:'Distingue le mécanisme décrit dans les documents [1, 2] des valeurs fictives utilisées dans le TD.',
 activity:'Données simulées. '+(cycle>=3?instruction+' ':'')+task+'\nCalcule « '+metric+' » pour chaque relevé en appliquant la méthode. Donne l’écart A moins B'+(factor===100?' en points de pourcentage':'')+'.\nInterprète le résultat et propose un contrôle face à cette question. '+seminar,
 correction,correctionAfterAttempt:true,quiz:quizItems[0],quizItems,quizSections:[[0,1],[0,1,2,3],[1,2,3],[4],[0,1,2,3]],
 seminar:seminar+' En 250 à 350 mots, explique le mécanisme, mobilise les deux relevés du TD, discute une autre explication et propose une vérification qui pourrait changer ta conclusion.',
 seminarCorrection,assessmentGuide:{quiz:2,exercise:[2,4],seminar:[1,2,3],rubric,answer:seminarCorrection},
 research:problem+' Confronte l’étude ['+ref+'] aux documents [1] et [2]. Relève une observation, une inférence et une mesure qui manque. Précise où et quand la recueillir.',
 flashcards:glossary.map(([name,def])=>['Que signifie « '+name+' » ?',def]),
 review:'J+1 · '+steps[0][4]+' J+3 · Refais les calculs sans le modèle. J+7 · '+seminar,
 revisionQuestions:steps.map((s,i)=>({kind:'recall',prompt:s[4],answer:s[2],notionIds:glossary.map(g=>g[0]).slice(i,i+2),difficulty:'application',remediation:'Reprendre « '+s[0]+' ».'})),
 examItem:[id,...question(rows[8],[1,0,2,2,0,1,0,2][k])]};
}

const ecosystemLessons=ecosystemCases.map((text,k)=>marineInquiry(text,k,{
 cycle:2,measures:ecosystemMeasures,sourcesByLesson:ecosystemSources,evidenceByLesson:ecosystemEvidence,
 studies:ecosystemStudies,comparisons:[[35,70],[12,60],[55,5],[120,300],[48,8],[21,35],[9,3],[8,100]],labs:ecosystemLabs
}));
const marineCycleTwoIds=ecosystemLessons.map(l=>l.id);
marineBiologyCourse.lessons.push(...ecosystemLessons);
marineBiologyCourse.title='Biologie marine · Fondements et écosystèmes';
marineBiologyCourse.introduction='Deux cycles disponibles, seize cours et deux examens sur 20. Les cycles III et IV restent à venir.';
const marineCycleTwoExam={
 id:'biologie-marine-cycle2-examen',title:'Biologie marine · Examen universitaire du cycle II (90 min)',course:'biologie-marine',minutes:90,a1Graded:true,
 question:'Huit questions, étude comparative de deux côtes et synthèse sur les sources de matière organique.',
 rubric:['QCM · 1 point chacun · 8 points','Herbiers · calculs 2 points, comparaison 2 points, critique 2 points · 6 points','Synthèse · mécanismes 2 points, exemples liés 2 points, protocole et limites 2 points · 6 points'],
 assessmentQuiz:ecosystemLessons.map(l=>l.examItem),
 document:['Suivi fictif · Restrictions de mouillage dans la baie A seulement entre T0 et T1. Grilles photographiques à profondeur et saison comparables.',['Baie','Date','Points sur feuilles','Points lisibles'],[['A','T0','60','100'],['A','T1','84','120'],['B','T0','55','100'],['B','T1','60','100']]],
 analysisPrompt:'Calcule les quatre recouvrements. Compare les variations en points de pourcentage puis soustrais la variation de B de celle de A. La réglementation a-t-elle causé le changement ? Donne une autre hypothèse et une amélioration du suivi.',
 synthesisPrompt:'Une communauté vivant dans le noir dépend-elle de la lumière ? Relie haute mer, plaine abyssale et sources hydrothermales. Distingue source de carbone et source d’énergie. Propose deux observations et indique leurs limites.',
 analysisCorrection:[['Mesure · 2 points','Divise chaque nombre de points sur feuilles par le total lisible. A passe de 60 % à 70 % (84 ÷ 120), B de 55 % à 60 %.'],['Contraste · 2 points','A gagne 10 points, B en gagne 5. L’écart de variations est de +5 points. Comparer les nombres bruts aurait ignoré le changement de grille.'],['Inférence · 2 points','Le gain supplémentaire est compatible avec la réglementation. Une variation locale de transparence pourrait aussi intervenir. Suivre plusieurs baies témoins et réglementées, plusieurs années avant et après.']],
 synthesisCorrection:[['Mécanismes · 2 points','Le phytoplancton utilise la lumière pour fixer du carbone minéral. Des microbes peuvent fixer du carbone minéral grâce à l’énergie de réactions chimiques.'],['Lien entre milieux · 2 points','Une part de la production de surface descend sous forme de neige marine et nourrit des détritivores. Une source hydrothermale peut aussi entretenir une production locale. Ces voies peuvent coexister.'],['Épreuve et limites · 2 points','Comparer des flux de particules à plusieurs profondeurs et des mesures de fixation du carbone dans le noir près et loin des sources. Les courants déplacent les particules. Une activité locale ne donne pas sa part dans le régime de chaque animal.']],
 correction:'Le corrigé présente les huit réponses motivées, le calcul du contraste entre les baies et une synthèse sur les deux origines de la matière organique.'
};

// Trois représentations par cours, dont un contre-exemple et un calcul transférable.
const ecosystemFigures=[
 [['Tache continue','Îlots séparés'],'Six mailles vertes dans chaque grille. La disposition change, le nombre reste le même.',[['Feuilles','frein'],['Dépôts','particules'],['Matte','fond']], 'Les feuilles ralentissent localement le courant. Les sédiments s’ajoutent aux racines et aux rhizomes.'],
 [['Vivantes','Blanchies'],'Parmi douze colonies vivantes, trois sont blanchies. Le groupe de droite est inclus dans celui de gauche.',[['Stress','chaleur'],['Algues','perte'],['Corail','pâleur']], 'La pâleur est un signe de stress. Le devenir de la colonie exige une seconde visite.'],
 [['Abrité','Exposé'],'Chaque case représente un piège. Les cases vertes dépassent un même seuil de dépôt pendant une marée.',[['Racines','obstacle'],['Courant','ralenti'],['Dépôt','favorisé']], 'Une partie du sédiment déposé peut repartir à la marée suivante.'],
 [['Haut','Bas'],'Douze intervalles de durée égale. En vert, les intervalles pendant lesquels la roche est à l’air.',[['Marée','retrait'],['Valves','fermeture'],['Filtration','réduite']], 'Une économie d’eau pendant l’émersion s’accompagne d’un coût alimentaire.'],
 [['Site A','Site B'],'Une case verte correspond à un oursin dans des quadrats de même surface. Une grappe peut laisser une partie du fond libre.',[['Loutres','davantage'],['Oursins','moins'],['Kelp','favorisé']], 'Effet indirect possible dans un réseau où le broutage limite la croissance.'],
 [['Besoin','Ressource'],'Du premier au douzième jour, lis chaque grille ligne par ligne. Trois jours verts sont communs aux deux séries.',[['Glace','habitat'],['Algues','nourriture'],['Krill','consommateur']], 'Une voie alimentaire sous la banquise parmi plusieurs voies possibles.'],
 [['Surface','Profondeur'],'Chaque case verte figure une unité de pigment dans un volume identique. Un maximum profond peut échapper au satellite.',[['Mélange','transport'],['Sels','apport'],['Cellules','croissance']], 'La croissance dépend aussi du temps passé dans la lumière.'],
 [['Piège haut','Piège bas'],'Une maille verte représente une unité de carbone collectée pendant une durée identique sur la même surface.',[['Surface','débris'],['Chute','agrégats'],['Fond','détritivores']], 'Les organismes de pleine eau interceptent une partie des particules avant leur arrivée au fond.']
];
function ecosystemFigure(id,i,{fig,flow,bars,label}){
 const k=marineCycleTwoIds.indexOf(id);
 if(k<0||i>2)return '';
 const [names,caption,chain,explanation]=ecosystemFigures[k];
 if(i===1)return flow(explanation,chain,'Relation simplifiée · voir les documents du cours');
 const [factor,unit,m,n,u,v]=ecosystemMeasures[k];
 if(i===2){
  const values=[m/n*factor,u/v*factor];
  return bars(ecosystemLabs[id].title+' · Comparaison des deux exemples résolus de la méthode.',values.map((z,j)=>['Exemple '+(j+1),z,ecoNumber(z)+(unit===' %'?' %':'')]),150/Math.max(...values),'Données simulées'+(unit?' · '+unit:' · rapport sans unité'));
 }
 const masks=[['111011100000','101001011010'],['111111111111','010000011000'],['111111011011','010001001000'],['111111111000','111000000000'],['111011100000','001010010000'],['111111000000','000111111000'],['010000001000','111110101011'],['111111111100','010001000000']][k];
 return fig(caption,masks.map((mask,j)=>{
  const left=23+j*178;
  return label(left+67,30,names[j])+[...mask].map((bit,n)=>`<rect x="${left+n%4*34}" y="${45+Math.floor(n/4)*34}" width="30" height="30" rx="4" fill="${bit==='1'?'#117466':'#d0e0e5'}"/>`).join('')+label(left+67,164,[...mask].filter(x=>x==='1').length+' / 12');
 }).join(''),'Exemple fictif · lire de gauche à droite');
}
