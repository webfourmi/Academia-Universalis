// Planche 02. Les deux schémas sont construits autour de cinq axes espacés de 72°.
const starParts=[
 [0,'Disque central',622,639,603,897,'Les bras rayonnent autour de cette petite région. Pour retrouver le disque, suis deux bras depuis leurs extrémités jusqu’à leur rencontre.','Si tu retournais l’étoile, quelle ouverture trouverais-tu au centre ? Vérifie au repère 4.',1,2],
 [0,'Bras',366,906,135,795,'Cette étoile présente cinq bras. Chez cette espèce, leur nombre peut varier. Compter les bras aide à décrire un individu, sans suffire à nommer son espèce.','Compare avec le poulpe. Que porte la face inférieure de chaque bras chez les deux animaux ?',0,5],
 [0,'Papules',645,218,906,152,'Sur la face opposée à la bouche, cherche les petites saillies éparses. Chez cette étoile rouge, leur disposition irrégulière est un indice plus utile que la couleur seule.','Zoome sur le bras supérieur. Les reliefs forment-ils des rangées régulières ?',5,9],
 [1,'Bouche',627,627,625,872,'La face qui porte la bouche est dite orale. Les cinq gouttières convergent vers cette ouverture centrale.','Imagine une particule récoltée au bout du bras. Suis son trajet jusqu’au centre.',0,6],
 [1,'Gouttière ambulacraire',627,307,365,196,'Ce sillon se prolonge le long de chaque bras. Chez cette espèce, des cils aident à conduire de fines particules alimentaires vers la bouche.','Repère les organes mobiles disposés de part et d’autre du fond du sillon.',5,7],
 [1,'Pied ambulacraire',946,500,1040,259,'Chaque petit pied, ou podium, peut s’allonger et prendre appui sur le fond. Le mouvement coordonné de nombreux pieds déplace l’étoile.','Quelle structure interne aide le pied à s’allonger ? Passe à la vue suivante et cherche le repère 10.',2,9],
 [2,'Canal annulaire',627,711,627,958,'Ce canal entoure la bouche et relie les canaux des bras. Le réseau utilise la pression du liquide pour actionner les pieds.','Combien de grands canaux quittent l’anneau sur ce modèle ?',7,8],
 [2,'Canal radial',627,290,383,182,'Un canal longitudinal parcourt chaque bras. Il est interne, alors que la gouttière est visible en surface sur la face orale.','Compare ce trajet à celui du sillon du repère 5.',4,6],
 [2,'Canal latéral',862,533,930,276,'Cette courte branche relie le canal radial à un ensemble formé par une ampoule et un pied. Ces ramifications se répètent le long du bras.','Suis une branche depuis le canal radial jusqu’au petit renflement à son extrémité.',6,7],
 [2,'Ampoule',801,944,1040,838,'Ce petit réservoir musculaire est interne. En se contractant, il chasse du liquide dans le pied, qui s’allonge. Le pied visible au repère 6 se trouve de l’autre côté de la paroi.','Explique à voix haute comment une contraction interne produit une extension à l’extérieur.',5,2]
];
function starOverlay(layer){
 if(!layer)return '';
 const hydraulic=layer===2;
 const repeat=fn=>Array.from({length:5},(_,i)=>`<g transform="rotate(${i*72})">${fn(i)}</g>`).join('');
 const limbs=repeat(()=>'<path d="M-89 0 Q-72 -531 0 -570 Q72 -531 89 0" fill="url(#armTone)"/>');
 const tracks=repeat(()=>{
  let s=hydraulic?'<path d="M0 -84V-520" stroke="#154858" stroke-width="24"/><path d="M0 -84V-520" stroke="#6fe0cc" stroke-width="12"/>':
  '<path d="M-49 -30 Q-46 -420 0 -535 Q46 -420 49 -30" fill="#9e3824" stroke="#ffca80" stroke-width="8"/><path d="M0 -26V-500" stroke="#ff965f" stroke-width="16"/>';
  for(let i=0;i<(hydraulic?7:13);i++){
   const r=hydraulic?150+i*51:85+i*32;
   const d=hydraulic?44:25;
   for(const side of [-1,1]){
    s+=`<g transform="translate(0 -${r}) scale(${side*(r>410?.72:1)} 1)">`+(hydraulic?
     `<path d="M6 0H44" stroke="#164353" stroke-width="15"/><path d="M6 0H44" stroke="#91ead9" stroke-width="7"/><ellipse cx="${d}" rx="14" ry="19" fill="url(#amp)" stroke="#164353" stroke-width="4"/>`:
     `<path d="M12 9L25 0" stroke="#ffc384" stroke-width="11"/><circle cx="${d}" r="10" stroke="#80321c" stroke-width="3" fill="#ffefb5"/>`)+'</g>';
   }
  }
  return s;
 });
 return `<defs><linearGradient id="armTone"><stop stop-color="#b73722"/><stop offset=".48" stop-color="#ff9960"/><stop offset="1" stop-color="#c54525"/></linearGradient><radialGradient id="amp" cx=".35" cy=".35"><stop stop-color="#ffffed"/><stop offset="1" stop-color="#3fc2b8"/></radialGradient></defs>
 <rect width="1254" height="1254" fill="#fff5df"/><g transform="translate(627 627)" stroke-linecap="round">
 ${limbs}<circle r="126" fill="#eb7242"/>${tracks}
 ${hydraulic?'<circle r="84" fill="none" stroke="#154858" stroke-width="25"/><circle r="84" fill="none" stroke="#6fe0cc" stroke-width="13"/>':''}
 <circle r="33" fill="#69251e" stroke="#ffd99b" stroke-width="9"/></g>`;
}
function showSeaStar(){
 showAnatomy({route:'anatomie-etoile',fiche:'etoile',label:'Fiche de l’étoile',number:'02',title:'L’étoile de mer rouge',scientific:'Echinaster sepositus',
 parts:starParts,layers:['Face aborale','Face orale','Canaux'],image:starSpecimen,overlay:starOverlay,
 alt:i=>['Étoile rouge vue de dessus, cinq bras portant des reliefs irréguliers.','Face orale avec cinq sillons bordés de pieds autour de la bouche.','Anneau central relié aux canaux des cinq bras et à leurs ampoules.'][i],
 caption:i=>['Face aborale · Le côté opposé à la bouche. Observe la disposition des reliefs.','Face orale · Schéma du dessous. Les pieds sont agrandis et leur nombre est réduit.','Système ambulacraire · Projection simplifiée depuis la face orale. Seuls quelques embranchements sont représentés.'][i],
 references:source=>`<p>La vue externe est une illustration générée. Les deux schémas montrent l’organisation générale des étoiles de mer, sans respecter les proportions. Le madréporite et son canal sont omis.</p>
 <ul><li>${source('https://doris.ffessm.fr/Especes/Echinaster-Echinaster-sepositus-Etoile-de-mer-rouge-260','DORIS · FFESSM · reconnaître cette espèce')}</li>
 <li>${source('https://blogs.nwic.edu/briansblog/files/2012/02/EchinodermsandChordatesLabPartI.pdf#page=4','Northwest Indian College · anatomie des étoiles')}</li>
 <li>${source('https://etc.usf.edu/clipart/48500/48541/48541_ambulacral.htm','University of South Florida · réseau ambulacraire')}</li>
 <li>${source('https://ocean.si.edu/ocean-life/invertebrates/sea-stars-urchins-and-relatives','Smithsonian Ocean · fonctionnement des pieds')}</li></ul>`});
}
