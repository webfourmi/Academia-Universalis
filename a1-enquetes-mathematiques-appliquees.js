/* Applications à des bancs pédagogiques non motorisés ou à des modèles numériques neutres. */
registerA1Inquiry({'mathematiques-appliquees':{
 'fonctions-vecteurs':[
 'Une table de lecture se déplace de 0,50 m sous un angle de 120° mesuré en sens antihoraire depuis l’axe horizontal positif. Dans quel sens change sa coordonnée horizontale ?',
 'Fais un croquis et annonce le signe des deux coordonnées avant tout calcul.',
 'Décompose le déplacement sur les axes orthonormés avec l’angle mesuré depuis l’axe horizontal positif.',
 'Les coordonnées sont 0,50 cos120°=−0,25 m et 0,50 sin120°≈+0,433 m. La norme reste 0,50 m. Les signes indiquent chacune des directions, pas la norme. Diviser par une durée donnerait des composantes moyennes et non nécessairement instantanées.',
 'Une sonde est repérée sur un plan par x(t)=(0,1 m/s²)t² vers l’est et y(t)=(0,3 m/s)t vers le nord. Au temps 2 s, le tracé s’oriente-t-il plus vers l’est ou le nord ? Choisis une grandeur qui distingue la direction instantanée du trajet cumulé.',
 'Les composantes de la vitesse sont x′=(0,2 m/s²)t et y′=0,3 m/s, soit (0,4;0,3) m/s à 2 s. La direction est davantage vers l’est bien que sa position soit (0,4;0,6), plus au nord depuis l’origine. Distinguer pente locale et position cumulée.',
 'Quelle information le signe d’une composante −0,2 m/s donne-t-il ?',
 'Le mouvement va vers les valeurs décroissantes sur cet axe. La norme de la vitesse totale ne peut pas être négative.'
 ],
 'integration-matrices':[
 'La règle locale d’une maquette indique un déplacement de deux cases vers l’avant et d’une case selon son axe transversal positif. Ses axes sont tournés de +90° dans le sens antihoraire par rapport au repère global. Quelles sont les composantes globales ?',
 'Dessine les deux repères et prédis la direction globale avant de transformer le vecteur.',
 'Fais tourner le repère local de +90° ; transforme les bases locales (1,0) et (0,1), puis le vecteur (2,1) en cases.',
 'Les deux bases deviennent (0,1) et (−1,0). Le vecteur devient (−1,2). Cette rotation pure conserve la norme ; il faudrait une translation en plus pour transformer une position dont l’origine a changé, non pour un simple déplacement.',
 'Un chariot virtuel avance 0,4 m/s pendant 2 s le long d’une règle qui fait un angle de −90° avec l’axe global x. Il pivote ensuite sur place autour de son centre. Quelle variation globale de position de son centre lit-on entre début et fin ?',
 'Le premier déplacement vaut 0,4×2=0,8 m sur x local, donc (0,−0,8) m dans le repère global. Une rotation sur place ne change pas la position du point défini comme centre. Il faudrait préciser un autre point d’observation s’il était décalé.',
 'Une matrice de rotation pure peut-elle changer la norme d’un déplacement ?',
 'Non. Ses colonnes forment une base orthonormée, ce qui conserve le produit scalaire et la norme. Un changement d’échelle ne serait pas une rotation pure.'
 ],
 'suites-erreur':[
 'Deux réglages ont le même point fixe. Peuvent-ils pourtant éloigner ou rapprocher la mesure de la cible ?',
 'Prévois ce que fait un petit écart positif puis négatif dans deux modèles simples.',
 'Compare xₙ₊₁=5+0,8(xₙ−5) et yₙ₊₁=5−1,1(yₙ−5), tous deux initialisés à 6.',
 'Dans les deux cas 5 est fixe. Les écarts valent 0,8ⁿ et (−1,1)ⁿ : le premier décroît en module, le second alterne et grandit. Le point fixe seul ne garantit pas la convergence ; ces conclusions supposent que les multiplicateurs restent constants.',
 'La valeur cible est 4. Un tableau arrondit les approximations au dixième ; plusieurs lignes successives affichent 4,0. L’opérateur assure que la dernière approximation non arrondie est à moins de 0,01 de la cible. Le tableau suffit-il ? Propose un moyen de vérifier le seuil.',
 'Non : une valeur affichée 4,0 peut être par exemple 4,04 avant arrondi, donc à 0,04 de 4. Une borne d’erreur démontrée depuis la relation d’itération ou un contrôle indépendant plus précis est nécessaire. Le plateau des chiffres affichés n’est pas un seuil sur l’erreur réelle.',
 'Un écart est multiplié par −0,5 à chaque rang. Converge-t-il et, si non nul, que fait son signe ?',
 'Son module est divisé par deux à chaque fois et tend vers zéro. Son signe alterne, ce qui ne contredit pas la convergence.'
 ],
 'rang-projection':[
 'Un tableau de mesures s’approche très bien d’un modèle. Cela suffit-il pour retrouver chaque réglage séparément ?',
 'Distingue l’accord de la prédiction et l’unicité des paramètres qui la produisent.',
 'Dans un modèle linéaire sans décalage, deux colonnes valent (1,1) et (3,3). Compare les réglages (3,0) et (0,1).',
 'Les deux réglages produisent (3,3), car les colonnes suivent une même direction et le rang vaut 1. La prédiction est compatible et son résidu peut même être nul sans identifier séparément les paramètres. Un nouveau relevé doit répondre différemment aux réglages.',
 'Deux observateurs donnent pour un signal censé être identique les lectures 4 et 8 unités. Adoptant le modèle des vecteurs (a,a) et des erreurs de même poids, lequel choisir, que représentent les écarts et que changerait une précision différente des capteurs ?',
 'La projection sur (1,1) donne a=(4+8)/2=6 : modèle (6,6), résidu (−2,2) orthogonal à (1,1). Avec des poids différents, le critère du meilleur ajustement change et il faudrait documenter les incertitudes avant de pondérer.',
 'Comment vérifier une projection orthogonale sans refaire toute la minimisation ?',
 'Vérifier que le résultat appartient au sous-espace et que le vecteur observation moins résultat est orthogonal à chaque vecteur d’une base de ce sous-espace.'
 ],
 'equations-calibrage':[
 'Deux lectures à la même référence suffisent-elles à estimer simultanément un gain et un décalage ?',
 'Écris ce que les deux observations apportent à deux paramètres inconnus.',
 'Compare deux lectures identiques à x=10 mm avec une lecture à 10 mm et une à 30 mm.',
 'Deux lectures au même point peuvent renseigner la répétabilité mais ne donnent qu’une seule contrainte indépendante si elles sont égales. Deux références distinctes déterminent une droite idéale y=ax+b. Il faut ensuite tester à une référence non utilisée pour l’ajustement.',
 'Un afficheur donne 13 mm pour 10 mm et 53 mm pour 50 mm. Un point de contrôle à 30 mm donne 36 mm. Peut-on défendre un modèle au simple décalage sans expliquer ce résultat ?',
 'L’ajustement donne a=(53−13)/(50−10)=1 et b=3 mm ; il prédit 33 mm à 30 mm. L’écart de +3 mm au contrôle demande d’examiner l’incertitude, la stabilité ou la forme du modèle. Il n’établit pas à lui seul quel paramètre physique est fautif.',
 'Si un modèle ajusté donne un gain exactement nul, peut-on retrouver une entrée unique à partir de la sortie ?',
 'Non, la sortie est constante, donc plusieurs entrées donnent la même valeur. L’inversion affine demande un gain non nul.'
 ],
 'derivees-optimisation':[
 'Un modèle atteint son point stationnaire après la fin de l’essai. Quel maximum choisir pour la phase effectivement observée ?',
 'Dessine la portion admissible et prévois si une borne peut être optimale.',
 'Sur [0;2] s, prends v(t)=3t−0,5t² en m/s, puis repère le zéro de v′.',
 'v′=3−t en m/s² est positive sur l’essai. Le zéro à 3 s n’est pas admis ; la vitesse maximale observée dans le modèle vaut v(2)=4 m/s. Une optimisation doit vérifier le domaine, pas prolonger automatiquement une formule au-delà.',
 'Une série synthétique donne une température T(t)=20+t−t² en °C de t=0 à 2 min. L’essai dont on veut le pic n’a commencé qu’à t=1 min. Où chercher le maximum de cette portion ?',
 'T′=1−2t est négative pour tout t∈[1;2]. Le maximum sur la portion est donc au début accessible, T(1)=20 °C ; le sommet à 0,5 min n’en fait pas partie. On n’extrapole pas la valeur à un intervalle hors modèle.',
 'Si v′ est nulle à un instant sans changement de signe, quelle conclusion d’optimalité manque ?',
 'Il faut vérifier les valeurs autour, les bornes et le domaine. Une dérivée nulle désigne un candidat, non un maximum automatique.'
 ],
 'integration-numerique':[
 'Si les capteurs n’échantillonnent pas régulièrement, leur moyenne brute représente-t-elle nécessairement le débit moyen ?',
 'Identifie les durées que chaque paire d’observations représente.',
 'Débits fictifs 0, 3 et 3 L/min aux instants 0, 1 et 3 min. Interpole linéairement entre points.',
 'Deux trapèzes donnent (0+3)/2×1=1,5 L et (3+3)/2×2=6 L. Total 7,5 L ; moyenne temporelle 2,5 L/min, distincte de la moyenne simple 2 L/min. L’interpolation est une hypothèse : les variations intermédiaires ne sont pas observées.',
 'La vitesse signée passe de −0,2 m/s à t=0 à +0,2 m/s à t=1 s ; elle est supposée affine sur l’intervalle. Que donnent déplacement et distance ? Une moyenne de zéro suffit-elle à répondre aux deux ?',
 'Le déplacement signé vaut zéro par symétrie. La distance est la somme des deux triangles de largeur 0,5 s et hauteur 0,2 m/s : 0,10 m. Le signe change au milieu ; prendre la valeur absolue de la moyenne ferait perdre ce trajet.',
 'Que faut-il pour exprimer en joules l’intégrale d’une colonne de puissance en W ?',
 'Multiplier par des durées exprimées en secondes et additionner en respectant la méthode d’intégration ; 1 W·s = 1 J.'
 ],
 'complexes-rotation':[
 'Deux déphasages successifs peuvent-ils donner une orientation qui paraît initiale même si chacun est non nul ?',
 'Annonce ce qui arrive à la direction et au module lorsque deux quarts de tour sont opposés.',
 'Sur un nombre complexe non nul, compare le produit i·(−i) et i·i.',
 'i·(−i)=1 : déphasages +90° et −90° s’annulent et préservent le module. i²=−1 : deux quarts positifs donnent un demi-tour. Avec des facteurs de module différent de 1, l’échelle se compose aussi.',
 'Une transformation virtuelle d’image applique d’abord le facteur 2i puis le facteur 1+i. Quel facteur équivalent retrouve le même résultat et dans quel rapport les longueurs changent-elles ?',
 'Le facteur global vaut 2i(1+i)=−2+2i. Son module est √8=2√2 (aussi 2×√2) et l’argument principal vaut 3π/4. Les longueurs mesurées depuis l’origine sont multipliées par 2√2 ; le modèle n’inclut pas de translation.',
 'Pourquoi calculer le module du produit peut-il vérifier un calcul cartésien ?',
 'Le module du produit vaut le produit des modules. Un écart réfute le calcul, mais une norme correcte ne garantit pas l’argument correct.'
 ],
 'equations-differentielles':[
 'Deux signaux reviennent à la même valeur finale. Peut-on comparer leurs constantes de temps en lisant seulement leur plateau ?',
 'Choisis une observation à temps fixé qui renseigne sur la vitesse de retour.',
 'Compare des modèles d’écart u(t)=6e^(−t/τ) à τ=1 et 3 s. À 1 s, quel écart reste dans chacun ?',
 'Les écarts prévus valent 6e⁻¹≈2,21 et 6e^(−1/3)≈4,30. Même plateau, transitoires différents. La constante indique la durée au bout de laquelle l’écart est multiplié par e⁻¹, dans un modèle du premier ordre à consigne fixe.',
 'Une pièce thermostatée est à 15 °C et la sonde indique 27 °C au départ. Son écart à la pièce est encore de 6 °C après 2 min. On suppose une température ambiante fixe et un écart qui suit une exponentielle décroissante à taux constant. Quelle lecture prévoit-on à 8 min ?',
 'Si le taux relatif et l’ambiance sont fixes, tous les deux minutes l’écart est multiplié par 1/2. À 8 min, écart 12/16=0,75 °C ; lecture 15,75 °C. Un changement d’ambiance ou une seconde constante de temps invaliderait cette prédiction simple.',
 'Après une constante de temps, 63,2 % représente-t-il l’écart restant ou la part du changement accompli ?',
 'La part accomplie. L’écart restant vaut e⁻¹≈36,8 % de l’écart initial, en valeur relative.'
 ],
 'statistiques-essais':[
 'Une série est très répétable mais centrée loin de l’étalon. Est-ce une bonne nouvelle sur l’exactitude ?',
 'Distingue l’accord entre les mesures et l’accord avec la référence.',
 'À une référence de 20 mm, compare 24, 24, 24 mm et 19, 20, 21 mm.',
 'La première série a moyenne 24 mm, dispersion nulle dans ce petit jeu et écart à l’étalon de +4 mm. La seconde a moyenne 20 mm et écart-type d’échantillon de 1 mm. Ni une série courte ni l’accord d’une moyenne ne prouvent seuls l’absence de biais.',
 'Un test fictif annonce 8 succès sur 8 et assure qu’il n’y aura jamais d’échec. Quel argument de contrôle donnerais-tu, et quel complément rendrait l’essai plus informatif ?',
 'Même avec une probabilité de succès p=0,9 et des essais indépendants, 8 succès de suite arrivent avec probabilité 0,9⁸≈43 %. Cette série n’écarte pas un risque d’échec. Fixer un plan plus large couvrant les conditions visées et rapporter incertitude et mode de sélection.',
 'Est-ce que s/√n incorpore automatiquement une dérive d’étalonnage ?',
 'Non : cette grandeur estime une dispersion de répétabilité sous hypothèses. Une dérive est un autre effet et demande un contrôle ou une correction séparés.'
 ]
}});

registerA1CharterCases({'mathematiques-appliquees':{
 'equations-calibrage':[
  'Jeu de mesures observées et résultats certifiés · J. Norris / National Institute of Standards and Technology (NIST), Statistical Reference Datasets, étalonnage de moniteurs d’ozone, jeu Norris, 36 paires (date de collecte non indiquée dans la notice). Consulté le 4 décembre 2026.',
  'Norris : comparer une lecture observée et sa valeur ajustée',
  'https://itl.nist.gov/div898/strd/lls/data/Norris.shtml',
  'Le fichier du NIST donne notamment x=337,4 et y=338,8. Avec les coefficients certifiés arrondis a=1,002117 et b=−0,262323, la droite prédit y≈337,85 dans l’unité de la série. L’écart observation moins prédiction vaut ≈+0,95. Ce résidu est réel dans les données, mais le point a contribué à l’ajustement : il ne constitue donc pas une validation indépendante.',
  'La notice ne justifie pas d’ajouter une unité physique à cette fiche : les chiffres sont repris dans l’unité de la série, pas présentés comme une procédure d’étalonnage. Seuls une paire et deux coefficients documentés sont rappelés ; fichier complet et certifications cités par lien.'
 ],
 'rang-projection':[
  'Cours universitaire filmé et notes, document d’enseignement d’origine · Gilbert Strang, MIT OpenCourseWare, 18.06, printemps 2010, leçon 15. Consulté le 4 décembre 2026.',
  'Projections onto Subspaces : interpréter le résidu',
  'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/',
  'Dans une projection, l’observation se décompose en un vecteur ajusté dans l’espace des colonnes et un résidu orthogonal à cet espace. Vérifie le problème hors ligne avec observation (5,3), droite engendrée par (1,1) : projection (4,4), résidu (1,−1). Le produit scalaire nul contrôle l’ajustement, pas l’exactitude physique.',
  'Le petit calcul est original, non une donnée mesurée et non un extrait du cours MIT. Le critère est euclidien ; d’autres poids ou unités changent la notion de meilleure approximation. Lecture facultative par lien extérieur.'
 ]
}});

const a1MathAppliedAlignment={
 'fonctions-vecteurs':[1,[0,1,2],[1,2,3],'Rappel facultatif : repère orthonormé, cosinus/sinus et pente entre deux points.','Décompose un déplacement dans le repère choisi ; lorsque la trajectoire varie, distingue déplacement moyen et direction instantanée.'],
 'integration-matrices':[2,[0,1,2],[1,2,3],'Rappel facultatif : dériver une primitive et lire les colonnes d’une matrice 2 × 2.','Intègre dans le repère où la vitesse est donnée, puis transforme le déplacement. Une orientation et une translation sont des effets différents.'],
 'equations-calibrage':[0,[0,3,4],[1,4,5],'Rappel facultatif : droite y=ax+b et différence entre deux abscisses.','Sépare l’ajustement, la vérification à un point indépendant et le domaine où l’inversion reste plausible.'],
 'derivees-optimisation':[2,[0,2,3,4],[2,4,5],'Rappel facultatif : taux de variation d’un polynôme, secondes et mètres par seconde.','Interprète les unités et compare les valeurs aux points critiques comme aux bornes de l’intervalle réellement admissible.'],
 'integration-numerique':[2,[0,2,3,4],[1,4,5],'Rappel facultatif : aire d’un trapèze, variations de signe et lecture de durées non uniformes.','Pondère chaque intervalle par sa durée et annonce l’interpolation. Pour une distance, ne laisse pas les contributions de signes contraires s’annuler.'],
 'complexes-rotation':[4,[2,3,4],[0,1,4,5],'Rappel facultatif : i²=−1, module et signe d’un angle dans le cercle.','Un produit multiplie les modules et additionne les angles ; contrôle ces deux effets plutôt que l’angle seul.'],
 'equations-differentielles':[3,[0,2,3],[3,4,5],'Rappel facultatif : exponentielle décroissante et vérification d’une condition initiale par substitution.','Ramène le signal à son écart à l’équilibre, précise la constante de temps et vérifie que la consigne est constante.'],
 'statistiques-essais':[3,[1,2,3],[0,4,5,6,7],'Rappel facultatif : moyenne, carré d’une différence et règle de multiplication de probabilités indépendantes.','Les répétitions renseignent la dispersion sous certaines hypothèses ; l’écart à une référence, la dérive et la couverture de l’essai demandent d’autres contrôles.'],
 'suites-erreur':[0,[0,1,2,3],[1,2,3],'Rappel facultatif : valeur absolue, puissances géométriques et équation d’un point fixe.','Distingue l’existence d’un point fixe, la convergence prouvée et le seuil numérique qui autorise l’arrêt.'],
 'rang-projection':[0,[0,1,2],[0,2,3],'Rappel facultatif : produit scalaire, colonnes indépendantes et système linéaire homogène.','Contrôle d’abord les directions indépendantes, puis l’appartenance de la projection et l’orthogonalité du résidu.']
};

function applyA1MathAppliedConformity(lessons){
 for(const lesson of lessons){
  const a=a1MathAppliedAlignment[lesson.id];
  if(!a)continue;
  const [quiz,exercise,seminar,entry,recap]=a;
  Object.assign(lesson.assessmentGuide,{quiz,exercise,seminar});
  lesson.prerequisite=entry;
  lesson.learningSummary=recap;
 }
}
registerA1CharterInstaller(()=>applyA1MathAppliedConformity(appliedMathCourse.lessons));

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "mathematiques-appliquees": {
    "equations-calibrage": [
      "Une droite colle à deux points, pas forcément au troisième",
      "Modèle fictif d’une règle électronique : lecture 5 mm au zéro et 45 mm à la référence de 40 mm. Un point resté hors ajustement, référence 20 mm, affiche 27 mm. Seuil pédagogique : écart absolu au plus 1 mm sur ce contrôle ; comparaison simplifiée sans incertitude.",
      "De 0 à 40 mm, la lecture augmente de 40 mm : pente 1. Au zéro, elle vaut 5 mm : le modèle est lecture = référence + 5. À 20 mm, il prévoit 25 mm, mais on lit 27 mm : résidu observé moins prédit de +2 mm. Le modèle ne satisfait pas le seuil donné. Deux points ajustés ne permettent pas de choisir entre erreur de mesure, instabilité et forme inadéquate. En pratique, il faut documenter les incertitudes avant une décision de conformité.",
      "NIST/SEMATECH, caractérisation du processus de mesure",
      "https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc2.htm"
    ]
  }
});
