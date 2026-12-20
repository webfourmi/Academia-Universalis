// Planche originale. Coordonnées sur un cadre de 480 × 490.
const octoLayers=['Extérieur','Circulation','Nerfs'];
const octoParts=[
 [0,'Manteau',240,54,102,48,'La paroi musculaire enveloppe les viscères et délimite la cavité où se trouvent les branchies. En se contractant, elle chasse l’eau par le siphon.','Observe le grand sac au-dessus des yeux. Où l’eau ressort-elle ?',2,3],
 [0,'Œil',301,210,405,190,'La pupille laisse entrer la lumière. Le traitement des informations visuelles mobilise notamment les lobes optiques, de part et d’autre du cerveau.','Repère la pupille horizontale. Passe ensuite à la vue nerveuse.',4,0],
 [0,'Siphon',269,227,388,275,'Cet entonnoir orientable dirige l’eau expulsée. La poussée entraîne le poulpe dans le sens opposé au jet. Sur le fond, il peut aussi marcher avec ses bras.','Si le jet part vers la droite, dans quel sens agit la poussée ?',0,1],
 [0,'Bras',115,352,49,305,'Le poulpe possède huit bras musculaires. Ils se courbent, se raccourcissent et s’allongent sans squelette rigide. Ils servent à explorer, saisir et se déplacer.','Suis un bras du centre jusqu’à sa pointe. Cherche les rangées de ventouses.',2,4],
 [0,'Ventouses',290,374,365,442,'En s’appliquant sur un support, une ventouse peut abaisser la pression à l’intérieur de sa cavité. Les ventouses participent aussi à l’exploration tactile et chimique.','Compare le diamètre des disques à la base et à la pointe d’un bras.',1,3],
 [1,'Cœurs branchiaux',190,79,80,54,'Chacun des deux cœurs branchiaux propulse le sang pauvre en oxygène vers la branchie du même côté. Ces deux trajets fonctionnent en parallèle.','Pars de chaque petite pompe bleue et suis la branchie correspondante.',6,7],
 [1,'Branchies',296,129,413,136,'Le sang et l’eau restent séparés par une fine surface d’échange. L’oxygène diffuse de l’eau vers le sang, qui rejoint ensuite le cœur systémique.','Les lamelles multiplient la surface disponible pour les échanges.',5,7],
 [1,'Cœur systémique',240,106,240,44,'Il reçoit le sang enrichi en oxygène provenant des deux branchies et le propulse vers les organes. Le sang circule dans des vaisseaux.','Retrace le circuit des organes aux deux cœurs branchiaux, puis des branchies au cœur systémique.',5,6],
 [2,'Cerveau central',240,211,113,139,'Entre les yeux, des masses nerveuses entourent l’œsophage. Elles participent notamment à l’apprentissage et à la coordination des mouvements avec les réseaux des bras.','Compare sa position à celle des yeux sur la vue extérieure.',9,7],
 [2,'Cordons nerveux axiaux',205,364,106,416,'Un cordon nerveux parcourt chaque bras. Des circuits locaux traitent des informations des ventouses et coordonnent des mouvements en échangeant des signaux avec le cerveau.','Pourquoi parler de neuf cerveaux est-il trompeur ? Les circuits des bras restent reliés au cerveau central.',8,6]
];
function octoScore(answers){
 return answers.reduce((sum,[id,choice])=>sum+(id===choice?2:0),0);
}
// Quatre courbes de Bézier de chaque côté, largeur décroissante le long de la normale.
function octoArms(nerves){
 const curves=[
 [223,266,126,287,88,157,33,227,7,265,54,281,61,249],
 [221,277,125,280,164,373,63,352,9,341,29,403,62,383],
 [229,283,186,323,179,423,128,448,91,468,75,422,108,426],
 [236,285,230,340,175,385,211,446,229,479,244,446,224,435]];
 const pt=(a,t)=>[0,1].map(k=>a[k]*(1-t)**3+3*a[k+2]*t*(1-t)**2+3*a[k+4]*t*t*(1-t)+a[k+6]*t**3);
 const pair=xy=>xy.map(x=>x.toFixed(1)).join(',');
 const half=curves.map(a=>{
  const path=Array.from({length:81},(_,k)=>k<50?pt(a,k/50):pt(a.slice(6),(k-50)/30));
  const edge=(k,f)=>{
   const [x,y]=path[k],p=path[Math.max(0,k-1)],q=path[Math.min(80,k+1)],dx=q[0]-p[0],dy=q[1]-p[1];
   const r=(1+20*(1-k/80)**1.5)*f/Math.hypot(dx,dy);
   return pair([x-dy*r,y+dx*r]);
  };
  const border=f=>path.map((_,k)=>edge(k,f));
  const outline=border(1).concat(border(-1).reverse()).join(' ');
  let cups='';
  for(let k=9;k<77;k+=k<45?4:3){
   for(const f of [-.42,.42]){
    const [x,y]=edge(k,f).split(','),r=(.55+5.9*(1-k/80)**1.5).toFixed(1);
    cups+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#oc-cup)"/>';
   }
  }
  return '<polygon points="'+outline+'" fill="url(#oc-arm)" stroke="#78392e" stroke-width="1.5"/>'+cups+
   (nerves?'<polyline points="'+path.map(pair).join(' ')+'" stroke="#ffe76c" stroke-width="3" fill="none"/>':'');
 }).join('');
 return '<g id="oc-side">'+half+'</g><use href="#oc-side" transform="translate(480 0) scale(-1 1)"/>';
}
function octoFigure(layer,ids,selected,testing){
 const mirror=body=>body+'<g transform="translate(480 0) scale(-1 1)">'+body+'</g>';
 const gill=Array.from({length:12},(_,i)=>'<path transform="translate(185 '+(91+i*6)+')" d="M0 0 Q-7 -9 -17 -4 Q-12 1 0 3 Q9 2 14 -6 Q5 -8 0 0" fill="#6ec7bd" stroke="#226567" stroke-width=".9"/>').join('');
 const svg=`<svg viewBox="0 0 480 490" aria-hidden="true">
 <defs>
 <radialGradient id="oc-skin" cx=".35" cy=".29" r=".75"><stop stop-color="#f9bf85"/><stop offset=".6" stop-color="#d8754e"/><stop offset="1" stop-color="#8f382e"/></radialGradient>
 <linearGradient id="oc-arm" x2=".2" y2="1"><stop stop-color="#aa4937"/><stop offset=".55" stop-color="#e78b65"/><stop offset="1" stop-color="#b44e3a"/></linearGradient>
 <radialGradient id="oc-cup"><stop stop-color="#87352a"/><stop offset=".5" stop-color="#b86245"/><stop offset=".62" stop-color="#ffd9aa"/><stop offset="1" stop-color="#e6a478"/></radialGradient>
 <pattern id="oc-spots" width="31" height="27" patternUnits="userSpaceOnUse"><circle cx="7" cy="8" r="3" fill="#832e21"/><circle cx="20" cy="21" r="1.7" fill="#fff3cf"/><circle cx="28" cy="7" r="1" fill="#832e21"/></pattern>
 </defs>
 <g fill="none" stroke="#38746c" opacity=".14"><circle cx="240" cy="248" r="213"/><circle cx="240" cy="248" r="159"/><path d="M10 248H470M240 10V480" stroke-dasharray="3 7"/></g>
 <path fill="url(#oc-skin)" stroke="#863c33" stroke-width="2" d="M190 188C126 111 165 17 235 15C322 9 349 114 289 187Q337 222 287 264L240 301L189 263Q148 215 190 188Z"/>
 <path d="M190 188C126 111 165 17 235 15C322 9 349 114 289 187Q337 222 287 264L240 301L189 263Q148 215 190 188Z" fill="url(#oc-spots)" opacity=".31"/>
 ${octoArms(layer===2)}
 <path d="M184 233Q240 255 296 233Q307 259 351 254Q308 277 342 302Q299 290 300 346Q261 314 240 340Q212 313 180 346Q180 291 138 302Q174 275 129 254Q171 259 184 233" fill="url(#oc-arm)"/>
 ${mirror('<ellipse cx="180" cy="210" rx="18" ry="17" fill="#7e3829"/><ellipse cx="180" cy="210" rx="14" ry="12" fill="#f1bc58"/><ellipse cx="180" cy="210" rx="13" ry="4" fill="#202c31"/><circle cx="176" cy="205" r="2.8" fill="white"/>')}
 <path d="M178 169Q240 195 302 169" fill="none" stroke="#722f24" stroke-width="5"/>
 <path d="M222 181Q224 224 279 241L287 225Q252 210 256 181Z" fill="#f2bc8e" stroke="#914830" stroke-width="2"/><ellipse cx="283" cy="233" rx="5" ry="10" transform="rotate(27 283 233)" fill="#612f29"/>
 <circle cx="240" cy="281" r="14" fill="#aa4736"/><path d="M232 279Q243 266 248 282L241 288Z" fill="#432a26"/>
 ${layer===1?`<path d="M165 166Q134 42 239 34Q341 42 315 166Q240 184 165 166" fill="#fff3df"/>
 ${mirror(`<path d="M225 168Q204 132 190 80L185 156" stroke="#255b99" stroke-width="5" fill="none"/>
 ${gill}<path d="M185 90V155" stroke="#205f77" stroke-width="3"/>
 <ellipse cx="190" cy="79" rx="12" ry="10" fill="#387dc2" stroke="#183d73" stroke-width="2"/>
 <path d="M191 151Q207 84 235 101" stroke="#b33844" stroke-width="4" fill="none"/>
 <ellipse cx="222" cy="98" rx="9" ry="7" fill="#f28d76" stroke="#9e293a"/>`)}
 <path d="M240 108V175" stroke="#ac283b" stroke-width="5"/><path d="M232 163L240 177L248 163" fill="#ac283b"/>
 <ellipse cx="240" cy="107" rx="15" ry="17" fill="#cb3344" stroke="#8c192f" stroke-width="2"/>`:''}
 ${layer===2?`<g stroke="#ffe572" fill="none" stroke-width="3">${mirror('<path d="M240 214L194 210M240 215Q239 260 223 266Q198 271 152 255L137 247M223 266L221 277Q186 284 156 312L143 328M223 266L229 283Q211 302 189 344M223 266L236 285Q233 314 216 341"/>')}</g>
 ${mirror('<ellipse cx="209" cy="210" rx="11" ry="16" fill="#f7be36" stroke="#834919"/>')}
 <ellipse cx="240" cy="211" rx="18" ry="15" fill="#ffe574" stroke="#804019" stroke-width="2"/><ellipse cx="240" cy="211" rx="4" ry="5" fill="#90432c"/>`:''}
 ${ids.map(id=>{const [,,x,y,a,b]=octoParts[id];return `<g stroke="${id===selected?'#053c3f':'#466364'}" stroke-width="2.5"><path d="M${a} ${b}L${x} ${y}" stroke="white" stroke-width="5"/><path d="M${a} ${b}L${x} ${y}"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/></g>`;}).join('')}</svg>`;
 return svg+ids.map(id=>{
  const [,,,,a,b]=octoParts[id];
  return `<button type="button" class="oc-pin" style="left:${a/4.8}%;top:${b/4.9}%" data-pin="${id}" aria-label="Repère ${testing?'à identifier':id+1}" aria-pressed="${selected===id}" ${testing?'disabled':''}>${testing?'?':id+1}</button>`;
 }).join('');
}
function showOctopus(){
 rememberCampusRoute('space',{name:'Atlas naturaliste marin',projectId:'poulpe'});
 const all=octoParts.map((_,i)=>i);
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
  options=marineShuffle([id,...octoParts[id].slice(8)]);
 };
 function draw(){
  const study=mode==='Explorer',training=mode==='Entraînement',done=!study&&answers.length===queue.length&&!review;
  const [layer,name,,,,,meaning,question]=octoParts[current];
  const ids=study?all.filter(i=>octoParts[i][0]===layer):[current];
  const last=answers.at(-1),missed=answers.filter(([i,a])=>i!==a).map(([i])=>i);
  const mark=([id,choice])=>`<strong>${id===choice?'Correct':'À revoir'} · ${octoParts[id][1]}</strong>${id===choice?'':'<p>Ta réponse était « '+octoParts[choice][1]+' ».</p>'}<p>${octoParts[id][6]}</p>`;
  view.innerHTML=`<nav>${button('atlas','‹ Atlas')}${button('fiche','Fiche du poulpe')}</nav>
  <header><small>ANATOMIE COMPARÉE　/　01</small><h2>Le poulpe commun</h2><i>Octopus vulgaris</i></header>
  <div class="oc-row" aria-label="Mode de travail">${['Explorer','Entraînement','Examen'].map(m=>button(m,m,pressed(mode===m))).join('')}</div>
  ${recap?`<div class="oc-row">${button('backResult','‹ Retour au bilan · '+octoScore(answers)+' / '+answers.length*2)}</div>`:''}
  ${done?`<article tabindex="-1" class="oc-result"><h3>${mode} · ${octoScore(answers)} / ${answers.length*2}</h3>
   <p>${answers.length-missed.length} sur ${answers.length} · 2 points par légende correcte. Résultat de cette séance, indépendant de la note du cycle.</p>
   <div class="oc-row">${missed.length?button('retry','Retravailler mes erreurs'):''}${button('again','Nouvelle série')}</div>
   ${answers.map((a,n)=>`<details><summary>${n+1}. ${octoParts[a[0]][1]} · ${a[0]===a[1]?'2':'0'}/2</summary>${mark(a)}${button('see'+a[0],'Situer sur la planche')}</details>`).join('')}</article>`:`
  ${study?`<div class="oc-row oc-layers">${octoLayers.map((l,i)=>button('layer'+i,l,pressed(layer===i))).join('')}</div>`:
  `<p class="oc-progress">${review?answers.length:answers.length+1} / ${queue.length} · Quelle légende correspond au point blanc ?</p>`}
  <div class="oc-layout"><div class="oc-plate">
   <div class="oc-window" tabindex="0" aria-label="Planche en vue ventrale, défilement possible après agrandissement">
   <div class="oc-chart">${octoFigure(layer,ids,current,!study)}</div></div>
   <div class="oc-scale">${button('minus','−','aria-label="Réduire"')}<output>100 %</output>${button('plus','+','aria-label="Agrandir"')}</div>
  </div>
  <article class="oc-info" aria-live="polite">
   ${study?`<small>REPÈRE ${current+1} / 10</small><h3>${name}</h3><p>${meaning}</p><aside>${question}</aside>
   <div class="oc-row">${button('prev','‹ Précédent')}${button('next','Suivant ›')}</div>`:
   review?`${mark(last)}${button('advance',answers.length===queue.length?'Voir le bilan':'Repère suivant ›')}`:
   `<div class="oc-choices">${options.map(i=>button('answer'+i,octoParts[i][1])).join('')}</div>
    <small>${training?'Correction après chaque réponse.':'10 légendes · 2 points chacune. Correction à la fin.'} Changer de mode quitte la série.</small>`}
  </article></div>
  <p class="oc-caption">Vue ventrale schématique · Manteau en haut, bras étalés. Organes agrandis et projetés sur un même plan. ${layer===1?'Bleu et rouge indiquent le sang pauvre et riche en oxygène, par convention.':layer===2?'Les principaux trajets nerveux sont figurés en jaune.':''}</p>`}
  <details><summary>Repères scientifiques et limites</summary><p>Le dessin simplifie la disposition des organes et omet une partie des vaisseaux et des nerfs. Les positions des bras sont illustratives.</p>
  <ul><li>${source('https://link.springer.com/chapter/10.1007/978-3-030-11330-8_3','Anatomie fonctionnelle · fig. 3.9')}</li>
  <li>${source('https://pmc.ncbi.nlm.nih.gov/articles/PMC10792511/','Évolution du système nerveux des céphalopodes')}</li>
  <li>${source('https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives','Smithsonian Ocean · locomotion')}</li></ul></details>`;
  if(!done)scale();
 }
 function scale(){
  const win=view.querySelector('.oc-window'),chart=win.firstElementChild;
  chart.style.width=zoom*100+'%';
  view.querySelector('output').textContent=zoom*100+' %';
  view.querySelector('[data-oc=minus]').disabled=zoom===1;
  view.querySelector('[data-oc=plus]').disabled=zoom===2.5;
  const [,,x,y,a,b]=octoParts[current];
  win.scrollLeft=(x+a)/960*chart.clientWidth-win.clientWidth/2;
  win.scrollTop=(y+b)/980*chart.clientHeight-win.clientHeight/2;
 }
 view.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');
  if(!btn||btn.disabled)return;
  const cmd=btn.dataset.oc||'';
  if(cmd==='atlas')return showMarineAtlas();
  if(cmd==='fiche')return showMarineAtlas('invertebres');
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
  else if(cmd.startsWith('layer'))pick(octoParts.findIndex(x=>x[0]===Number(cmd.slice(5))));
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
