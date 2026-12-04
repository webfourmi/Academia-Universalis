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
    'Comparer la puissance fournie aux dissipations calculées par branche. Un bilan non nul, en modèle idéal stationnaire, demande de vérifier topologie, signes et unités.'
  ],
  'commande-et-protection':[
    'Une commande annoncée comme désactivée suffit-elle à prouver qu’une charge ne reçoit plus de puissance ?',
    'Distinguez le bit de commande, l’état d’un interrupteur idéal et la donnée qui permettrait de conclure sur la charge.',
    'Maquette papier : le bit affiché vaut 0 dans A et B. Une charge résistive simulée indique 0 V dans A et 2 V dans B. Le débit de données du journal ne permet pas de décrire les transitions.',
    'Le 0 affiché renseigne sur une demande, pas sur l’état physique. Dans le modèle passif, une tension non nulle aux bornes d’une résistance finie signale une dissipation. Les relevés ne disent ni pourquoi elle subsiste en B ni si un événement court a échappé au journal.',
    'Deux rapports donnent 0 V à la fin de l’essai sur une maquette, mais seul l’un contient le relevé entre le changement de commande et la fin. Peuvent-ils attester la même chose ?',
    'Ils attestent la même valeur finale ; le second seul permet de discuter un transitoire dans les limites de ses mesures. Ni l’un ni l’autre ne valide un montage réel ou un dispositif de protection.',
    'À J+7 : quelles trois choses distinguer avant de conclure à l’état d’une charge ?',
    'La consigne demandée, l’état observé aux bornes de la charge et la période effectivement observée par l’instrument.'
  ],
  'composants-rc':[
    'Deux courbes ont la même tension finale. Cela prouve-t-il qu’elles répondent aussi vite ?',
    'Choisissez une comparaison à durée fixe ou un seuil de tension normalisé, et prédisez l’ordre des réponses.',
    'Modèles RC idéaux initialement à 0 V, échelon de 3 V : A a τ = 40 ms ; B a τ = 80 ms. Comparez les tensions à 40 ms et le délai jusqu’à 75 % de la valeur finale.',
    'À 40 ms, A atteint environ 1,90 V et B 1,18 V. Le délai jusqu’à 75 % est τ ln(4), soit environ 55 ms et 111 ms. Ce diagnostic suppose une réponse exponentielle à un seul état et une condition initiale connue.',
    'Un condensateur modèle part de 1 V et tend vers 3 V avec τ = 50 ms. Quelle tension permet de repérer une constante de temps depuis le départ ?',
    'La variation totale vaut 2 V. À τ, le condensateur a parcouru 1−e⁻¹ ≈ 63,2 % de ces 2 V, donc 1 + 1,264 ≈ 2,26 V. Prendre 63,2 % de 3 V oublierait la charge initiale.',
    'À J+7 : quel seuil sur une courbe permet d’estimer τ sans connaître séparément R et C ?',
    'Pour un premier ordre idéal, le moment où la variation observée atteint 63,2 % de la variation entre la valeur initiale et le plateau ; il faut estimer ces deux valeurs.'
  ],
  'instrumentation-basse-tension':[
    'Si deux voltmètres simulés affichent des valeurs différentes sur le même diviseur, la résolution suffit-elle à l’expliquer ?',
    'Écrivez une prédiction si l’écart vient de la résolution seule, puis une autre si l’instrument modifie la charge.',
    'Cas papier : source idéale 3 V, diviseur 100 kΩ + 100 kΩ. Les deux appareils affichent au centième de volt. A présente 100 kΩ d’entrée, B 1 MΩ ; calculez le diviseur chargé.',
    'A : la branche basse devient 50 kΩ et la tension 1,00 V. B : environ 90,91 kΩ, puis 1,43 V. Le centième commun ne peut expliquer les 0,43 V d’écart modélisés. On n’a pas inclus l’incertitude d’étalonnage ni les perturbations réelles.',
    'Sur ce même modèle, passer de deux à quatre décimales sans changer la résistance d’entrée de A permet-il d’approcher 1,50 V ? Quel changement de modèle tester ?',
    'Non ; on décrira plus finement une tension déjà modifiée par la charge. Augmenter la résistance d’entrée vers l’idéal réduit sa perturbation : parallèle avec 100 kΩ tend alors vers 100 kΩ, et la tension vers 1,50 V.',
    'À J+7 : distinguez résolution et effet de charge dans une phrase pour chacun.',
    'La résolution décrit le plus petit incrément affiché ; la charge décrit comment l’instrument lui-même modifie le réseau au point observé.'
  ],
  'source-charge-reseau':[
    'Deux modèles donnent 4 V à vide. Peut-on les départager sans regarder leur schéma ?',
    'Proposez une observation contrôlée qui changerait entre une source idéale et une source de résistance série non nulle.',
    'Source idéale et source réelle fictive : toutes deux 4 V à vide. Pour la seconde, le modèle ajoute 100 Ω en série. Comparez les tensions pour 900 Ω puis 300 Ω de charge, sans instrument dans le réseau.',
    'La source idéale reste à 4 V. L’autre donne 3,60 V avec 900 Ω et 3,00 V avec 300 Ω par le rapport R/(100+R). Le contraste distingue les modèles proposés ; il ne valide pas à lui seul une résistance interne constante dans un vrai composant.',
    'Une autre source fictive donne 4,0 V à vide et 3,8 V à 2 mA. Que prévoir à 3 mA avec le modèle linéaire et que ferait une lecture confirmée de 3,3 V ?',
    'La pente locale vaut (4,0−3,8)/0,002 = 100 Ω ; elle prédit 3,7 V à 3 mA. Une lecture confirmée de 3,3 V justifie de réexaminer l’hypothèse de pente constante et de contrôler les conditions de mesure, sans attribuer automatiquement l’écart à une cause précise.',
    'À J+7 : pourquoi un point à vide ne détermine-t-il pas la résistance interne d’un modèle linéaire ?',
    'À courant nul, la chute rI est nulle quelle que soit r. Il faut au moins un point sous charge au courant connu, puis d’autres pour éprouver la constance de la pente.'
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
