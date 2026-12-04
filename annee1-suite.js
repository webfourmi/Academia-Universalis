physique.push(
  {
    id:'ondes',
    revisionQuestions: [{"kind":"recall","prompt":"Une onde avance de 1,8 m en 0,6 s et sa période vaut 0,20 s. Calculez sa vitesse, sa fréquence et sa longueur d’onde.","answer":"1. Vitesse : v = distance/durée = 1,8/0,6 = 3,0 m/s.\n2. Fréquence : f = 1/T = 1/0,20 = 5 Hz.\n3. Longueur d’onde : λ = v/f = 3,0/5 = 0,60 m.\n4. Vérification : λ/T = 0,60/0,20 = 3,0 m/s. Ne pas confondre période (temps) et longueur d’onde (distance).","notionIds":["Vitesse de propagation","Fréquence","Longueur d’onde"],"difficulty":"application","remediation":"Relire Deux regards sur une même onde et Relier les mesures, référence [1]."}], title:'Ondes · Mesurer la propagation',
    goal:'Distinguer période et longueur d’onde et calculer une vitesse de propagation.',
    prerequisite:'Savoir convertir des unités et calculer un rapport.',
    sections:[
      ['Deux regards sur une même onde','Un capteur fixe observe la succession des crêtes : le temps entre deux crêtes est la période T. Une photographie de l’onde à un instant compare deux crêtes voisines dans l’espace : leur séparation est la longueur d’onde λ. Le premier relevé est temporel, le second spatial. [1]'],
      ['Relier les mesures','Si le motif avance d’une longueur d’onde en une période, sa vitesse vaut v = λ/T = λf, où f = 1/T. Une longueur de 0,60 m et une fréquence de 5 Hz donnent 3,0 m/s. Vérifiez les unités : un hertz vaut une oscillation par seconde. [1]'],
      ['Séparer propagation et oscillation','Sur une corde idéale, un point de la corde oscille autour de son emplacement pendant que la perturbation progresse. Marquez mentalement un point et une crête : suivre le point et suivre la crête répondent à deux questions différentes. [1]'],
      ['Prévoir un changement','Si la vitesse reste la même lorsque la fréquence double, la longueur d’onde est divisée par deux. Ce résultat suppose que la vitesse de propagation reste constante. Si le milieu et la vitesse changent également, il faut connaître la nouvelle vitesse avant de conclure.']
    ],
    diagram:['Deux mesures complémentaires',['Observation','Grandeur'],[['À un point fixe','Période T, en secondes.'],['Sur une image instantanée','Longueur d’onde λ, en mètres.'],['Sur un trajet de crête','Vitesse v, en mètres par seconde.']]],
    dossier:'Dans [1], comparez fréquence, période et vitesse. Dessinez une courbe selon le temps puis une courbe selon la position et indiquez ce que vous lisez en abscisse.',
    activity:'Une crête avance de 1,8 m en 0,6 s. Au point fixe, deux crêtes arrivent à 0,20 s d’intervalle. Calculez v, f et λ.',
    correction:'1) Diviser la distance par la durée : v = 1,8/0,6 = 3,0 m/s. 2) Inverser la période : f = 1/0,20 = 5 Hz. 3) Isoler λ dans v = λf : λ = 3,0/5 = 0,60 m. 4) Vérifier λ/T = 0,60/0,20 = 3,0 m/s.',
    quiz:['Quelle donnée se lit sur une photographie instantanée du motif ?',['La période entre deux passages.','La distance entre deux crêtes voisines.','La durée de déplacement de la crête.'],1,'Une image instantanée montre des positions au même instant et permet de mesurer une séparation spatiale.'],
    seminar:'Comparez le mouvement d’une crête et celui d’un flotteur entraîné localement par une petite vague.',
    review:'À J+2, refaites les calculs. À J+7, calculez la longueur d’onde si la fréquence double à vitesse fixe.',
    sources:[['OpenStax','University Physics Volume 1 · Waves, Chapter 16 Summary','2016','https://openstax.org/books/university-physics-volume-1/pages/16-summary','Définitions et relation entre période, longueur d’onde et vitesse.']]
  },
  {
    id:'relativite',
    revisionQuestions: [{"kind":"recall","prompt":"Deux événements au même endroit dans le véhicule sont séparés de 6 s dans son référentiel. À 0,8c, quelle durée mesure le référentiel extérieur inertiel ?","answer":"1. Le temps propre vaut 6 s.\n2. γ=1/√(1−0,8²)=1/√0,36=1/0,6.\n3. Δt=γΔτ=6/0,6=10 s.\n4. La durée extérieure est supérieure au temps propre. Les deux événements doivent être les mêmes.","notionIds":["Temps propre et dilatation"],"difficulty":"application","remediation":"Définir les événements"}], title:'Relativité · Comparer les durées mesurées',
    goal:'Identifier un temps propre et calculer une dilatation du temps dans un cas simple.',
    prerequisite:'Savoir utiliser une racine carrée. Comprendre la notion de référentiel.',
    sections:[
      ['Définir les événements','Choisissons deux événements : les départs de deux signaux à bord du même véhicule. Dans le référentiel où le véhicule est immobile, ces événements ont lieu au même endroit. L’intervalle indiqué par l’horloge embarquée entre ces deux événements est le temps propre. [1]'],
      ['Raisonner avec une horloge lumineuse','Dans une horloge idéale à deux miroirs, un rayon lumineux fait des allers-retours. Depuis le véhicule, le trajet entre miroirs est vertical. Depuis un référentiel où il se déplace latéralement, ce trajet est oblique. Les deux descriptions respectent la même vitesse de la lumière dans le vide. Le trajet plus long correspond, dans le référentiel extérieur, à une durée plus grande. [1]'],
      ['Calculer un exemple','Pour un mouvement rectiligne uniforme à 0,60 c, le facteur γ = 1/√(1 − v²/c²) vaut 1,25. Si deux signaux sont émis à 8 s d’intervalle propre, l’intervalle dans le référentiel où le véhicule se déplace vaut 10 s. C’est un écart entre durées coordonnées des émissions, distinct du délai d’arrivée de la lumière chez un observateur. [1]'],
      ['Vérifier les limites','Lorsque v est très petit devant c, γ est proche de 1. Cela explique pourquoi les calculs de mécanique classique restent suffisants pour de nombreux exercices courants. Pour chaque exercice, nommez les deux événements et le référentiel qui mesure chaque durée.']
    ],
    diagram:['Suivre deux événements',['Référentiel','Mesure'],[['Embarqué','Deux émissions au même lieu : temps propre.'],['Extérieur inertiel','Émissions à des positions distinctes : durée γ fois le temps propre.']]],
    dossier:'Dans le schéma de l’horloge lumineuse de [1], repérez la distance entre miroirs et le trajet oblique. Expliquez pourquoi les durées diffèrent.',
    activity:'Deux impulsions sont émises à 12 s d’intervalle propre depuis un véhicule à 0,80 c. Calculez la durée extérieure et identifiez les événements.',
    correction:'Les deux événements sont les émissions. γ = 1/0,60 = 5/3, donc Δt = 20 s dans le référentiel extérieur. Ce calcul ne donne pas l’intervalle de réception des deux signaux.',
    quiz:['Qui mesure directement le temps propre dans cet exercice ?',['L’horloge qui accompagne la source.','Une horloge immobile située à mi-chemin.','Un chronomètre qui mesure seulement le délai de réception.'],0,'Le temps propre est mesuré par l’horloge présente aux deux émissions.'],
    seminar:'Pourquoi faut-il spécifier les deux événements avant d’interpréter un résultat sur des horloges ?',
    review:'À J+2, retrouvez le facteur γ pour 0,60 c. À J+7, distinguez émission, réception et temps propre.',
    sources:[['OpenStax','University Physics Volume 3 · Time Dilation','2016','https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation','Temps propre, horloge lumineuse et dilatation des durées.']]
  }
);

economicsLessons.push({
  id:'monnaie', title:'Monnaie · Payer, compter et conserver',
  goal:'Distinguer les trois fonctions de la monnaie et calculer un changement de pouvoir d’achat.',
  prerequisite:'Rappel facultatif : savoir manipuler une proportion.',
  sections:[
    ['Trois fonctions','La monnaie sert d’intermédiaire des échanges, d’unité de compte et de réserve de valeur. Payer une prestation illustre la première. Afficher deux prix dans la même unité illustre la deuxième. Conserver un montant pour un achat futur illustre la troisième. Ces fonctions peuvent être remplies à des degrés différents. [1]'],
    ['Distinguer nominal et réel','Supposons qu’un panier coûte 50 € aujourd’hui et 55 € demain. Avec 110 €, on pouvait acheter 2,2 paniers et on en achète maintenant 2. La somme nominale n’a pas changé. Son pouvoir d’achat, mesuré dans ce panier, a diminué d’environ 9,1 %.'],
    ['Définir le panier','Une variation constatée sur un article ne suffit pas à mesurer tous les prix. Pour comparer plusieurs ménages, indiquez le contenu du panier, les quantités retenues et les comportements de substitution. Une estimation agrégée décrit un panier de référence et peut s’écarter de l’expérience individuelle.'],
    ['Comprendre la réserve de valeur','Conserver de la monnaie facilite un achat futur, mais la quantité de biens qu’elle permet d’obtenir dépend des prix. Lorsqu’on compare deux dates, exprimez explicitement le montant nominal et son équivalent dans le panier de référence.']
  ],
  diagram:['Les trois fonctions',['Situation','Fonction'],[['Payer un repas','Intermédiaire des échanges.'],['Afficher son prix en euros','Unité de compte.'],['Mettre de côté pour demain','Réserve de valeur.']]],
  dossier:'Dans [1], repérez les trois fonctions décrites, puis inventez un exemple où l’une est moins bien remplie que les autres.',
  activity:'Un panier passe de 80 € à 100 €. Calculez combien de paniers on achète avant et après avec 200 €, puis la variation relative.',
  correction:'On passe de 2,5 à 2 paniers. La variation de pouvoir d’achat mesurée en paniers vaut (2 − 2,5)/2,5 = −20 %. La hausse du prix est de 25 %, car les bases de comparaison diffèrent.',
  quiz:['Comparer deux prix affichés dans la même monnaie mobilise surtout…',['l’unité de compte.','la réserve de valeur.','la vitesse de circulation.'],0,'Une même unité permet de comparer les prix.'],
  seminar:'Comment choisir un panier qui rende la comparaison pertinente pour deux ménages aux habitudes différentes ?',
  review:'À J+2, retrouvez les trois fonctions. À J+7, expliquez la différence entre 25 % de hausse du prix et 20 % de baisse du pouvoir d’achat.',
  sources:[['M. McLeay, A. Radia et R. Thomas · Bank of England','Money in the modern economy: an introduction','2014','https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2014/money-in-the-modern-economy-an-introduction','Discussion des fonctions de la monnaie. Le cours reprend ce cadre pour un calcul fictif.']]
});

mandarinLessons.push({
  id:'han', title:'Civilisation chinoise · Des Qin aux Han',
  goal:'Distinguer transition politique, repères chronologiques et interprétation d’une notice d’objet.',
  prerequisite:'Avoir suivi « Qin et l’échelle impériale ».',
  sections:[
    ['Situer la transition','Les notices situent généralement les Qin de 221 à 206 avant notre ère et les Han de 206 avant notre ère à 220 de notre ère [1, 2]. La date de 206 ouvre un repère dynastique traditionnel ; l’unification du nouvel empire intervient en 202 d’après l’historien Hans Bielenstein [3]. La transition politique comprend des conflits après la mort du premier empereur Qin, et la dynastie Han connaît elle-même une interruption. [1, 2]'],
    ['Examiner continuités et ruptures','L’unification sous Qin donne à voir une nouvelle échelle d’administration. Étudier la succession Han suppose de distinguer cette échelle, les pratiques retenues et les décisions propres au nouveau pouvoir. Une dynastie change de nom alors que certains agents, règles ou équipements peuvent être conservés. Toute continuité précise demande un exemple attesté. [1, 2]'],
    ['Lire un objet funéraire','Une pièce associée à une sépulture renseigne d’abord sur le contexte dans lequel elle a été déposée. Pour étudier la société Han, comparez ce contexte à des ensembles de provenance et de statuts différents. Une tombe richement dotée peut montrer des possibilités techniques et des pratiques funéraires, avec une portée plus limitée pour le quotidien ordinaire. [2]'],
    ['Retenir deux expressions','秦朝 Qíncháo désigne la dynastie Qin et 汉朝 Hàncháo la dynastie Han. 朝 cháo garde ici le sens de dynastie. Comparez les tons de Qín et Hàn et associez chaque graphie à son repère chronologique.']
  ],
  diagram:['Deux jalons à comparer',['Dynastie','Repère et question'],[['Qin','221–206 avant notre ère : comment administrer le territoire unifié ?'],['Han','206 avant notre ère–220 de notre ère : quels usages se transforment dans la durée ?']]],
  dossier:'Dossier intégré : une notice du Metropolitan Museum identifie un modèle de grenier en terre cuite à glaçure verte, daté des Ier–IIe siècles de notre ère [2]. La forme est une représentation, pas un grenier grandeur nature. L’entrée du musée aide à lire le matériau et la date ; elle ne permet pas de déduire la capacité des greniers de toute la période. Comparez au repère politique [3].',
  activity:'Rédigez une notice de 200 mots sur le modèle de grenier du dossier. Situez l’objet, donnez une hypothèse sur sa fonction et formulez une limite à l’interprétation.',
  correction:'Distinguez le classement Han, la date plus précise des Ier–IIe siècles et le lieu indiqué (Chine, pas un site archéologique précis). Relevez la terre cuite et la glaçure verte. Un modèle peut évoquer un bâtiment ou un bien dont on souhaite conserver la représentation : justifiez cette hypothèse, sans déduire du seul objet sa fonction funéraire ni les dimensions d’un vrai grenier.',
  quiz:['Quelle conclusion une tombe bien documentée permet-elle de soutenir en priorité ?',['Une pratique attestée dans ce contexte.', 'Une règle identique pour tous les Han.','L’absence de différences sociales.'],0,'La source donne un exemple situé. La généralisation appelle une comparaison entre sites et statuts.'],
  seminar:'Comment démontrer une continuité à partir de deux objets distants dans le temps et l’espace ?',
  review:'À J+2, lisez 秦朝 et 汉朝. À J+7, restituez les deux chronologies et les limites d’un objet funéraire.',
  sources:[qin,
    ['The Metropolitan Museum of Art','Model of a granary · Han dynasty','Ier–IIe siècles','https://www.metmuseum.org/art/collection/search/51229','Notice en accès public : matériau, datation, identification du modèle.'],
    ['Hans Bielenstein · Cambridge University Press','The Bureaucracy of Han Times · Preface','1980','https://www.cambridge.org/core/books/abs/bureaucracy-of-han-times/preface/C85EE6FB5D6DEDB59AC3006FBD3ABDF4','Préface consultable : datation traditionnelle en 206 et début de l’Empire Han en 202.']]

});
