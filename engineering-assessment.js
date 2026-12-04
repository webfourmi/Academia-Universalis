const engineeringAssessmentBank=[
  ['semestre1','Bilan de maîtrise · Semestre 1',[
    ['mathematiques-appliquees','equations-calibrage','Pour un comparateur, x est la référence et y la lecture. Le modèle y = 1,04 x + 3 mm vaut pour x compris entre 20 et 100 mm. Quelle valeur de x correspond à y = 75,8 mm ?',
      ['70,0 mm','72,8 mm','78,8 mm'],0,'Soustrais le décalage puis divise par le gain. (75,8 − 3)/1,04 = 70,0 mm. La valeur se situe dans l’intervalle étalonné.'],
    ['physique','moments','Une force verticale de 8 N vers le bas est appliquée à 75 mm à droite du pivot. Quel moment cette force crée-t-elle si le sens antihoraire est positif ?',
      ['+0,60 N·m','−0,60 N·m','−6,00 N·m'],1,'Le bras perpendiculaire est de 0,075 m. La rotation tend vers le sens horaire. Le moment signé vaut −8 × 0,075 = −0,60 N·m.'],
    ['informatique','tests','Une fonction accepte une mesure si elle est valide et que son âge est compris entre 0 et 100 ms inclus. À distance constante, quels tests isolent le mieux la frontière supérieure ?',
      ['10 ms valide puis 90 ms valide','100 ms invalide puis 101 ms invalide','100 ms valide puis 101 ms valide'],2,'Maintiens la validité vraie. La réponse doit passer de accepté à refusé entre les deux âges. Avec des données invalides, les deux cas seraient refusés pour une autre raison.'],
    ['conception-numerique','fabrication-coupon','Un axe imprimé varie de 9,92 à 10,04 mm. Son logement varie de 10,11 à 10,28 mm. En ignorant ici l’incertitude de mesure, quel est le jeu minimal sur les diamètres ?',
      ['0,19 mm','0,07 mm','0,36 mm'],1,'Le cas défavorable associe le plus petit logement et le plus grand axe. Le jeu diamétral minimal vaut 10,11 − 10,04 = 0,07 mm. Il faut comparer cette borne au jeu prescrit.'],
    ['methode','validation-experimentale','Un protocole exige que le maximum observé augmenté d’une marge de 4 mm soit inférieur ou égal à 130 mm. Les mesures sont 118, 121 et 128 mm. Quelle décision découle du protocole ?',
      ['Critère respecté, car 128 mm est inférieur à 130 mm.','Critère respecté, car la moyenne augmentée de la marge est inférieure à 130 mm.','Critère dépassé, car 128 + 4 = 132 mm.'],2,'La règle porte sur le maximum mesuré. Les résultats décrivent les conditions de ces essais. Répéter à charge et vitesse documentées permet de mieux caractériser la dispersion.'],
    ['anglais-technique','rapport-laboratoire','Quelle phrase rend compte d’un essai limité sans généraliser à tout le terrain ?',
      ['On the dry test surface, the robot stopped within 110 mm in all three trials.','The robot will always stop safely.','The robot stopped perfectly, so no further tests are required.'],0,'La première phrase indique le résultat, son unité, les conditions et le nombre d’essais. Elle permet de comparer cette série à d’autres.']
  ]],
  ['semestre2','Bilan de maîtrise · Semestre 2',[
    ['mathematiques-appliquees','statistiques-essais','Un étalon vaut 150 mm. Les lectures sont 148, 153 et 155 mm. Quel biais estime la moyenne des erreurs signées ?',
      ['−2 mm','+5 mm','+2 mm'],2,'La moyenne des lectures vaut 152 mm. L’erreur moyenne vaut 152 − 150 = +2 mm. Elle décrit le décalage observé à cette référence et ne donne pas l’incertitude du capteur.'],
    ['electronique','composants-rc','Un condensateur idéal de 47 µF, initialement déchargé, est chargé par 10 kΩ sous un échelon de 5 V. Quelle tension atteint-il après 0,47 s ?',
      ['Environ 3,16 V','Environ 1,84 V','Exactement 5,00 V'],0,'La constante de temps vaut RC = 10 000 × 47 × 10⁻⁶ = 0,47 s. À t = RC, la tension est 5(1 − exp(−1)) ≈ 3,16 V. 1,84 V correspond à la tension restante aux bornes de la résistance.'],
    ['genie-mecanique','moteurs-et-point-de-service','Une roue exige 0,18 N·m à 7 rad/s. Le rapport vitesse moteur / vitesse roue est 12 et le rendement mécanique de la transmission est 75 %. Quel couple moteur est nécessaire au point de service ?',
      ['0,01125 N·m','0,020 N·m','1,62 N·m'],1,'On a τ_roue = η × 12 × τ_moteur. Le couple vaut 0,18/(0,75 × 12) = 0,020 N·m à 84 rad/s. Cela décrit un régime établi, avec un rendement supposé constant.'],
    ['informatique','cpp-boucle-embarquee','Une horloge milliseconde non signée sur 32 bits passe de 4 294 967 280 à 9. Quel âge donne une soustraction effectuée modulo 2³² ?',
      ['9 ms','16 ms','25 ms'],2,'Il s’écoule 16 ms du premier instant jusqu’au retour à zéro puis 9 ms supplémentaires. Le calcul donne l’âge quand moins d’un tour complet du compteur s’est écoulé.'],
    ['robotique','mobile-differentiel','Sans glissement, la roue gauche avance à 0,14 m/s, la droite à 0,06 m/s et la voie mesure 0,20 m. Quelle est la vitesse de lacet dans le repère où tourner à gauche est positif ?',
      ['−0,40 rad/s','+0,40 rad/s','−0,08 rad/s'],0,'La différence droite moins gauche vaut −0,08 m/s. En divisant par la voie, on obtient −0,40 rad/s. Le signe correspond à un virage vers la droite.'],
    ['materiaux','metaux-rigidite','Une patte soumise à une traction axiale de 24 N présente une section nette de 12 mm². Que donne la contrainte moyenne sur cette section ?',
      ['0,5 MPa','2 MPa','288 MPa'],1,'La contrainte moyenne est 24/12 = 2 N/mm² = 2 MPa. Le modèle ne représente ni les concentrations de contrainte au bord des trous ni la résistance de la pièce à la fatigue.']
  ]]
];

function engineeringAssessments() {
  return engineeringAssessmentBank.map(([semester,title,questions])=>({
    key:'mecatronique-bilan-'+semester,
    title,
    description:'Résous les problèmes avant de choisir une réponse. Chaque question vaut un point. Le corrigé indique la méthode et la leçon à revoir.',
    items:questions.map(([course,id,...quiz])=>({...locateLesson(course,id),quiz}))
  }));
}
