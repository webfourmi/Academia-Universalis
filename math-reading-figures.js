/* Figures de lecture originales : aucune dépendance réseau, valeurs calculées.
   Les coordonnées SVG sont exprimées dans un repère de 320 × 190. */
const mathReadingFigures = (() => {
 const ink='currentColor', blue='#2878ca', orange='#c47819', green='#23836c';
 const tx=(x,y,s,opts='')=>`<text x="${x}" y="${y}" ${opts}>${s}</text>`;
 const line=(x,y,X,Y,c=ink,d='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="2" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const fillAttr=fill=>/^#[0-9a-f]{8}$/i.test(fill)?`fill="${fill.slice(0,7)}" fill-opacity="${parseInt(fill.slice(7),16)/255}"`:`fill="${fill}"`;
 const path=(d,c=ink,fill='none',dash='')=>`<path d="${d}" stroke="${c}" stroke-width="2" ${fillAttr(fill)} ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
 const dot=(x,y,c=blue,open=false)=>`<circle cx="${x}" cy="${y}" r="4" stroke="${c}" stroke-width="2" fill="${open?'var(--math-figure-bg, white)':c}"/>`;
 const rect=(x,y,w,h,c=blue,fill='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke="${c}" stroke-width="1.6" ${fillAttr(fill)}/>`;
 const arrow=(x,y,X,Y,c=blue)=>{const a=Math.atan2(Y-y,X-x),l=8;return line(x,y,X,Y,c)+path(`M${X-l*Math.cos(a-.45)} ${Y-l*Math.sin(a-.45)} L${X} ${Y} L${X-l*Math.cos(a+.45)} ${Y-l*Math.sin(a+.45)}`,c)};
 const label=(x,y,s)=>tx(x,y,s,'text-anchor="middle"');
 const axes=(ox,oy,xLabel='x',yLabel='y')=>arrow(15,oy,305,oy,ink)+arrow(ox,175,ox,12,ink)+tx(301,oy-7,xLabel)+tx(ox+8,15,yLabel)+tx(ox+5,oy+15,'0');
 const plot=(f,a,b,X,Y,c=blue)=>path(Array.from({length:81},(_,i)=>{let x=a+(b-a)*i/80;return (i?'L':'M')+X(x).toFixed(2)+' '+Y(f(x)).toFixed(2)}).join(' '),c);
 const row=(n,x,y,c)=>Array.from({length:n},(_,i)=>rect(x+i*15+Math.floor(i/2)*5,y,13,13,c)).join('');
 const entries={};
 const add=(id,section,title,question,desc,svg)=>{const after=title==='Projection orthogonale sur une direction'?9:title==='Même vecteur, deux origines'?1:0; (entries[id]??=[]).push({section,title,question,desc,svg,after})};
 add('fondements-1','Observer puis démontrer','Des groupes de deux','Pourquoi la somme des deux blocs est-elle paire ?',
 'Deux rangées de 2 et 4 paires donnent 6 paires, soit 12 sièges. Le dessin illustre un exemple ; la factorisation 2k + 2m = 2(k + m) prouve le cas général.',
 row(4,42,37,blue)+row(8,42,77,green)+tx(130,48,'4 = 2 × 2')+tx(199,88,'8 = 2 × 4')+path('M42 111H282',ink)+row(12,42,125,orange)+label(160,166,'12 = 2 × 6'));
 add('fondements-2','Des ensembles emboîtés','Les ensembles numériques','Où placer −1, 1/2 et √2 ?',
 'Les naturels sont inclus dans les entiers, eux-mêmes inclus dans les rationnels, eux-mêmes inclus dans les réels. 0 et 4 sont naturels ; −1 est entier non naturel ; 1/2 est rationnel non entier ; √2 est réel irrationnel. Les zones ne sont pas à l’échelle des cardinalités.',
 rect(15,14,290,162,ink)+rect(29,38,235,124,blue)+rect(44,61,170,87,green)+rect(59,85,110,48,orange)+tx(22,31,'ℝ')+tx(37,54,'ℚ')+tx(50,77,'ℤ')+tx(65,102,'ℕ')+tx(92,121,'0, 4')+tx(175,106,'−1')+tx(225,82,'1/2')+tx(272,51,'√2'));
 add('fondements-3','Comparer les images','Collision et valeur non atteinte','Pourquoi cette application n’est-elle ni injective ni surjective ?',
 'a et b ont la même image 1 : collision. c a pour image 2. La valeur 3 appartient à l’arrivée mais n’a aucun antécédent.',
 rect(20,25,78,140,blue)+rect(220,25,78,140,green)+label(59,19,'Départ')+label(259,19,'Arrivée')+
 [55,95,135].map((y,i)=>label(59,y+4,['a','b','c'][i])+label(259,y+4,String(i+1))).join('')+arrow(75,55,240,55)+arrow(75,95,240,55)+arrow(75,135,240,95)+tx(191,157,'3 non atteinte'));
 add('fondements-4','Nier sans changer le domaine','Un contre-exemple à une proposition universelle','Quel élément suffit à nier « tous les éléments de A sont positifs » ?',
 'Dans A = {−2, 1, 3}, −2 appartient bien à A mais ne vérifie pas x > 0. La négation est « il existe x dans A tel que x ≤ 0 ». Exemple fictif.',
 rect(18,28,284,120,ink)+tx(29,49,'A = {−2, 1, 3}')+arrow(35,104,286,104,ink)+line(143,89,143,120)+label(143,138,'0')+dot(75,104,orange)+dot(177,104,green)+dot(245,104,green)+label(75,87,'−2')+label(177,87,'1')+label(245,87,'3')+label(160,172,'−2 contredit x > 0'));
 add('fondements-5','Contraposée et absurde','Deux chemins logiquement équivalents','Dans quel sens va la contraposée ?',
 'P implique Q exactement lorsque non Q implique non P. La flèche de Q vers P serait la réciproque, qui n’est pas automatiquement vraie. Schéma logique, sans échelle.',
 rect(25,27,90,42,blue)+rect(205,27,90,42,blue)+label(70,53,'P')+label(250,53,'Q')+arrow(116,48,203,48)+rect(25,119,90,42,green)+rect(205,119,90,42,green)+label(70,145,'¬P')+label(250,145,'¬Q')+arrow(203,140,116,140,green)+label(160,97,'Équivalentes'));
 add('fondements-6','Explorer un motif','Les nombres triangulaires','Que faut-il ajouter pour passer de S₃ à S₄ ?',
 'Les trois premières lignes contiennent 1 + 2 + 3 = 6 points ; la quatrième ajoute 4 points. Ainsi S₄ = 10. C’est une illustration de Sₙ₊₁ = Sₙ + n + 1, et non une preuve complète de la formule.',
 Array.from({length:4},(_,r)=>Array.from({length:r+1},(_,i)=>dot(160-r*23+i*46,38+r*32,r===3?orange:blue)).join('')).join('')+tx(242,115,'+ 4')+label(160,172,'6 + 4 = 10'));
 add('math-a1-07','Égalité et ordre','L’ordre s’inverse lors d’une réflexion','Que deviennent les nombres inférieurs à 2 après multiplication par −1 ?',
 'Si x ≤ 2, alors −x ≥ −2 ; les deux bornes sont incluses. Le sens de la flèche change car la multiplication par −1 réfléchit la droite graduée autour de zéro.',
 arrow(30,53,290,53,ink)+arrow(30,134,290,134,ink)+line(40,53,208,53,blue)+arrow(90,53,40,53,blue)+dot(208,53,blue)+line(112,134,280,134,green)+arrow(230,134,280,134,green)+dot(112,134,green)+line(160,43,160,63)+line(160,124,160,144)+label(160,79,'0')+label(160,160,'0')+label(208,33,'2')+label(112,119,'−2')+label(160,101,'× (−1)'));
 add('math-a1-08','Parcourir de droite à gauche','Les deux tests d’une composition','Pourquoi x = 2 est-il interdit dans v(u(x)) ?',
 'u(x)=x² et v(y)=1/(y−4). x=2 donne u(2)=4, interdit pour v. x=3 donne 9 puis 1/5. Les valeurs −2 et 2 sont exclues par le second test.',
 rect(10,26,82,43,blue)+rect(119,26,82,43,blue)+rect(228,26,82,43,orange)+label(51,52,'2')+label(160,52,'4')+label(269,52,'interdit')+arrow(92,47,117,47)+arrow(201,47,226,47,orange)+rect(10,111,82,43,blue)+rect(119,111,82,43,blue)+rect(228,111,82,43,green)+label(51,137,'3')+label(160,137,'9')+label(269,137,'1/5')+arrow(92,132,117,132)+arrow(201,132,226,132,green)+label(105,19,'u')+label(215,19,'v'));
 add('math-a1-09','Dénominateur et trou','Un trou sur une droite','Le point d’abscisse 2 fait-il partie de la courbe ?',
 'Le quotient (x²−4)/(x−2) est égal à x+2 pour x≠2. La droite a donc un trou au point (2,4), même si x+2 est défini en 2. Échelle : 24 pixels par unité sur chaque axe.',
 axes(64,161)+line(16,161,163,14,blue)+dot(112,65,orange,true)+tx(122,62,'(2 ; 4) exclu')+tx(110,178,'2')+tx(39,69,'4')+line(112,70,112,161,ink,'3 4'));
 add('math-a1-09','Facteur non simplifié','Un pôle n’est pas un trou','Comment le quotient 1/(x−2) se comporte-t-il près de 2 ?',
 'Pour x<2, 1/(x−2) est négatif et tend vers −∞ au voisinage de 2. Pour x>2 il est positif et tend vers +∞. La verticale x=2 est une asymptote, non une partie de la courbe. Repère gradué en unités.',
 axes(62,95)+line(158,14,158,175,orange,'5 4')+plot(x=>1/(x-2),-1,1.42,x=>62+48*x,y=>95-45*y,blue)+plot(x=>1/(x-2),2.58,4.9,x=>62+48*x,y=>95-45*y,blue)+tx(163,25,'x = 2')+tx(151,113,'2')+tx(45,53,'1')+tx(40,143,'−1'));
 add('math-a1-10','Exponentielle','Décroissance exponentielle','Pourquoi le signal ne diminue-t-il pas d’une quantité constante ?',
 'Exemple du cours avec S(t)=120 exp(−0,25t). À 0 h, S=120 ; à 4 h, S≈44,1 ; à 8 h, S≈16,2. Chaque intervalle de 4 h multiplie le signal par e⁻¹. Axe du temps en heures, signal en unités arbitraires.',
 arrow(35,156,301,156,ink)+arrow(35,156,35,12,ink)+label(160,187,'Temps (h)')+tx(42,17,'S')+plot(t=>120*Math.exp(-.25*t),0,8,t=>35+32*t,s=>156-s,blue)+[0,4,8].map(t=>{let x=35+32*t,y=156-120*Math.exp(-.25*t);return dot(x,y)+line(x,y,x,156,ink,'3 4')+label(x,172,String(t));}).join('')+tx(45,35,'120')+tx(169,107,'44,1')+tx(238,132,'16,2'));
 add('math-a1-11','Lire le cercle unité','Les coordonnées sur le cercle unité','Où lire cos θ et sin θ pour θ = 60° ?',
 'Le rayon vaut 1. Le point à 60° a pour abscisse cos 60°=1/2 et pour ordonnée sin 60°=√3/2. Les projections forment un triangle rectangle ; l’échelle est identique sur les axes.',
 axes(135,99)+`<circle cx="135" cy="99" r="73" stroke="${ink}" fill="none" stroke-width="1.5"/>`+arrow(135,99,171.5,35.78)+line(171.5,35.78,171.5,99,green,'4 3')+line(135,35.78,171.5,35.78,green,'4 3')+path('M157 99 A22 22 0 0 0 146 79.95',orange)+dot(171.5,35.78)+tx(181,36,'P')+tx(181,63,'√3/2')+tx(163,115,'1/2')+tx(159,79,'60°')+tx(211,93,'1'));
 add('math-a1-12','Calcul cartésien','Conjugaison dans le plan complexe','Quel effet a la conjugaison sur le point z=2+i ?',
 'Le conjugué est 2−i : l’abscisse réelle reste 2, l’ordonnée imaginaire change de signe. Les deux points sont symétriques par rapport à l’axe réel ; même échelle sur les axes.',
 arrow(20,95,300,95,ink)+arrow(90,175,90,13,ink)+tx(280,88,'Re')+tx(98,17,'Im')+arrow(90,95,190,45,blue)+arrow(90,95,190,145,green)+line(190,45,190,145,ink,'4 4')+tx(200,45,'z = 2+i')+tx(200,150,'z̄ = 2−i')+label(190,110,'2')+tx(69,49,'1')+tx(62,148,'−1'));
 add('math-a1-13','vecteur-longueur-direction','Même vecteur, deux origines','Un vecteur dépend-il du point où commence la flèche ?',
 'A=(0,0), B=(3,2), C=(1,1), D=(4,3). Les deux flèches ont les mêmes composantes (3,2), la même norme √13 et le même sens. Repère à unités égales.',
 axes(45,160)+arrow(45,160,153,88,blue)+arrow(81,124,189,52,green)+dot(45,160,blue)+dot(81,124,green)+tx(25,151,'A')+tx(157,88,'B')+tx(65,116,'C')+tx(194,50,'D')+label(81,177,'1')+label(153,177,'3')+label(189,177,'4')+tx(30,91,'2')+tx(30,55,'3'));
 add('math-a1-13','trigonometrie-composantes','Les composantes du déplacement','Quel côté du triangle donne la montée ?',
 'Le drone parcourt 120 m à 30° au-dessus de l’horizontale : le côté adjacent vaut 120 cos 30° ≈ 103,9 m, le côté opposé vaut 120 sin 30° = 60 m. Triangle à l’échelle de ses longueurs.',
 arrow(26,144,297,144,ink)+arrow(40,156,40,12,ink)+arrow(40,144,247.846,24,blue)+line(40,144,247.846,144,green,'5 3')+line(247.846,144,247.846,24,green,'5 3')+path('M236 144V132H248',green)+path('M78 144 A38 38 0 0 0 72.9 125',orange)+tx(80,131,'30°')+tx(120,76,'120 m')+label(145,166,'120 cos 30° ≈ 103,9 m')+tx(253,82,'60 m')+tx(280,137,'x')+tx(48,17,'y'));
 add('math-a1-13','trigonometrie-composantes','Projection orthogonale sur une direction','Pourquoi le pied H donne-t-il la distance minimale à la droite ?',
 'Exemple du cours : P=(4,3), A=(1,0), v=(2,1). Le coefficient vaut 9/5 ; H=(23/5,9/5). Le résidu P−H=(−3/5,6/5) est orthogonal à v et sa norme vaut √45/5 m. Le repère utilise 41 pixels par mètre sur les deux axes.',
 axes(38,164)+line(38,184.5,284,61.5,ink)+arrow(79,164,202,41,blue)+arrow(79,164,226.6,90.2,green)+line(226.6,90.2,202,41,orange)+path('M217.66 94.67L213.19 85.73L222.13 81.26',orange)+dot(79,164)+dot(202,41)+dot(226.6,90.2,green)+tx(64,153,'A')+tx(170,30,'P (4 ; 3)')+tx(231,104,'H')+tx(237,55,'piste')+tx(181,74,'⊥'));
 add('math-a1-14','Éliminer sous les pivots','Deux équations, un point commun','Où les deux contraintes sont-elles vraies ensemble ?',
 'Les droites x+y=5 et 2x−y=1 se croisent en (2,3). La lecture graphique confirme la solution du système : 2+3=5 et 4−3=1. Échelle identique de 28 pixels par unité.',
 axes(54,158)+line(54,18,194,158,blue)+line(82,130,138,18,green)+dot(110,74,orange)+line(110,74,110,158,ink,'3 4')+line(54,74,110,74,ink,'3 4')+tx(118,81,'(2 ; 3)')+label(110,174,'2')+tx(37,78,'3')+tx(178,145,'x+y=5')+tx(144,26,'2x−y=1'));
 add('math-a1-15','Déterminant en dimension deux','Du carré au parallélogramme','Comment lire le déterminant comme facteur d’aire ?',
 'Exemple : la matrice dont les colonnes sont (2,0) et (1,2) envoie le carré unité sur un parallélogramme de base 2 et hauteur 2, donc d’aire 4. Le déterminant vaut 4, positif. Même échelle dans les deux dessins.',
 rect(28,78,44,44,blue)+tx(28,145,'Aire 1')+arrow(98,100,147,100,ink)+path('M180 122 L268 122 L312 34 L224 34 Z',green,'#23836c22')+arrow(180,122,268,122,blue)+arrow(180,122,224,34,orange)+line(224,34,224,122,ink,'4 3')+label(224,145,'base 2')+tx(229,78,'h=2')+tx(198,20,'Aire 4'));
 add('math-a1-16','Étudier une famille','Une combinaison de deux vecteurs de base','Comment obtenir (3,2) à partir de u et v ?',
 'u=(1,0) et v=(1,1). u+2v=(3,2), comme le montre la construction bout à bout. Les deux vecteurs ne sont pas colinéaires ; ils forment une base de ℝ². Échelle identique sur les axes.',
 axes(43,155)+arrow(43,155,95,155,blue)+arrow(95,155,199,51,green)+arrow(43,155,199,51,orange)+line(199,51,199,155,ink,'4 3')+tx(62,148,'u')+tx(145,117,'2v')+tx(116,79,'u+2v')+tx(204,45,'(3 ; 2)')+label(95,173,'1')+label(199,173,'3')+tx(26,55,'2'));
 add('math-a1-17','Noyau, image, rang','Une application qui écrase une dimension','Quels vecteurs deviennent nuls ?',
 'Pour F(x,y)=(x−y,2x−2y), la droite y=x est le noyau (tous ses points donnent (0,0)). L’image est la droite y=2x. Par exemple F(1,0)=(1,2). Schéma de deux repères de même échelle.',
 arrow(12,135,125,135,ink)+arrow(37,161,37,20,ink)+line(18,154,112,60,orange)+dot(37,135,orange)+dot(63,109,orange)+dot(89,83,orange)+label(76,178,'Noyau : y=x')+arrow(127,95,180,95,ink)+label(154,84,'F')+arrow(184,135,310,135,ink)+arrow(216,161,216,20,ink)+line(203,161,267,33,green)+dot(216,135,orange)+dot(242,83,green)+tx(245,80,'(1,2)')+label(256,178,'Image : y=2x'));
 add('math-a1-18','Interpréter et limiter','Deux directions propres','Quelles directions ne tournent pas sous B ?',
 'Pour B=[[2,1],[1,2]], B(1,1)=(3,3) et B(1,−1)=(1,−1). Les vecteurs restent dans leur direction : les valeurs propres sont 3 et 1. Échelle égale sur les axes.',
 axes(90,132)+line(62,160,218,4,blue,'4 3')+line(64,106,131,173,green,'4 3')+arrow(90,132,126,96,blue)+arrow(90,132,198,24,blue)+arrow(90,132,126,168,green)+tx(128,96,'v')+tx(205,26,'Bv=3v')+tx(134,168,'Bw=w'));
 add('math-a1-19','Série géométrique','Accumuler les termes sans dépasser 2','Pourquoi 1 + 1/2 + 1/4 + 1/8 s’approche-t-il de 2 ?',
 'Les rectangles successifs mesurent 1, 1/2, 1/4 et 1/8 unité sur une bande de longueur 2. La somme vaut 15/8 ; le reste vaut 1/8. Les longueurs sont proportionnelles aux termes.',
 rect(20,52,280,46,ink)+rect(20,52,140,46,blue,'#2878ca33')+rect(160,52,70,46,green,'#23836c33')+rect(230,52,35,46,orange,'#c4781933')+rect(265,52,17.5,46,blue,'#2878ca33')+label(90,79,'1')+label(195,79,'1/2')+label(247.5,79,'1/4')+line(273.75,52,273.75,27)+tx(249,20,'1/8')+line(291,98,291,127,ink)+label(268,140,'reste 1/8')+label(20,115,'0')+label(300,115,'2')+label(160,165,'S₃ = 15/8'));
 add('math-a1-20','Saut et continuité','La limite ne fixe pas la valeur au point','Est-ce que u(2)=4 suffit à rendre u continue ?',
 'u(t)=2t+1 pour t≠2, mais u(2)=4. La limite en 2 est 5 (cercle ouvert) et la valeur est 4 (point plein). La fonction n’est pas continue en 2. Axe t horizontal ; graduations 1 unité sur chaque axe.',
 axes(60,163,'t','u')+line(60,143,200,3,blue)+dot(140,63,blue,true)+dot(140,83,orange)+line(140,83,140,163,ink,'4 3')+line(60,63,140,63,ink,'4 3')+line(60,83,140,83,ink,'4 3')+tx(149,58,'limite 5')+tx(149,91,'valeur 4')+tx(45,67,'5')+tx(45,87,'4')+label(140,177,'2'));
 add('math-a1-21','Tangente et approximation','Sécante et tangente à une parabole','Que représente la pente de la tangente ?',
 'Pour f(x)=x² au point x=1, la pente de la tangente vaut 2. La sécante entre 1 et 2 a une pente 3. La tangente donne une approximation locale et non la valeur exacte ailleurs. Échelle : 40 pixels/unité horizontalement, 24 verticalement.',
 axes(54,151)+plot(x=>x*x,0,2.25,x=>54+40*x,y=>151-24*y,blue)+line(74,151,154,55,green)+line(94,127,134,55,orange)+dot(94,127)+dot(134,55,orange)+tx(141,51,'sécante : 3')+tx(160,79,'tangente : 2')+label(94,168,'1')+label(134,168,'2')+tx(37,131,'1')+tx(37,59,'4'));
 add('math-a1-22','Bords et contraintes','Un maximum peut être un coin','Où est le maximum de 3−|x−1| sur [0,2] ?',
 'Sur l’intervalle [0,2], le sommet (1,3) est le maximum ; les extrémités valent 2. La dérivée n’existe pas au sommet, ce qui n’empêche pas un extremum. Axes gradués, x sans unité.',
 axes(55,159)+line(55,79,135,39,blue)+line(135,39,215,79,blue)+dot(55,79)+dot(135,39,orange)+dot(215,79)+line(135,39,135,159,ink,'4 3')+label(135,31,'maximum 3')+label(135,176,'1')+label(215,176,'2')+tx(38,83,'2')+tx(38,43,'3'));
 add('math-a1-23','Sommes d’accumulation','De rectangles à une aire','Que représente l’aire sous une vitesse positive ?',
 'Exemple : v(t)=t m/s sur [0,3] s. Les trois rectangles de largeur 1 s utilisant les valeurs à gauche ont des aires 0,1,2 m. La somme vaut 3 m, inférieure à l’aire exacte du triangle, 4,5 m. Le raffinement des rectangles rapproche l’intégrale.',
 arrow(40,153,302,153,ink)+arrow(40,153,40,12,ink)+tx(270,175,'t (s)')+tx(48,17,'v (m/s)')+path('M40 153L250 33L250 153Z',green,'#23836c22')+rect(110,113,70,40,blue,'#2878ca33')+rect(180,73,70,80,blue,'#2878ca33')+[1,2,3].map(n=>label(40+70*n,171,String(n))+tx(23,157-40*n,String(n))).join('')+tx(116,105,'1 m')+tx(190,65,'2 m'));
 add('math-a1-24','Approche d’un équilibre','Refroidir vers la température ambiante','Pourquoi la température s’approche-t-elle de 20 °C sans la franchir ?',
 'Exemple du modèle T(t)=20+60 exp(−0,1t), t en minutes. T(0)=80 °C ; T(10)≈42,1 °C ; T(20)≈28,1 °C. La différence T−20 reste positive et tend vers zéro. Le modèle suppose une ambiance constante.',
 arrow(40,160,305,160,ink)+arrow(40,160,40,9,ink)+tx(265,179,'t (min)')+tx(47,16,'T (°C)')+line(40,130,300,130,orange,'5 4')+tx(173,146,'Ambiance : 20 °C')+plot(t=>20+60*Math.exp(-.1*t),0,25,t=>40+10*t,T=>160-1.5*T,blue)+[0,10,20].map(t=>dot(40+10*t,160-1.5*(20+60*Math.exp(-.1*t)))+label(40+10*t,176,String(t))).join('')+tx(47,35,'80')+tx(145,91,'42,1')+tx(245,102,'28,1'));
 return Object.freeze(entries);
})();
function mathReadingFigure(lessonId,sectionTitle,paragraphIndex=0){
 const figures=(mathReadingFigures[lessonId]||[]).filter(f=>f.section===sectionTitle&&f.after===paragraphIndex);
 return figures.map(({title,question,desc,svg})=>`<figure class="math-reading-figure" data-math-reading-figure="${e(lessonId)}">
  <div class="math-figure-heading"><strong>${e(title)}</strong><span>${e(question)}</span></div>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="320" height="190" role="img" aria-label="${e(desc)}" font-size="12" fill="currentColor">${svg}</svg>
  <figcaption>${e(desc)} <small>Schéma original Academia Universalis · construit à partir des définitions et exemples du cours.</small></figcaption>
 </figure>`).join('');
}
