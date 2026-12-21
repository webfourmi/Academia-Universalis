// Planche originale. Coordonnées sur un cadre de 1 254 × 1 254.
const octoLayers=['Extérieur','Circulation','Nerfs'];
const octoParts=[
 [0,'Manteau',616,184,275,111,'La paroi musculaire enveloppe les viscères et délimite la cavité où se trouvent les branchies. En se contractant, elle chasse l’eau par le siphon.','Observe le grand sac au-dessus des yeux. Où l’eau ressort-elle ?',2,3],
 [0,'Œil',735,426,982,323,'La pupille laisse entrer la lumière. Le traitement des informations visuelles mobilise notamment les lobes optiques, de part et d’autre du cerveau.','Repère la pupille horizontale. Passe ensuite à la vue nerveuse.',4,0],
 [0,'Siphon',761,483,973,610,'Cet entonnoir orientable dirige l’eau expulsée. La poussée entraîne le poulpe dans le sens opposé au jet. Sur le fond, il peut aussi marcher avec ses bras.','Si le jet part vers la droite, dans quel sens agit la poussée ?',0,1],
 [0,'Bras',315,664,96,603,'Le poulpe possède huit bras musculaires. Ils se courbent, se raccourcissent et s’allongent sans squelette rigide. Ils servent à explorer, saisir et se déplacer.','Suis un bras du centre jusqu’à sa pointe. Cherche les rangées de ventouses.',2,4],
 [0,'Ventouses',774,819,927,1064,'En s’appliquant sur un support, une ventouse peut abaisser la pression à l’intérieur de sa cavité. Les ventouses participent aussi à l’exploration tactile et chimique.','Compare le diamètre des disques à la base et à la pointe d’un bras.',1,3],
 [1,'Cœurs branchiaux',543,147,264,111,'Chacun des deux cœurs branchiaux propulse le sang pauvre en oxygène vers la branchie du même côté. Ces deux trajets fonctionnent en parallèle.','Pars de chaque petite pompe bleue et suis la branchie correspondante.',6,7],
 [1,'Branchies',712,250,981,281,'Le sang et l’eau restent séparés par une fine surface d’échange. L’oxygène diffuse de l’eau vers le sang, qui rejoint ensuite le cœur systémique.','Les lamelles multiplient la surface disponible pour les échanges.',5,7],
 [1,'Cœur systémique',627,203,932,80,'Il reçoit le sang enrichi en oxygène provenant des deux branchies et le propulse vers les organes. Le sang circule dans des vaisseaux.','Retrace le circuit des organes aux deux cœurs branchiaux, puis des branchies au cœur systémique.',5,6],
 [2,'Cerveau central',615,396,305,270,'Entre les yeux, des masses nerveuses entourent l’œsophage. Elles participent notamment à l’apprentissage et à la coordination des mouvements avec les réseaux des bras.','Compare sa position à celle des yeux sur la vue extérieure.',9,7],
 [2,'Cordons nerveux axiaux',470,1016,245,1147,'Un cordon nerveux parcourt chaque bras. Des circuits locaux traitent des informations des ventouses et coordonnent des mouvements en échangeant des signaux avec le cerveau.','Pourquoi parler de neuf cerveaux est-il trompeur ? Les circuits des bras restent reliés au cerveau central.',8,6]
];
function octoScore(answers){
 return answers.reduce((sum,[id,choice])=>sum+(id===choice?2:0),0);
}
// Les coupes sont des projections pédagogiques. L’image et les chemins partagent le même cadre.
function octoCirculation(){
 const pair=half=>half+'<g transform="translate(1254 0) scale(-1 1)">'+half+'</g>';
 const lamellae=Array.from({length:15},(_,i)=>{
  const w=(13+23*Math.sin((i+2)*Math.PI/18)).toFixed(1);
  return `<g transform="translate(0 ${i*10}) scale(${w/36} 1)">
   <path d="M0 5Q-16 7 -36 -11Q-27 -20 0 -4Q28 -20 36 -11Q16 7 0 5" fill="url(#oc-fold)" stroke="#823e40" stroke-width="1.6"/>
   <path d="M-32 -11Q0 9 32 -11" fill="none" stroke="#ffdfbd" stroke-width="1.7"/></g>`;
 }).join('');
 return `<defs>
 <radialGradient id="oc-wall"><stop stop-color="#ffe4c5"/><stop offset=".76" stop-color="#eeb191"/><stop offset=".96" stop-color="#a35945"/><stop offset="1" stop-color="#683627"/></radialGradient>
 <radialGradient id="oc-blue" cx=".35" cy=".29" r=".78"><stop stop-color="#b9e8ef"/><stop offset=".5" stop-color="#337598"/><stop offset="1" stop-color="#132f51"/></radialGradient>
 <radialGradient id="oc-red" cx=".35" cy=".29" r=".8"><stop stop-color="#ffbc9b"/><stop offset=".5" stop-color="#bd4146"/><stop offset="1" stop-color="#6c192e"/></radialGradient>
 <linearGradient id="oc-fold"><stop stop-color="#e5a181"/><stop offset=".46" stop-color="#a1424b"/><stop offset=".65" stop-color="#cc6960"/><stop offset="1" stop-color="#f8be96"/></linearGradient>
 </defs>
 <path d="M627 44C495 60 425 245 494 365Q628 331 760 365C825 245 759 60 627 44Z" fill="url(#oc-wall)" stroke="#fdd3ac" stroke-width="9"/>
 ${pair(`<path d="M500 351Q465 209 554 110Q488 208 509 325" fill="#ffdbbb" opacity=".8"/>
 <path d="M603 344C557 277 611 178 553 158" fill="none" stroke="#244269" stroke-width="14"/>
 <path d="M601 344C555 277 609 178 551 158" fill="none" stroke="#648fb0" stroke-width="5"/>
 <path d="M574 263L581 245L590 261" fill="#e1f6ff"/>
 <g transform="translate(546 183) rotate(7)">${lamellae}
 <path d="M0 -16V141" stroke="#194762" stroke-width="8"/><path d="M6 140V18Q9 -5 43 -2" stroke="#a02a3b" fill="none" stroke-width="7"/></g>
 <path d="M520 144Q521 121 546 126C576 128 574 167 551 172Q520 176 520 144" fill="url(#oc-blue)" stroke="#26385b" stroke-width="3"/>
 <path d="M561 191C580 181 575 154 601 165" fill="none" stroke="#a12c3c" stroke-width="9"/>
 <path d="M579 171Q589 151 613 167L622 190Q591 200 579 171" fill="url(#oc-red)" stroke="#882b32" stroke-width="2"/>`)}
 <path d="M627 202V342M626 185Q641 138 624 100" fill="none" stroke="#aa233b" stroke-width="14"/>
 <path d="M624 211V340" stroke="#ec8371" stroke-width="4"/><path d="M617 288L627 307L637 288" fill="#ffe5ba"/>
 <path d="M597 187C603 158 646 158 657 185C666 214 638 241 627 239Q593 223 597 187" stroke="#7b2131" stroke-width="3" fill="url(#oc-red)"/>
 <path d="M607 197Q604 185 620 177" fill="none" stroke="#ffc2a3" stroke-width="4" stroke-linecap="round"/>
 `;
}
function octoNerves(){
 // Un tracé par bras, de la couronne péribuccale vers la pointe.
 const paths=[
 'M590 596C454 598 422 574 349 540S220 534 151 539C72 544 36 509 43 448Q46 422 62 411',
 'M566 631C497 661 435 702 354 681S217 675 156 770S36 872 31 836',
 'M586 674C490 821 506 799 391 843S271 896 207 996C154 1085 93 1082 84 1049',
 'M614 695C606 883 462 886 466 1059C467 1152 497 1229 399 1208',
 'M640 695C669 861 756 913 746 1043C737 1127 709 1206 781 1207Q813 1207 820 1187',
 'M668 674C775 833 790 813 892 865S1010 1048 1075 1051Q1110 1056 1123 1034',
 'M688 631C816 690 810 704 909 691S1031 756 1097 823S1241 829 1218 792',
 'M664 596C820 598 857 543 946 526S1110 571 1171 511C1202 466 1206 419 1174 395'
 ];
 const tracks=paths.map(d=>`<path d="${d}"/>`).join('');
 return `<defs>
 <radialGradient id="oc-ganglion" cx=".37" cy=".26" r=".8"><stop stop-color="#fff5c3"/><stop offset=".55" stop-color="#f9c354"/><stop offset="1" stop-color="#b06420"/></radialGradient>
 </defs>
 <g fill="none" stroke-linecap="round">
 <g stroke-width="13" stroke="#683c23"><g id="oc-cords">${tracks}
 <path d="M610 443Q573 519 585 603M645 443Q684 519 670 603M518 428Q626 403 730 428"/>
 <ellipse cx="627" cy="641" rx="63" ry="56"/></g></g>
 <use href="#oc-cords" stroke="#ffe376" stroke-width="7"/></g>
 <g fill="url(#oc-ganglion)" stroke="#754622" stroke-width="4">
 <ellipse cx="561" cy="422" rx="28" ry="34"/><ellipse cx="693" cy="422" rx="28" ry="34"/>
 <path fill-rule="evenodd" d="M584 422C567 383 606 366 627 382C655 362 684 391 669 422C691 454 647 474 627 460C592 477 565 443 584 422ZM613 421a14 11 0 1 0 28 0a14 11 0 1 0 -28 0"/>
 <path d="M598 400Q608 387 619 397M635 397Q649 387 659 400M600 443Q624 455 653 442M544 410Q548 398 558 398M680 409Q684 398 694 397" stroke="#fff1ba" fill="none"/>
 </g>`;
}
function octoOverlay(layer){return layer===1?octoCirculation():layer===2?octoNerves():'';}
function octoFigure(layer,ids,selected,testing,parts=octoParts,overlay=octoOverlay){

 const svg=`<svg viewBox="0 0 1254 1254" aria-hidden="true">
 ${overlay(layer)}
 ${ids.map(id=>{
  const [,,x,y,a,b]=parts[id];
  return `<g stroke="${id===selected?'#073a40':'#39585a'}" stroke-width="6">
  <path d="M${a} ${b}L${x} ${y}" stroke="#fffef5" stroke-width="12"/>
  <path d="M${a} ${b}L${x} ${y}"/><circle cx="${x}" cy="${y}" r="12" fill="white"/></g>`;
 }).join('')}</svg>`;
 return svg+ids.map(id=>{
  const [,,,,a,b]=parts[id];
  return `<button type="button" class="oc-pin" style="left:${a/12.54}%;top:${b/12.54}%" data-pin="${id}" aria-label="Repère ${testing?'à identifier':id+1}" aria-pressed="${selected===id}" ${testing?'disabled':''}>${testing?'?':id+1}</button>`;
 }).join('');
}
function showOctopus(){
 showAnatomy({route:'poulpe',fiche:'invertebres',label:'Fiche du poulpe',number:'01',title:'Le poulpe commun',scientific:'Octopus vulgaris',
 parts:octoParts,layers:octoLayers,image:octoSpecimen,overlay:octoOverlay,
 alt:layer=>'Poulpe commun vu du côté des ventouses, manteau en haut et huit bras étalés.',
 caption:layer=>`Vue ventrale schématique · Manteau en haut, bras étalés. Organes agrandis et projetés sur un même plan. ${layer===1?'Bleu et rouge indiquent le sang pauvre et riche en oxygène, par convention.':layer===2?'Les principaux trajets nerveux sont figurés en jaune.':''}`,
 references:source=>`<p>Illustration naturaliste générée, complétée par des tracés anatomiques schématiques. Le dessin simplifie la disposition des organes et omet une partie des vaisseaux et des nerfs. Les positions des bras sont illustratives.</p>
  <ul><li>${source('https://link.springer.com/chapter/10.1007/978-3-030-11330-8_3','Anatomie fonctionnelle · fig. 3.9')}</li>
  <li>${source('https://pmc.ncbi.nlm.nih.gov/articles/PMC10792511/','Évolution du système nerveux des céphalopodes')}</li>
  <li>${source('https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives','Smithsonian Ocean · locomotion')}</li></ul>`});
}
function showAnatomy({route,fiche,lesson,label,number,title,scientific,parts,layers,image,overlay,alt,caption,references}){
 rememberCampusRoute('space',{name:'Atlas naturaliste marin',projectId:route});
 const all=parts.map((_,i)=>i);
 let mode='Explorer',current=0,zoom=1,queue=[],answers=[],review=false,options=[];
 // La copie terminée reste disponible pendant la consultation de ses repères.
 let recap=null;
 const button=(cmd,label,extra='')=>`<button type="button" data-oc="${cmd}" ${extra}>${label}</button>`;
 const pressed=yes=>'aria-pressed="'+yes+'"';
 const source=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
 const view=document.createElement('section');
 view.className='oc-lab';
 v.replaceChildren(view);
 const pick=id=>{
  current=id;review=false;
  if(mode!=='Explorer')zoom=1;
  options=marineShuffle([id,...parts[id].slice(8)]);
 };
 function draw(){
  const study=mode==='Explorer',training=mode==='Entraînement',done=!study&&answers.length===queue.length&&!review;
  const [layer,name,,,,,meaning,question]=parts[current];
  const ids=study?all.filter(i=>parts[i][0]===layer):[current];
  const last=answers.at(-1),missed=answers.filter(([i,a])=>i!==a).map(([i])=>i);
  const mark=([id,choice])=>`<strong>${id===choice?'Correct':'À revoir'} · ${parts[id][1]}</strong>${id===choice?'':'<p>Ta réponse était « '+parts[choice][1]+' ».</p>'}<p>${parts[id][6]}</p>`;
  view.innerHTML=`<nav>${button('atlas','‹ Atlas')}${fiche?button('fiche',label):''}${lesson?button('lesson','Revoir le cours '+number):''}</nav>
  <header><small>ANATOMIE COMPARÉE　/　${number}</small><h2>${title}</h2><i>${scientific}</i></header>
  <div class="oc-row" aria-label="Mode de travail">${['Explorer','Entraînement','Examen'].map(m=>button(m,m,pressed(mode===m))).join('')}</div>
  ${recap?`<div class="oc-row">${button('backResult','‹ Retour au bilan · '+octoScore(answers)+' / '+answers.length*2)}</div>`:''}
  ${done?`<article tabindex="-1" class="oc-result"><h3>${mode} · ${octoScore(answers)} / ${answers.length*2}</h3>
   <p>${answers.length-missed.length} sur ${answers.length} · 2 points par légende correcte. Résultat de cette séance, indépendant de la note du cycle.</p>
   <div class="oc-row">${missed.length?button('retry','Retravailler mes erreurs'):''}${button('again','Nouvelle série')}</div>
   ${answers.map((a,n)=>`<details><summary>${n+1}. ${parts[a[0]][1]} · ${a[0]===a[1]?'2':'0'}/2</summary>${mark(a)}${button('see'+a[0],'Situer sur la planche')}</details>`).join('')}</article>`:`
  ${study?`<div class="oc-row oc-layers">${layers.map((l,i)=>button('layer'+i,l,pressed(layer===i))).join('')}</div>`:
  `<p class="oc-progress">${review?answers.length:answers.length+1} / ${queue.length} · Quelle légende correspond au point blanc ?</p>`}
  <div class="oc-layout"><div class="oc-plate">
   <div class="oc-window" tabindex="0" aria-label="Planche anatomique, défilement possible après agrandissement">
   <div class="oc-chart"><img src="${Array.isArray(image)?image[layer]:image}" width="1254" height="1254" alt="${study?alt(layer):'Planche à légender'}">${octoFigure(layer,ids,current,!study,parts,overlay)}</div></div>
   <div class="oc-scale">${button('minus','−','aria-label="Réduire"')}<output>100 %</output>${button('plus','+','aria-label="Agrandir"')}</div>
  </div>
  <article class="oc-info" aria-live="polite">
   ${study?`<small>REPÈRE ${current+1} / 10</small><h3>${name}</h3><p>${meaning}</p><aside>${question}</aside>
   <div class="oc-row">${button('prev','‹ Précédent')}${button('next','Suivant ›')}</div>`:
   review?`${mark(last)}${button('advance',answers.length===queue.length?'Voir le bilan':'Repère suivant ›')}`:
   `<div class="oc-choices">${options.map(i=>button('answer'+i,parts[i][1])).join('')}</div>
    <small>${training?'Correction après chaque réponse.':'10 légendes · 2 points chacune. Correction à la fin.'} Changer de mode quitte la série.</small>`}
  </article></div>
  <p class="oc-caption">${study||review?caption(layer):'Observe le point blanc avant de choisir ta réponse.'}</p>`}
  <details><summary>Repères scientifiques et limites</summary>${references(source)}</details>`;
  if(!done)scale();
 }
 function scale(){
  const win=view.querySelector('.oc-window'),chart=win.firstElementChild;
  chart.style.width=zoom*100+'%';
  view.querySelector('output').textContent=zoom*100+' %';
  view.querySelector('[data-oc=minus]').disabled=zoom===1;
  view.querySelector('[data-oc=plus]').disabled=zoom===2.5;
  const [,,x,y,a,b]=parts[current];
  win.scrollLeft=(x+a)/2508*chart.clientWidth-win.clientWidth/2;
  win.scrollTop=(y+b)/2508*chart.clientHeight-win.clientHeight/2;
 }
 view.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');
  if(!btn||btn.disabled)return;
  const cmd=btn.dataset.oc||'';
  if(cmd==='atlas')return showMarineAtlas();
  if(cmd==='lesson'&&lesson)return spaceLesson('biologie-marine',lesson.id,'marine-step-'+lesson.step);
  if(cmd==='fiche')return showMarineAtlas(fiche);
  if(cmd==='plus'||cmd==='minus'){zoom+=cmd==='plus' ? .5 : -.5;return scale();}
  if(cmd===mode)return;
  if(recap&&(cmd==='backResult'||cmd===recap.mode)){
   mode=recap.mode;
   const id=recap.id;
   recap=null;
   draw();
   const origin=view.querySelector('[data-oc="see'+id+'"]');
   origin.closest('details').open=true;
   origin.focus({preventScroll:true});
   origin.scrollIntoView({block:'center'});
   return;
  }
  if(btn.dataset.pin!==undefined)current=Number(btn.dataset.pin);
  else if(cmd.startsWith('layer'))pick(parts.findIndex(x=>x[0]===Number(cmd.slice(5))));
  else if(cmd==='prev'||cmd==='next')pick((current+(cmd==='prev'?9:1))%10);
  else if(cmd.startsWith('answer')||cmd==='advance'){
   if(!review)answers.push([current,Number(cmd.slice(6))]);
   review=mode==='Entraînement'&&!review;
   if(!review&&answers.length<queue.length)pick(queue[answers.length]);
  }else if(cmd.startsWith('see')||cmd==='Explorer'){
   if(answers.length&&answers.length===queue.length&&!review){
    recap={mode,id:cmd==='Explorer'?answers[0][0]:Number(cmd.slice(3))};
   }
   mode='Explorer';zoom=1;pick(recap?.id??0);
  }else{
   recap=null;
   queue=marineShuffle(cmd==='retry'?answers.filter(([id,a])=>id!==a).map(([id])=>id):all);
   mode=cmd==='retry'?'Entraînement':cmd==='again'?mode:cmd;
   answers=[];pick(queue[0]);
  }
  draw();
  const focus=view.querySelector('.oc-result')||view.querySelector('.oc-choices button,[data-oc=advance]')||view.querySelector('[data-pin="'+current+'"]');
  focus?.focus({preventScroll:true});
  if(cmd.startsWith('see')||cmd==='again'||cmd==='retry'||cmd==='Explorer'||focus?.matches('.oc-result')){
   view.scrollIntoView({block:'start'});
  }
 });
 draw();
}
