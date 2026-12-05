/* Physique A1 : les IDs historiques et les données de l’élève ne sont pas migrés. */
const physicsYearCycles=[
 {number:1,title:'Le langage de la nature',ids:['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement']},
 {number:2,title:'Forces et énergie',ids:['forces','gravitation-chute','frottements-equilibre','energie','conservation-energie','quantite-mouvement']},
 {number:3,title:'Matière et chaleur',ids:['etats-matiere','pression-fluides','agitation-thermique','chaleur-changements','thermodynamique-premier','entropie-second']},
 {number:4,title:'Vibrations, ondes et lumière',ids:['oscillations-pendules','ondes','son-acoustique','interference-diffraction','reflexion-refraction','lentilles-images']},
 {number:5,title:'Électricité et magnétisme',ids:['charges-coulomb','champ-potentiel','courant-resistance','kirchhoff-circuits','champs-magnetiques','induction-ondes-em']},
 {number:6,title:'Aux frontières de la physique',ids:['limites-classique','relativite','photons-photoelectrique','quantique-introduction','noyaux-radioactivite','questions-contemporaines']}
];

const auPhysicsSource=(volume,chapter,title,evidence)=>['OpenStax · Rice University','University Physics '+volume+' · '+title,'2016',
  'https://openstax.org/books/university-physics-volume-'+volume+'/pages/'+chapter+'-summary',evidence,'anglais','03/12/2026'];
const auPhysicsLab=(variable,xUnit,low,high,step,start,result,unit,model,expected)=>({
 variable,xUnit,low,high,step,start,result,unit,model,expected
});
const auPhysicsNumber=n=>Number(n.toPrecision(5)).toString().replace('.',',');
const auPhysicsG=9.81;
const auPhysicsHalf=Math.log(2);
const auPhysicsRad=x=>x*Math.PI/180;

function auPhysicsAnnualLesson(d){
 const l=d.lab, checkValue=auPhysicsNumber(l.expected);
 const answer=checkValue+' '+l.unit;
 const task=d.activity||d.question+' Indique la relation, les unités et une hypothèse. Compare ensuite ta prédiction avec le laboratoire virtuel.';
 const correction=d.solution+' Contrôle : '+l.result.toLowerCase()+' = '+answer+'. '+d.limit;
 const wrong=d.wrong.map(v=>auPhysicsNumber(v)+' '+l.unit);
 const correct=(d.id.length)%3;
 const numerical=[...wrong];numerical.splice(correct,0,answer);
 const sections=[
   ['Construire le modèle',d.theory+' [1]'],
   ['Équation et unités',d.formula+' [1]'],
   ['Cas guidé',d.solution],
   ['Domaine de validité',d.limit],
   ['Vérifier et transférer',d.transfer[3]+' Refais le calcul avec une autre valeur admise et précise ce qui reste fixé.'],
   ['Glossaire et synthèse',d.terms.map(([t,v])=>t+' : '+v).join(' ')]
 ];
 const rows=[l.low,l.start,l.high].map(x=>[auPhysicsNumber(x)+' '+l.xUnit,auPhysicsNumber(l.model(x))+' '+l.unit]);
 const refs=[d.source,...(d.extra||[])];
 const dossier=d.document||'Le dossier compare la prédiction centrale au modèle indiqué en [1]. Les chiffres du tableau sont des résultats calculés à partir des hypothèses affichées, pas des mesures. Modifie le paramètre sans changer simultanément les autres conditions.';
 const argument=d.argument||d.question+' Justifie le choix du système, les hypothèses, le signe s’il a un sens et les unités du résultat. Précise une observation qui mettrait en défaut ce modèle.';
 return {
  id:d.id,title:d.title,goal:d.goal,overview:d.question,prerequisite:d.prerequisite||'Rappels facultatifs : unités, lecture de graphique et proportion. Les données, relations et exemples nécessaires sont fournis.',
  physicsAnnualLab:l,revision:1,sections,plan:[[0,'Choisir le modèle et écrire la relation'],[2,'Calculer et contrôler'],[4,'Transférer et réviser']],
  sources:refs,dossier,diagram:['Valeurs calculées · '+l.result,[l.variable,l.result],rows],
  glossary:d.terms,activity:task,correction,
  quiz:[d.question,numerical,correct,correction],
  practiceQuiz:d.transfer,seminar:argument,
  assessmentGuide:{quiz:1,exercise:[1,2,3],seminar:[0,2,3],rubric:[
   '4 points · Définir le modèle et les grandeurs.',
   '6 points · Justifier le calcul, les signes et les unités.',
   '6 points · Interpréter le résultat et proposer un contrôle.',
   '4 points · Expliquer une limite ou une autre cause d’écart.'
  ],answer:correction+' '+d.check},
  review:'À J+2, refais le calcul sans consulter le corrigé. À J+7, change une seule variable et teste ta prédiction.',
  research:d.check+' Appuie la discussion sur la référence du cours ; distingue simulation, mesure et interprétation.',
  flashcards:[...d.terms.map(([term,meaning])=>[term+' ?',meaning]),[d.question,correction],[d.transfer[0],d.transfer[3]],['Quand le modèle ne suffit-il plus ?',d.limit]],
  revisionQuestions:[
   {kind:'recall',prompt:d.question,answer:correction,notionIds:[d.terms[0][0]],difficulty:'application',remediation:'Cas guidé'},
   {kind:'quiz',prompt:d.transfer[0],choices:d.transfer[1],correctIndex:d.transfer[2],explanation:d.transfer[3],notionIds:[d.terms[1][0]],difficulty:'transfer',remediation:'Vérifier et transférer'}
  ]
 };
}

const physicsExistingAnnualLabs={
 'intro-physique':auPhysicsLab('Longueur','m',0.20,0.80,0.05,0.40,'Période','s',x=>2*Math.PI*Math.sqrt(x/auPhysicsG),1.2687479693),
 mesures:auPhysicsLab('Biais ajouté','cm',-0.5,0.5,0.1,0,'Moyenne','cm',x=>15.1+x,15.1),
 'maths-physicien':auPhysicsLab('Pente','m/s',-3,3,0.5,1,'Position à 3 s','m',x=>2+3*x,5),
 referentiels:auPhysicsLab('Vitesse du chariot par rapport au sol','m/s',-3,3,0.5,2,'Position dans le chariot à 3 s','m',x=>8-3*x,2),
 'vitesse-acceleration':auPhysicsLab('Accélération','m/s²',-3,3,0.5,2,'Vitesse à 3 s','m/s',x=>3*x,6),
 'prevoir-mouvement':auPhysicsLab('Accélération','m/s²',-3,3,0.5,2,'Position à 3 s','m',x=>3+4.5*x,12),
 forces:auPhysicsLab('Force résultante','N',0,20,1,6,'Accélération','m/s²',x=>x/2,3),
 energie:auPhysicsLab('Hauteur','m',0,10,0.5,4,'Énergie potentielle','J',x=>2*auPhysicsG*x,78.48),
 ondes:auPhysicsLab('Fréquence dans un milieu non dispersif','Hz',1,12,1,5,'Longueur d’onde à 3 m/s','m',x=>3/x,0.6),
 relativite:auPhysicsLab('Rapport v/c','sans unité',0,0.95,0.05,0.60,'Durée extérieure pour 8 s propres','s',x=>8/Math.sqrt(1-x*x),10)
};
for(const l of physique)if(physicsExistingAnnualLabs[l.id])l.physicsAnnualLab=physicsExistingAnnualLabs[l.id];

const physicsAnnualContent=[
{
 id:'gravitation-chute',title:'Gravitation et chute des corps',goal:'Relier pesanteur locale, chute au repos et hypothèse de résistance négligeable.',question:'Un objet est lâché sans vitesse à 4,905 m du sol, avec g = 9,81 m/s² et une résistance de l’air négligeable. Après combien de secondes touche-t-il le sol ?',
 theory:'La force de gravitation modélise l’attraction entre masses ; à proximité de la surface terrestre, la variation de g sur quelques mètres est négligeable pour cet exercice. La masse de l’objet ne change pas le temps de chute dans ce modèle sans air.',
 formula:'Avec l’axe vertical vers le bas et v₀ = 0, h = ½gt² ; g = 9,81 m/s². On isole t = √(2h/g). Dans h/g, m divisés par m/s² donnent des s².',
 solution:'Avec h = 4,905 m, 2h/g = 1 s², donc t = 1 s. La racine positive correspond à l’instant après le lâcher.',
 limit:'Le modèle suppose une chute au repos, une pesanteur constante et une résistance de l’air négligeable. Aucun lâcher en hauteur n’est nécessaire : utiliser le modèle virtuel.',
 check:'Comparer la prédiction pour une hauteur quadruplée et expliquer pourquoi l’air pourrait rendre cette comparaison imparfaite.',
 terms:[['Pesanteur','Accélération locale de chute libre dans le modèle choisi.'],['Chute libre','Mouvement sous la seule action gravitationnelle.'],['Altitude','Position verticale mesurée depuis une référence.']],
 source:auPhysicsSource(1,13,'Gravitation','Champ gravitationnel, accélération de la pesanteur et domaine local.'),
 lab:auPhysicsLab('Hauteur virtuelle','m',0,19.62,0.005,4.905,'Temps de chute','s',h=>Math.sqrt(2*h/auPhysicsG),1),wrong:[0.5,2],
 transfer:['Si la hauteur est quadruplée à g constant, la durée…',['quadruple.','double.','reste inchangée.'],1,'La durée varie comme √h. Reprendre h = ½gt² et ne pas assimiler dépendance quadratique et dépendance linéaire.']
},
{
 id:'frottements-equilibre',title:'Frottements et équilibre',goal:'Distinguer seuil d’adhérence et frottement cinétique ; vérifier un équilibre.',question:'Sur un bloc initialement immobile, la seule poussée horizontale vaut 6 N vers la droite. Le frottement statique peut atteindre 8 N. Quelle est la force de frottement ?',
 theory:'L’adhérence répond à une sollicitation tangentielle par une force qui s’ajuste jusqu’à un maximum. En glissement dans le modèle de Coulomb, le frottement cinétique a ici une autre intensité. La transition est une limite de ce modèle, pas une mesure de surface réelle.',
 formula:'Modèle quasi statique : N = 20 N, μs = 0,40 et μk = 0,30 ; fmax = μsN = 8 N ; pour un glissement établi, f = μkN = 6 N. Les coefficients sont sans unité.',
 solution:'À 6 N, un bloc initialement immobile peut rester au repos ; le frottement vaut 6 N en sens opposé. Une force nette de 0 N est compatible avec l’équilibre, pas une absence de forces.',
 limit:'À exactement 8 N on garde la solution d’adhérence limite. La courbe traverse une discontinuité idéale au-delà ; elle n’est ni une vitesse ni une recommandation pour un dispositif réel.',
 check:'Expliquer l’écart entre 7 N et 9 N et identifier ce qu’une carte de force devrait montrer.',
 terms:[['Force normale','Réaction perpendiculaire au support.'],['Adhérence','Régime sans glissement relatif.'],['Seuil','Valeur limite du frottement statique.']],
 source:auPhysicsSource(1,6,'Applications des lois de Newton','Adhérence et frottement cinétique.'),
 lab:{...auPhysicsLab('Poussée horizontale','N',0,12,0.5,6,'Intensité du frottement','N',f=>f<=8?f:6,6),jumpAfter:8},wrong:[8,0],
 transfer:['Une poussée passe de 6 à 7 N, sans mouvement. Quel terme change ?',['La force normale seule.','Le frottement statique, qui passe à 7 N.','Le coefficient cinétique.'],1,'Sous le seuil, le frottement statique s’ajuste pour garder la résultante horizontale nulle.']
},
{
 id:'conservation-energie',title:'Conservation de l’énergie',goal:'Établir un bilan entre énergie mécanique et transfert vers d’autres formes.',question:'Une descente fait perdre 20 J d’énergie potentielle et dissipe 5 J. Sans autre transfert, quel est le gain d’énergie cinétique ?',
 theory:'L’énergie totale se conserve pour un système isolé approprié. L’énergie mécanique ne se conserve pas si le bilan omet une conversion ou un transfert, par exemple la transformation en énergie interne due aux frottements.',
 formula:'Dans le cas proposé, ΔEc = −ΔEp − Ediss. Chaque terme est en joules, et Ediss est une quantité positive soustraite au gain mécanique.',
 solution:'Avec une perte de potentiel de 20 J et 5 J dissipés, ΔEc = 20 − 5 = 15 J. Le système complet ne perd pas d’énergie : les 5 J sont comptés dans une autre forme.',
 limit:'La perte de potentiel est fixée ; le modèle explore des dissipations de 0 à 20 J. Un résultat négatif hors de cette plage demanderait de préciser l’état initial ou des transferts supplémentaires.',
 check:'Proposer une mesure de vitesse avec deux positions et expliquer comment déduire une dissipation sans traiter le résultat comme une mesure de température.',
 terms:[['Énergie mécanique','Somme des énergies cinétique et potentielles modélisées.'],['Système isolé','Système sans transfert d’énergie avec l’extérieur.'],['Dissipation','Conversion dispersant l’énergie mécanique, par exemple en énergie interne.']],
 source:auPhysicsSource(1,8,'Énergie potentielle et conservation','Bilan avec ou sans forces non conservatives.'),
 lab:auPhysicsLab('Énergie dissipée','J',0,20,1,5,'Gain cinétique','J',x=>20-x,15),wrong:[25,20],
 transfer:['Un mobile perd 20 J d’énergie potentielle sans dissipation ni autre transfert. Quel est son gain d’énergie cinétique ?',['5 J.','20 J.','0 J.'],1,'Le potentiel perdu est intégralement converti en énergie cinétique dans le modèle imposé.']
},
{
 id:'quantite-mouvement',title:'Quantité de mouvement et collisions',goal:'Calculer la vitesse commune signée et distinguer conservation de quantité de mouvement et d’énergie cinétique.',question:'Un chariot de 2 kg à +3 m/s adhère à un chariot immobile de 1 kg. L’impulsion extérieure horizontale est négligeable pendant le choc. Quelle vitesse commune signée ?',
 theory:'La quantité de mouvement est vectorielle. Pour deux chariots, les impulsions des forces internes se compensent. Si l’impulsion extérieure est négligeable pendant le choc, la quantité de mouvement totale se conserve, même si les chariots s’accrochent.',
 formula:'Sur un axe commun, p = mv (kg·m/s). Le second chariot étant immobile et les deux restant attachés, vf = m₁v₁/(m₁+m₂).',
 solution:'pᵢ = 2 kg × 3 m/s = 6 kg·m/s. Après l’accrochage, vf = 6/(2+1) = +2 m/s. Ec passe de 9 J à 6 J : 3 J changent de forme.',
 limit:'La vitesse commune ne vaut que pour la collision parfaitement inélastique modélisée. Les valeurs sont virtuelles ; aucun choc réel n’est demandé.',
 check:'Proposer un test sur un jeu de données vidéo fourni et préciser comment estimer l’impulsion extérieure entre deux images.',
 terms:[['Quantité de mouvement','Grandeur vectorielle égale à la masse multipliée par la vitesse.'],['Impulsion','Intégrale d’une force dans le temps, en N·s.'],['Collision inélastique','Choc où l’énergie cinétique totale n’est pas conservée.']],
 source:auPhysicsSource(1,9,'Quantité de mouvement et collisions','Quantité de mouvement, impulsion et distinction élastique / inélastique.'),
 lab:auPhysicsLab('Vitesse initiale du premier chariot','m/s',-6,6,0.5,3,'Vitesse commune','m/s',v=>2*v/3,2),wrong:[3,6],
 transfer:['Quel bilan reste valide si les deux chariots adhèrent et sont isolés pendant le choc ?',['La quantité de mouvement totale reste la même.','L’énergie cinétique reste forcément la même.','La quantité de mouvement devient toujours nulle.'],0,'L’adhérence réduit l’énergie cinétique dans ce cas ; la quantité de mouvement totale reste la même si l’impulsion extérieure est négligeable.']
},
{
 id:'etats-matiere',title:'Atomes et états de la matière',goal:'Relier un modèle microscopique au volume d’un gaz et distinguer gaz, liquide et solide.',question:'Une mole de gaz idéal à 300 K sous 100 kPa occupe quel volume en litres ? Prends R = 8,314 J/(mol·K).',
 theory:'Dans un solide, les constituants restent au voisinage de positions moyennes ; un liquide s’écoule tout en restant dense ; un gaz dilué occupe le volume disponible. Le gaz idéal néglige le volume propre des particules et leurs interactions hors collisions.',
 formula:'pV = nRT ; p en Pa, V en m³, n en mol, T en K ; R ≈ 8,314 J/(mol·K). Un m³ vaut 1 000 L.',
 solution:'V = 1 × 8,314 × 300 / 100 000 = 0,024942 m³, soit 24,942 L. Le calcul à température fixée prédit un volume inversement proportionnel à la pression.',
 limit:'Le modèle ne décrit pas la condensation et devient moins précis pour des gaz denses. Aucun récipient pressurisé n’est requis.',
 check:'Décrire une comparaison entre gaz idéal et gaz réel à l’approche d’une transition de phase, sans extrapoler la loi idéale à un liquide.',
 terms:[['État de la matière','Régime macroscopique lié à l’organisation et aux interactions des constituants.'],['Mole','Unité SI de quantité de matière.'],['Gaz idéal','Modèle de gaz obéissant à pV = nRT.']],
 source:auPhysicsSource(2,2,'Théorie cinétique des gaz','Loi des gaz et description microscopique.'),
 lab:auPhysicsLab('Pression absolue','kPa',50,200,5,100,'Volume','L',p=>8.314*300/p,24.942),wrong:[0.024942,249.42],
 transfer:['À T et n fixées, doubler la pression idéale…',['double le volume.','divise le volume par deux.','ne change jamais le volume.'],1,'La loi impose pV constant. Convertir des kPa en Pa si le volume est demandé en m³.']
},
{
 id:'pression-fluides',title:'Pression et mécanique des fluides',goal:'Calculer la surpression hydrostatique et distinguer pression absolue et manométrique.',question:'Quelle surpression par rapport à la surface règne à 0,40 m de profondeur dans l’eau au repos ? Prends ρ = 1 000 kg/m³ et g = 9,81 m/s².',
 theory:'Dans un fluide immobile, la différence de pression équilibre le poids du fluide au-dessus d’une surface imaginaire. À même profondeur, dans le même liquide au repos, la forme du récipient ne change pas cette surpression.',
 formula:'Δp = ρgh, avec ρ ≈ 1 000 kg/m³ pour l’eau du modèle et h comptée vers le bas. 1 Pa = 1 N/m² ; Δp s’ajoute à la pression de surface pour obtenir la pression absolue.',
 solution:'Δp = 1 000 × 9,81 × 0,40 = 3 924 Pa, soit 3,924 kPa. Il s’agit d’un écart par rapport à la surface, non d’une pression absolue.',
 limit:'ρ est traitée comme constante et l’eau est au repos. Dans un fluide qui s’écoule, ne pas appliquer sans examen le même bilan.',
 check:'Comparer deux fenêtres théoriques à même profondeur mais de surfaces différentes ; la pression est identique, la force ne l’est pas.',
 terms:[['Pression','Force normale par unité de surface dans le modèle local.'],['Masse volumique','Masse par unité de volume.'],['Surpression','Écart positif entre la pression considérée et une référence.']],
 source:auPhysicsSource(1,14,'Mécanique des fluides','Pression et dépendance hydrostatique à la profondeur.'),
 lab:auPhysicsLab('Profondeur','m',0,2,0.05,0.4,'Surpression','kPa',h=>9.81*h,3.924),wrong:[0.003924,103.924],
 transfer:['Deux points ouverts sur le même liquide au repos sont à la même profondeur. Que comparer ?',['Les surpressions sont les mêmes.','La pression dépend uniquement de la largeur.','La force sur toute paroi est forcément égale.'],0,'La surpression est égale si la surface de référence et le liquide sont communs ; la force dépend aussi de la surface.']
},
{
 id:'agitation-thermique',title:'Température et agitation thermique',goal:'Relier température absolue et énergie de translation moyenne, sans assimiler température et vitesse unique.',question:'À 300 K, quelle énergie cinétique moyenne de translation par particule d’un gaz idéal en trois dimensions (unité de réponse : 10⁻²¹ J) ? Prends kB = 1,380649 × 10⁻²³ J/K.',
 theory:'Dans le gaz idéal monoatomique à l’équilibre, la distribution des vitesses est étalée. La température renseigne sur une moyenne des énergies cinétiques de translation, pas sur la vitesse de chaque particule.',
 formula:'⟨Ec⟩ = 3kBT/2, où kB = 1,380649 × 10⁻²³ J/K. Pour comparer des températures dans cette relation, employer des kelvins.',
 solution:'À 300 K, ⟨Ec⟩ = 1,5 × 1,380649 × 10⁻²³ × 300 J = 6,2129205 × 10⁻²¹ J. Il s’agit d’une moyenne par particule.',
 limit:'Cette expression concerne la translation à l’équilibre ; elle ne compte pas les énergies internes de vibration ou de rotation d’une molécule.',
 check:'Comparer la vitesse quadratique moyenne de deux espèces à même température et expliquer le rôle de leur masse.',
 terms:[['Kelvin','Unité SI de température thermodynamique.'],['Équilibre thermique','Situation où il n’existe plus de transfert net de chaleur entre systèmes en contact.'],['Moyenne microscopique','Moyenne calculée sur une population de particules ou une distribution.']],
 source:auPhysicsSource(2,2,'Théorie cinétique','Énergie de translation moyenne et température absolue.'),
 lab:auPhysicsLab('Température','K',100,600,10,300,'Énergie de translation moyenne','10⁻²¹ J',t=>1.5*0.01380649*t,6.2129205),wrong:[4.141947,12.425841],
 transfer:['Dans un mélange de gaz idéaux à la même température, deux espèces de masses différentes ont…',['la même vitesse moyenne obligatoirement.','la même énergie de translation moyenne dans ce modèle.','la même masse volumique obligatoirement.'],1,'La moyenne de mv²/2 est fixée par T, mais la distribution des vitesses dépend de la masse.']
},
{
 id:'chaleur-changements',title:'Chaleur et changements d’état',goal:'Distinguer chauffage sensible et apport latent ; interpréter un palier.',question:'Quelle énergie faut-il transférer pour fondre complètement 0,10 kg de glace à 0 °C, sans pertes ? Sa chaleur latente de fusion est 334 kJ/kg.',
 theory:'Chauffer une phase élève sa température selon sa capacité thermique. Lors d’une fusion à pression fixée, un apport d’énergie peut transformer du solide en liquide sans élever la température du mélange tant que les deux phases coexistent.',
 formula:'Q = mcΔT dans une phase si c est constant ; Q = mLf pour la fusion complète. Pour la glace du modèle, Lf ≈ 334 kJ/kg.',
 solution:'Q = 0,10 kg × 334 kJ/kg = 33,4 kJ, soit 33 400 J. Si la glace était à une température inférieure, il faudrait aussi compter le chauffage préalable jusqu’à 0 °C.',
 limit:'La simulation fixe la température initiale et néglige les pertes. Aucun chauffage réel n’est demandé ; la masse et les valeurs sont des données de calcul.',
 check:'Décomposer en deux étapes le bilan d’une glace sous 0 °C puis fondue, et expliquer la différence entre un plateau idéal et une courbe mesurée.',
 terms:[['Chaleur','Énergie transférée à cause d’une différence de température.'],['Chaleur latente massique','Énergie par unité de masse nécessaire à une transition dans les conditions fixées.'],['Palier','Zone de température approximativement constante pendant la coexistence des phases.']],
 source:auPhysicsSource(2,1,'Température et chaleur','Capacité thermique, chaleur latente et changements de phase.'),
 lab:auPhysicsLab('Masse à fondre','kg',0,0.5,0.02,0.10,'Énergie de fusion','kJ',m=>334*m,33.4),wrong:[3.34,334],
 transfer:['Le palier de température prouve-t-il que plus aucune énergie n’entre ?',['Oui, tout transfert s’arrête.','Non, l’apport peut changer la proportion des phases.','Oui, la masse diminue forcément.'],1,'Un transfert peut changer l’état de la matière sans hausse de température au cours de l’équilibre de phase.']
},
{
 id:'thermodynamique-premier',title:'Premier principe de la thermodynamique',goal:'Faire un bilan d’énergie interne en choisissant une convention de signe cohérente.',question:'Le gaz reçoit 120 J de chaleur et effectue 35 J de travail. Quel est ΔU ?',
 theory:'Pour un système fermé au repos macroscopique, faire le bilan des transferts d’énergie. Un gaz peut gagner de l’énergie parce qu’il reçoit de la chaleur ou parce qu’un travail lui est fourni.',
 formula:'Ici ΔU = Q − W, avec Q positif si reçu et W positif si produit par le gaz. Tout terme est en J. Une autre convention est possible si elle est appliquée de bout en bout.',
 solution:'ΔU = 120 − 35 = +85 J. Soustraire le travail fourni vers l’extérieur : il ne s’ajoute pas à l’énergie interne du gaz.',
 limit:'Masse et énergie cinétique macroscopique sont supposées constantes. Un système ouvert nécessiterait de tenir compte des entrées ou sorties de matière.',
 check:'Reprendre le bilan si le gaz est comprimé et définir le sens de W avant de changer son signe.',
 terms:[['Énergie interne','Énergie microscopique totale incluse dans l’état du système.'],['Travail','Transfert d’énergie associé ici à une action mécanique.'],['Système fermé','Système qui n’échange pas de matière avec l’extérieur.']],
 source:auPhysicsSource(2,3,'Premier principe','Bilan de chaleur, travail, énergie interne.'),
 lab:auPhysicsLab('Travail produit par le gaz','J',-100,200,5,35,'Variation d’énergie interne','J',w=>120-w,85),wrong:[155,-85],
 transfer:['Le gaz reçoit 120 J de chaleur et 35 J de travail mécanique. Dans notre convention, ΔU vaut…',['155 J.','85 J.','−155 J.'],0,'Le travail produit par le gaz vaut alors −35 J. On soustrait −35 J, donc le bilan gagne deux termes positifs.']
},
{
 id:'entropie-second',title:'Entropie et second principe',goal:'Calculer la variation d’entropie de deux thermostats et interpréter son signe.',question:'120 J passent de 360 K à 300 K. Quel est ΔS total des deux thermostats ?',
 theory:'La conservation de l’énergie permet plusieurs bilans possibles ; le second principe distingue les transformations spontanées. Un transfert de chaleur du chaud vers le froid accroît ici la somme des entropies des deux thermostats.',
 formula:'Pour les thermostats idéaux à T fixes, ΔSchaud = −Q/Th et ΔSfroid = Q/Tc. Donc ΔStot = Q(1/Tc − 1/Th), en J/K.',
 solution:'ΔS = 120 × (1/300 − 1/360) = 0,0666667 J/K. Le chaud perd 0,3333 J/K ; le froid gagne 0,4000 J/K : leur somme est positive.',
 limit:'Cette formule simple vaut pour des thermostats à température imposée. L’entropie d’un seul système peut baisser si l’extérieur est inclus dans le bilan total.',
 check:'Discuter pourquoi le même transfert imposé du froid vers le chaud demanderait un changement du bilan, par exemple un apport de travail et d’autres échanges.',
 terms:[['Entropie','Fonction d’état ; une variation de référence réversible vaut intégrale δQréversible/T.'],['Thermostat','Réservoir idéal dont la température reste fixe pendant l’échange.'],['Irréversibilité','Caractère d’une transformation qui ne se renverse pas seule dans les mêmes conditions.']],
 source:auPhysicsSource(2,4,'Second principe','Transferts thermiques, entropie et sens des évolutions.'),
 lab:auPhysicsLab('Chaleur du chaud vers le froid','J',0,360,10,120,'Variation d’entropie totale','J/K',q=>q*(1/300-1/360),1/15),wrong:[-1/15,0.4],
 transfer:['Pourquoi l’énergie échangée peut-elle se conserver alors que l’entropie totale croît ?', ['Ce sont deux grandeurs différentes ; le second principe contraint le sens du transfert.','Parce que J et J/K sont la même unité.','Parce que le chaud ne change pas d’entropie.'],0,'La somme des énergies échangées est nulle alors que les rapports Q/T n’ont pas la même valeur.']
},
{
 id:'oscillations-pendules',title:'Oscillations et pendules',goal:'Comparer dépendance de la période et conditions du modèle harmonique.',question:'Quelle est la période d’un pendule simple de longueur 0,994 m à faible amplitude ? Prends g = 9,81 m/s².',
 theory:'Un oscillateur revient vers un état d’équilibre. Dans le pendule simple, pour une petite amplitude, le couple du poids peut être approximé comme proportionnel à l’angle. Cette linéarisation donne une période indépendante de l’amplitude dans ce domaine.',
 formula:'T = 2π√(L/g), avec L du pivot au centre de masse en m et g en m/s². La période est en secondes.',
 solution:'L/g ≈ 0,10133 s². La racine vaut environ 0,3183 s ; multiplication par 2π donne environ 2,000 s.',
 limit:'Le modèle ne décrit pas le déphasage dû aux frottements ni la correction à grande amplitude. Le laboratoire reste virtuel.',
 check:'Comparer la pente du graphe T(L) à celle de T²(L), et proposer une méthode de linéarisation.',
 terms:[['Période','Durée d’un cycle complet.'],['Amplitude','Écart maximal à l’équilibre.'],['Oscillation harmonique','Évolution sinusoïdale dans un modèle linéaire idéal.']],
 source:auPhysicsSource(1,15,'Oscillations','Pendule simple, régime de petite amplitude.'),
 lab:auPhysicsLab('Longueur du pendule','m',0.10,1.50,0.001,0.994,'Période idéale','s',x=>2*Math.PI*Math.sqrt(x/auPhysicsG),2*Math.PI*Math.sqrt(0.994/9.81)),wrong:[1,4],
 transfer:['Quel graphe vérifie le plus directement la proportionnalité à L ?', ['T² en fonction de L.','T en fonction de L, supposé toujours linéaire.','La masse en fonction de T.'],0,'T² = (4π²/g)L : la pente donne un contrôle quantitatif du modèle idéal.']
},
{
 id:'son-acoustique',title:'Le son et l’acoustique',goal:'Séparer trajet aller simple et trajet d’un écho ; vérifier les unités.',question:'Un écho revient au capteur émetteur après 20 ms ; le son se propage à 343 m/s, avec le même trajet à l’aller et au retour. À quelle distance est la paroi ?',
 theory:'Le son modélisé ici est une perturbation de pression longitudinale dans l’air. Un écho est dû à une réflexion : le signal parcourt une distance supérieure à la distance directe à la paroi.',
 formula:'Avec v ≈ 343 m/s, d = vΔt/2. Le délai Δt est celui de l’aller-retour, en secondes. Convertir 20 ms en 0,020 s.',
 solution:'Le signal parcourt 343 × 0,020 = 6,86 m. La paroi se trouve à la moitié, 3,43 m du capteur dans le modèle.',
 limit:'Émission et réception sont considérées au même point, en air calme autour de 20 °C. Le calcul ne distingue pas plusieurs échos. Aucun son fort n’est nécessaire.',
 check:'Comparer deux hypothèses quand un second écho arrive : autre paroi ou multiples réflexions.',
 terms:[['Onde longitudinale','Onde où la perturbation s’effectue dans la direction de propagation.'],['Écho','Signal reçu après réflexion et trajet supplémentaire.'],['Délai','Intervalle entre événements explicitement identifiés.']],
 source:auPhysicsSource(1,17,'Son','Vitesse du son dans l’air, propagation et modèle acoustique.'),
 lab:auPhysicsLab('Délai d’aller-retour','ms',0,80,2,20,'Distance à la paroi','m',t=>343*t/2000,3.43),wrong:[6.86,0.343],
 transfer:['Pour estimer la distance à une paroi par le temps d’aller-retour d’un écho (émetteur et récepteur au même point), que produit l’oubli de la division par deux ?', ['Une distance deux fois trop grande.','Une fréquence deux fois trop faible.','Un résultat identique.'],0,'Le produit vitesse-temps mesure tout le trajet. Relire le schéma émission, paroi, retour.']
},
{
 id:'interference-diffraction',title:'Interférences et diffraction',goal:'Relier longueur d’onde, géométrie des fentes et espacement du motif.',question:'Dans une expérience à deux fentes faiblement écartées, λ = 500 nm, distance fentes–écran D = 2 m, écart d = 0,50 mm. Quel interfrange près du centre (petits angles) ?',
 theory:'Deux ouvertures éclairées de façon cohérente produisent des différences de phase selon la direction d’observation. Les pics d’interférence forment un motif dont l’enveloppe dépend aussi de la diffraction par chaque ouverture.',
 formula:'Aux petits angles et loin des fentes, i ≈ λD/d. λ, D et d dans la même unité de longueur ; 500 nm = 5 × 10⁻⁷ m.',
 solution:'i = (5 × 10⁻⁷ × 2)/(5 × 10⁻⁴) m = 2 × 10⁻³ m = 2 mm. Doubler l’écartement d rapprocherait les franges.',
 limit:'L’interfrange n’est pas la largeur de l’enveloppe. Modèle monochromatique, observation loin des ouvertures ; aucun laser ni appareil réel ne sont nécessaires.',
 check:'Faire varier la largeur d’une ouverture à écartement constant et expliquer pourquoi l’enveloppe peut changer sans changer l’interfrange.',
 terms:[['Interférence','Superposition d’ondes dont la phase relative modifie l’intensité.'],['Diffraction','Étalement d’une onde lors du passage d’une ouverture ou près d’un obstacle.'],['Interfrange','Écart entre deux maxima successifs dans un régime quasi périodique.']],
 source:auPhysicsSource(3,3,'Interférences','Fentes de Young et approximation des petits angles.'),
 extra:[auPhysicsSource(3,4,'Diffraction','Enveloppe due à la largeur des ouvertures.')],
 lab:auPhysicsLab('Longueur d’onde','nm',400,700,10,500,'Interfrange','mm',x=>0.004*x,2),wrong:[0.2,20],
 transfer:['À λ et D fixés, doubler d…',['double l’interfrange.','divise l’interfrange par deux.','change seulement la fréquence lumineuse.'],1,'d est au dénominateur de i. La largeur des fentes est un paramètre distinct de leur écartement.']
},
{
 id:'reflexion-refraction',title:'Réflexion et réfraction',goal:'Appliquer les lois de Snell-Descartes en mesurant les angles à la normale.',question:'Un rayon passe de l’air (indice 1,00) au verre (indice 1,50), à 30° par rapport à la normale. Quel angle réfracté par rapport à la normale ?',
 theory:'À une interface plane, le rayon réfléchi a un angle égal à l’incidence ; le rayon transmis change généralement de direction. Les angles se mesurent depuis la normale, et ils peuvent être différents de ceux mesurés depuis la surface.',
 formula:'n₁ sin i = n₂ sin r. Avec n₁ = 1 et n₂ = 1,50, r = arcsin(sin i/1,50). L’indice est sans unité.',
 solution:'sin 30° = 0,5 ; sin r = 1/3, donc r ≈ 19,47°. Le rayon transmis est plus proche de la normale.',
 limit:'Indices constants, milieu homogène et interface plane. L’exercice traite l’air vers le verre ; la réflexion totale demande la situation inverse et un angle suffisant.',
 check:'Inverser les milieux dans le raisonnement et déterminer la condition mathématique à partir de laquelle le calcul ne donne plus de rayon propagé.',
 terms:[['Normale','Droite perpendiculaire à la surface au point considéré.'],['Indice','Rapport entre vitesse de la lumière dans le vide et vitesse de phase dans le milieu.'],['Réfraction','Modification de direction d’une onde transmise à l’interface.']],
 source:auPhysicsSource(3,1,'Propagation de la lumière','Réflexion, réfraction et angle critique.'),
 lab:auPhysicsLab('Angle d’incidence','°',0,80,5,30,'Angle réfracté','°',x=>Math.asin(Math.sin(auPhysicsRad(x))/1.5)*180/Math.PI,19.471220634),wrong:[30,48.59],
 transfer:['À une interface air-verre, à partir de quelle droite mesure-t-on l’angle d’incidence dans la loi de Snell-Descartes ?', ['La normale.','Toujours la surface.','L’axe vertical du téléphone.'],0,'La loi est écrite pour les angles à la normale. En changeant de repère, il faut convertir les angles.']
},
{
 id:'lentilles-images',title:'Lentilles et formation des images',goal:'Prédire la position et le sens d’une image réelle avec une convention de distances explicite.',question:'Une lentille mince convergente a une focale de 10 cm. Un objet est à 30 cm devant elle. À quelle distance et de quel côté se forme l’image ?',
 theory:'Une lentille mince convergente peut former une image réelle sur un écran lorsque l’objet est au-delà du foyer. Les rayons construisent une image renversée ; l’écran n’est pas ce qui crée le foyer.',
 formula:'Convention positive pour un objet réel et une image réelle : 1/f = 1/do + 1/di. Isoler di = f do/(do−f). Toutes les longueurs dans la même unité.',
 solution:'di = 10 × 30/(30−10) = 15 cm de l’autre côté de la lentille. Le grandissement m = −15/30 = −0,50 : image moitié moins grande et renversée.',
 limit:'Lentille mince, rayons paraxiaux et objet au-delà de f. Le modèle virtuel évite le voisinage immédiat de f. Ne jamais viser le Soleil ou une source intense.',
 check:'Vérifier sur un schéma pourquoi l’image s’éloigne quand do se rapproche de f par valeurs supérieures.',
 terms:[['Focale','Distance entre centre optique et foyer dans le modèle de lentille mince.'],['Image réelle','Image formée là où convergent les rayons transmis.'],['Grandissement','Rapport image/objet, avec un signe d’orientation dans la convention utilisée.']],
 source:auPhysicsSource(3,2,'Optique géométrique','Équation d’une lentille mince, distance image et grandissement.'),
 lab:auPhysicsLab('Distance de l’objet','cm',12,60,1,30,'Distance de l’image','cm',x=>10*x/(x-10),15),wrong:[20,40],
 transfer:['Pour une lentille mince convergente de focale f, quand la distance objet do est très grande devant f, la distance image di…',['tend vers f.','tend toujours vers zéro.','augmente comme do.'],0,'Le terme 1/do devient négligeable, donc 1/di se rapproche de 1/f.']
},
{
 id:'charges-coulomb',title:'Charges électriques et loi de Coulomb',goal:'Calculer l’intensité d’une interaction électrostatique et déterminer son sens.',question:'Deux charges ponctuelles positives de 1 µC chacune, isolées l’une de l’autre par 0,30 m dans le vide : quelle est la norme de la force mutuelle ? Prends k ≈ 9 × 10⁹ N·m²/C².',
 theory:'Deux charges ponctuelles immobiles s’attirent si leurs signes diffèrent et se repoussent s’ils concordent. Les forces ont même intensité, sens opposés, sur des corps différents.',
 formula:'F = k|q₁q₂|/r², avec k ≈ 9 × 10⁹ N·m²/C² dans ce modèle du vide. 1 µC = 10⁻⁶ C.',
 solution:'F ≈ 9 × 10⁹ × 10⁻¹² / 0,30² = 0,10 N. Comme les signes concordent, chaque force éloigne la charge qui la subit de l’autre.',
 limit:'Charges ponctuelles, immobiles et isolées d’autres charges dans le modèle. Aucun montage électrique réel.',
 check:'Dessiner les deux forces à deux distances et vérifier que doubler r diminue leur intensité d’un facteur quatre.',
 terms:[['Charge électrique','Grandeur algébrique exprimée en coulombs.'],['Force centrale','Force orientée sur la droite reliant les deux corps.'],['Superposition','Addition vectorielle des forces de plusieurs sources.']],
 source:auPhysicsSource(2,5,'Charges et champs','Loi de Coulomb, signes et dépendance en 1/r².'),
 lab:auPhysicsLab('Distance','m',0.10,0.90,0.01,0.30,'Intensité de la force','N',x=>0.009/(x*x),0.10),wrong:[0.03,0.9],
 transfer:['Inverser le signe de l’une des charges sans changer sa valeur absolue…',['inverse le sens de l’interaction sans modifier son intensité.','annule toute force.','double l’intensité.'],0,'Le signe détermine attraction ou répulsion ; le module du produit fixe la valeur de F.']
},
{
 id:'champ-potentiel',title:'Champ et potentiel électriques',goal:'Distinguer champ vectoriel, potentiel scalaire et variation d’énergie.',question:'Une charge positive de 2 µC va d’un point à 3 V vers un point à 8 V. Quel ΔEp en µJ ?',
 theory:'Le champ électrique donne par unité de charge d’essai la force. Le potentiel donne par unité de charge l’énergie potentielle électrique, à une constante de référence près. Une charge négative ne varie pas en énergie comme une charge positive.',
 formula:'F = qE ; ΔEp = qΔV. Un volt vaut un J/C. En champ uniforme et pour un déplacement orienté le long du champ, ΔV = −E d.',
 solution:'ΔV = 8−3 = +5 V. ΔEp = 2 µC × 5 V = +10 µJ. La charge positive gagne de l’énergie potentielle ; le travail de la force électrostatique est son opposé.',
 limit:'Le modèle est électrostatique. La différence de potentiel est indépendante de la valeur choisie comme zéro ; le signe de q reste indispensable.',
 check:'Refaire le bilan pour une charge de signe opposé et situer le sens du travail électrostatique.',
 terms:[['Champ électrique','Force par unité de charge positive d’essai.'],['Potentiel','Énergie potentielle par unité de charge dans un champ électrostatique.'],['Équipotentielle','Ensemble de points au même potentiel.']],
 source:auPhysicsSource(2,7,'Potentiel électrique','Énergie, différence de potentiel et lien au champ.'),
 lab:auPhysicsLab('Potentiel final, initial à 3 V','V',-2,12,1,8,'Variation d’énergie potentielle','µJ',x=>2*(x-3),10),wrong:[16,-10],
 transfer:['Interpréter un ΔV positif pour une charge négative : ΔEp est…',['toujours nul.','positif à coup sûr.','négatif.'],2,'On multiplie les deux signes : un q négatif fois une différence positive donne une variation négative.']
},
{
 id:'courant-resistance',title:'Courant, résistance et tension',goal:'Appliquer la loi d’Ohm et distinguer charge, débit de charge et énergie.',question:'Sous 6 V, le courant dans une résistance idéale de 120 Ω vaut combien en mA ?',
 theory:'Le courant est un débit de charge ; la tension est une différence d’énergie par unité de charge. Dans un conducteur ohmique à température fixée, la tension est proportionnelle au courant avec la résistance comme coefficient.',
 formula:'U = RI ; V = Ω·A. Pour une résistance, la puissance reçue P = UI = I²R. Convertir 1 A en 1 000 mA.',
 solution:'I = 6/120 A = 0,050 A = 50 mA. P = 6 × 0,050 = 0,30 W dans le modèle.',
 limit:'Données virtuelles. Une lampe ou une diode ne suit pas nécessairement U = RI avec R constante. Aucun branchement sur le secteur ni réalisation physique.',
 check:'Vérifier sur un graphe U(I) si la pente reste constante et expliquer pourquoi un échauffement pourrait changer la résistance.',
 terms:[['Courant','Débit algébrique de charge, en ampères.'],['Tension','Différence de potentiel, en volts.'],['Résistance ohmique','Coefficient de proportionnalité entre tension et courant dans le domaine considéré.']],
 source:auPhysicsSource(2,9,'Courant et résistance','Relations tension-courant, puissance et résistivité.'),
 lab:auPhysicsLab('Tension appliquée','V',0,12,0.5,6,'Courant à 120 Ω','mA',x=>1000*x/120,50),wrong:[0.05,500],
 transfer:['Si la tension double sur le même conducteur ohmique à température fixe, P…',['est multipliée par quatre.','double seulement.','ne change jamais.'],0,'I double avec U, donc P = UI devient quatre fois plus grande.']
},
{
 id:'kirchhoff-circuits',title:'Circuits et lois de Kirchhoff',goal:'Appliquer les lois de nœud et de maille à un circuit continu virtuel.',question:'Deux branches de 100 Ω et 200 Ω sont en parallèle sous 4 V. Quel courant total ?',
 theory:'Au nœud, la charge ne s’accumule pas dans le modèle stationnaire : courants entrants et sortants se compensent. Dans une maille, les différences de potentiel se compensent si le régime est quasi stationnaire et sans induction significative.',
 formula:'En parallèle, U est commun : I₁ = U/R₁ et I₂ = U/R₂. La loi de nœud donne Itot = I₁ + I₂.',
 solution:'Sous 4 V, I₁ = 40 mA, I₂ = 20 mA, soit Itot = 60 mA. La résistance équivalente vaut 4/0,060 ≈ 66,7 Ω, inférieure à chaque résistance isolée.',
 limit:'Source et fils idéaux, modèle continu stationnaire sous faible tension virtuelle. Aucun montage ni raccord au secteur.',
 check:'Compare une branche retirée et une branche court-circuitée dans le schéma idéal, sans réaliser les circuits ; préciser pourquoi l’idéalisation de source a une limite.',
 terms:[['Nœud','Point où se rejoignent plusieurs branches du circuit.'],['Maille','Chemin fermé choisi pour un bilan de tension.'],['Parallèle','Branchements partageant les deux mêmes nœuds.']],
 source:auPhysicsSource(2,10,'Circuits continus','Lois de Kirchhoff et réseaux série-parallèle.'),
 lab:auPhysicsLab('Tension de la source virtuelle','V',0,10,0.5,4,'Courant total','mA',x=>15*x,60),wrong:[20,40],
 transfer:['Quel énoncé distingue parallèle et série ?',['La tension est commune aux branches parallèles.','Les courants de branches différentes sont toujours égaux.','Les résistances en parallèle ont une somme directe.'],0,'Les deux branches partagent les mêmes nœuds, donc la même tension. Le courant se répartit selon leurs résistances.']
},
{
 id:'champs-magnetiques',title:'Champs magnétiques',goal:'Calculer le module de la force magnétique en fonction de l’orientation sans lui attribuer un travail.',question:'Pour une charge q = 2 µC se déplaçant à 100 m/s dans un champ magnétique uniforme de 0,5 T, avec un angle de 30° entre vitesse et champ, quelle est la norme de la force magnétique en µN ?',
 theory:'La force magnétique sur une charge est perpendiculaire à la vitesse et au champ. Une charge en mouvement parallèle au champ ne subit pas cette force. Le champ seul ne change pas l’énergie cinétique dans ce modèle.',
 formula:'F = |q|vB sin θ. θ est l’angle entre vitesse et champ. 1 T = 1 N/(A·m) ; le produit donne bien des N.',
 solution:'sin 30° = 0,5 ; F = 2 × 10⁻⁶ × 100 × 0,5 × 0,5 N = 5 × 10⁻⁵ N = 50 µN.',
 limit:'Champ uniforme imposé et charge de test dans un cas abstrait. La simulation ne modélise ni bobine réelle ni dispositif de trajectoire appliqué.',
 check:'Justifier le cas θ = 0° et expliquer la différence entre changer la direction de la vitesse et changer sa norme.',
 terms:[['Champ magnétique','Vecteur B exprimé en teslas.'],['Force de Lorentz','Force q(E + v × B) sur une charge dans des champs donnés.'],['Travail magnétique','Nul pour la contribution q v × B à la vitesse instantanée.']],
 source:auPhysicsSource(2,11,'Forces et champs magnétiques','Force magnétique, angle et perpendicularité.'),
 lab:auPhysicsLab('Angle entre vitesse et champ','°',0,90,5,30,'Force magnétique','µN',x=>100*Math.sin(auPhysicsRad(x)),50),wrong:[0,100],
 transfer:['Sans champ électrique, quelle propriété le champ magnétique seul peut-il changer ?', ['La direction de la vitesse.','La masse.','Obligatoirement la norme de la vitesse.'],0,'La force perpendiculaire ne fournit pas de travail instantané ; elle peut faire tourner la direction.']
},
{
 id:'induction-ondes-em',title:'Induction et ondes électromagnétiques',goal:'Relier induction à une variation de flux et distinguer ce phénomène de la propagation des champs.',question:'À travers chacune des 20 spires identiquement orientées d’un circuit virtuel, le flux magnétique augmente de 0,002 Wb en 0,10 s. Quel est le module de la force électromotrice moyenne ?',
 theory:'Une variation de flux traversant un circuit produit une force électromotrice. Un flux constant ne l’entraîne pas, même s’il est important. Une onde électromagnétique dans le vide, à distinguer d’un circuit, transporte des champs E et B variables.',
 formula:'ℰmoy = −N ΔΦ/Δt. Le weber par seconde vaut un volt. Le signe dépend de l’orientation du contour et exprime l’opposition à la variation (loi de Lenz).',
 solution:'En module, E = 20 × 0,002/0,10 = 0,40 V. Une variation plus lente réduit le module à variation totale identique.',
 limit:'Flux imposé et valeurs virtuelles, variation moyenne sur l’intervalle. Aucune bobine à alimenter ou à construire.',
 check:'Pour une onde plane dans le vide, distinguer la fréquence des champs et leur longueur d’onde avec c = λf ; cela ne remplace pas le calcul du flux d’un contour.',
 terms:[['Flux magnétique','Intégrale de B à travers une surface orientée, en webers.'],['Induction','Apparition d’une force électromotrice liée à une variation de flux.'],['Onde électromagnétique','Propagation couplée de champs électriques et magnétiques.']],
 source:auPhysicsSource(2,13,'Induction électromagnétique','Flux, Faraday-Lenz et orientation du contour.'),
 extra:[auPhysicsSource(2,16,'Ondes électromagnétiques','Propagation de champs dans le vide.')],
 lab:auPhysicsLab('Durée de variation','s',0.05,0.40,0.01,0.10,'Tension moyenne en module','V',x=>0.04/x,0.4),wrong:[0.04,4],
 transfer:['Si le flux est grand mais constant, quelle force électromotrice liée à ce flux ?',['Nulle.','Proportionnelle au seul flux.','Toujours une tension positive.'],0,'La loi dépend de la dérivée temporelle du flux, pas de sa seule valeur.']
},
{
 id:'limites-classique',title:'Les limites de la physique classique',goal:'Quantifier quand une correction relativiste de durée devient significative pour un objectif de précision.',question:'Pour v = 0,60 c, quel écart relatif (γ − 1) donne le modèle, en pourcentage ?',
 theory:'Une approximation n’est pas fausse en toute circonstance. Le modèle classique est souvent suffisant à faible vitesse. Lorsque v/c grandit, les corrections dépendent de la grandeur et de la précision recherchée.',
 formula:'γ = 1/√(1−(v/c)²). Pour la comparaison d’une durée extérieure à un temps propre, l’écart relatif vaut 100(γ−1) en %. À très faible v/c il est du second ordre.',
 solution:'À 0,60 c, √(1−0,36) = 0,8 ; γ = 1,25. La durée extérieure est 25 % plus grande que le temps propre, pour les mêmes deux événements.',
 limit:'Le critère concerne une correction de temps entre référentiels inertiels, pas toutes les corrections possibles de trajectoire, ni la gravitation ou les phénomènes quantiques.',
 check:'Comparer l’écart à 0,10 c à une tolérance de 1 %, puis expliquer pourquoi un autre instrument pourrait imposer une autre décision.',
 terms:[['Domaine de validité','Ensemble des conditions où une approximation atteint l’exactitude demandée.'],['Facteur de Lorentz','Facteur γ lié au rapport de vitesse v/c.'],['Erreur relative','Rapport entre un écart et une valeur de référence explicitement choisie.']],
 source:auPhysicsSource(3,5,'Relativité','Facteur γ, limite des faibles vitesses et temps propre.'),
 lab:auPhysicsLab('Rapport v/c','sans unité',0,0.90,0.05,0.60,'Écart relatif de durée','%',x=>100*(1/Math.sqrt(1-x*x)-1),25),wrong:[1.25,125],
 transfer:['Comment décider si le modèle classique suffit ?', ['Comparer l’écart calculé à la précision requise pour la grandeur.','Déclarer le modèle toujours interdit.','Regarder seulement la valeur de c, sans la comparer à v.'],0,'Une tolérance précise rend le choix testable. Un faible écart peut être négligeable dans un usage et essentiel dans un autre.']
},
{
 id:'photons-photoelectrique',title:'Photons et effet photoélectrique',goal:'Comparer l’énergie d’un photon au seuil d’émission et interpréter un bilan simple.',question:'Un photon de 3 eV atteint une surface de travail de sortie 2 eV : quelle énergie cinétique maximale ?',
 theory:'Dans l’effet photoélectrique à un photon, l’énergie de chaque photon doit atteindre le travail de sortie. Au-dessus du seuil, augmenter la fréquence augmente l’énergie maximale des électrons ; augmenter seulement l’intensité ne change pas leur énergie maximale dans ce modèle.',
 formula:'Eph = hf ; Kmax = hf − φ si hf ≥ φ. Sous le seuil, pas d’émission dans le modèle, à distinguer d’une émission d’énergie cinétique nulle au seuil.',
 solution:'Kmax = 3 − 2 = 1 eV. Un électron sortant peut perdre de l’énergie avant l’émission ; il ne sort donc pas forcément avec cette valeur maximale.',
 limit:'Modèle photoélectrique à un photon, avec seuil idéal. Le laboratoire explore uniquement le domaine au-dessus du seuil et ne demande aucune exposition lumineuse réelle.',
 check:'Expliquer comment un graphe Kmax en fonction de f permet d’estimer une pente et d’identifier le seuil.',
 terms:[['Photon','Quantum d’énergie électromagnétique de valeur hf.'],['Travail de sortie','Énergie minimale à fournir à un électron pour quitter la surface dans ce modèle.'],['Électronvolt','Énergie égale à la charge élémentaire multipliée par un volt.']],
 source:auPhysicsSource(3,6,'Photons et ondes de matière','Relation de Planck et effet photoélectrique.'),
 extra:[['Nobel Prize Outreach','Einstein · Faits et motif du prix','s. d.','https://www.nobelprize.org/prizes/physics/1921/einstein/facts/','Le motif distingue la loi de l’effet photoélectrique.','anglais','03/12/2026']],
 lab:auPhysicsLab('Énergie de chaque photon','eV',2,6,0.2,3,'Énergie cinétique maximale','eV',x=>x-2,1),wrong:[2,3],
 transfer:['Un photon incident a 1,8 eV et φ = 2 eV. Que prévoit le modèle à un photon ?', ['Pas d’émission.','Une énergie cinétique négative émise.','Une émission à 3,8 eV.'],0,'La différence négative traduit l’impossibilité de franchir le seuil dans ce modèle, pas une énergie cinétique négative.']
},
{
 id:'quantique-introduction',title:'Introduction à la physique quantique',goal:'Distinguer états quantifiés et probabilités de mesure à partir d’un modèle minimal.',question:'Dans une boîte unidimensionnelle idéale à parois infinies, le premier niveau vaut E₁ = 0,20 eV. Quelle énergie possède le troisième niveau E₃ ?',
 theory:'Une particule confinée dans une boîte 1D idéale ne peut occuper que certaines énergies stationnaires. Ce spectre discret vient des conditions aux bords : des ondes stationnaires admissibles doivent s’y annuler.',
 formula:'Eₙ = n²h²/(8mL²) = n²E₁, n entier positif. Le modèle ignore la structure interne et les interactions. La probabilité est liée au carré du module de l’amplitude, non à son signe.',
 solution:'E₃ = 9 × 0,20 = 1,80 eV. L’écart E₃−E₂ = 1,80−0,80 = 1,00 eV n’est pas égal à E₂−E₁.',
 limit:'Parois infinies, une dimension et une particule non relativiste : ne pas appliquer sans justification ce spectre à un atome réel.',
 check:'Comparer les écarts entre trois niveaux et expliquer pourquoi un modèle de niveaux équidistants ne correspond pas à cette boîte.',
 terms:[['Quantification','Restriction de certaines valeurs autorisées à un ensemble discret.'],['État stationnaire','État à énergie définie dont la densité de probabilité stationnaire est inchangée.'],['Densité de probabilité','Quantité dont l’intégrale sur une région donne une probabilité.']],
 source:auPhysicsSource(3,7,'Mécanique quantique','Boîte 1D, états stationnaires et probabilités.'),
 lab:{...auPhysicsLab('Indice de l’état n','entier',1,6,1,3,'Énergie de l’état','eV',n=>0.20*n*n,1.8),discrete:true},wrong:[0.6,0.9],
 transfer:['Dans une boîte unidimensionnelle idéale à parois infinies, que devient l’énergie du niveau n fixé si la longueur L de la boîte double ?', ['E est divisée par quatre.','E est divisée par deux.','E double.'],0,'E est inversement proportionnelle à L². L’état d’indice n fixé ne suit pas une loi linéaire en largeur.']
},
{
 id:'noyaux-radioactivite',title:'Noyaux, radioactivité et particules',goal:'Calculer une fraction moyenne restante et distinguer statistique collective et prévision individuelle.',question:'Après trois demi-vies, quelle fraction moyenne des noyaux parents reste présente ?',
 theory:'La désintégration est décrite statistiquement : on ne prédit pas l’instant de désintégration d’un noyau donné. Pour une population homogène idéale, la fraction de noyaux parents décroît exponentiellement.',
 formula:'N(t)/N₀ = 2^(−t/T½). Écrire le temps comme un nombre sans unité de demi-vies ; multiplier la fraction par 100 pour un pourcentage.',
 solution:'Après trois demi-vies, (1/2)³ = 1/8 = 12,5 %. À chaque étape la moitié de ce qui reste est conservée en moyenne, pas la moitié du nombre initial.',
 limit:'Données simulées, un seul radionucléide avec demi-vie fixe ; ce n’est ni une mesure ni une estimation de dose. Aucun échantillon ni source radioactive à manipuler.',
 check:'Distinguer période radioactive et activité A = λN ; expliquer qualitativement pourquoi le nombre de désintégrations observées fluctue.',
 terms:[['Noyau parent','Noyau initial avant la transformation décrite.'],['Demi-vie','Temps au bout duquel la population moyenne des noyaux parents est divisée par deux.'],['Activité','Nombre moyen de désintégrations par unité de temps, en becquerels.']],
 source:auPhysicsSource(3,10,'Physique nucléaire','Loi de décroissance, activité et demi-vie.'),
 extra:[['CERN','The Standard Model','s. d.','https://home.cern/science/physics/standard-model','Distinguer particules élémentaires, noyaux composés et interactions.','anglais','03/12/2026']],
 lab:auPhysicsLab('Temps écoulé','demi-vies',0,8,1,3,'Population moyenne restante','%',x=>100*Math.exp(-auPhysicsHalf*x),12.5),wrong:[37.5,25],
 transfer:['Une demi-vie supplémentaire après la troisième fait passer de 12,5 % à…',['6,25 %.','0 %.','−37,5 %.'],0,'On divise par deux ce qui restait. La décroissance exponentielle n’enlève pas une quantité fixe.']
},
{
 id:'questions-contemporaines',title:'Les grandes questions de la physique contemporaine',goal:'Analyser la différence entre signal instrumental, modèle et conclusion d’une publication originale.',question:'Un délai de 7 ms à la vitesse c ≈ 3 × 10⁸ m/s correspond à quelle différence de trajet projetée ?',
 theory:'Dans GW150914, deux détecteurs ont enregistré une déformation minuscule compatible avec une coalescence de trous noirs. La détection repose sur la comparaison de signaux, de modèles et de bruits de fond ; elle ne se résume pas à un délai.',
 formula:'Comme ordre de grandeur géométrique si le signal se propage à c, Δℓ = c Δt. Avec Δt en millisecondes et Δℓ en kilomètres, le coefficient vaut environ 300 km/ms.',
 solution:'Pour 7 ms, Δℓ ≈ 2 100 km. La publication rapporte environ 6,9 ms entre détecteurs : 7 ms est un arrondi pédagogique. Le résultat est une différence projetée, pas la distance à la source ni une localisation complète.',
 limit:'Le modèle traite une onde plane et un délai idéal. Localiser une source nécessite d’autres informations, une analyse des incertitudes et un modèle du réseau. Les valeurs d’exercice ne sont pas un nouveau jeu de données.',
 check:'Lire le résumé de LIGO : classer dans trois colonnes le signal observé, les paramètres inférés et les hypothèses du modèle ; dire ce qui n’est pas établi par la seule mesure.',
 terms:[['Signal','Variation physique recherchée dans des données.'],['Bruit de fond','Fluctuations pouvant masquer ou imiter un signal.'],['Inférence','Estimation indirecte obtenue en confrontant mesures et modèle.']],
 source:['Abbott et al. · LIGO/Virgo','Observation of Gravitational Waves from a Binary Black Hole Merger','2016','https://arxiv.org/abs/1602.03837','Version ouverte de la publication primaire (DOI 10.1103/PhysRevLett.116.061102) ; délai et comparaison des détecteurs.','anglais','03/12/2026'],
 extra:[['LIGO Scientific Collaboration','GW150914','2016','https://ligo.org/detections/gw150914/','Fiche de la collaboration : accès aux résultats, données et publications.','anglais','03/12/2026']],
 document:'Document authentique : dans l’article d’Abbott et al., repérer le décalage d’environ 6,9 ms et la comparaison des formes d’onde. Le calcul du laboratoire arrondit le décalage à 7 ms et ne reproduit pas l’analyse statistique. [1, 2]',
 lab:auPhysicsLab('Délai entre détecteurs','ms',0,10,0.5,7,'Différence de trajet projetée','km',x=>300*x,2100),wrong:[210,21000],
 transfer:['Le seul retard entre l’arrivée de la même onde dans deux détecteurs peut-il donner la distance absolue de la source ?', ['Non, il contraint une différence de trajet et non la distance absolue.','Oui, exactement 2 100 km.','Oui, si l’on remplace les millisecondes par des secondes sans conversion.'],0,'Un délai entre deux arrivées n’est pas le temps de voyage depuis l’émission. La publication combine d’autres indices pour son inférence.']
}
];
for(const d of physicsAnnualContent)physique.push(auPhysicsAnnualLesson(d));
if(typeof firstYearCourses!=='undefined'&&firstYearCourses[3])firstYearCourses[3].introduction='Six cycles et 36 leçons : mesure et mouvement, forces et énergie, matière et chaleur, ondes et lumière, électricité et physique contemporaine. Les calculs et les laboratoires sont utilisables hors connexion.';
