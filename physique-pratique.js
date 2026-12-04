/* Activités conçues pour faire retrouver, choisir et réutiliser un modèle, sans indice dans l’énoncé. */
const physicsPractice = {
 'intro-physique':[
  'Variable contrôlée et limites du modèle',
  'Deux équipes n’obtiennent pas les mêmes durées pour la même balançoire. Quelles observations permettraient de savoir si elles mesurent la même chose avant de remettre en cause le modèle ?',
  'Vérifier que chacune mesure un retour à la même position dans le même sens, puis comparer longueur, amplitude et méthode de chronométrage. Plusieurs cycles par mesure réduisent le poids du temps de réaction. Une différence de protocole peut expliquer l’écart sans invalider le modèle.',
  'En serre, les bacs du fond poussent plus vite. Ils sont à la fois plus chauds et plus éclairés. Propose un test qui permette de départager ces explications. Quel résultat ne suffirait toujours pas à conclure ?',
  'Comparer des bacs identiques dans un plan qui fait varier un seul facteur à la fois, par exemple deux températures sous le même éclairage, puis deux éclairages à température fixée. Répéter et comparer des croissances sur une même durée. La comparaison fond/entrée, qui change les deux facteurs, ne suffit pas ; une interaction possible demande de croiser les deux facteurs.'],
 mesures:[
  'Biais, dispersion et comparabilité',
  'Une balance indique exactement 203 g chaque fois pour une référence de 200 g. Une autre indique 198, 200 et 202 g. Laquelle est la plus régulière ? Laquelle retrouve le mieux la référence en moyenne ? Explique pourquoi ce sont deux questions.',
  'La première est plus régulière sur ces essais, mais sa moyenne est décalée de +3 g. La seconde a une étendue de 4 g et une moyenne de 200 g. On ne conclut pas sur toute la gamme de la balance avec un seul étalon.',
  'Deux capteurs d’un aquarium diffèrent de 0,7 °C. Tu veux savoir si le bassin se réchauffe réellement ou si un capteur s’est décalé. Quelles comparaisons ferais-tu, et qu’est-ce qu’une série très régulière ne permettrait pas de prouver ?',
  'Comparer simultanément au même endroit à une référence, puis échanger les emplacements et répéter dans le temps. Un écart qui suit le capteur indique un possible décalage. Un changement vu par la référence et les deux capteurs appuie une variation réelle. Des lectures groupées n’impliquent pas l’exactitude.'],
 'maths-physicien':[
  'Choisir ce que représente une pente',
  'Sur un graphe position–temps, deux courbes se croisent. Leurs pentes à cet instant sont différentes. Que partagent les mobiles et que ne partagent-ils pas ?',
  'Ils partagent position et instant au croisement, dans le même référentiel. La pente représente la vitesse suivant l’axe : des pentes différentes signifient des vitesses différentes. Ne pas lire la hauteur du point comme une vitesse.',
  'Deux relevés de volume dans une cuve donnent A : 12 L puis 18 L en 3 min et B : 20 L puis 24 L en 1 min. Quel remplissage est le plus rapide sur sa durée ? Que manque-t-il pour savoir lequel varie en cours de route ?',
  'Comparer les variations par unité de temps : A donne 2 L/min et B 4 L/min. B a le débit moyen le plus élevé, non parce que son volume final est supérieur. Il faut des relevés intermédiaires pour savoir si le débit est constant.'],
 referentiels:[
  'Décrire un mouvement par rapport à quelque chose',
  'Un sac reste immobile sur le tapis d’un convoyeur qui passe devant toi. Explique comment deux témoins peuvent donner des vitesses différentes sans désaccord sur les faits.',
  'Pour un témoin lié au tapis le sac est immobile. Pour l’autre, lié au sol, il a la vitesse du tapis. Les deux descriptions indiquent des référentiels différents ; le choix et l’orientation des axes rendent la comparaison possible.',
  'Dans un canal, une bouée dérive à 0,4 m/s vers l’aval et un kayak se maintient devant un pont. À quelle vitesse le kayak avance-t-il par rapport à l’eau ? Quelle hypothèse fais-tu sur la bouée et le courant ?',
  'Choisir l’aval positif. Si la bouée suit le courant local, l’eau vaut +0,4 m/s par rapport à la rive. Le kayak est à 0 par rapport à la rive, donc à −0,4 m/s par rapport à l’eau. Vent et courant non uniforme limitent l’usage de la bouée comme témoin.'],
 'vitesse-acceleration':[
  'Accélération et changement de direction',
  'Deux cyclistes gardent la même célérité ; l’un roule droit, l’autre entre dans un virage. Peuvent-ils tous les deux avoir une accélération nulle ? Pourquoi ?',
  'Non. La vitesse est un vecteur. Dans le virage sa direction change, même si sa norme reste constante. En ligne droite sans changement de norme ni de sens l’accélération est nulle.',
  'Les positions d’un chariot à 0, 1, 2 et 3 s sont 0, 4, 7 et 9 m. Un autre chariot couvre 3 m chaque seconde. Lequel ralentit ? La même distance totale permet-elle de trancher ?',
  'Le premier parcourt 4, 3 puis 2 m par seconde : la vitesse moyenne sur chaque intervalle diminue. Le second avance à rythme moyen constant sur ces fenêtres. Ils couvrent 9 m chacun ; la distance totale seule ne révèle pas l’évolution, et les relevés discrets n’excluent pas des variations à l’intérieur d’une fenêtre.'],
 'prevoir-mouvement':[
  'Découper le mouvement et contrôler son modèle',
  'Après son arrêt, que devient l’application continue de la formule du freinage si elle prédit une vitesse négative ? Pourquoi ne suffit-il pas de changer le signe ?',
  'La formule supposait le même régime de freinage jusqu’à l’arrêt. Au-delà, le modèle doit changer selon ce qui arrive réellement. Le signe négatif signifie un mouvement inverse dans le modèle, pas une vitesse à transformer arbitrairement en valeur positive.',
  'Un tapis transporte une boîte. Son relevé de vitesse vaut 0 à 0 s, 0,6 m/s à 2 s, puis 0,6 m/s à 5 s ; les segments du relevé sont rectilignes. Peut-on déduire qu’elle a parcouru 3 m ? Justifie sans prendre la dernière valeur comme moyenne.',
  'Sur les deux premières secondes, aire triangulaire : 2 × 0,6 / 2 = 0,6 m. Ensuite aire rectangulaire : 3 × 0,6 = 1,8 m. Total 2,4 m. Multiplier la vitesse finale par toute la durée supposerait une vitesse constante dans les deux phases.'],
 forces:[
  'Distinguer bilan des forces et action-réaction',
  'Une table exerce une force sur un livre. Quel objet reçoit la force partenaire ? Pourquoi cette paire ne s’annule-t-elle pas dans le bilan du livre ?',
  'Le partenaire agit sur la table : c’est la force exercée par le livre sur elle. Une somme de forces ne peut déterminer l’accélération du livre qu’avec les forces qui agissent sur lui, dont son poids et l’action de la table.',
  'Dans un ascenseur, une balance affiche brièvement plus que lorsque tu es immobile, puis retrouve sa valeur habituelle alors que la cabine monte. Que peux-tu conclure pendant le premier puis le second intervalle ? Distingue ce qu’on sait de l’accélération et de la vitesse.',
  'Sur la personne, la balance mesure la force normale N. Avec le haut positif, N − mg = ma. Si N dépasse mg, l’accélération pointe vers le haut, ce qui ne suffit pas à identifier le sens de la vitesse. Si N = mg ensuite, l’accélération est nulle et la montée peut continuer à vitesse constante. Le poids ne change pas dans ce modèle.'],
 'gravitation-chute':[
  'Chute libre et rôle du milieu',
  'Dans le vide, deux objets très différents sont lâchés sans vitesse au même endroit. Pourquoi l’objet plus lourd ne prend-il pas d’avance ?',
  'Dans le modèle local, le poids et l’inertie augmentent ensemble avec la masse : ma = mg donne la même accélération. Le résultat suppose le même départ et une seule action significative, la gravité.',
  'Deux petites capsules de même masse mais de formes différentes donnent le même temps de chute dans une enceinte vidée d’air et des temps différents dans l’air. Une équipe affirme que leur masse explique l’écart. Comment examiner cette affirmation avec les résultats disponibles ?',
  'Les masses sont les mêmes. Le changement de milieu et l’écart uniquement dans l’air orientent vers une force liée à l’air et à la forme, pas vers une différence de pesanteur. Refaire en gardant hauteur, départ et orientation sous contrôle, puis examiner la répétabilité.'],
 'frottements-equilibre':[
  'Adhérence : réaction variable jusqu’à un seuil',
  'Un meuble immobile reçoit une petite poussée horizontale. Le frottement vaut-il nécessairement sa valeur maximale ? Comment savoir ce qui change si l’on pousse plus fort ?',
  'Sous le seuil d’adhérence, le frottement équilibre la poussée et s’ajuste. La borne μₛN est un maximum. Au-delà de cette borne, l’équilibre ne peut plus être maintenu par l’adhérence.',
  'Un classeur glisse sur une étagère inclinée, mais reste en place si on réduit l’angle. Coller un second classeur identique au-dessus suffirait-il à empêcher le départ, si le contact et le matériau du dessous ne changent pas ?',
  'Dans le modèle de Coulomb, la composante le long de la pente vaut mg sin θ et la borne vaut μₛmg cos θ. La masse se simplifie dans la condition tan θ ≤ μₛ : doubler la masse ne suffit pas. Des déformations ou une modification du contact changeraient le modèle.'],
 energie:[
  'Choisir le système et identifier les transferts',
  'Une force s’exerce sur un mobile perpendiculairement à son déplacement. Explique ce qu’elle peut changer et ce qu’elle ne change pas par son travail.',
  'Son travail est nul car le produit scalaire force–déplacement est nul. Elle peut changer la direction de la vitesse. Pour prévoir la norme de la vitesse, il faut aussi considérer le travail des autres forces.',
  'Une caisse glisse jusqu’à la même hauteur sur deux rampes. A est courte et rugueuse ; B est longue et presque lisse. Suffit-il de connaître la hauteur pour savoir laquelle arrive avec la plus grande vitesse, à départ identique ? Quel renseignement changerait la décision ?',
  'La gravité fournit le même travail pour la même variation de hauteur. L’énergie cinétique finale dépend aussi du travail des frottements. La longueur ne tranche pas seule et « presque lisse » n’est pas une valeur. Comparer les pertes par mesure des vitesses ou par estimation du frottement intégré sur chaque trajet.'],
 'conservation-energie':[
  'Suivre l’énergie qui semble disparaître',
  'Un mobile remonte moins haut après un aller-retour sur une piste. Pourquoi cela n’invalide-t-il pas la conservation de l’énergie ?',
  'L’énergie mécanique du mobile diminue, mais une partie est transférée vers l’énergie interne du mobile et de la piste, éventuellement vers le son ou l’air. Il faut préciser les frontières du système avant de parler de conservation.',
  'Deux appareils reçoivent chacun 90 J. A élève un objet en lui donnant 54 J d’énergie potentielle ; B lui en donne 60 J. Lequel transfère davantage au soulèvement utile ? Peut-on conclure que l’autre a simplement « détruit » le reste ?',
  'B fournit le plus d’énergie utile au soulèvement : 60 contre 54 J, soit 67 % contre 60 % environ. Si départs/arrêts et entrées sont comparables, le reste va notamment à l’échauffement ou à d’autres transferts. Les pertes pour l’usage ne sont pas une destruction d’énergie.'],
 'quantite-mouvement':[
  'Choisir le bilan convenant à une interaction',
  'Deux chariots s’accrochent après un choc isolé. Quelle grandeur se conserve pendant le choc ? Pourquoi ne gardent-ils pas nécessairement la même énergie cinétique totale ?',
  'La quantité de mouvement totale se conserve si l’impulsion extérieure est négligeable. L’accrochage peut transformer une partie de l’énergie cinétique en déformation, chaleur ou son. L’énergie totale et l’énergie cinétique ne désignent pas la même chose.',
  'Sur une table quasi sans frottement, deux patins initialement solidaires sont immobiles. Un élastique entre eux se détend ; le patin léger part plus vite. Ce résultat suggère-t-il une force extérieure ? Que faudrait-il mesurer pour décider ?',
  'Comparer les quantités de mouvement m₁v₁ et m₂v₂ avec leurs sens. La somme peut rester nulle si leurs valeurs sont opposées : la petite masse a alors une plus grande vitesse. L’énergie cinétique provient de l’élastique. Une somme nettement non nulle malgré les incertitudes ferait rechercher une impulsion extérieure.'],
 'etats-matiere':[
  'États de la matière et validité du modèle',
  'Pourquoi une même quantité de matière peut-elle presque remplir tout un récipient à l’état gazeux, mais occuper peu de volume à l’état liquide ?',
  'Dans un gaz peu dense, les constituants sont beaucoup plus espacés en moyenne et se répartissent dans le volume disponible. Dans un liquide ils restent proches ; une compression modérée change peu le volume. Ne pas supposer que les molécules grossissent.',
  'Une seringue bouchée dont le piston peut coulisser contient soit de l’air, soit de l’eau sans bulle. Quelle observation permet de les distinguer sans voir l’intérieur ? Quel artefact pourrait tromper ?',
  'Sous une même poussée modérée, le volume d’air diminue nettement plus que celui de l’eau. Observer le déplacement après stabilisation, sans ouvrir l’embout. Une bulle d’air dans l’eau ou une fuite pourrait imiter de la compressibilité.'],
 'pression-fluides':[
  'Pression, profondeur et force résultante',
  'Deux récipients ouverts ont des formes très différentes. À même profondeur dans la même eau au repos, leurs pressions diffèrent-elles ? Décris les conditions de ta réponse.',
  'Non. La pression hydrostatique vaut pression de surface plus ρgh. Elle dépend de la profondeur et de la masse volumique, pas du volume d’eau total, si les surfaces sont à la même pression.',
  'Deux vitres de même aire sont immergées dans le même bac, l’une verticale, l’autre horizontale, leurs centres à même profondeur. Pour une seule face exposée à l’eau, leurs forces totales diffèrent-elles ? Qu’est-ce qui change sur la vitre verticale ?',
  'Dans un liquide au repos et de densité constante, la pression croît linéairement avec la profondeur. Pour ces surfaces planes, la pression moyenne est celle du centre : même force en norme, mais direction normale à chaque vitre. Sur la verticale elle n’est pas uniformément répartie ; sur l’horizontale, oui.'],
 'agitation-thermique':[
  'Température et énergie d’un ensemble',
  'Deux récipients d’eau à la même température ont des volumes très différents. Explique pourquoi on ne peut pas en déduire qu’ils représentent la même réserve d’énergie thermique.',
  'La température caractérise l’état thermique, relié au mouvement microscopique, et est la même dans les deux récipients. La quantité totale de matière diffère. Pour une même baisse de température dans les mêmes conditions, le plus grand volume peut céder plus d’énergie.',
  'Tu peux utiliser un petit volume d’eau très chaude ou un grand volume d’eau tiède pour réchauffer un objet. Suffit-il de comparer les deux températures ? Indique ce qu’il faut encore connaître pour décider.',
  'Le sens du transfert dépend de l’écart de température avec l’objet. La quantité transférable et la température finale dépendent aussi des masses, des capacités thermiques, des pertes et du but choisi. Ne pas confondre température initiale et énergie disponible.'],
 'chaleur-changements':[
  'Chaleur qui transforme l’état',
  'À pression constante, que devient l’énergie fournie à un corps pur pendant un changement d’état où sa température reste stable ?',
  'Elle accompagne le changement d’état ; dans le modèle à pression constante, la chaleur latente décrit le transfert nécessaire par unité de masse. Une température stable ne signifie pas un transfert nul.',
  'Deux pochettes à la même température contiennent respectivement un matériau déjà liquide et un mélange solide-liquide. Elles reçoivent le même apport d’énergie. Quel relevé permet de distinguer les situations sans ouvrir les pochettes ?',
  'Suivre la température dans le temps. Pour un corps pur en transition et à pression fixée, un palier accompagne la transformation jusqu’à épuisement d’une phase ; le liquide seul se réchauffe. L’isolation et la nature du contenu comptent : un palier n’identifie pas un matériau à lui seul.'],
 'thermodynamique-premier':[
  'Distinguer apport de chaleur, travail reçu et variation interne',
  'Un échantillon dans une enceinte isolée voit son énergie interne augmenter pendant qu’on lui fournit un travail mécanique. Est-ce contraire à l’isolation thermique ?',
  'Non. L’isolation limite le transfert par chaleur, pas nécessairement le travail. Avec le travail reçu positif, ΔU = Q + Wreçu. Si Q est négligeable, l’augmentation s’explique par le travail reçu.',
  'Deux expériences donnent la même hausse de température à une même masse d’eau : A chauffe le récipient, B l’agite avec une pale entraînée et bien isolée. Peut-on dire que l’eau a reçu autant de chaleur dans les deux cas ?',
  'Non : pour les mêmes états de l’eau, les variations d’énergie interne sont comparables, mais la cause du transfert diffère. En A, il entre surtout de la chaleur ; en B, du travail de la pale. Préciser le système eau seule et les pertes éventuelles.'],
 'entropie-second':[
  'Comprendre le sens d’un processus et ses limites',
  'Deux corps isolés ensemble arrivent à la même température. Le retour spontané aux températures initiales est-il permis par la conservation de l’énergie seule ? Suffit-elle pour prédire ce retour ?',
  'La conservation de l’énergie ne distingue pas un sens si les bilans sont inversés. Le second principe impose la croissance de l’entropie totale dans cet échange spontané : le retour des températures séparées n’a pas lieu sans autre intervention.',
  'Une machine maintient un compartiment froid en rejetant de la chaleur dans une pièce plus chaude. Est-ce un contre-exemple au sens spontané du transfert ? Quel élément manque à une description qui ne suit que les deux températures ?',
  'Le transfert du froid vers le chaud ne se produit pas spontanément ici : la machine reçoit du travail électrique. Il faut inclure machine, source de travail et rejets ; l’entropie du seul compartiment ne représente pas celle de l’ensemble.'],
 'oscillations-pendules':[
  'Périodicité et domaine de validité',
  'Un pendule est lâché une fois très près de la verticale, une fois très loin. La formule de petite amplitude prédit-elle correctement les deux périodes sans vérification ?',
  'Non. Pour une petite amplitude, la durée dépend surtout de L et g dans le modèle idéal. Pour une grande excursion, l’approximation qui rend le mouvement harmonique devient moins fiable : comparer mesures et modèle.',
  'Une horloge à pendule ralentit dans une autre salle. Pour départager un changement de longueur et une grande amplitude de balancement, quelles données comparerais-tu plutôt que de régler l’horloge au hasard ?',
  'Relever longueur et amplitude, mesurer plusieurs périodes à petite amplitude pour isoler l’effet de longueur, puis comparer à grande amplitude sans changer la longueur. La persistance de l’écart à petite amplitude laisse d’autres facteurs, comme le mécanisme, à contrôler.'],
 ondes:[
  'Comparer mesure temporelle et mesure spatiale',
  'Deux capteurs fixes voient chacun six oscillations par seconde, mais les crêtes des deux ondes ne sont pas espacées pareil. Leur vitesse est-elle forcément la même ?',
  'Non. À fréquence égale, la vitesse de propagation v = λf varie avec la longueur d’onde. Compter les crêtes dans le temps ne suffit pas à connaître leur séparation dans l’espace.',
  'Un moteur entraîne des vagues à fréquence stable. Après l’entrée dans une autre zone, les crêtes se rapprochent. Une personne dit que le moteur tourne moins vite. Que conclure si le comptage des crêtes au passage reste inchangé ?',
  'Le comptage inchangé donne une fréquence identique, contrairement à l’idée du moteur ralenti. La diminution de λ indique une diminution de la vitesse de propagation dans la zone, dans le régime étudié. À un passage permanent entre milieux, la fréquence est fixée par la source.'],
 'son-acoustique':[
  'Suivre un trajet sonore et distinguer signal et distance',
  'Pourquoi un écho renseigne-t-il sur une distance, mais demande de connaître autre chose que le temps affiché ?',
  'Il faut la vitesse du son dans le milieu et le trajet effectué. Avec émission et réception au même endroit et un obstacle devant, on parcourt un aller-retour : la distance est vΔt/2. Plusieurs obstacles peuvent donner plusieurs retards.',
  'Deux microphones espacés de 3,4 m enregistrent un claquement aligné avec eux, le premier 10 ms avant le second. On prend une vitesse du son de 340 m/s le long de la ligne des microphones. Une personne prend 10 ms pour le retour d’un écho. Est-ce justifié ? Que permet vraiment cette mesure ?',
  'Les 10 ms comparent deux arrivées, pas un aller-retour. À environ 340 m/s, l’écart de trajets est 3,4 m ; avec une source alignée du côté du premier micro, cela est compatible avec l’écartement. On n’en déduit pas la distance absolue du claquement sans une autre mesure.'],
 'interference-diffraction':[
  'Distinguer deux causes d’étalement et de motifs',
  'Un faisceau traverse une seule fente étroite et s’étale. Est-il indispensable d’ajouter une deuxième fente pour expliquer cet étalement ? Pourquoi ?',
  'Non. Une ouverture seule produit de la diffraction. Avec deux ouvertures cohérentes, la superposition des ondes ajoute des renforcements et des annulations suivant leur différence de phase.',
  'Dans un montage optique virtuel à deux fentes, l’écran présente des bandes fines sous une enveloppe large. Que comparer en masquant une fente pour expliquer séparément motif fin et étalement général ?',
  'Avec une seule fente, l’enveloppe due à la diffraction subsiste mais les franges fines de la paire disparaissent. Garder la largeur et la distance à l’écran fixes. La disparition des franges ne signifie pas que le faisceau ne s’étale plus.'],
 'reflexion-refraction':[
  'Suivre la lumière à une interface',
  'Si un rayon arrive perpendiculairement à une surface transparente, que peut changer au passage même s’il ne change pas de direction ?',
  'Dans un milieu d’indice différent, sa vitesse de phase et sa longueur d’onde changent, mais la fréquence est fixée par la source. La transmission normale ne dévie pas la direction dans le modèle usuel.',
  'En regardant de biais un repère au fond d’un bassin, tu le vois à une position apparente différente. Quand le bassin est vidé, l’écart cesse. Propose un tracé qualitatif et indique ce que la profondeur apparente n’établit pas.',
  'Tracer le rayon de l’objet vers l’œil : en allant de l’eau à l’air il s’écarte de la normale. L’œil prolonge le rayon reçu en ligne droite, ce qui donne une position apparente. La lecture visuelle ne mesure pas directement la profondeur réelle : angle et indices doivent être connus.'],
 'lentilles-images':[
  'Distinguer projection et image apparente',
  'Une lentille convergente rapproche les rayons en sortie dans certains réglages. Que faudrait-il observer pour dire que l’image est réelle, plutôt que seulement visible à l’œil ?',
  'Les rayons convergent réellement au point image. Un écran placé au bon endroit reçoit une image nette. Une image virtuelle est l’endroit d’où les rayons semblent provenir : un écran à cet endroit ne la reçoit pas.',
  'Avec la même lentille, tu veux d’abord projeter un objet sur du papier, puis t’en servir comme loupe. Que dois-tu changer et comment vérifier que les deux dispositifs n’ont pas le même type d’image ?',
  'Pour projeter, placer l’objet au-delà de la focale et déplacer l’écran jusqu’à la netteté. Pour la loupe, placer l’objet avant le foyer : l’œil voit une image virtuelle ; un écran ne reçoit pas cette image nette. Une lentille convergente ne donne pas une image réelle dans tous les cas.'],
 'charges-coulomb':[
  'Sens des forces électriques et rôle de la distance',
  'Deux charges opposées voient leur distance doubler, sans changer de signe. Qu’est-ce qui change dans l’interaction et qu’est-ce qui ne change pas ?',
  'Elles continuent de s’attirer, mais la norme de la force est divisée par quatre dans le modèle de charges ponctuelles. Inverser le signe de l’une changerait le sens, sans changer la norme si sa valeur absolue reste la même.',
  'Entre deux charges positives identiques fixées symétriquement, on place une minuscule charge positive au milieu. Une personne dit qu’il n’y a là aucune interaction. Que montrerait un léger déplacement vers la charge de gauche ?',
  'Au centre, deux interactions non nulles se compensent. Juste à gauche du centre, la répulsion de gauche devient plus forte, la résultante pointe donc vers la droite. Cela décrit la direction sur cet axe, pas la stabilité dans toutes les directions.'],
 'champ-potentiel':[
  'Distinguer champ local, potentiel et énergie',
  'Une charge d’essai change de signe au même endroit. Le champ dû aux sources a-t-il changé ? Et la force, et l’énergie potentielle ?',
  'Pour une charge d’essai qui ne perturbe pas les sources, le champ et le potentiel sont inchangés. La force qE et l’énergie potentielle qV changent de signe pour deux charges opposées de même valeur absolue et une même référence de V.',
  'Une carte montre partout 12 V dans une région. Une autre montre des valeurs allant de 2 à 10 V d’un bord à l’autre. Où un déplacement local peut-il impliquer un effet du champ ? Pourquoi « 12 V » à lui seul ne tranche-t-il pas ?',
  'Le champ est lié à la variation locale de potentiel, pas à une tension absolue. Un potentiel constant dans la région idéale implique E = 0 à l’intérieur. La seconde carte montre une variation et donc un champ quelque part ; son détail dépend du profil spatial.'],
 'courant-resistance':[
  'Lire une relation électrique plutôt qu’un seul point',
  'Un dipôle présente 2 V pour 0,1 A et 4 V pour 0,2 A. Ces chiffres prouvent-ils qu’il est ohmique pour toute tension ?',
  'Ils donnent le même rapport U/I = 20 Ω dans ces conditions. C’est compatible avec un comportement ohmique sur le domaine mesuré, sans preuve pour une autre température ou une tension plus élevée.',
  'Deux composants virtuels donnent la même intensité à 2 V. Quand la tension double, le courant double pour A, mais augmente de moitié pour B. Peut-on les remplacer l’un par l’autre dans une simulation qui balaie plusieurs tensions ?',
  'Non. Ils ont une réponse identique à 2 V, pas la même caractéristique. A est compatible avec un comportement ohmique entre les points ; B ne garde pas le même U/I. Pour remplacer un modèle, vérifier la courbe et l’intervalle d’utilisation.'],
 'kirchhoff-circuits':[
  'Relier observations aux nœuds et aux branches',
  'À un nœud, 60 mA arrivent et 10 mA repartent par la première branche. Combien repartent par la seconde en régime permanent, et quelle hypothèse justifie le bilan ?',
  'Il reste 50 mA : le nœud n’accumule pas de charge dans le modèle en régime permanent. Choisir les sens avant d’écrire le bilan ; une valeur négative signalerait un sens opposé à celui supposé.',
  'Dans un circuit de simulation, éteindre A éteint B ; dans un autre, éteindre A laisse B allumée. Que peux-tu inférer de l’organisation des chemins ? Quelle observation distinguerait un vrai chemin indépendant d’une liaison par une commande logicielle ?',
  'Dans le modèle de composants passifs, l’ouverture du trajet de A peut couper un chemin commun dans le premier, tandis que B garde un trajet dans le second. Observer le schéma et les tensions aux nœuds, ou simuler l’ouverture des connexions plutôt qu’un bouton. L’extinction seule ne prouve pas une topologie si une commande peut agir ailleurs.'],
 'champs-magnetiques':[
  'Direction de force et changement d’énergie',
  'Pourquoi une force purement magnétique peut-elle courber le mouvement d’une charge sans augmenter sa célérité ?',
  'La force magnétique qv × B est perpendiculaire à la vitesse. Elle ne fournit pas de travail instantané ; elle peut faire tourner le vecteur vitesse. Un champ électrique ou une autre interaction pourrait modifier sa norme.',
  'Dans une simulation de particules, une trajectoire se courbe et la célérité augmente. Est-ce une preuve d’un champ magnétique uniforme seul ? Quelle mesure ou comparaison aiderait à séparer les causes ?',
  'Le champ magnétique seul peut expliquer la courbure, pas l’augmentation de l’énergie cinétique dans ce modèle. Chercher une force avec composante parallèle au mouvement, par exemple un champ électrique. Comparer les relevés de direction et de célérité avec et sans cette composante.'],
 'induction-ondes-em':[
  'Reconnaître ce qui fait varier un flux',
  'Une boucle est immobile mais le champ qui la traverse augmente. Peut-il apparaître une tension induite même si rien ne se déplace ? Justifie.',
  'Oui : le flux à travers la boucle change avec le champ. La variation de flux, et non le déplacement lui-même, explique la force électromotrice. Un circuit ouvert peut présenter une tension sans courant durable.',
  'Une bobine immobile donne un bref signal à l’allumage d’un aimant électrique de démonstration, puis plus rien tant que le champ reste constant. Pourquoi du mouvement n’est-il pas nécessaire et quelle mesure vérifierait cette lecture à l’extinction ?',
  'Le changement du champ modifie le flux même pour une bobine fixe. À champ stable, le flux ne varie plus. À l’extinction le flux varie dans le sens opposé : à géométrie inchangée, on attend un bref signal de polarité opposée. Des courbes différentes de montée et de descente n’imposent pas des amplitudes identiques.'],
 'limites-classique':[
  'Choisir une approximation en fonction de la précision',
  'Pourquoi peut-on employer un modèle classique dans un problème sans prétendre qu’il est toujours exact ? Donne deux choses à préciser.',
  'Préciser le domaine (par exemple v très inférieur à c pour une description du mouvement) et la précision demandée par la question. Un modèle simple est suffisant si sa différence avec un modèle plus fin est petite devant la tolérance pertinente.',
  'Un musée compare deux chronomètres : l’un doit seulement expliquer le temps de trajet d’un vélo, l’autre distinguer de très petits écarts de rythme entre horloges. Peut-il choisir le même modèle pour garantir les deux résultats ?',
  'Une description usuelle suffit pour afficher le trajet à une précision ordinaire. La comparaison d’horloges exige un budget d’erreur et des conditions précises, y compris vitesse et gravité si leurs effets deviennent mesurables. Ni complexité du modèle ni réussite sur le vélo ne prouvent sa précision pour l’autre but.'],
 relativite:[
  'Identifier où les événements et l’horloge coïncident',
  'Une horloge est présente à l’émission puis à la réception de deux signaux. Quelles informations faut-il pour dire qu’elle mesure le temps propre entre les événements retenus ?',
  'Nommer les deux événements et vérifier que la même horloge passe par chacun. Dans les comparaisons inertielles simples du cours, les deux événements ont alors lieu au même endroit dans son repère. Ne pas mélanger temps de propagation des signaux et temps entre événements.',
  'Dans une gare, deux lampes fixes et séparées s’allument à deux instants différents. Une caméra dans un wagon reçoit leurs images presque en même temps. Peut-on dire qu’une seule horloge de gare mesure le temps propre entre les deux allumages ?',
  'Non, les allumages ont lieu à des positions différentes dans la gare. Une horloge fixe unique n’assiste pas aux deux. Le temps d’arrivée des images inclut la propagation de chacune ; des horloges de gare synchronisées peuvent dater les événements dans leur référentiel, ce qui ne transforme pas leur intervalle en temps propre d’une horloge fixe.'],
 'photons-photoelectrique':[
  'Distinguer énergie par photon et quantité de photons',
  'Une lampe plus intense éclaire le même métal à fréquence fixe, en dessous du seuil de l’effet photoélectrique usuel. Doubler l’intensité suffit-il dans le modèle à un photon ?',
  'Non. Chaque photon fournit hf, toujours inférieur au travail de sortie. L’intensité augmente le flux de photons mais pas leur énergie individuelle à fréquence fixée. On se place dans le régime du cours où les effets multiphotoniques sont négligeables.',
  'Un détecteur virtuel émet davantage d’électrons avec un réglage, sans changer leur énergie maximale. Avec un autre réglage, l’énergie maximale change. Quelles deux modifications de l’éclairage pourraient expliquer séparément ces observations ?',
  'Augmenter le nombre de photons à fréquence fixée au-dessus du seuil peut augmenter le débit d’électrons sans déplacer leur énergie maximale. Changer la fréquence modifie hf et donc l’énergie maximale dans le même métal. Il faut contrôler la surface et l’efficacité du détecteur avant de conclure à partir du débit.'],
 'quantique-introduction':[
  'Interpréter une probabilité plutôt qu’une trajectoire cachée',
  'Si une expérience quantique bien préparée est répétée, doit-elle donner la même position à chaque fois ? Que peut-on vérifier en répétant ?',
  'Non en général. Dans le modèle, la densité de probabilité prédit la distribution des résultats, pas un trajet classique précis. Sur de nombreux essais, l’histogramme peut être confronté à cette prédiction.',
  'Quatre impacts d’un détecteur virtuel arrivent dans des zones différentes. Un collègue en déduit que le modèle probabiliste est faux parce qu’aucun impact ne tombe exactement sur le maximum prévu. Comment examiner cette conclusion ?',
  'Le maximum est une zone de densité élevée, non une position imposée. Comparer des fréquences par zones sur beaucoup d’essais et dans les mêmes conditions; tenir compte de la taille des zones et du détecteur. Quatre impacts ne suffisent pas à rejeter la distribution.'],
 'noyaux-radioactivite':[
  'Séparer évolution statistique et destin d’un noyau',
  'Après une demi-vie, peut-on savoir exactement quels noyaux parents subsistent ? Qu’est-ce qui est prédit pour une grande population ?',
  'La demi-vie prévoit la division par deux du nombre moyen de parents dans le modèle. Elle ne dit pas lesquels se désintègrent ni n’impose un résultat exact sur un tout petit échantillon.',
  'Dans un tableau pédagogique simulé, deux séries partent de populations différentes mais chacune tombe à peu près à la moitié pendant le même intervalle. Une troisième diminue du même nombre à chaque intervalle. Laquelle ne ressemble pas au modèle de décroissance ?',
  'Le modèle à demi-vie constante multiplie la population restante par le même facteur à chaque intervalle, indépendamment de la population de départ en moyenne. Un retrait absolu constant suggère une évolution linéaire et n’est pas le même modèle. Les petites populations peuvent toutefois fluctuer.'],
 'questions-contemporaines':[
  'Distinguer signal, bruit et preuve indépendante',
  'Un modèle prédit un signal à peine plus grand que le bruit. Pourquoi un seul pic isolé ne suffit-il pas à démontrer le phénomène ?',
  'Le hasard instrumental ou un bruit de fond peut imiter le pic. Définir les critères avant l’analyse, comparer à un témoin et rechercher une confirmation indépendante. L’accord d’un point ne démontre ni l’unicité ni la vérité du modèle.',
  'Une série de mesures d’un télescope montre un creux répété, mais uniquement sur un détecteur et lorsque sa température varie. Comment distinguer une cause astronomique d’un artefact de l’appareil ?',
  'Contrôler la température, étudier d’autres objets de la même image et comparer à un autre instrument ou à une autre nuit. Un creux qui suit l’appareil favorise l’artefact, un signal confirmé indépendamment appuie l’interprétation astronomique. Aucun résultat seul n’est une preuve définitive.'],
 puissance:[
  'Identifier puissance moyenne et variation instantanée',
  'Deux dispositifs fournissent la même énergie pendant la même durée. Ont-ils nécessairement la même puissance à chaque instant ?',
  'Non. Ils ont la même puissance moyenne, rapport énergie/durée, mais peuvent répartir le travail très différemment dans le temps. Une mesure instantanée ou une série temporelle est nécessaire pour comparer leurs maxima.',
  'Deux élèves dépensent la même énergie utile en montant dans une bibliothèque. L’un s’arrête à mi-chemin puis finit vite ; l’autre monte sans arrêt et arrive en même temps. Que peut-on comparer sans mesurer leur rythme à chaque pas ?',
  'Même travail utile et même durée totale donnent la même moyenne sur tout l’intervalle. En revanche, la pause signifie une phase sans travail de montée pour le premier et ne suffit pas à quantifier son pic. Une courbe de vitesse verticale aiderait à préciser la puissance mécanique.'],
 moments:[
  'Équilibre de translation et de rotation',
  'Deux forces égales et opposées agissent sur une planche mais pas sur la même ligne. La planche peut-elle tourner alors que la somme des forces est nulle ?',
  'Oui : leurs effets de rotation peuvent s’ajouter. Le bilan de translation et le bilan des moments sont distincts. Un appui ne peut pas toujours fournir toutes les réactions supposées.',
  'Une tablette de présentation repose sur deux supports. En décalant la même pile de livres près du support de gauche, que change-t-on dans les forces de support ? Quelle observation te ferait remettre en cause le modèle d’équilibre ?',
  'Le poids total reste identique, la somme des réactions ne change pas, mais leurs parts changent pour équilibrer les moments : la réaction gauche augmente. Si un support perd le contact, il ne peut pas tirer la tablette vers lui ; revenir aux contacts réellement actifs.'],
 'induction-rotation':[
  'Comparer orientation, flux et variation',
  'Dans un même champ uniforme, une boucle fixe est orientée une fois face au champ, une fois de profil. Où le flux est-il maximal en valeur absolue, et à quelle condition une tension apparaît-elle ?',
  'La valeur absolue est maximale quand la normale de la boucle est parallèle au champ, nulle quand elle lui est perpendiculaire. À orientation fixe et champ constant, aucune variation de flux, donc pas de tension induite dans ce modèle.',
  'Une bobine tourne autour d’un axe parallèle au champ uniforme. Son angle avec le champ ne change pas ; un collègue attend pourtant une tension simplement parce qu’elle tourne. Comment le vérifier et proposer une rotation de contrôle dans la simulation ?',
  'Si angle, aire et champ ne changent pas, le flux est constant malgré le mouvement. Simuler une rotation autour d’un autre axe qui fait varier l’angle, en gardant champ et vitesse angulaire identiques. Comparer les variations de flux et leurs signes, pas seulement la présence de rotation.'],
 'champs-et-courant':[
  'Direction de l’action sur un conducteur',
  'Dans un champ magnétique, changer seulement le sens du courant dans un conducteur change-t-il le sens de la force ? Que se passe-t-il si le conducteur est parallèle au champ ?',
  'La direction s’inverse si seul le courant s’inverse. Pour un élément de conducteur parallèle au champ, le produit vectoriel est nul. Le sens dépend à la fois du courant et de la direction du champ.',
  'Dans un laboratoire virtuel de démonstration, un fil ne dévie pas malgré le passage du courant. Comment distinguer entre absence de champ et géométrie qui ne produit aucune force sur le fil ?',
  'Repérer la direction du champ avec un indicateur dans la simulation, puis changer seulement l’orientation du fil. Une force apparaissant hors alignement indique une annulation géométrique initiale. Un résultat nul à toutes les orientations peut aussi tenir aux limites de mesure.']
};

const physicsMixedPractice={
 'prevoir-mouvement':[
  'Un tapis roulant est filmé depuis la salle. Une boîte semble presque fixe alors que le marquage du tapis avance de 0,15 m toutes les 0,5 s. Une caméra solidaire du tapis trouve que la boîte recule. Un essai avec règle au repos révèle un décalage d’origine de +2 cm. Explique comment les deux observations peuvent être vraies et propose une mesure pour confirmer une éventuelle accélération.',
  'La salle et le tapis définissent des référentiels différents. Le tapis avance à environ +0,30 m/s dans la salle ; une boîte quasi immobile y recule à environ −0,30 m/s dans le repère du tapis. Un décalage constant d’origine affecte les positions absolues mais s’annule dans les différences. Comparer les pentes de plusieurs intervalles successifs dans un même repère. Une pente non constante peut signaler une accélération, à distinguer du bruit ou d’un changement du tapis.'],
 'quantite-mouvement':[
  'Un chariot part du repos en haut d’une rampe, traverse une zone rugueuse, puis s’accroche à un autre chariot immobile. On connaît seulement leurs masses et la hauteur initiale. Que peux-tu prévoir à chaque étape ? Quelle mesure supplémentaire faudrait-il pour prédire leur vitesse commune ?',
  'La hauteur fixe l’énergie gravitationnelle disponible, mais pas la vitesse à l’entrée du choc sans connaître les pertes. Mesurer la vitesse du premier juste avant le choc (ou estimer le travail des frottements depuis le départ). Pendant le choc court et approximativement isolé horizontalement, conserver la quantité de mouvement des deux chariots. Après accrochage, leur vitesse est m₁v₁/(m₁+m₂). Ne conserver ni l’énergie mécanique tout le long, ni la quantité de mouvement sur la rampe sous forces extérieures.'],
 'entropie-second':[
  'Une boîte thermiquement isolée contient une matière partiellement fondue et un chauffage interne. Lors d’un essai, la température reste stable pendant que ce chauffage fournit de l’énergie ; dans un autre, une agitation fait monter la température d’un liquide après coupure de la source de chaleur. Donne deux lectures distinctes de ces observations et une condition à contrôler dans chacune.',
  'Un palier compatible avec une transition à pression fixée indique que de l’énergie accompagne la transformation sans augmenter la température. Vérifier la présence de deux phases et l’apport réel. L’agitation peut fournir du travail même sans chauffage, ce qui élève l’énergie interne du liquide : contrôler les échanges avec l’extérieur. Le processus réel et les pertes ne se déduisent pas d’un seul point de température.'],
 'lentilles-images':[
  'Dans un dispositif pédagogique, on voit une tache lumineuse derrière une lentille et une série de bandes après une fente. Quelles observations permettraient de dire si la tache est une image projetable et si les bandes exigent deux ouvertures ?',
  'Déplacer un écran et vérifier qu’il reçoit une reproduction nette de l’objet, plutôt qu’une tache seule : c’est un critère d’image réelle. Isoler une seule fente et garder la géométrie fixe : les franges fines de deux ouvertures cohérentes disparaissent, mais un motif de diffraction peut subsister. Un écran lumineux à lui seul ne dit pas quel phénomène domine.'],
 'induction-ondes-em':[
  'Sur un circuit de démonstration virtuel, une boucle fixe donne une brève tension avec le changement de champ, puis reste silencieuse alors que le champ est encore présent. Dans un second montage, un courant alimenté provoque au contraire une force persistante dans un champ fixe. Explique sans conclure que l’un des appareils est défectueux.',
  'Une tension d’induction répond à la variation du flux, qui cesse lorsque le champ se stabilise. Une force sur un conducteur parcouru par un courant répond à la présence du courant et à son orientation par rapport au champ ; elle peut subsister à champ constant. Contrôler que la boucle est fixe et que courant, géométrie et mesure ne changent pas en même temps.'],
 'questions-contemporaines':[
  'Trois résultats de laboratoire virtuel te sont soumis : A, un détecteur libère plus d’électrons à fréquence inchangée sans changer leur énergie maximale ; B, un petit échantillon de noyaux perd exactement un nombre fixe à chaque intervalle sur trois points ; C, deux lampes fixes et séparées sont filmées en mouvement. Pour chaque cas, choisis ce qu’il est légitime d’inférer et ce qu’il faut encore vérifier. Ne prends pas un modèle unique pour les trois.',
  'A : à fréquence fixe au-dessus du seuil, un flux plus grand de photons peut expliquer le nombre sans modifier hf ; contrôler le rendement et le métal. B : une perte fixe ne caractérise pas une demi-vie constante, qui porte sur une proportion moyenne ; trois points et un échantillon petit ne tranchent pas. C : les arrivées d’images mélangent événements et propagation ; repérer les deux événements, les horloges et le référentiel avant toute conclusion sur une durée propre.']
};

/* Pilote : choisir ce qui répond à la question, puis inventer le protocole dans un autre contexte. */
const physicsMethodCases={
 mesures:{
 choices:[
  ['A','Répéter trois fois avec le même thermomètre, dans cette même eau.'],
  ['B','Sortir le thermomètre et prendre trois mesures dans l’air.'],
  ['C','Comparer les deux thermomètres côte à côte dans cette même eau et attendre que les lectures se stabilisent.']
],
 titles:['Choisir le bon test','À toi de proposer un test : le colis'],
 links:['Choisir le bon test','Proposer un test sans aide'],
 tasks:{
  'method-choice':[
    'Données simulées : dans un même bain d’eau à température stable, un thermomètre indique trois fois 37,2 °C. Tu disposes aussi d’un thermomètre de référence, plus fiable dans cette plage. Tu cherches à savoir si le premier indique trop haut ou trop bas dans ce bain. Quel test te permet de répondre ? Explique pourquoi.',
    'A. Une série supplémentaire peut mieux décrire la dispersion des lectures dans l’eau. Mais si l’appareil ajoute toujours le même décalage, le résultat restera décalé à chaque essai.\nB. Tu mesures maintenant la température de l’air, pas celle de l’eau. Même si les trois lectures dans l’air sont identiques, elles ne disent pas si 37,2 °C est juste dans l’eau.\nC. Tu gardes la même température à mesurer et changes l’instrument qui l’observe. Attends que les deux indications se stabilisent au même endroit dans l’eau. Si la référence indique 37,0 °C alors que l’autre indique encore 37,2 °C, le biais estimé vaut +0,2 °C (37,2 − 37,0) dans ce bain : le premier indique trop haut.\nUn écart observé une fois ne garantit pas le même décalage à d’autres températures. En pratique, vérifie aussi que l’incertitude de la comparaison est assez petite pour interpréter l’écart.'
  ],
  'method-transfer':[
    'À l’atelier, une balance vide indique zéro. Quand tu pèses trois fois le même colis, elle affiche chaque fois 480 g. La masse réelle du colis est inconnue. Tu as aussi un objet étalon de 500 g, dont la masse a été vérifiée indépendamment. Les valeurs sont fictives. Quel test ferais-tu pour savoir si la balance sous-estime les masses proches de celle du colis ? Explique ce que le zéro et les trois lectures te disent déjà, puis comment tu interpréterais le résultat de ton test.',
    'Utilise l’objet de référence à la place du colis. Sur une surface stable, dans les mêmes conditions, pèse cet objet de 500 g et répète pour comparer la moyenne à sa masse connue. Par exemple, si la moyenne indiquée vaut 490 g, le biais estimé près de 500 g vaut 490 − 500 = −10 g : la balance indique trop peu dans cet essai. Si la moyenne vaut 500 g, on n’observe pas d’écart à ce point, dans les limites de la comparaison.\nLe zéro vérifie un point, sans charge. Trois lectures à 480 g montrent des indications régulières pour ce colis, pas que sa masse vaut 480 g. Même une comparaison à 500 g ne démontre ni l’absence d’erreur à toutes les masses ni le biais exact à 480 g.'
  ],
 }
 },
 'vitesse-acceleration':{
  choices:[
    ['A','Regarder seulement la dernière image et noter où se trouve le vélo.'],
    ['B','Comparer les distances parcourues entre deux images successives, filmées à intervalles égaux.'],
    ['C','Diviser la distance totale par la durée totale et utiliser cette seule vitesse moyenne.']
  ],
  titles:['Choisir les observations utiles','À toi d’analyser la descente de l’ascenseur'],
  links:['Choisir les observations utiles','Analyser une descente sans aide'],
  tasks:{
   'method-choice':[
    'Données fictives : un vélo roule en ligne droite, toujours vers l’avant pendant l’enregistrement. Une caméra fixe donne les positions le long de la piste : 0 m à 0 s, 6 m à 1 s, 10 m à 2 s et 12 m à 3 s. Tu veux déterminer si le vélo avance de moins en moins vite d’un intervalle à l’autre. Quelle méthode choisis-tu ? Justifie ton choix, puis indique ce que montrent les données.',
    'A. La dernière image donne une position, pas une vitesse ni une variation de vitesse.\nB. Entre deux images, calcule déplacement ÷ durée. En une seconde, le vélo avance successivement de 6 m, 4 m puis 2 m : ses vitesses moyennes sont 6, 4 puis 2 m/s. Le vélo continue d’avancer, mais il ralentit d’un intervalle à l’autre au sens des moyennes. Cela ne montre pas comment sa vitesse a évolué à chaque instant à l’intérieur d’un intervalle.\nC. Sur les trois secondes, la vitesse moyenne est 12 ÷ 3 = 4 m/s. Un autre vélo roulant à 4 m/s tout le long aurait la même moyenne : cette seule valeur ne permet pas de trancher.'
   ],
   'method-transfer':[
    'Données fictives : la hauteur d’une cabine d’ascenseur au-dessus du rez-de-chaussée est de 24 m à 0 s, 20 m à 1 s, 14 m à 3 s et 8 m à 6 s. L’axe vertical est orienté vers le haut et la cabine descend pendant toute la séquence. Une personne dit : « Puisqu’elle descend, sa vitesse et sa variation de vitesse sont forcément dirigées vers le bas. » Construis toi-même un raisonnement à partir des mesures : dans quel sens la cabine se déplace-t-elle ? Sa vitesse augmente-t-elle ou diminue-t-elle en valeur absolue d’un intervalle à l’autre ? Dans quel sens change sa vitesse orientée ? Explique aussi ce que ces mesures ne permettent pas de dire.',
    'Les durées ne sont pas égales : 1, 2 et 3 s. Les variations de hauteur sont 20 − 24 = −4 m, 14 − 20 = −6 m et 8 − 14 = −6 m. Comparer les mètres seuls serait trompeur. En divisant chaque déplacement par sa durée, on obtient −4/1 = −4 m/s, −6/2 = −3 m/s et −6/3 = −2 m/s. Le signe négatif indique que la cabine descend. Leurs valeurs absolues (4, 3 puis 2 m/s) diminuent.\nMais la vitesse orientée augmente : −3 − (−4) = +1 m/s, puis −2 − (−3) = +1 m/s. La variation entre ces vitesses moyennes est positive, donc dirigée vers le haut. Un mouvement vers le bas n’impose pas une accélération vers le bas. Ces relevés montrent la tendance entre intervalles, pas l’accélération exacte à chaque instant. Le +1 m/s est une variation de vitesse, pas une accélération.'
   ]
  }
 },
 forces:{
  choices:[
    ['A','Ajouter des repères de position sur la même durée et vérifier encore que la vitesse reste constante.'],
    ['B','Lire le dynamomètre placé entre la corde et le chariot pendant que le chariot avance à vitesse constante.'],
    ['C','Poser le chariot immobile sur une balance et noter l’indication.']
  ],
  titles:['Quelle mesure distingue les deux bilans de forces ?','À toi de tester le bilan d’une malle sur une rampe'],
  links:['Choisir une mesure qui tranche','Analyser une rampe sans aide'],
  tasks:{
   'method-choice':[
    'Données fictives : sur une piste horizontale, un chariot avance en ligne droite à vitesse constante. Le sol est supposé inertiel et le chariot garde la même masse. On veut trancher entre « aucune force horizontale sur le chariot » et « la corde le tire vers l’avant et d’autres forces compensent ». Quel test choisis-tu ? Explique aussi ce que la vitesse a déjà permis de conclure.',
    'A. Plus de positions confirment la vitesse constante mais ne distinguent pas deux systèmes dont la résultante horizontale est nulle.\nB. Une traction mesurée vaut ici +2,4 N vers la droite. Elle écarte l’absence de forces horizontales. Puisque a = 0 dans le référentiel du sol, la somme des autres forces horizontales vaut −2,4 N. On ne peut pas attribuer toute cette valeur à un frottement particulier sans observation de plus. Si la lecture était compatible avec zéro à la résolution de l’appareil, elle ne prouverait pas à elle seule qu’aucune autre force horizontale n’agit.\nC. La pesée du chariot au repos renseigne sur une force verticale dans cet autre état ; elle ne tranche pas le bilan horizontal du chariot qui roule.'
   ],
   'method-transfer':[
    'Sur une rampe virtuelle, une malle remonte en ligne droite à vitesse constante sans perdre contact. Le sol est supposé inertiel. On compte positivement vers le haut de la rampe ; la composante du poids le long de la rampe vaut −7 N. Le câble exerce +10 N le long de la rampe. La réaction normale est perpendiculaire à la rampe. Dessine ou décris les forces sur la malle, trouve la somme des forces parallèles restantes, puis décide ce que ferait d’abord la malle si l’on coupe la traction, en supposant que les autres forces gardent leurs valeurs à cet instant.',
    'Dans le bilan de la malle, l’accélération tangentielle est nulle avant coupure. La normale ne contribue pas le long de la rampe. Donc 10 − 7 + F_restantes = 0, d’où F_restantes = −3 N : effet total de résistance le long de la rampe, pas une identification de chaque force.\nAprès coupure, la résultante tangentielle devient −7 − 3 = −10 N. La malle monte encore au tout début, avec une accélération vers le bas de la rampe : sa rapidité diminue. On ne peut pas prolonger ce calcul au-delà d’un éventuel arrêt sans examiner le modèle de contact.'
   ]
  }
 }
};
const physicsMethodStages=['method-choice','method-transfer'];
const physicsPracticeStages=['memory','transfer','delayed','mixed','inquiry',...physicsMethodStages];
const physicsStartsRecall = new Set(['memory','transfer','method-transfer']);
function validPhysicsMethodChoice(lessonId,value){return physicsMethodCases[lessonId]?.choices.some(([id])=>id===value)??false;}

function physicsPracticeDate(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const d=new Date(value+'T12:00:00Z');
  return Number.isFinite(+d)&&d.toISOString().slice(0,10)===value;
}
function validPhysicsStudy(state){
  if(state===undefined)return true;
  const record=value=>Boolean(value&&typeof value==='object'&&!Array.isArray(value));
  if(!record(state))return false;
  return Object.entries(state).every(([id,item])=>Object.hasOwn(physicsPractice,id)&&record(item)&&
    Object.entries(item).every(([key,data])=>key==='start'?physicsPracticeDate(data):
      physicsPracticeStages.includes(key)&&record(data)&&
      (!physicsMethodStages.includes(key)||Object.hasOwn(physicsMethodCases,id))&&
      Object.keys(data).every(k=>k==='draft'||k==='attempt'||(key==='method-choice'&&(k==='choice'||k==='attemptChoice')))&&
      (key!=='method-choice'||((data.choice===undefined||validPhysicsMethodChoice(id,data.choice))&&
        (data.attempt ? validPhysicsMethodChoice(id,data.attemptChoice) : data.attemptChoice===undefined)))&&
      (data.draft===undefined||typeof data.draft==='string'&&data.draft.length<=6000)&&
      (data.attempt===undefined||typeof data.attempt==='string'&&data.attempt.trim()&&data.attempt.length<=6000))&&
    (![...physicsStartsRecall,'delayed'].some(stage=>item[stage]?.attempt)||physicsPracticeDate(item.start)));
}
function physicsStudyRecord(id){return Object.hasOwn(S.physicsStudy||{},id)?S.physicsStudy[id]:{};}
function physicsDueDate(start){
  if(!physicsPracticeDate(start))return '';
  const d=new Date(start+'T12:00:00');
  d.setDate(d.getDate()+7);
  return localStudyDate(d);
}
function physicsFormatDate(date){
  return new Date(date+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
}
function physicsPracticeData(lesson,stage){
  const [,retrieval,recall,transfer,solution]=physicsPractice[lesson.id];
  if(physicsMethodStages.includes(stage))return physicsMethodCases[lesson.id].tasks[stage];
  if(stage==='memory')return lesson.physicsExplained.check;
  if(stage==='delayed')return [retrieval,recall];
  if(stage==='transfer')return [transfer,solution];
  return physicsMixedPractice[lesson.id];
}
function physicsPracticeCorrection(answer,section,label,notion){
  return `<details data-physics-check><summary>${label}</summary>${answer.split('\n').map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}
    <p><strong>Notion travaillée :</strong> ${e(notion)}</p>
    <p><a href="#lesson-section-${section}" data-physics-remediation>Relire le passage du cours</a></p></details>`;
}
const physicsRemediationLast=new Set(['mesures','maths-physicien','vitesse-acceleration','prevoir-mouvement','forces','frottements-equilibre','conservation-energie','quantite-mouvement','thermodynamique-premier','son-acoustique','interference-diffraction','reflexion-refraction','lentilles-images','courant-resistance','kirchhoff-circuits','relativite','quantique-introduction','questions-contemporaines','puissance','moments','induction-rotation']);
const physicsQuizOffsets = {
 'intro-physique':2,mesures:1,'maths-physicien':1,referentiels:0,'vitesse-acceleration':1,'prevoir-mouvement':2,
 forces:2,'gravitation-chute':2,'frottements-equilibre':0,energie:2,'conservation-energie':1,'quantite-mouvement':1,
 'etats-matiere':2,'pression-fluides':2,'agitation-thermique':1,'chaleur-changements':1,'thermodynamique-premier':2,'entropie-second':1,
 'oscillations-pendules':2,ondes:1,'son-acoustique':2,'interference-diffraction':2,'reflexion-refraction':2,'lentilles-images':2,
 'charges-coulomb':2,'champ-potentiel':2,'courant-resistance':2,'kirchhoff-circuits':2,'champs-magnetiques':2,'induction-ondes-em':2,
 'limites-classique':1,relativite:1,'photons-photoelectrique':2,'quantique-introduction':1,'noyaux-radioactivite':1,'questions-contemporaines':1,
 puissance:1,moments:1,'induction-rotation':1,'champs-et-courant':1
};
function physicsQuizSection(lesson){
  return lesson.physicsExplained.start+physicsQuizOffsets[lesson.id];
}
function physicsRemediationIndex(lesson,stage){
  if(physicsMethodStages.includes(stage))return lesson.physicsExplained.start+1;
  return lesson.physicsExplained.start+(stage==='mixed'||physicsRemediationLast.has(lesson.id)?2:1);
}
function physicsPracticeCard(lesson,stage){
  const [prompt,answer]=physicsPracticeData(lesson,stage);
  const title={memory:'Vérifier que j’ai compris',transfer:'Problème inédit',delayed:'Rappel à J+7',mixed:'Bilan inédit du cycle'}[stage]??physicsMethodCases[lesson.id].titles[physicsMethodStages.indexOf(stage)];
  const submit=stage==='memory'?'Enregistrer ma reformulation':'Enregistrer ma tentative';
  const label=stage==='memory'?'Voir le raisonnement':'Voir le corrigé commenté';
  const id=stage==='memory'?'physics-check':'physics-practice-'+stage;
  const note=physicsStudyRecord(lesson.id);
  const task=note[stage]||{};
  const date=physicsDueDate(note.start);
  const unlocked=stage!=='delayed'||date&&date<=localStudyDate();
  const status=stage==='delayed'&&!unlocked?(date?'Disponible le '+physicsFormatDate(date)+'.':'Le rappel sera disponible sept jours après ta première reformulation ou tentative de transfert.'):'';
  const section=physicsRemediationIndex(lesson,stage);
  return `<section class="card physics-concept-check" id="${id}" data-physics-practice="${stage}" tabindex="-1">
    <h3>${title}</h3>
    ${!unlocked?`<p>${e(status)} Rouvre cette leçon le jour indiqué, sans relire le cours avant d’essayer.</p>`:
     `<p>${e(prompt)}</p><form>
       ${stage==='method-choice'?`<fieldset><legend>Choisis une méthode</legend>
         ${physicsMethodCases[lesson.id].choices.map(([value,text])=>`<p><label><input type="radio" name="physics-method" value="${value}" required ${task.choice===value?'checked':''}> ${value}. ${e(text)}</label></p>`).join('')}
       </fieldset>`:''}
       <label for="${id}-draft">${stage==='memory'?'Explique avec tes mots, sans regarder le cours':'Mon raisonnement'}</label>
       <textarea id="${id}-draft" rows="4" maxlength="6000" required>${e(task.draft||'')}</textarea>
       <button type="submit">${submit}</button><p role="status">${task.attemptChoice?'Tentative enregistrée pour le choix '+e(task.attemptChoice)+'.':task.attempt?'Tentative enregistrée.':''}</p>
       </form><div data-physics-correction>${task.attempt?physicsPracticeCorrection(answer,section,label,stage==='mixed'?'Choisir et justifier plusieurs modèles':physicsPractice[lesson.id][0]):''}</div>`}
    </section>`;
}
function bindPhysicsPractice(view,lesson){
  const apply=card=>{
    const stage=card.dataset.physicsPractice;
    const form=card.querySelector('form');
    if(!form)return;
    const input=form.querySelector('textarea'),status=form.querySelector('[role=status]'),result=card.querySelector('[data-physics-correction]');
    function saveTask(attempt=false){
      const id=lesson.id, record=physicsStudyRecord(id), previous=record[stage]||{};
      const draft=input.value;
      if(attempt&&!draft.trim()){status.textContent='Écris d’abord ton raisonnement.';return false;}
      const selected=stage==='method-choice'?form.querySelector('input[name="physics-method"]:checked')?.value:undefined;
      if(attempt&&stage==='method-choice'&&!validPhysicsMethodChoice(id,selected)){status.textContent='Choisis d’abord une méthode.';return false;}
      const due=physicsDueDate(record.start);
      if(stage==='delayed'&&(!due||due>localStudyDate()))return false;
      const start=record.start || (attempt&&physicsStartsRecall.has(stage)?localStudyDate():'');
      const next={...record,...(start?{start}:{}),[stage]:{...previous,draft,...(selected?{choice:selected}:{}),...(attempt?{attempt:draft.trim(),...(selected?{attemptChoice:selected}:{})}:{} )}};
      return auditSave({physicsStudy:{...S.physicsStudy,[id]:next}});
    }
    result.addEventListener('click',event=>{
      const link=event.target.closest('a[data-physics-remediation]');
      if(!link||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      event.preventDefault();jumpToStudySection(link.hash.slice(1));
    });
    input.oninput=()=>saveTask();
    if(stage==='method-choice')form.querySelectorAll('input[name="physics-method"]').forEach(radio=>radio.onchange=()=>saveTask());
    form.onsubmit=event=>{
      event.preventDefault();
      if(!saveTask(true))return;
      const choice=physicsStudyRecord(lesson.id)[stage].attemptChoice;
      status.textContent=choice?'Tentative enregistrée pour le choix '+choice+'. Compare les trois méthodes dans le corrigé.':'Tentative enregistrée. Compare avec le corrigé, puis reprends si nécessaire.';
      if(!result.firstElementChild){
        const [,answer]=physicsPracticeData(lesson,stage);
        result.innerHTML=physicsPracticeCorrection(answer,physicsRemediationIndex(lesson,stage),stage==='memory'?'Voir le raisonnement':'Voir le corrigé commenté',stage==='mixed'?'Choisir et justifier plusieurs modèles':physicsPractice[lesson.id][0]);
      }
      result.querySelector('summary').focus();
      if(stage!=='delayed'){
        const delayed=view.querySelector('[data-physics-practice=delayed]');
        if(delayed&&!delayed.querySelector('form'))delayed.outerHTML=physicsPracticeCard(lesson,'delayed');
      }
    };
  };
  view.querySelectorAll('[data-physics-practice]').forEach(apply);
}
function physicsPracticeList({dueOnly=false}={}){
  const today=localStudyDate(),due=[],upcoming=[];
  for(const l of physique){
    const value=physicsStudyRecord(l.id),date=physicsDueDate(value.start);
    if(!date||value.delayed?.attempt)continue;
    (date<=today?due:upcoming).push([l,date]);
  }
  if(dueOnly&&!due.length)return '';
  due.sort((a,b)=>a[1].localeCompare(b[1]));
  upcoming.sort((a,b)=>a[1].localeCompare(b[1]));
  const rows=list=>list.map(([l,date])=>`<li><button type="button" class="title-action" data-physics-due="${e(l.id)}">${e(l.title)}</button> · ${e(physicsFormatDate(date))}</li>`).join('');
  return `<section class="card" aria-labelledby="physics-due-title"><h3 id="physics-due-title">Rappels à J+7 en physique</h3>
    ${due.length?`<p>${due.length} rappel${due.length===1?'':'s'} à faire, sans relire la leçon.</p><ul>${rows(due)}</ul>`:'<p>Aucun rappel à faire aujourd’hui.</p>'}
    ${!dueOnly&&upcoming.length?`<details><summary>Rappels à venir (${upcoming.length})</summary><ul>${rows(upcoming)}</ul></details>`:
    due.length?'':'<p>Fais une première reformulation ou un problème inédit pour ajouter un rappel ici.</p>'}</section>`;
}
function bindPhysicsPracticeList(view){
  view.querySelectorAll('[data-physics-due]').forEach(button=>button.onclick=()=>{
    spaceLesson('physique',button.dataset.physicsDue,'physics-practice-delayed');
  });
  view.querySelectorAll('[data-physics-bilan]').forEach(button=>button.onclick=()=>{
    spaceLesson('physique',button.dataset.physicsBilan,'physics-practice-mixed');
  });
}
/* V0.64 · nouveaux sujets, distincts des anciens brouillons et barèmes. */
const physicsExcellenceSeminars={
 'gravitation-chute':[
  'Données simulées : deux objets sont lâchés sans vitesse de la même hauteur de 1,80 m. La bille arrive en 0,61 s et la feuille plate en 0,96 s. Un chronomètre permet de distinguer des écarts supérieurs à 0,03 s. Avec g = 9,81 m/s², quel contrôle sépare le mieux un effet de l’air d’une prétendue dépendance du temps à la masse ? Donne d’abord la référence calculée, puis ce que ces deux mesures permettent et ne permettent pas de conclure.',
  'Sans résistance de l’air, 1,80 = ½ × 9,81 × t² : t = √(3,60/9,81) ≈ 0,606 s. La bille est compatible à cette résolution ; le retard d’environ 0,35 s de la feuille est bien plus grand que le seuil. Cela invalide l’application indistincte du modèle aux deux formes, pas la loi de chute libre.\n\nGarde masse et hauteur de la feuille, change sa forme en la froissant, et refais la comparaison dans la simulation. Une baisse du délai soutient l’explication par la traînée, sans mesurer g ni identifier une loi de résistance.',
  'Calculer la référence de chute libre|Comparer les écarts au seuil fourni|Isoler la forme ou la résistance de l’air|Limiter l’interprétation du contraste'
 ],
 'frottements-equilibre':[
  'Simulation : un tiroir de 2 kg est initialement immobile. À cet instant son poids est compensé verticalement. Le frottement horizontal statique peut atteindre 10 N ; une fois le tiroir en glissement, le frottement cinétique vaut 7 N. On tire à droite à 8 N puis à 12 N. Un opérateur suppose que le frottement vaut 10 N pendant toute la manœuvre. Teste son modèle en précisant l’état, la force de frottement et l’accélération de chacune des deux phases, puis propose une observation qui distingue les deux types de frottement.',
  'À 8 N, le frottement statique s’ajuste à 8 N vers la gauche, en dessous de 10 N. La résultante est nulle et le tiroir initialement immobile le reste. À 12 N, l’adhérence ne suffit plus ; en glissement le frottement vaut 7 N à gauche, la résultante vaut +5 N et a = +2,5 m/s².\n\nRepère dans la simulation la traction juste avant le départ, puis, sur le même support, celle qui maintient une vitesse constante en glissement : ce second effort équilibre 7 N. Le seuil statique n’est pas le frottement subi par tout objet immobile.',
  'Distinguer seuil et force réellement subie|Établir les deux bilans et les unités|Proposer deux observations discriminantes|Justifier le choix du modèle par phase'
 ],
 'conservation-energie':[
  'Sur une piste virtuelle, un palet de 0,50 kg est lâché sans vitesse à 0,80 m au-dessus d’une zone horizontale. Dans la zone, sa vitesse vaut 3,0 m/s. Prends g = 9,81 m/s² ; aucune énergie n’est fournie de l’extérieur. Deux groupes affirment : « toute l’énergie potentielle est devenue cinétique » et « l’énergie totale a disparu ». Calcule ce que les données permettent d’écarter et propose un moyen de distinguer échauffement et transfert au son ou au support.',
  'La baisse de mgh vaut 0,50 × 9,81 × 0,80 = 3,924 J. L’énergie cinétique gagnée vaut ½ × 0,50 × 3,0² = 2,25 J. L’écart d’environ 1,67 J ne se trouve pas dans ces deux formes mécaniques du palet. La première affirmation est donc incompatible avec les données.\n\nEn élargissant le système au palet et à son environnement, on compte les autres formes et échanges au lieu de parler de disparition. Des comparaisons des températures et du signal acoustique à protocole identique peuvent soutenir certaines pistes ; les deux mesures initiales ne répartissent pas les 1,67 J.',
  'Définir les énergies et le système étudié|Refaire bilan et conversions|Interpréter l’écart sans conclure à une disparition|Proposer un test et sa limite'
 ],
 'quantite-mouvement':[
  'Sur un rail virtuel, une capsule A de 0,40 kg roule vers la droite à 1,5 m/s. Une capsule B de 0,60 kg arrive vers la gauche à 0,50 m/s. Après le choc, A repart à −0,30 m/s pour l’axe positif vers la droite. L’impulsion extérieure horizontale pendant le choc est négligeable. Un seul capteur peut vérifier la vitesse finale de B. Quelle lecture orientée faut-il prédire ? L’énergie cinétique est-elle conservée dans ce scénario ?',
  'Avant, p = 0,40 × 1,5 − 0,60 × 0,50 = 0,30 kg·m/s. Après, A a p = −0,12 kg·m/s ; B doit avoir +0,42 kg·m/s, d’où vB = +0,70 m/s. L’impulsion extérieure est supposée négligeable pour les deux capsules ensemble, pas pour A seule.\n\nL’énergie cinétique passe de ½ × 0,40 × 1,5² + ½ × 0,60 × 0,50² = 0,525 J à ½ × 0,40 × 0,30² + ½ × 0,60 × 0,70² = 0,165 J. La différence de 0,360 J ne disparaît pas ; seul le bilan cinétique n’est pas conservé.',
  'Choisir le système qui rend la conservation applicable|Établir la prévision signée pour B|Comparer les deux énergies cinétiques|Distinguer résultante interne et impulsion extérieure'
 ],
 'etats-matiere':[
  'Deux récipients virtuels étanches contiennent le même nombre de moles d’un gaz idéal, initialement sous 100 kPa, à 300 K dans 2,0 L. A est refroidi à 240 K sans changer de volume ; B reste à 300 K mais son volume passe à 2,5 L. Un manomètre retrouve la même pression dans A et B. Vérifie que le modèle l’autorise et propose une mesure indépendante qui distinguerait les deux mécanismes.',
  'Pour une quantité n fixée, P₂/P₁ = (T₂/T₁)(V₁/V₂). Dans A : 240/300 × 2,0/2,0 = 0,80. Dans B : 300/300 × 2,0/2,5 = 0,80. Chaque pression finale vaut 80 kPa : la pression seule ne distingue pas les transformations.\n\nUn relevé de température discrimine 240 K et 300 K ; un relevé de volume discrimine aussi 2,0 et 2,5 L. Les rapports de température utilisent les kelvins. On suppose n fixe et le gaz idéal ; des fuites ou un changement d’état introduiraient d’autres hypothèses.',
  'Identifier la quantité de matière conservée|Comparer les deux pressions absolues|Choisir une mesure discriminante|Indiquer une limite du modèle'
 ],
 'pression-fluides':[
  'Dans un réservoir virtuel, deux petits capteurs verticaux sont à 0,50 m et 1,50 m sous la même surface d’eau immobile. Chaque capteur mesure la différence de pression entre l’eau et l’air extérieur de même pression qu’à la surface. Leurs surfaces valent 12 cm² (haut) et 4 cm² (bas) ; on assimile chaque pression à sa valeur au centre du capteur. Prends ρ = 1000 kg/m³ et g = 9,81 m/s². Quel capteur subit la plus grande poussée nette ? Dis ce que changerait une mesure en pascals plutôt qu’en newtons.',
  'Les surpressions valent 4905 Pa et 14 715 Pa. Les aires converties valent 0,0012 m² et 0,0004 m². Dans les deux cas, Δp × A = 5,886 N. Les effets de l’aire et de la profondeur se compensent ici dans le produit, pas dans la pression.\n\nUn capteur de pression indiquerait en revanche trois fois plus en bas. Le rapprochement pression-force suppose de préciser les deux faces et des capteurs assez petits pour utiliser la valeur au centre.',
  'Identifier pression relative et aire|Convertir et comparer pressions et forces|Choisir la grandeur qui départage les capteurs|Justifier les hypothèses géométriques'
 ],
 'agitation-thermique':[
  'Dans deux simulations, des particules de même masse suivent des distributions de vitesses différentes. Chaque liste contient quatre valeurs également pondérées. A : 1, 1, 3 et 3 m/s. B : 2, 2, 2 et 2 m/s. La température est ici estimée par l’énergie moyenne de translation ; la liste ne prouve pas l’équilibre d’un vrai gaz. Les deux ensembles ont-ils la même énergie moyenne ? Quelle statistique permet de choisir ?',
  'La moyenne des vitesses vaut 2 m/s dans les deux séries. Mais l’énergie moyenne est ½m fois la moyenne des carrés. Dans A, (1+1+9+9)/4 = 5 (m/s)² ; dans B, (4+4+4+4)/4 = 4 (m/s)². À masse égale, A a 25 % d’énergie moyenne en plus.\n\nLa moyenne du carré n’est pas le carré de la moyenne. On ne conclut pas d’un seul échantillon de quatre valeurs qu’un gaz réel est à l’équilibre, ni que chaque particule de A est plus rapide.',
  'Identifier la moyenne qui entre dans l’énergie|Calculer et comparer les moyennes des carrés|Expliquer pourquoi la moyenne simple ne tranche pas|Distinguer illustration et thermométrie réelle'
 ],
 'chaleur-changements':[
  'Deux éprouvettes virtuelles contiennent de l’eau pure à pression atmosphérique. Toutes deux restent à 0 °C pendant cinq minutes. A contient 50 g de glace en train de fondre et reçoit 8,35 kJ sans pertes. B est maintenue à 0 °C sans apport ; de l’eau liquide y est seule présente. Chaleur latente massique de fusion : 334 kJ/kg. Montre pourquoi le seul thermomètre est insuffisant, calcule la masse fondue dans A et propose une seconde observation.',
  'Pour A, m = Q/L = 8,35/334 kg = 0,025 kg, soit 25 g ; les 50 g initiaux permettent ce changement sans atteindre toute la fusion. L’énergie apportée change la phase sans changer la température. Dans B, aucun changement de phase n’est indiqué.\n\nLe plateau seul ne prouve ni apport ni fusion. Vérifier la puissance intégrée, ou peser/observer séparément les phases dans la simulation, distingue les situations. Sans hypothèse de pertes négligeables, toute l’énergie fournie ne va pas à la fusion.',
  'Définir le transfert de chaleur latente|Calculer et valider la masse fondue|Sélectionner un deuxième observable|Expliquer la limite du plateau'
 ],
 'thermodynamique-premier':[
  'Dans un piston virtuel, deux transformations font gagner 40 J d’énergie interne au même gaz. Dans A, il reçoit 90 J de chaleur et déplace le piston. Dans B, il perd 20 J de chaleur et est comprimé. En prenant positifs la chaleur reçue et le travail fourni par le gaz, calcule le travail dans chaque cas et explique quelle donnée expérimentale supplémentaire aiderait à distinguer les transformations si seule ΔU était connue.',
  'Avec ΔU = Q − W, A donne W = 90 − 40 = +50 J : travail fourni. B donne W = −20 − 40 = −60 J : le gaz reçoit 60 J de travail, ce qui compense la chaleur perdue.\n\nLe même ΔU ne fixe pas Q et W séparément. Un relevé du transfert thermique ou un bilan de force du piston au long de son déplacement peut distinguer les deux. Identifier le système gaz avant d’attribuer un signe.',
  'Définir système et convention des signes|Reconstituer les deux travaux|Relier signe à la transformation|Choisir un observable indépendant de ΔU'
 ],
 'entropie-second':[
  'Deux réservoirs idéaux sont maintenus à températures constantes, 400 K et 250 K. Le scénario A fait passer 200 J du froid vers le chaud, sans autre échange d’énergie ni travail ; le scénario B inverse ce transfert. Le premier principe seul ne départage pas ces bilans. Lequel est possible spontanément pour le système des deux réservoirs ? Évalue ce que cette réponse signifie pour une pompe à chaleur réelle.',
  'Dans B, le chaud perd 200/400 = 0,50 J/K et le froid gagne 200/250 = 0,80 J/K : ΔS = +0,30 J/K. Dans A, les signes s’inversent et ΔS = −0,30 J/K, impossible comme unique changement spontané du système isolé.\n\nUne pompe rend possible un transfert du froid vers le chaud en fournissant du travail et en impliquant d’autres échanges. On ne peut pas appliquer le résultat d’un transfert isolé à deux thermostats en ignorant ces contributions.',
  'Choisir le système de deux thermostats|Calculer les signes entropiques des deux transferts|Départager conservation et possibilité spontanée|Limiter l’analogie avec une machine réelle'
 ],
 'oscillations-pendules':[
  'Sur une animation de pendule simple, une petite oscillation de durée 1,5 s correspond à une longueur de 0,56 m. La gravité ne change pas. On souhaite passer à 3,0 s sans changer de modèle. Deux équipes proposent respectivement d’alourdir le pendule et de doubler sa longueur. Calcule la modification utile et explique quelle observation signalerait que le modèle de faible amplitude ne suffit plus.',
  'Pour faible amplitude, T = 2π√(L/g). On veut T₂/T₁ = 2, donc L₂/L₁ = 4. La longueur requise dans le modèle est 2,24 m ; doubler ne donne que le facteur √2. Modifier la masse n’agit pas dans ce modèle.\n\nÀ longueur et gravité fixes, compare des chronométrages à deux amplitudes bien différentes. Une différence au-delà de la résolution invaliderait le modèle qui traite la période comme indépendante de l’amplitude ; elle ne prouverait pas un effet de masse.',
  'Poser une comparaison à g fixé|Calculer le rapport de longueurs|Écarter les deux propositions telles quelles|Proposer un contrôle de faible amplitude'
 ],
 'son-acoustique':[
  'Dans une salle imaginaire, un émetteur E et un récepteur R sont séparés de 2,0 m sur une ligne droite perpendiculaire au mur. R est plus près du mur. À partir de l’émission, le signal réfléchi arrive après 24,0 ms. Le trajet réfléchi suit cette même ligne et la célérité est 340 m/s. Déduis la distance R–mur. Pourquoi diviser simplement le trajet par deux répond-il à une autre question ?',
  'Le trajet réfléchi mesure 340 × 0,0240 = 8,16 m. Si d est la distance R–mur, E–mur vaut d+2,0 m, donc 2d+2,0 = 8,16 et d = 3,08 m. Le trajet direct mesurerait 2,0 m, soit environ 5,9 ms ; le distinguer de l’écho évite de prendre le mauvais pic.\n\nDiviser 8,16 par deux donne 4,08 m, la distance du point médian entre E et R au mur dans cette géométrie, pas celle de R.',
  'Tracer l’aller et le retour|Convertir le temps et calculer la distance|Identifier l’erreur du facteur deux aveugle|Expliquer la distinction avec l’arrivée directe'
 ],
 'interference-diffraction':[
  'Données synthétiques d’un écran : avec deux fentes identiques, les franges visibles sont à y = −4, −2, 0, +2 et +4 mm ; au voisinage de ±6 mm une frange attendue est indiscernable dans l’obscurité. On remplace les fentes par des fentes plus étroites sans changer l’écart des centres, la longueur d’onde ni l’écran. Un système calcule l’interfrange en prenant la distance entre deux bandes visibles quelconques. Propose une méthode plus robuste et prédis ce qui peut changer.',
  'Près du centre, les différences de voisins successifs donnent 2 mm. Des bandes non adjacentes pourraient donner un multiple de 2 mm. Une frange d’interférence attendue peut être très faible si elle coïncide avec un minimum de l’enveloppe de diffraction.\n\nÀ D, d et λ fixes, le pas prévu par i ≈ λD/d près du centre reste le même. Des fentes plus étroites élargissent l’enveloppe centrale : la visibilité des ordres et les minima peuvent changer. Il faut relever des positions et une intensité, pas assimiler largeur éclairée et interfrange.',
  'Repérer les données qui fixent le pas|Estimer le pas près du centre|Distinguer enveloppe et ordre d’interférence|Proposer une mesure robuste aux bandes invisibles'
 ],
 'reflexion-refraction':[
  'Une animation fait passer un rayon du verre (indice 1,50) vers l’air (indice 1,00). Deux tracés annoncent un rayon transmis pour une incidence de 50° par rapport à la normale. Pour le premier, l’angle est reporté depuis la surface ; pour le second, il est calculé avec n_air sin i = n_verre sin r. Avec sin 50° ≈ 0,766, montre comment contrôler les deux propositions, et dis ce que la réflexion permet de prévoir.',
  'Les angles se mesurent depuis la normale. Dans le sens verre vers air, n_verre sin 50° = n_air sin r exige sin r ≈ 1,50 × 0,766 = 1,149, hors des valeurs possibles. Au-delà de l’incidence critique, ici environ 41,8°, le rayon ne se transmet pas comme rayon réfracté en propagation : réflexion totale dans le modèle.\n\nLe rayon réfléchi forme 50° avec la normale, dans le verre. Mesurer l’angle à la surface ou inverser les indices fait prédire un rayon inexistant.',
  'Fixer normale et sens du passage|Tester si la relation admet un angle réel|Prédire le rayon réfléchi|Identifier les deux erreurs de méthode'
 ],
 'lentilles-images':[
  'Dans une simulation paraxiale, une lentille mince convergente a une focale de 12 cm. Un objet lumineux non intense de hauteur 1 cm est posé à 8 cm à gauche de la lentille. Une élève déplace un écran du côté droit pour voir une image nette, sans y arriver. En regardant à travers la lentille depuis la droite, elle voit cependant une figure droite. Choisis s’il faut continuer de déplacer l’écran ou modifier la position de l’objet, puis justifie avec deux rayons et un calcul signé.',
  'Avec dₒ = +8 cm et f = +12 cm, 1/dᵢ = 1/12 − 1/8 = −1/24 cm⁻¹, donc dᵢ = −24 cm : image virtuelle du côté objet. Le grandissement m = −dᵢ/dₒ = +3 donne une image droite de 3 cm. Un rayon incident parallèle à l’axe ressort vers le foyer image ; celui passant au centre continue sans déviation dans le modèle. Leurs prolongements arrière seuls se croisent.\n\nAucun écran à droite ne reçoit une image nette dans cette configuration. Il faut placer l’objet au-delà de f, puis rechercher la convergence réelle. Le caractère virtuel n’empêche pas d’observer l’image à travers la lentille ; l’œil est à droite, l’image est localisée à gauche.',
  'Appliquer la convention et choisir le modèle|Calculer image et grandissement signés|Expliquer deux rayons et la décision sur l’écran|Distinguer observation visuelle et projection'
 ],
 'charges-coulomb':[
  'Dans un modèle ponctuel dans le vide, A vaut +2 µC et se trouve à x = 0 ; B vaut +1 µC à x = 0,30 m. C vaut −1 µC à x = −0,30 m. Quelle est la force résultante sur A (axe positif vers la droite) ? Une étudiante dit que les deux interactions s’annulent grâce à la symétrie des distances. Vérifie en donnant sens et norme de chaque force, avec k = 9,0 × 10⁹ N·m²/C².',
  'La norme de chaque interaction vaut 9,0 × 10⁹ × 2 × 10⁻¹² / 0,30² = 0,20 N. B repousse A vers la gauche. C attire A, aussi vers la gauche. Donc Fₓ = −0,40 N.\n\nLa symétrie des distances ne garantit pas la symétrie des sens. Si C était positive, elle repousserait A vers la droite ; alors, à normes égales, les forces s’annuleraient. Calcul en charge ponctuelle et avec superposition des forces électrostatiques.',
  'Isoler A et définir l’axe|Calculer les deux normes|Orienter les interactions et sommer|Donner le changement qui crée une compensation'
 ],
 'champ-potentiel':[
  'Dans un modèle électrostatique, une charge q = −3 µC passe de A, à 2 V, à B, à −4 V. Une collègue redéfinit le zéro de potentiel et ajoute +10 V à chaque point. Calcule ΔEₚ et le travail de la force électrostatique pour les deux références. Le signe indique-t-il ici que la charge gagne ou perd de l’énergie potentielle ?',
  'Le changement de référence transforme 2 et −4 V en 12 et 6 V, mais la différence V_B − V_A reste −6 V. Dans les deux références, ΔEₚ = qΔV = (−3 µC)(−6 V) = +18 µJ : l’énergie potentielle augmente. Le travail de la force électrostatique vaut −18 µJ.\n\nLe potentiel peut baisser pendant que l’énergie potentielle augmente, pour une charge négative. Une différence de potentiel seule ne donne pas une carte complète du champ vectoriel entre A et B.',
  'Distinguer zéro choisi et différence mesurable|Calculer le bilan signé dans les deux références|Donner le travail et son interprétation|Distinguer variation scalaire et champ local'
 ],
 'courant-resistance':[
  'Dans une simulation, deux dipôles U et V laissent chacun passer 20 mA sous 4 V. Sous 8 V, U indique 40 mA, V 30 mA, dans les mêmes conditions thermiques. Un premier groupe prétend que tous deux sont ohmiques ; un second affirme que U l’est à toute tension. Examine ces deux affirmations. Indique les rapports nécessaires et une mesure qui préciserait l’intervalle de validité.',
  'Sous 4 V chaque rapport U/I vaut 4/0,020 = 200 Ω. Sous 8 V : pour le dipôle U, 8/0,040 = 200 Ω ; pour V, 8/0,030 ≈ 267 Ω. Ces deux points sont incompatibles avec une résistance constante pour V. Pour U ils sont compatibles, mais ne démontrent pas la proportionnalité à toute tension.\n\nRelever des couples supplémentaires, dans le même état thermique, puis chercher une droite passant par l’origine sur un domaine défini. Noter résolution et limites avant d’interpréter un changement de pente.',
  'Établir le critère de proportionnalité|Vérifier rapports et conversions|Réfuter les conclusions qui dépassent les données|Proposer une exploration contrôlée'
 ],
 'kirchhoff-circuits':[
  'Une alimentation virtuelle est représentée par une force électromotrice idéale de 6,0 V en série avec une résistance interne de 100 Ω. Deux résistances externes identiques de 200 Ω sont en parallèle. Dans le modèle stationnaire, on ouvre une seule branche. Calcule la tension aux bornes de la branche intacte et son courant avant et après. Quelle mesure distingue cette alimentation de la source idéale de tension du cours ?',
  'Avant, la résistance équivalente externe vaut 100 Ω, en série avec 100 Ω. La maille donne un courant total de 6/200 = 30 mA ; il reste 3,0 V aux bornes du parallèle et 15 mA dans la branche conservée. Après, l’externe vaut 200 Ω : le total vaut 6/300 = 20 mA, la chute dans la résistance interne 2,0 V, la tension de branche 4,0 V et le courant 20 mA.\n\nLe total diminue alors que le courant de la branche conservée augmente : sa tension n’est plus imposée à 6 V. Relever la tension aux bornes de la branche avant et après discrimine ce modèle de la source idéale (tension inchangée). Cela reste un schéma virtuel.',
  'Choisir les résistances équivalentes|Calculer les deux bilans de maille et de nœud|Interpréter courant de branche et total|Choisir une mesure discriminante, sans montage réel'
 ],
 'champs-magnetiques':[
  'Dans une animation avec un champ uniforme de 0,40 T vers le haut, une charge positive de 2,0 µC se déplace à 250 m/s. Dans l’essai A elle va vers le haut, dans B elle va horizontalement. Aucune autre force n’agit. Prédis la force dans les deux essais et dis quelle observation (sens ou valeur de la vitesse) peut faire apparaître l’effet sans tester seulement la norme.',
  'Dans A, v et B sont parallèles : sin 0° = 0 et la force magnétique est nulle. Dans B, sin 90° = 1 et F = 2,0 × 10⁻⁶ × 250 × 0,40 = 2,0 × 10⁻⁴ N = 200 µN. Elle est perpendiculaire à la vitesse instantanée et au champ.\n\nCompare le changement de direction des trajectoires : la force magnétique seule ne fait pas de travail et n’augmente pas la rapidité. Une vitesse affichée identique ne signifie pas absence de champ. Un changement de signe de q renverserait le sens de déviation.',
  'Établir les deux orientations utiles|Calculer forces, conversions et statuts|Distinguer déviation et changement de rapidité|Proposer une comparaison discriminante'
 ],
 'induction-ondes-em':[
  'Un relevé virtuel concerne une bobine de 50 spires identiquement orientées. Le flux par spire passe linéairement de 1 à 3 mWb en 0,20 s, puis reste à 3 mWb pendant 0,10 s, puis revient linéairement à 1 mWb en 0,10 s. Le voltmètre global annonce une moyenne signée nulle. Dessine ou décris les trois niveaux de tension induite avec E = −N ΔΦ/Δt et dis quel relevé distingue cet enregistrement d’une tension constamment nulle.',
  'Montée : ΔΦ = +0,002 Wb et E = −50 × 0,002/0,20 = −0,50 V. Palier : ΔΦ = 0 donc E = 0. Descente : ΔΦ = −0,002 Wb et E = +1,0 V. La moyenne signée vaut [−0,50×0,20+0×0,10+1,0×0,10]/0,40 = 0 V.\n\nUn relevé temporel ou une moyenne de |E| distingue les enregistrements (ici 0,20/0,40 = 0,50 V pour |E|). Une grandeur moyenne nulle ne garantit pas chaque valeur instantanée nulle ; le signe suppose l’orientation fixée.',
  'Identifier le sens de variation du flux par phase|Calculer les trois niveaux et la moyenne pondérée|Choisir un relevé qui discrimine les scénarios|Expliquer l’effet de convention et de durée'
 ],
 'limites-classique':[
  'Deux horloges idéales se déplacent à vitesse constante de 0,10 c et de 0,30 c, par rapport au même laboratoire inertiel. Chaque horloge indique 100 s entre ses deux impulsions, émises au même endroit dans son propre repère. Le modèle classique est accepté si sa sous-estimation ne dépasse pas 2,0 % du temps propre. À partir de γ = 1/√(1−v²/c²), décide pour quels relevés il faut la correction et explique pourquoi le seuil dépend de l’usage.',
  'Pour 0,10 c, γ ≈ 1,00504, donc Δt ≈ 100,50 s et l’écart relatif au temps propre ≈ 0,50 %. Pour 0,30 c, γ ≈ 1,04828, donc Δt ≈ 104,83 s et écart ≈ 4,83 %. Le premier respecte le seuil de 2,0 %, le second non.\n\nLe seuil est un choix de mesure, pas une frontière physique. Les événements comparés sont les émissions, pas les réceptions, dont les délais de propagation peuvent changer.',
  'Identifier temps propre et événement|Calculer les deux écarts avec le bon dénominateur|Appliquer le critère d’acceptabilité|Distinguer modèle physique et besoin de mesure'
 ],
 'photons-photoelectrique':[
  'Dans un modèle à un photon et à éclairement faible, un métal a un travail d’extraction de 2,4 eV. Une source A fournit beaucoup de photons à 2,1 eV ; une source B fournit des photons à 3,0 eV. Un étudiant augmente le nombre de photons de A pour essayer d’obtenir la même vitesse maximale d’électrons qu’avec B. Prédit les observations et propose quelle variable modifier pour tester l’explication.',
  'Un photon de A n’a pas les 2,4 eV nécessaires : augmenter seulement le nombre ne change pas cette énergie individuelle et n’émet pas d’électron dans le modèle à un photon. Avec B : K_max = 3,0−2,4 = 0,6 eV.\n\nÀ intensité faible, balayer l’énergie par photon de part et d’autre du seuil puis, au-dessus du seuil, varier séparément le flux. Le flux ne joue pas le rôle de l’énergie par photon. Le modèle n’affirme rien ici sur des processus multiphotoniques hors de ce régime.',
  'Repérer seuil individuel et régime considéré|Calculer l’énergie cinétique maximale|Distinguer flux et énergie individuelle|Concevoir un balayage contrôlé'
 ],
 'quantique-introduction':[
  'Dans une boîte unidimensionnelle idéale de largeur L aux parois infinies, les trois premiers niveaux valent Eₙ = n² × 0,30 eV pour n = 1, 2, 3. Trois raies sont proposées : 0,60 eV ; 0,90 eV ; 1,50 eV. En ne considérant que l’énergie dans le modèle (sans garantir une transition observable), indique lesquelles sont compatibles avec une descente entre deux niveaux et donne une autre raison qui pourrait empêcher une raie réelle.',
  'E₁ = 0,30 eV, E₂ = 1,20 eV, E₃ = 2,70 eV. Les trois différences positives valent 0,90 (2→1), 1,50 (3→2) et 2,40 eV (3→1). Ainsi 0,90 et 1,50 eV sont compatibles énergétiquement ; 0,60 eV ne l’est pas dans ces trois niveaux.\n\nIl faut prendre une différence d’énergies, pas l’énergie d’un niveau. Compatibilité énergétique ne garantit ni le couplage autorisé ni la population de l’état initial ni la détection.',
  'Lister niveaux et transitions admissibles|Calculer et trier les différences d’énergie|Expliquer le piège du niveau isolé|Distinguer possibilité énergétique et détection'
 ],
 'noyaux-radioactivite':[
  'Deux tirages virtuels indépendants illustrent une même décroissance, chaque noyau parent ayant une probabilité 1/2 de rester parent pendant chaque pas et les tirages étant indépendants d’un noyau à l’autre. A commence avec 8 noyaux, B avec 800, et on répète deux pas. Prévois le nombre moyen restant dans chaque série. Peut-on certifier qu’il en reste exactement autant au prochain essai ? Propose comment comparer l’irrégularité relative.',
  'La probabilité de rester parent deux pas vaut 1/4. Les nombres moyens sont 8×1/4 = 2 et 800×1/4 = 200. Un essai ne doit pas obligatoirement égaler sa moyenne : le modèle ne prédit pas quel noyau particulier reste parent.\n\nRefais plusieurs essais et compare les distributions de la fraction restante plutôt que les écarts bruts. Sous indépendance, la fluctuation relative décroît avec la taille de l’ensemble. Ici, les données sont simulées, sans mesure ni source radioactive réelle.',
  'Relier deux pas à une probabilité de survie|Calculer les attentes pour les deux effectifs|Distinguer une répétition et la moyenne|Comparer les fractions et limiter la simulation'
 ],
 'questions-contemporaines':[
  'Dans un exercice de géométrie d’onde, deux capteurs synchronisés sont séparés par 900 km. Deux algorithmes proposent pour le même front plan des retards de 5,0 ms et de 2,0 ms. On suppose une propagation à 300 km/ms, et des incertitudes de délais négligeables pour cette comparaison. Quel résultat le modèle exclut-il ? Celui qui reste donne-t-il une distance à la source ou même une direction unique ? Distingue données synthétiques et résultat de LIGO.',
  'La projection d’une séparation de 900 km sur n’importe quelle direction ne dépasse pas 900 km en valeur absolue. Un délai de 5,0 ms donnerait une projection de 1500 km, impossible dans ce modèle ; 2,0 ms donne 600 km, compatible mais non garanti.\n\nLe délai n’est pas le temps de trajet depuis l’émission. Cette projection laisse plusieurs directions possibles dans l’espace, et ne fixe pas la distance à la source. Un autre capteur ou les formes de signaux peuvent apporter des contraintes indépendantes. Les deux délais ici sont inventés ; ce ne sont pas ceux de GW150914.',
  'Traduire la géométrie en borne observable|Faire les deux conversions de délai|Distinguer compatible, établi et exclu|Expliquer la portée et l’usage d’une autre station'
 ]
};

function renderPhysicsExcellenceSeminar(lesson,noteKey){
 const row=Object.hasOwn(physicsExcellenceSeminars,lesson.id)?physicsExcellenceSeminars[lesson.id]:undefined;
 if(!row)return '';
 const [question,answer,criteria]=row;
 const start=lesson.physicsExplained?.start;
 const marks=[4,6,6,4];
 const guide=Number.isInteger(start)?historySectionLinks(lesson,[start+1,start+2],'Passages à revoir si nécessaire.'):'';
 return `<section class="card" data-physics-excellence-seminar aria-labelledby="physics-excellence-seminar">
   <h3 id="physics-excellence-seminar" tabindex="-1">Séminaire de transfert · nouveau sujet</h3>
   <p>Le sujet et les réponses du séminaire précédent restent disponibles ci-dessus. Ce nouveau sujet a son propre brouillon, son barème et ses archives.</p>
   <p>${e(question)}</p>
   ${seminarAnswer('physics-excellence-answer',noteKey+':seminaire-v064',{question,correction:'physics-excellence-correction'})}
   ${guide}
   <details id="physics-excellence-correction"><summary>Barème et corrigé argumenté du nouveau sujet</summary>
     <h4>Barème sur 20</h4>
     <ul data-seminar-rubric>${criteria.split('|').map((item,i)=>`<li>${marks[i]} points · ${e(item)}</li>`).join('')}</ul>
     ${seminarModelAnswer(answer.split('\n\n').map(paragraph=>`<p>${e(paragraph)}</p>`).join(''))}
   </details>
 </section>`;
}
