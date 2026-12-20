// Planche commune aux quatre espèces du littoral. Cadre carré de 1 254 unités.
const shorePaper='<rect width="1254" height="1254" fill="#fff5df"/>';
function shoreArt(content){
 return shorePaper+'<g stroke="#75472e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">'+content+'</g>';
}
function crabClaw(){
 return shoreArt(`<path fill="#939747" d="M169 559 Q360 361 664 533 L726 711 L808 680 L847 708 L940 662 L985 677 L1104 594 Q1070 803 741 879 Q341 993 177 785Z"/>
 <path fill="#bd873e" d="M557 539 Q702 198 1081 389 L961 416 L920 460 L867 438 L790 489 L742 465 L671 595Z"/>
 <path stroke="#474831" fill="#e1ae61" d="M169 559 Q234 602 177 785 L108 813 L79 591Z"/>
 <circle cx="612" cy="546" r="44" fill="#e3c36a"/><circle cx="612" cy="546" r="17" fill="#774324"/>
 <path d="M298 603 Q405 510 502 576 M671 420 Q766 326 891 359" stroke="#f2dfa3" fill="none" stroke-width="16"/>`);
}
function musselShell(flow){
 const shell='<path fill="#263859" d="M87 669 Q78 534 612 356 Q1133 199 1160 646 Q1150 1060 537 863 Q92 781 87 669Z"/><path fill="#c6d9d4" d="M126 668 Q149 550 630 394 Q1089 250 1115 639 Q1100 978 542 825 Q154 751 126 668Z"/>';
 if(!flow)return shoreArt(shell+`<path d="M198 548Q380 426 597 365" stroke="#916841" stroke-width="28"/>
 <ellipse cx="933" cy="575" rx="97" ry="78" fill="#97adbb" stroke="#557485"/>
 <path d="M253 687Q612 882 957 797" stroke="#fff9ee" fill="none" stroke-width="19"/>`);
 return shoreArt(shell+`<path d="M258 650 Q439 405 1007 517 Q825 771 324 724Z" fill="#df9054"/>
 ${Array.from({length:18},(_,i)=>`<path d="M${343+i*31} 650l60 -121" stroke="#8c492d" stroke-width="10"/>`).join('')}
 <path fill="none" stroke="#007b84" stroke-width="22" d="M1178 869 Q909 844 715 699 Q580 580 710 469 Q849 345 1148 400 M1067 325 L1148 400 L1049 452 M950 839 L882 797 L966 785"/>
 ${[0,1,2,3].map(i=>`<circle cx="${871+74*i}" cy="${728+i*23}" r="16" stroke="none" fill="#55802f"/>`).join('')}`);
}
function broodPouch(){
 return shoreArt(`<path d="M817 107 Q872 482 813 976 L697 1153 L587 1074 Q633 791 541 249Z" fill="#d29547"/>
 <path d="M540 242 C331 270 265 722 412 874 Q499 981 629 991 L694 347 Q608 248 540 242Z" fill="#f3bf83"/>
 <path d="M540 242 C398 388 352 746 522 859 Q573 897 613 887 L638 365Z" fill="#ba6952"/>
 ${[[536,457],[575,581],[477,585],[531,710],[576,808]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="45" fill="#ffdf91"/><path d="M${x-12} ${y+24}q57 -25 6 -49" fill="none" stroke="#a35030" stroke-width="12"/>`).join('')}
 <path d="M472 259 L540 242 L579 264" stroke="#733d3b" fill="none" stroke-width="26"/>`);
}
const shoreParts={
 crabe:[
 [0,'Carapace',620,568,592,951,'Le bouclier rigide protège le corps. Pour grandir, le crabe doit abandonner son ancienne enveloppe lors de la mue.','Compare sa largeur et sa longueur. Dans quel sens dépasse-t-elle le plus ?'],
 [0,'Œil',751,336,1014,124,'Les yeux sont portés par de courts pédoncules à l’avant du corps.','Retrouve le second œil et trace mentalement la ligne qui les joint.'],
 [0,'Dent latérale',334,451,112,292,'Le bord antérieur de chaque côté porte cinq pointes. Ce sont des découpes de la carapace.','Compare ces pointes aux reliefs plus arrondis entre les yeux.'],
 [0,'Antenne',545,278,618,100,'Ces fins appendices sensoriels s’avancent entre les yeux.','Agrandis la vue. Où les antennes prennent-elles naissance ?'],
 [1,'Pince',887,170,1132,122,'La première paire de pattes porte les pinces. Elle compte dans les cinq paires du décapode.','Si tu comptes huit pattes de marche, combien de pattes manquent encore au total ?'],
 [1,'Patte de marche',289,664,116,978,'Derrière les pinces, quatre paires de pattes permettent de marcher sur le fond.','En partant de la pince, compte les pattes sur un seul côté.'],
 [1,'Articulation',1063,738,1056,1022,'Une jonction mobile relie deux segments rigides. Plusieurs articulations permettent de replier la patte.','Suis cette patte jusqu’à son extrémité. Où change-t-elle de direction ?'],
 [2,'Doigt mobile',756,386,865,147,'Ce doigt pivote vers le doigt fixe pour refermer la pince. On le nomme dactyle.','Quel espace diminue pendant la fermeture ?'],
 [2,'Pivot',612,546,363,266,'Ce cercle symbolise l’axe autour duquel tourne le doigt mobile.','Quel doigt reste solidaire de la partie large de la pince ?'],
 [2,'Doigt fixe',900,740,1005,998,'Ce prolongement de la paume sert de point d’appui au doigt mobile.','Explique la fermeture de la pince en utilisant les trois repères.']
 ],
 moule:[
 [0,'Sommet antérieur',46,698,130,423,'La pointe de la valve indique ici l’avant. Le sommet, ou umbo, correspond à la région la plus ancienne.','Quel côté de la moule est le plus large ?'],
 [0,'Bord postérieur',1202,635,1084,278,'La partie postérieure est arrondie et élargie. Les ouvertures de circulation de l’eau se situent de ce côté.','Retourne à cette vue après avoir suivi les flèches du courant.'],
 [0,'Stries de croissance',797,444,648,153,'Ces lignes courbes suivent les anciens contours de la coquille. Une strie ne correspond pas forcément à une année.','Vers quelle extrémité les petites courbes se resserrent-elles ?'],
 [0,'Byssus',296,910,536,1111,'Ces filaments adhésifs produits par le pied fixent la moule au support et résistent au courant.','Compare ce mode de fixation à la queue de l’hippocampe.'],
 [1,'Ligament',408,444,265,233,'Ce lien élastique aide les valves à s’écarter lorsque les muscles se relâchent.','Que se passe-t-il si les muscles de fermeture se contractent ?'],
 [1,'Nacre',594,630,420,972,'Le manteau sécrète la coquille. Sa surface interne présente ici des reflets nacrés.','Pourquoi ne voyais-tu pas cette surface sur la vue précédente ?'],
 [1,'Empreinte musculaire',933,575,1048,252,'La trace signale le point d’attache du grand muscle adducteur postérieur. Sa contraction rapproche les valves.','Comment distinguer une trace sur la valve du muscle lui-même ?'],
 [2,'Courant entrant',1000,825,946,1090,'L’eau apporte du dioxygène dissous et de petites particules alimentaires, figurées en vert.','Suis la flèche depuis le bas à droite. Quel organe traverse-t-elle ?'],
 [2,'Branchies',500,584,301,245,'Les cils entretiennent le courant. Les branchies assurent les échanges gazeux et retiennent des particules ensuite transportées vers la bouche.','Quelles sont les deux fonctions de cet organe ?'],
 [2,'Courant sortant',1004,375,1015,133,'L’eau filtrée ressort par l’ouverture exhalante, voisine de l’ouverture inhalante.','Pourquoi y a-t-il moins de points verts dans ce courant ?']
 ],
 hippocampe:[
 [0,'Tube buccal',292,363,123,195,'Ce museau allongé se termine par une petite bouche. L’hippocampe aspire de petites proies.','Compare la longueur du tube à sa hauteur.'],
 [0,'Œil',376,259,169,525,'L’œil se trouve en arrière du tube buccal. Utilise-le pour orienter la tête par rapport au tronc.','La tête se trouve-t-elle dans le prolongement du tronc comme chez le sar ?'],
 [0,'Filament cutané',694,132,917,87,'Ces prolongements de peau parfois ramifiés varient selon les individus. Leur absence ne suffit pas à exclure cette espèce.','Cherche d’autres filaments sur le dos.'],
 [0,'Mouchetures',634,397,1015,327,'Les petites taches blanches sont fréquentes. La couleur de fond peut varier du brun au jaune.','Quel caractère de la tête vérifierais-tu aussi pour identifier l’espèce ?'],
 [1,'Nageoire pectorale',571,217,275,104,'Une petite nageoire se déploie derrière la tête de chaque côté du corps.','Compare son emplacement à celui de la pectorale du sar.'],
 [1,'Nageoire dorsale',764,592,1013,466,'Les battements de cette nageoire propulsent l’hippocampe. Le corps reste presque vertical.','Quelle grande nageoire du sar manque à l’extrémité de cet animal ?'],
 [1,'Queue préhensile',611,1191,294,1002,'La queue annelée s’enroule autour des herbes ou des algues et maintient l’animal en place.','Que doit faire la queue avant que l’animal puisse s’éloigner du support ?'],
 [2,'Ouverture de la poche',540,248,303,110,'Lors de la reproduction, la femelle transfère ses ovules dans la poche du mâle.','Chez quel parent les embryons se développent-ils ensuite ?'],
 [2,'Paroi de la poche',388,652,169,820,'La paroi de la poche incubatrice du mâle est riche en petits vaisseaux qui permettent les échanges avec les embryons.','Pourquoi représenter la paroi séparément des œufs ?'],
 [2,'Œuf en incubation',574,583,991,482,'Le mâle incube les œufs dans sa poche puis expulse les jeunes. Les cercles schématisent le contenu de la poche à un stade précoce.','Résume le rôle de chaque parent en deux phrases.']
 ]
};
function urchinArt(layer){
 const sectors=Array.from({length:5},(_,i)=>`<g transform="rotate(${i*72})">
 ${layer===1?`<path d="M-25 -64 L-95 -456 Q0 -480 95 -456 L25 -64Z" fill="#63a49b"/>
 ${[130,214,298,382].map(r=>`<g transform="translate(0 -${r})">
 <circle cx="-16" r="10" fill="#164b51"/><circle cx="16" r="10" fill="#164b51"/>
 <circle transform="rotate(36 0 ${r})" r="28" fill="#fde0ad" stroke="#985a40" stroke-width="7"/></g>`).join('')}`:
 '<path d="M-112 -301 Q0 -380 112 -301 L22 -72 L-22 -72Z" fill="#cf865d"/><path d="M-33 -168 L0 -31 L33 -168Z" fill="#fffae5"/>'}
 </g>`).join('');
 return shoreArt(`<g transform="translate(627 627)"><circle r="470" fill="${layer===1?'#e7c495':'#dab4a3'}"/><circle r="${layer===1?68:128}" fill="#683840"/>${sectors}</g>`);
}
shoreParts.oursin=[
 [0,'Piquant',694,307,938,119,'Les piquants, ou radioles, sont rigides et mobiles à leur base. Leur couleur varie, même chez cette espèce.','Pourquoi la couleur violette ne suffit-elle pas à reconnaître cet oursin ?'],
 [0,'Pied ambulacraire',479,969,254,1100,'Ce petit tube souple passe entre les piquants. Il aide l’animal à prendre appui et à se déplacer.','Retrouve un organe comparable sous les bras de l’étoile.'],
 [0,'Disque terminal',1167,877,969,1062,'Chaque pied représenté ici se termine par un petit disque de contact. Zoome pour le distinguer de la pointe d’une radiole.','Retrouve un autre disque près du bord gauche.'],
 [0,'Base du piquant',423,648,175,300,'La radiole s’articule à sa base sur un relief du squelette. On peut mieux voir ces reliefs sur un test nu.','Passe au test et cherche le repère 7.'],
 [1,'Test',437,893,162,1004,'Les plaques calcaires assemblées forment un squelette rigide appelé test. Les piquants ont été retirés sur ce dessin.','Combien de secteurs verts se répètent autour du centre ?'],
 [1,'Paire de pores',643,329,422,108,'Chaque paire marque le passage de connexions entre un pied ambulacraire et le système hydraulique interne.','Suis les paires de points sombres sur une même bande.'],
 [1,'Tubercule',852,318,1095,222,'Ce relief arrondi sert de support à un piquant mobile. Les tubercules sont distingués des pores par leur relief et leur teinte claire.','Quelle structure du premier dessin viendrait se fixer ici ?'],
 [2,'Bouche',627,627,276,524,'La bouche est au centre de la face orale, généralement tournée vers le support.','Compare sa position à celle de la bouche de l’étoile de mer.'],
 [2,'Dent',627,493,410,171,'Cinq dents convergent vers la bouche. Elles servent notamment à racler des algues sur les rochers.','Compte les pointes claires autour du centre.'],
 [2,'Lanterne d’Aristote',870,548,1097,808,'Cet appareil masticateur comprend les cinq dents et les pièces qui les soutiennent et les actionnent. Le point désigne un des cinq ensembles répétés.','Explique la différence entre une dent et la lanterne entière.']
];
const shoreAtlas={
 crabe:['05','Le crabe vert','Carcinus maenas',null,crabeSpecimen,['Corps','Pattes','Pince'],['Vue dorsale · Avant vers le haut.','Compte les paires de pattes en partant des pinces.','Pince agrandie · Le cercle indique le pivot.'],i=>i===2?crabClaw():'','https://doris.ffessm.fr/Especes/Carcinus-maenas-Crabe-vert-719',['Université d’Hawaï · mécanique de la pince','https://www.soest.hawaii.edu/oceanography/courses/OCN621/Spring2011/Sediments%20and%20Deposit%20feeding_Levington_Ch13.pdf#page=19']],
 oursin:['06','L’oursin violet','Paracentrotus lividus','paracentrotus-lividus',oursinSpecimen,['Profil','Test','Bouche'],['Vue oblique · Les pieds sont plus fins que les piquants.','Test nu schématisé · Pores et tubercules agrandis et moins nombreux.','Vue orale agrandie · Les cinq supports des dents sont projetés sur un même plan.'],i=>i?urchinArt(i):'','https://doris.ffessm.fr/Especes/Paracentrotus-lividus-Oursin-violet-1437',['Université des Indes occidentales · anatomie comparée des oursins réguliers','https://sta.uwi.edu/fst/lifesciences/sites/default/files/lifesciences/documents/ogatt/Lytechinus_variegatus%20-%20Variegated%20Sea%20Urchin.pdf']],
 moule:['07','La moule commune','Mytilus edulis',null,mouleSpecimen,['Extérieur','Valve','Filtration'],['Avant à gauche · Observe les lignes de croissance et les fils de fixation.','Face interne d’une valve vide · Le ligament est figuré en brun.','Trajet de l’eau en bleu · Les points verts représentent les particules. Les autres organes sont omis.'],i=>i?musselShell(i===2):'','https://doris.ffessm.fr/Especes/Mytilus-edulis-Moule-commune-581',['Lander University · anatomie de la moule','https://lanwebs.lander.edu/faculty/rsfox/invertebrates/mytilus.html']],
 hippocampe:['08','L’hippocampe moucheté','Hippocampus guttulatus','poissons-vertebres',hippocampeSpecimen,['Portrait','Mouvement','Incubation'],['Vue de profil · Observe le tube buccal et les reliefs cutanés.','Compare la queue et les nageoires à celles du sar.','Détail de la poche du mâle à la base de la queue · Le nombre d’œufs est illustratif.'],i=>i===2?broodPouch():'','https://doris.ffessm.fr/Especes/Hippocampus-guttulatus-Hippocampe-mouchete-302']
};
function showShore(id){
 const [number,title,scientific,fiche,image,layers,captions,overlay,url,extra]=shoreAtlas[id];
 const parts=shoreParts[id].map((p,index)=>{
  const choices=shoreParts[id].flatMap((q,j)=>q[0]===p[0]&&j!==index?[j]:[]);
  return [...p,...marineShuffle(choices).slice(0,2)];
 });
 showAnatomy({route:'anatomie-'+id,number,title,scientific,fiche,label:'Fiche photo',image,layers,parts,overlay,
 alt:i=>title+' · '+captions[i],caption:i=>captions[i],
 references:source=>`<p>Illustration naturaliste générée et schémas fonctionnels hors échelle. Pour identifier une espèce, vérifie les caractères sur les photographies de la fiche DORIS.</p>
 <ul><li>${source(url,'DORIS · FFESSM · '+scientific)}</li>${extra?'<li>'+source(extra[1],extra[0])+'</li>':''}</ul>`});
}
