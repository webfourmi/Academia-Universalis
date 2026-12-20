const breamParts=[
 [0,'Bande de la nuque',282,465,170,215,'La première bande noire descend derrière la tête et s’arrête vers le milieu du flanc. Sa teinte peut varier.','Pour confirmer ton identification, cherche une deuxième bande. Où se situe-t-elle ?',1,2],
 [0,'Pédoncule caudal',962,620,1065,305,'Le corps se rétrécit avant la queue. C’est sur cette zone que se trouve la seconde bande noire du sar à tête noire.','Compare la zone noire à la nageoire qui la prolonge. Où commencent les rayons ?',6,0],
 [0,'Rayures dorées',606,470,800,125,'De fines lignes jaunes parcourent le flanc argenté dans le sens de la longueur. La saupe présente aussi des lignes dorées.','Quel autre motif dois-tu donc chercher pour différencier ces deux poissons ?',0,1],
 [0,'Opercule',243,649,122,939,'Cette plaque osseuse mobile protège les branchies. L’eau entrée par la bouche passe sur les branchies et ressort derrière l’opercule.','Peux-tu voir les filaments sur ce profil ? Vérifie ce que cache la plaque dans la vue Branchie.',4,7],
 [1,'Nageoire dorsale',529,296,331,102,'Cette nageoire impaire longe le dos. Distingue la partie antérieure épineuse de la partie postérieure à rayons souples.','Suis sa base. S’interrompt-elle avant la bande noire du pédoncule ?',5,6],
 [1,'Nageoire pectorale',446,654,242,946,'Cette nageoire paire s’insère sur le flanc, juste derrière l’opercule. Elle aide le poisson à manœuvrer.','Pourquoi ne vois-tu qu’une des deux nageoires pectorales sur ce profil ?',4,6],
 [1,'Nageoire caudale',1105,593,1015,935,'Cette nageoire prolonge le pédoncule et contribue à la propulsion. Observe les deux lobes de son bord libre.','Quelle différence fais-tu entre la nageoire et le pédoncule qui la porte ?',1,5],
 [2,'Arc branchial',390,627,225,886,'L’arc est le support courbe de la branchie. Il porte des structures très différentes sur ses deux côtés.','Compare la longueur et la couleur des deux séries de structures portées par l’arc.',8,9],
 [2,'Branchiospines',273,503,123,296,'Ces reliefs disposés en peigne du côté du pharynx contribuent à retenir des particules alimentaires. Leur forme varie selon le régime du poisson.','Si une particule est retenue, de quel côté de l’arc reste-t-elle ?',7,9],
 [2,'Filaments branchiaux',820,627,1041,354,'Les filaments rouges portent de fines lamelles riches en capillaires. Le dioxygène dissous passe de l’eau au sang à travers ces surfaces.','Retrace le trajet de l’eau de la bouche à la sortie derrière l’opercule.',7,8]
];
function breamOverlay(layer){
 if(layer!==2)return '';
 let s='<rect width="1254" height="1254" fill="#fff5df"/>';
 for(let i=-16;i<=16;i++){
  const t=i/16,x=390+150*t*t,y=627+400*t,len=590-240*t*t;
  s+=`<g transform="translate(${x} ${y}) rotate(${t*13})">
  <path d="M0 -14 Q${len*.55} -21 ${len} 0 Q${len*.55} 21 0 14Z" fill="#dc7663" stroke="#942f38" stroke-width="4"/>
  <path d="M0 0H${len*.82}" stroke="#ffb49a" stroke-width="5"/></g>`;
  if(i%2===0)s+=`<path d="M${x} ${y-20} q-85 -10 -165 -54 q55 74 165 94" fill="#efd194" stroke="#916039" stroke-width="6"/>`;
 }
 return s+'<path d="M555 200 Q225 627 555 1054" fill="none" stroke="#915732" stroke-width="82" stroke-linecap="round"/><path d="M555 200 Q225 627 555 1054" fill="none" stroke="#ffe0a6" stroke-width="64" stroke-linecap="round"/>';
}
function showBream(){
 showAnatomy({route:'anatomie-sar',fiche:'sar',label:'Fiche du sar',number:'04',title:'Le sar à tête noire',scientific:'Diplodus vulgaris',
 parts:breamParts,layers:['Profil','Nageoires','Branchie'],image:breamSpecimen,overlay:breamOverlay,
 alt:i=>i===2?'Arc branchial agrandi, peigne court à gauche et filaments rouges à droite.':'Sar de profil tourné vers la gauche, deux bandes noires sur fond argenté et lignes dorées.',
 caption:i=>['Profil gauche · Cherche les deux marques sombres avant de regarder les détails du flanc.','Même profil · Trois nageoires à comparer par leur position et leur fonction.','Branchie isolée · Côté pharynx à gauche. Le schéma agrandi simplifie le nombre de filaments et de branchiospines.'][i],
 references:source=>`<p>Le profil est une illustration générée. La branchie représente le plan général d’un poisson osseux. Les lamelles microscopiques et les vaisseaux sont omis.</p>
 <ul><li>${source('https://doris.ffessm.fr/Especes/Diplodus-vulgaris-Sar-a-tete-noire-161','DORIS · FFESSM · reconnaître le sar')}</li>
 <li>${source('https://www.manoa.hawaii.edu/exploringourfluidearth/biological/fish/structure-and-function-fish','Université d’Hawaï · nageoires et branchies, figure 4.37')}</li></ul>`});
}
