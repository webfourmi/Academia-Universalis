/* Électronique A1 : modèles chiffrés sur papier, sans montage réel. */
registerA1Inquiry({electronique:{
  'circuits':[
    'Deux réseaux utilisent les mêmes résistances et la même tension. Pourquoi le courant total peut-il être différent ?',
    'Dessinez deux réseaux en repérant les nœuds, puis prédisez dans lequel la source idéale fournira le courant le plus élevé.',
    'Cas papier : 3 V et deux résistances de 1 kΩ. Dans A, elles forment une seule chaîne ; dans B, chacune relie les mêmes deux bornes de la source. Vérifiez le courant de chaque résistance et le bilan de puissance.',
    'A : 1,5 mA parcourent les deux résistances ; la puissance totale est 4,5 mW. B : 3 mA par branche, 6 mA au total et 18 mW. La topologie seule explique cet écart pour des composants linéaires idéaux ; une source réelle peut aussi changer de tension.',
    'Une source idéale de 3 V voit deux branches de 1 kΩ et 2 kΩ. Quel effet l’ouverture de la branche 2 kΩ a-t-elle sur l’autre branche et sur le total ?',
    'La tension reste de 3 V aux bornes de la branche de 1 kΩ, que l’autre branche soit ouverte ou fermée. Cette branche reste donc à 3 mA. La branche 2 kΩ n’ajoute plus ses 1,5 mA : le total passe de 4,5 à 3 mA. Le maintien de 3 V repose sur l’hypothèse de source idéale.',
    'À J+7 : quel contrôle indépendant aide à déceler un résultat de courant incompatible avec une charge passive ?',
    'Comparer la puissance fournie aux dissipations calculées par branche. Un bilan non nul, en modèle idéal stationnaire, demande de vérifier topologie, signes et unités.',
   "Deux circuits de papier partagent une source idéale de 3 V et deux résistances linéaires de 1 kΩ chacune. A : une seule boucle passant par les deux résistances à la suite. B : chaque résistance est directement reliée aux deux bornes de la source. Les fils sont idéaux. Comparez les courants de branche et le courant total ; vérifiez la puissance dissipée."
  ],
  'commande-et-protection':[
    'Une commande annoncée comme désactivée suffit-elle à prouver qu’une charge ne reçoit plus de puissance ?',
    'Distinguez le bit de commande, l’état d’un interrupteur idéal et la donnée qui permettrait de conclure sur la charge.',
    'Maquette papier : le bit affiché vaut 0 dans A et B. Une charge résistive simulée indique 0 V dans A et 2 V dans B. Le débit de données du journal ne permet pas de décrire les transitions.',
    'Le 0 affiché renseigne sur une demande, pas sur l’état physique. Dans le modèle passif, une tension non nulle aux bornes d’une résistance finie signale une dissipation. Les relevés ne disent ni pourquoi elle subsiste en B ni si un événement court a échappé au journal.',
    'Deux rapports donnent 0 V à la fin de l’essai sur une maquette, mais seul l’un contient le relevé entre le changement de commande et la fin. Peuvent-ils attester la même chose ?',
    'Ils attestent la même valeur finale ; le second seul permet de discuter un transitoire dans les limites de ses mesures. Ni l’un ni l’autre ne valide un montage réel ou un dispositif de protection.',
    'À J+7 : quelles trois choses distinguer avant de conclure à l’état d’une charge ?',
    'La consigne demandée, l’état observé aux bornes de la charge et la période effectivement observée par l’instrument.',
   "Deux observations ponctuelles d’une maquette virtuelle à charge purement résistive de résistance positive et finie. Le bit de commande affiché vaut 0 dans A et B ; la tension aux bornes de la charge vaut 0 V en A et 2 V en B. Aucun état de l’interrupteur n’est observé et le journal ne résout pas les transitions. Peut-on déduire une absence de puissance à partir du bit ?"
  ],
  'composants-rc':[
    'Deux courbes ont la même tension finale. Cela prouve-t-il qu’elles répondent aussi vite ?',
    'Choisissez une comparaison à durée fixe ou un seuil de tension normalisé, et prédisez l’ordre des réponses.',
    'Modèles RC idéaux initialement à 0 V, échelon de 3 V : A a τ = 40 ms ; B a τ = 80 ms. Comparez les tensions à 40 ms et le délai jusqu’à 75 % de la valeur finale.',
    'À 40 ms, A atteint environ 1,90 V et B 1,18 V. Le délai jusqu’à 75 % est τ ln(4), soit environ 55 ms et 111 ms. Ce diagnostic suppose une réponse exponentielle à un seul état et une condition initiale connue.',
    'Un condensateur modèle part de 1 V et tend vers 3 V avec τ = 50 ms. Quelle tension permet de repérer une constante de temps depuis le départ ?',
    'La variation totale vaut 2 V. À τ, le condensateur a parcouru 1−e⁻¹ ≈ 63,2 % de ces 2 V, donc 1 + 1,264 ≈ 2,26 V. Prendre 63,2 % de 3 V oublierait la charge initiale.',
    'À J+7 : quel seuil sur une courbe permet d’estimer τ sans connaître séparément R et C ?',
    'Pour un premier ordre idéal, le moment où la variation observée atteint 63,2 % de la variation entre la valeur initiale et le plateau ; il faut estimer ces deux valeurs.',
   "Deux modèles RC idéaux de charge à partir de 0 V, soumis au même échelon de 3 V à t = 0. Constantes de temps : A = 40 ms, B = 80 ms. Pour les deux, Uc(t) = 3 V × (1 − exp(−t/τ)). Comparez Uc à 40 ms, puis le premier instant où Uc vaut 75 % de sa valeur finale."
  ],
  'instrumentation-basse-tension':[
    'Si deux voltmètres simulés affichent des valeurs différentes sur le même diviseur, la résolution suffit-elle à l’expliquer ?',
    'Écrivez une prédiction si l’écart vient de la résolution seule, puis une autre si l’instrument modifie la charge.',
    'Cas papier : source idéale 3 V, diviseur 100 kΩ + 100 kΩ. Les deux appareils affichent au centième de volt. A présente 100 kΩ d’entrée, B 1 MΩ ; calculez le diviseur chargé.',
    'A : la branche basse devient 50 kΩ et la tension 1,00 V. B : environ 90,91 kΩ, puis 1,43 V. Le centième commun ne peut expliquer les 0,43 V d’écart modélisés. On n’a pas inclus l’incertitude d’étalonnage ni les perturbations réelles.',
    'Sur ce même modèle, passer de deux à quatre décimales sans changer la résistance d’entrée de A permet-il d’approcher 1,50 V ? Quel changement de modèle tester ?',
    'Non ; on décrira plus finement une tension déjà modifiée par la charge. Augmenter la résistance d’entrée vers l’idéal réduit sa perturbation : parallèle avec 100 kΩ tend alors vers 100 kΩ, et la tension vers 1,50 V.',
    'À J+7 : distinguez résolution et effet de charge dans une phrase pour chacun.',
    'La résolution décrit le plus petit incrément affiché ; la charge décrit comment l’instrument lui-même modifie le réseau au point observé.',
   "Source idéale de 3 V, diviseur composé de 100 kΩ en haut et 100 kΩ en bas. Le voltmètre se branche entre le nœud central et la borne basse, en parallèle sur la résistance basse. Les deux affichages arrondissent au centième de volt ; résistances d’entrée : appareil A, 100 kΩ ; B, 1 MΩ. Calculez la résistance basse chargée et la tension lue pour chaque appareil."
  ],
  'source-charge-reseau':[
    'Deux modèles donnent 4 V à vide. Peut-on les départager sans regarder leur schéma ?',
    'Proposez une observation contrôlée qui changerait entre une source idéale et une source de résistance série non nulle.',
    'Source idéale et source réelle fictive : toutes deux 4 V à vide. Pour la seconde, le modèle ajoute 100 Ω en série. Comparez les tensions pour 900 Ω puis 300 Ω de charge, sans instrument dans le réseau.',
    'La source idéale reste à 4 V. L’autre donne 3,60 V avec 900 Ω et 3,00 V avec 300 Ω par le rapport R/(100+R). Le contraste distingue les modèles proposés ; il ne valide pas à lui seul une résistance interne constante dans un vrai composant.',
    'Une autre source fictive donne 4,0 V à vide et 3,8 V à 2 mA. Que prévoir à 3 mA avec le modèle linéaire et que ferait une lecture confirmée de 3,3 V ?',
    'La pente locale vaut (4,0−3,8)/0,002 = 100 Ω ; elle prédit 3,7 V à 3 mA. Une lecture confirmée de 3,3 V justifie de réexaminer l’hypothèse de pente constante et de contrôler les conditions de mesure, sans attribuer automatiquement l’écart à une cause précise.',
    'À J+7 : pourquoi un point à vide ne détermine-t-il pas la résistance interne d’un modèle linéaire ?',
    'À courant nul, la chute rI est nulle quelle que soit r. Il faut au moins un point sous charge au courant connu, puis d’autres pour éprouver la constance de la pente.',
   "Deux sources fictives ont une tension de 4 V à vide. A est idéale ; B comporte une résistance interne de 100 Ω en série avec une f.é.m. idéale de 4 V. Branchez tour à tour une résistance de charge idéale de 900 Ω puis de 300 Ω entre les bornes, sans effet d’instrument. Où la tension aux bornes distingue-t-elle les modèles ?"
  ]
}});

registerA1CharterCases({electronique:{
  'circuits':['Document explicatif de référence · OpenStax, University Physics, vol. 2, §10.3, fig. 10.20 · consulté le 4 décembre 2026','Kirchhoff’s Rules : courant entrant et courant sortant','https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules','Trace un nœud en dessinant une flèche entrante à 4 mA et deux sortantes, dont l’une à 1 mA. Dans le modèle stationnaire sans accumulation, l’autre porte 3 mA ; sinon il faut réexaminer les signes ou le modèle. La figure du manuel permet de contrôler le bilan, sans montage.','Schéma pédagogique de manuel, pas un relevé expérimental ; la version intégrée est une description originale. Lien vers l’édition et ses droits.'],
  'composants-rc':['Document explicatif de référence · OpenStax, University Physics, vol. 2, §10.5 · consulté le 4 décembre 2026','RC Circuits : lire un seuil sur une courbe théorique','https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits','Sur la courbe de charge du modèle, marque le départ et le plateau. La différence entre ces niveaux définit l’amplitude ; à une constante de temps, la courbe a parcouru environ 63 % de cette différence. Indique séparément sur le graphe la coordonnée verticale du seuil et son temps.','Courbes théoriques et non mesures ; les hypothèses du premier ordre valent pour le modèle étudié uniquement. Lien vers le manuel, aucun graphique copié.'],
  'instrumentation-basse-tension':['Document explicatif de référence · OpenStax, University Physics, vol. 2, §10.4 · consulté le 4 décembre 2026','Electrical Measuring Instruments : vérifier une branche en parallèle','https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments','Compare les nœuds du voltmètre et de la résistance mesurée dans un diviseur sur papier. Puis augmente par la pensée la résistance d’entrée du voltmètre : sa branche laisse passer moins de courant, et la perturbation se réduit. La résolution d’affichage n’a pas changé.','Le schéma générique n’est ni une mesure ni la spécification d’un appareil. Aucun montage réel ne découle de cet exercice. Lien sans copie.'],
  'source-charge-reseau':['Document explicatif de référence · OpenStax, University Physics, vol. 2, §10.3, fig. 10.31 · consulté le 4 décembre 2026','Kirchhoff’s Rules : repérer la résistance interne d’un modèle','https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules','Sur le schéma, distingue la f.é.m. idéale et les bornes accessibles après la résistance interne. Pour une seule source en décharge dans le modèle de la leçon, la tension aux bornes suit E−rI ; à courant nul la chute interne s’efface. N’explique pas la source réelle entière par ce seul paramètre.','Figure de manuel, pas une mesure de pile. Valeur de r et plage de validité dépendent du modèle ; lien sans copie.']
}});

registerA1CharterInstaller(()=>{
  const course=engineeringDisciplines.find(c=>c.key==='electronique');
  const guides={
    'circuits':[3,'Tension : différence de potentiel (V). Courant : débit de charge (A). Une résistance ohmique vérifie U=RI ; 1 mA vaut 0,001 A.','Pour reconnaître un parallèle, suis les deux nœuds communs ; la tension est commune, puis la somme des courants s’établit à la source. Vérifie sur un second élément indépendant : le bilan de puissance.'],
    'commande-et-protection':[0,'Sépare demande de commande, état observé et période effectivement mesurée. Dans une résistance idéale, un courant non nul dissipe une puissance. Dans ce cours, aucun montage à réaliser.','Ne pas confondre état commandé, courant instantané et régime établi. Pour vérifier une hypothèse, compare des données prises au même instant ou dans une période bien délimitée ; les observations de la maquette ne valident pas un dispositif de protection.'],
    'composants-rc':[3,'1 kΩ = 1000 Ω, 1 µF = 0,000001 F. Pour une évolution exponentielle, compare le départ et le plateau avant de convertir une fraction du changement en tension.','Dans le modèle RC, R×C donne une durée. À une constante de temps, la courbe a parcouru environ 63 % de sa variation totale ; le seuil absolu dépend aussi de la condition initiale.'],
    'instrumentation-basse-tension':[1,'Deux composants sont en parallèle s’ils partagent leurs deux nœuds. Dans un modèle résistif, ajouter une branche modifie la résistance équivalente.','L’appareil peut modifier ce qu’il observe : distingue perturbation de mesure, résolution de l’affichage et cause réelle d’une chute. Compare sur papier des lectures obtenues dans les mêmes conditions.'],
    'source-charge-reseau':[0,'Sur une maille idéale, écris les écarts de potentiel signés. Pour un élément ohmique traversé par I, la chute dans le sens du courant vaut RI.','Dans le modèle local d’une source en décharge, la chute interne vaut rI. À vide elle ne renseigne pas sur r ; un troisième point indépendant teste si la pente reste constante.']
  };
  for(const lesson of course.lessons){
    const row=guides[lesson.id];
    if(!row)continue;
    const [quiz,prerequisite,summary]=row;
    const existing=lesson.assessmentGuide||{};
    lesson.prerequisite=prerequisite;
    lesson.learningSummary=summary;
    lesson.assessmentGuide={...existing,quiz};
    if(!existing.answer&&lesson.seminarAnswer)lesson.assessmentGuide.answer=lesson.seminarAnswer;
    if(!existing.rubric&&lesson.seminar)lesson.assessmentGuide.rubric=[
      'Schéma ou description du modèle et conditions · 5 points',
      'Calculs ou comparaisons vérifiables, unités cohérentes · 7 points',
      'Conclusion rapportée aux indices et limites · 5 points',
      'Vérification complémentaire sur papier ou par simulation · 3 points'
    ];
  }
});

registerA1CharterInstaller(()=>{
  const course=campusCatalog().find(c=>c.key==='electronique');
  const changes={
    circuits:{
      activity:'Dans une simulation en courant continu, une source idéale de 6 V alimente deux résistances ohmiques de 100 Ω et 200 Ω montées en parallèle. Calcule le courant de chaque branche, le courant total et la puissance fournie.',
      seminar:'Une source idéale de 6 V alimente des résistances ohmiques de 100 Ω et 200 Ω. Compare le courant total et la puissance de la source pour un montage série puis pour un montage parallèle. Explique pourquoi le branchement change les résultats.'
    },
    'commande-et-protection':{td:[
      [0,'Modèle papier : moteur de résistance 4 Ω sous 6 V, vitesse nulle une fois le régime électrique établi, sans limitation du courant. Calcule le courant de blocage. Indice : U/R.'],
      [1,'Au point de service d’un moteur fictif alimenté sous 6 V, en régime établi, R=4 Ω et la force contre-électromotrice opposée à la tension vaut 4 V. Calcule le courant.'],
      [2,'Moteur fictif en régime établi sous 6 V : courant 0,5 A, résistance 4 Ω et force contre-électromotrice 4 V. Calcule la puissance électrique, les pertes Joule et la puissance électromagnétique convertie.']
    ]},
    'composants-rc':{
      activity:'Dans un RC série idéal en simulation, un échelon de 0 à 5 V est appliqué à t=0. R=4,7 kΩ, C=47 µF, et le condensateur est initialement déchargé. Calcule τ, la tension du condensateur après τ et le courant initial immédiatement après l’échelon.',
      td:[
        [0,'Dans un RC idéal, R=2,2 kΩ et C=100 µF. Calcule la constante de temps en secondes ; 1 kΩ=1000 Ω, 1 µF=10⁻⁶ F.'],
        [2,'Un condensateur idéal se décharge de 5 V vers 0 V à travers une résistance, avec τ=0,22 s. Après combien de secondes sa tension atteint-elle 1 V ?'],
        [3,'La réponse idéale du premier ordre part de 0 V et doit atteindre 90 % de sa variation finale au bout de 50 ms au plus. Calcule la valeur maximale de τ.'],
        [4,'Un condensateur idéal initialement à 4 V se décharge vers 0 V à travers une résistance ; la constante de temps vaut 0,5 s. Prédis la tension à 1 s.']
      ]
    },
    'instrumentation-basse-tension':{
      activity:'Circuit continu fictif en régime stable. Entre la source (5,0 V aux bornes) et la charge (4,6 V aux bornes), un shunt de 0,20 Ω est en série avec les autres éléments du trajet ; sa chute de tension est 0,12 V. Calcule le courant traversant le shunt, sa puissance dissipée et la chute cumulée dans le trajet hors du shunt.',
      td:[
        [1,'Sur papier, un diviseur de 10 kΩ + 10 kΩ est alimenté par une source idéale de 5 V. Un voltmètre d’entrée 100 kΩ est en parallèle de la branche basse. Calcule la résistance de cette branche chargée, l’indication et l’écart à la tension en l’absence du voltmètre.'],
        [2,'En régime continu, la source chargée indique 5,0 V et les bornes du pilote indiquent 4,7 V, avec le même courant de 0,6 A sur un trajet série. En modélisant ce trajet par une résistance, calcule sa valeur et sa puissance dissipée.'],
        [4,'Aux bornes d’un shunt idéal de 0,20 Ω, la chute vaut 45 mV. Convertis en volts et calcule le courant.']
      ]
    },
    'source-charge-reseau':{
      activity:'Une source fictive de f.é.m. 5,0 V et de résistance série interne 10 Ω alimente deux résistances de charge de 180 Ω montées en parallèle. Aucun voltmètre ne charge le modèle. Calcule en régime continu le courant total, la tension des charges et le courant dans chaque branche.'
    }
  };
  for(const l of course.lessons){
    const row=changes[l.id];
    if(!row)continue;
    if(row.activity)l.activity=row.activity;
    if(row.seminar){
      l.seminar=row.seminar;
      l.assessmentGuide.answer='En série, R=100+200=300 Ω : I=6/300=20 mA et P=6×0,020=0,12 W. En parallèle, chaque branche reçoit 6 V et prend 60 mA ou 30 mA, soit 90 mA au total et P=0,54 W. Les courants se partagent en parallèle, tandis que le même courant traverse les deux résistances en série. Vérification : les dissipations en parallèle, 0,36 et 0,18 W, s’additionnent à 0,54 W.';
    }
    for(const [index,prompt] of row.td||[])l.practice[index][1]=prompt;
  }
});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "electronique": {
    "circuits": [
      "Même tension ne signifie pas même courant",
      "Modèle électrique de lampe témoin : source idéale de 6 V, deux résistances en parallèle de 2 kΩ et 3 kΩ. On déconnecte seulement la branche de 3 kΩ.",
      "Avant la déconnexion, chaque branche reçoit 6 V. La première prend 6/2000 = 0,003 A, soit 3 mA ; la seconde 6/3000 = 0,002 A, soit 2 mA. Le courant fourni est 5 mA. Après, la première branche reçoit toujours 6 V et prend toujours 3 mA ; le total tombe à 3 mA. Ce résultat dépend de la source idéale. Une chute de tension mesurée sur une source réelle demanderait un autre modèle.",
      "OpenStax, University Physics · loi d’Ohm",
      "https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law"
    ]
  }
});

// Approfondissement : les exemples complètent les passages sans déplacer leurs annotations.
const electroniqueA1WorkedCases={
 "circuits": [
  "Série et parallèle",
  "Exemple guidé. Avec 6 V et deux résistances idéales de 1 kΩ et 2 kΩ, la série présente 3 kΩ : le même courant de 2 mA traverse les deux résistances, et les tensions de 2 V et 4 V s’additionnent. En parallèle, chacune a 6 V : les courants de 6 mA et 3 mA s’additionnent en 9 mA au nœud. La source fournit alors 6 V × 9 mA = 54 mW ; les branches dissipent 36 et 18 mW. La différence vient de la connexion des composants ; cela ne prédit pas le comportement d’une source réelle si sa tension chute."
 ],
 "commande-et-protection": [
  "Commande et puissance",
  "Exemple guidé. Sur le schéma idéal d’un voyant pédagogique remplacé par une résistance de 100 Ω, l’afficheur annonce « arrêt » et un relevé ponctuel donne 1 V aux bornes de la résistance. Au même instant, le modèle donne I = 1 V / 100 Ω = 10 mA et P = 1 V × 10 mA = 10 mW, même si la demande affichée est nulle. Avec 0 V sur la même résistance, P = 0 à l’instant du relevé. Ni la cause de l’écart ni l’énergie totale ne se déduisent de ces instantanés ; il manque l’évolution dans le temps."
 ],
 "composants-rc": [
  "Exercice corrigé : délai de seuil",
  "Exemple guidé. Une charge RC idéale a une constante de temps de 30 ms, une valeur finale de 5 V et une tension initiale nulle. Pour atteindre 4 V, il faut que 20 % de l’écart initial reste : exp(−t/τ) = 1/5, d’où t = τ ln(5) ≈ 48,3 ms. Si le condensateur part au contraire de 2 V, l’écart initial vaut 3 V et l’écart résiduel au seuil 1 V : le délai devient τ ln(3) ≈ 33,0 ms. La proportion restante concerne l’écart à la valeur finale, pas toujours la tension finale elle-même."
 ],
 "instrumentation-basse-tension": [
  "Charge introduite par le voltmètre",
  "Exemple guidé. Source idéale 5 V et deux résistances de 10 kΩ : à vide, le milieu est à 2,50 V. Un appareil de 10 kΩ en parallèle avec la branche basse ramène celle-ci à 5 kΩ : le milieu passe à 5 × 5/(10+5) ≈ 1,67 V. Avec une résistance d’entrée de 90 kΩ, la branche vaut 9 kΩ et le modèle donne 45/19 ≈ 2,37 V. Une résolution commune de 0,01 V ne peut expliquer l’écart de 0,70 V : celui-ci vient de la charge dans ce modèle, qui ne traite pas l’étalonnage."
 ],
 "source-charge-reseau": [
  "Interpréter et limiter",
  "Exemple guidé. Deux modèles donnent 5 V à vide ; l’un est idéal, l’autre possède 50 Ω en série. Sur 200 Ω, le deuxième modèle prédit 5 V × 200/(50+200) = 4,0 V et le premier 5 V. Si 4,0 V est une donnée simulée, elle est compatible avec 50 Ω dans le modèle choisi, mais pas une preuve d’une résistance constante. Avec 450 Ω, le même modèle prédit 4,5 V : un second point permet de rechercher un écart au modèle à résistance fixe."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==="electronique")?.lessons||[];
 for(const lesson of lessons){
  const example=electroniqueA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre de cours indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
