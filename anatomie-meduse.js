// Planche 03. Schémas fonctionnels hors échelle.
function jellyOverlay(layer){
 if(!layer)return '';
 const paper='<rect width="1254" height="1254" fill="#fff5df"/>';
 if(layer===1)return paper+`
 <path d="M75 515 Q134 344 364 343 C475 338 446 145 627 145 S779 338 890 343 Q1120 344 1179 515 Q945 479 775 475 L766 598 L488 598 L479 475 Q309 479 75 515Z" fill="#fadead" stroke="#ad653c" stroke-width="8"/>
 <path d="M473 413 Q627 208 781 413 Q627 556 473 413" fill="#ae4c43" stroke="#833f3d" stroke-width="8"/>
 ${[-1,1].map(s=>`<g transform="translate(627 0) scale(${s} 1)" stroke-linejoin="round" stroke-linecap="round">
 <path d="M45 514 Q78 740 305 894" stroke="#c88945" stroke-width="166" fill="none"/>
 <path d="M45 514 Q78 740 305 894" stroke="#ffce80" stroke-width="150" fill="none"/>
 <path d="M42 424 Q36 680 305 894 M137 734 L56 813 M207 811 L132 891 M273 868 L214 956" stroke="#ae4c43" stroke-width="35" fill="none"/>
 ${[[56,813],[132,891],[214,956],[305,894]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="33" ry="22" transform="rotate(32 ${x} ${y})" fill="#582c39" stroke="#c8786a" stroke-width="10"/>`).join('')}
 </g>`).join('')}
 ${[[-255,975],[-180,1020],[-45,905],[111,977],[353,968],[45,1010],[238,1032]].map(([x,y])=>`<circle cx="${627+x}" cy="${y}" r="15" fill="#177e86" stroke="#18505a" stroke-width="4"/>`).join('')}`;
 const radial=(n,shape)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n})">${shape}</g>`).join('');
 return paper+`<g stroke="#197981" stroke-width="12" fill="none"><path d="M464 268 Q567 214 672 271 l-44 -58 m44 58 l-77 5 M985 542 Q1004 728 823 826 l40 -70 m-40 70 l79 -4"/></g>
 <g transform="translate(310 300) rotate(32)" stroke="#935034" fill="#f3b568"><ellipse rx="87" ry="151" stroke-width="7"/>
 <ellipse rx="101" ry="167" stroke-width="22" stroke-dasharray="4 10" fill="none"/>
 <ellipse rx="46" ry="108" fill="#dc8142" stroke="none"/></g>
 <g transform="translate(878 345)" stroke="#9e5534" stroke-width="8"><path d="M-166 155H166" stroke="#6b6862" stroke-width="32"/>
 <path d="M-90 -64 Q-10 45 -68 142 H68 Q10 45 90 -64Z" fill="#f2a85c"/>
 ${Array.from({length:9},(_,i)=>`<path d="M${(i-4)*19} -55 q${(i-4)*23} -65 ${(i-4)*19} ${-130+25*Math.sin(i*4)}" fill="none" stroke-linecap="round"/>`).join('')}
 <ellipse cy="-58" rx="74" ry="21" fill="#854432"/></g>
 <g transform="translate(551 860)" stroke="#b65537" stroke-width="6" fill="#f7ad69">
 ${radial(8,'<path d="M-38 -71 Q-18 -132 -64 -200 Q-20 -200 0 -162 Q20 -200 64 -200 Q18 -132 38 -71"/>')}
 <circle r="88"/>${radial(4,'<ellipse cy="-46" rx="16" ry="25" fill="#ffe2a1"/>')}</g>`;
}
const jellyParts=[
 [0,'Dôme central',625,278,842,83,'Le centre bombé et orangé contraste avec le disque pâle. Ensemble, ils évoquent un œuf au plat.','Si la couleur disparaissait sur une photo, quel relief resterait visible ?',1,2],
 [0,'Bord de l’ombrelle',189,553,117,302,'Le bord ondulé délimite la partie aplatie de l’ombrelle. Le dôme et cette zone périphérique appartiennent à la même structure.','Suis le contour. Vois-tu de longs filaments partir du bord ?',0,3],
 [0,'Bras buccaux',389,766,113,1022,'Sous le disque, les bras courts se ramifient en nombreux replis. Ils participent à la capture du petit plancton.','Où les particules entrent-elles ? Passe à la vue Repas.',1,3],
 [0,'Palpe à disque violet',795,922,1044,1103,'Les petits appendices qui se terminent en boutons blancs ou violets aident à reconnaître cette méduse.','Trouve un second bouton, puis suis sa tige vers les bras.',2,4],
 [1,'Particule de plancton',807,1020,1017,1132,'Les points bleus représentent des proies microscopiques en suspension dans l’eau. Leur taille est exagérée.','Cherche sur le bras l’ouverture la plus proche.',5,3],
 [1,'Ouverture buccale',322,894,118,719,'Chez l’adulte, de nombreux petits orifices répartis sur les bras assurent l’entrée des aliments. La bouche centrale du jeune régresse.','Suis le trajet rouge depuis ce point. Où arrive la nourriture ?',6,4],
 [1,'Cavité gastrique',627,400,896,183,'Les ouvertures des bras communiquent avec cette cavité digestive. Les cloisons internes sont omises.','Peux-tu maintenant expliquer comment cet adulte se nourrit sans bouche centrale unique ?',5,0],
 [2,'Planula',310,300,116,132,'Après la fécondation, une petite larve nage grâce à ses cils. Elle finit par se fixer sur un support.','Quelle forme reste attachée au fond ?',8,9],
 [2,'Polype fixé',878,385,1105,227,'La larve fixée se transforme en polype, aussi appelé scyphistome. Quand les conditions sont favorables, il produit une jeune méduse par voie asexuée.','Repère le support gris. La forme suivante est-elle encore fixée ?',7,9],
 [2,'Éphyrule',551,857,255,1030,'Cette jeune méduse libre possède huit lobes. En grandissant, son ombrelle prend la forme du disque adulte. L’adulte peut se reproduire sexuellement.','Reconstitue la succession des stades en partant de la fécondation.',7,8]
];
function showJelly(){
 showAnatomy({route:'anatomie-meduse',fiche:'meduse',label:'Fiche de la méduse',number:'03',title:'La méduse œuf au plat',scientific:'Cotylorhiza tuberculata',
 parts:jellyParts,layers:['Adulte','Repas','Développement'],image:jellySpecimen,overlay:jellyOverlay,
 alt:i=>['Ombrelle claire à dôme orangé, bras frisés à boutons violets.','Deux bras schématisés relient des orifices à la cavité digestive.','Larve ciliée, polype sur son support puis jeune méduse libre.'][i],
 caption:i=>['Adulte · Vue oblique. Compare le profil du disque et les appendices sous l’ombrelle.','Trajet des aliments · Deux branches seulement sont dessinées. Le rouge indique les voies digestives, le bleu les proies.','Trois stades successifs · Suis les flèches depuis le haut à gauche. Les tailles ne sont pas comparables.'][i],
 references:source=>`<p>Illustration générée de l’adulte. Le repas et le développement sont schématisés, sans échelle. Les microalgues symbiotiques qui contribuent aussi à la nutrition sont omises.</p>${source('https://doris.ffessm.fr/Especes/Cotylorhiza-tuberculata-Meduse-oeuf-au-plat-307','DORIS · FFESSM · description, alimentation et reproduction')}`});
}
