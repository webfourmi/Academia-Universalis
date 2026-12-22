// Schémas comparatifs originaux. Les coordonnées sont celles du cadre 960 × 720.
const strategyViews=[
 ['Ponte','Fenêtres de rencontre','Gamètes du corail','Deux nuages de gamètes','Deux nuages séparés','Les points clairs et orangés représentent les deux types de gamètes. Compare leur répartition.','Où les deux types de points sont-ils les plus proches ?','À gauche','À droite','Ils sont aussi proches des deux côtés','Le recouvrement rend les rencontres possibles. Il ne prouve ni la compatibilité des gamètes ni la fécondation.',[245,343,'Zone commune'],[710,340,'Espace libre']],
 ['Camouflage','La peau de la seiche','Chromatophores','Sacs pigmentaires resserrés','Sacs pigmentaires étalés','Compare la taille des disques et leur nombre sur deux vues de la même zone.','Quelle propriété change entre les vues ?','Le nombre de sacs','La surface de pigment visible','La position des centres','Les mêmes muscles radiaux peuvent étaler le sac. La vue ne renseigne pas sur ce que perçoit un prédateur.',[240,340,'Sac peu étalé'],[720,340,'Sac étalé']],
 ['Lumière','Une silhouette dans le bleu','Contre-illumination','Émission faible','Émission ajustée','Observe le contraste entre le manteau et la lumière du fond dans les deux champs vus du dessous.','Où la silhouette est-elle la moins contrastée ?','À gauche','Dans aucune vue','À droite','La lumière ventrale compense une partie de la lumière masquée. Un changement de direction pourrait révéler la silhouette.',[240,335,'Ombre'],[720,335,'Émission ventrale']],
 ['Attente','Deux proies, deux moments','Choix différé','Avant ouverture','Après ouverture','La barre rouge ferme le compartiment du haut. Le triangle représente la seiche et les disques ses proies. Suis les deux issues.','Quelle option reste accessible dans les deux vues ?','La proie du bas','La proie du haut','Aucune','Le bas reste ouvert. Sans cette possibilité, attendre serait une contrainte. Il faudrait observer le choix réel de la seiche.',[275,245,'Obstacle'],[755,442,'Accès libre']],
 ['Migration','De part et d’autre du nord','Orientation des tortues','Cap de 350°','Cap de 10°','Place le nord en haut. Repère la direction de chaque flèche par rapport au trait vertical.','Quelle direction est au milieu du plus petit arc ?','Le sud','Le nord','L’est','Ces deux directions sont à dix degrés du nord. La moyenne arithmétique naïve donnerait 180°. Le courant peut modifier le trajet.',[214,194,'Ouest du nord'],[746,194,'Est du nord']],
 ['Symbiose','Dans les tissus du corail','Microalgues symbiotiques','Tissu riche en symbiotes','Tissu appauvri','Chaque cellule brune figure une algue. Les deux champs représentent la même surface de tissu.','Que montre directement la comparaison ?','La mort du corail','La température exacte','Une densité plus faible à droite','Les cellules sont moins nombreuses par surface à droite. La cause de la perte et la survie du corail demandent un suivi.',[240,340,'Algue dans le tissu'],[720,340,'Zone sans algue']],
 ['Glace','La frontière entre eau et glace','Cristal et protéines','Interface libre','Sites occupés','Les petits symboles orangés représentent les protéines. Repère leur position sur le cristal.','Où se trouvent les symboles ?','À la surface du cristal','Au centre du cristal','Uniquement loin de la glace','La fixation à la surface peut gêner le déplacement du front de glace. Une image ne donne pas une vitesse de fonte.',[380,340,'Bord libre'],[860,340,'Protéine fixée']],
 ['Sons','Lire un sifflement','Contour de fréquence','Contour montant puis descendant','Contour descendant puis montant','Le temps avance vers la droite. Plus le tracé est haut, plus le son est aigu. Compare les milieux des courbes.','Quel contour est le plus aigu à mi-parcours ?','Le deuxième','Le premier','Ils sont identiques','Le premier atteint son maximum quand le second atteint son minimum. La hauteur du tracé ne donne ni l’intensité ni le nom du dauphin.',[240,210,'Sommet'],[720,470,'Creux']]
];
function strategyArt(k,t){
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const line=(d,c='#bceceb',w=6,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${f}"/>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const amber='#ffbc63',light='#bceceb',dark='#10334c';
 const cell=(x,y,r)=>dot(x,y,r,'#cf753f')+dot(x-r*.2,y-r*.2,r*.66,amber)+dot(x+4,y,4,'#894028');
 switch(k){
 case 0:return repeat(16,i=>{
  const x=45*Math.sin(i*2.4)*Math.sqrt(i/9),y=32*(i%7-3);
  return cell(x-18-75*t,y,12)+dot(20-x+75*t,y+13,6,light)+line(`M${20-x+75*t} ${y+13}q12 9 23 0`,light,2);
 });
 case 1:return repeat(9,i=>{
  const x=104*(i%3-1),y=104*(Math.floor(i/3)-1),r=13+t*28;
  return repeat(12,j=>line(`M${x} ${y}l${49*Math.sin(j*Math.PI/6)} ${49*Math.cos(j*Math.PI/6)}`,'#80a99d',3))+dot(x,y,r,'#ea8452')+dot(x,y,r*.76,'#963e2f');
 });
 case 2:return dot(0,0,180,'#64bace')+`<g opacity="${1-.85*t}">`+line('M-54 44 Q-80 -42 0 -151 Q80 -42 54 44 Q0 90 -54 44',dark,2,dark)+repeat(6,i=>line(`M${i*16-40} 35 q-10 45 ${i*12-35} 89`,dark,10))+'</g>'+repeat(12,i=>dot(i%2?20:-20,Math.floor(i/2)*19-72,6,t>.5?'#90d4dc':'#357995'));
 case 3:return line('M35 -155H156V-35H35 M35 35H156V155H35')+line('M-148 -32L-72 0L-148 32Z',light,4,light)+dot(95,-95,29,amber)+dot(95,95,21,amber)+(t<.5?line('M35 -155V-35','#ff6753',12):'');
 case 4:return dot(0,0,166,'#36687c')+line('M0 158V-158M-158 0H158',light,3)+`<g transform="rotate(${20*t-10})">`+line('M0 0V-142M-16 -119L0 -148L16 -119',amber,9)+'</g>'+dot(0,0,13,light);
 case 5:return repeat(25,i=>{
  const x=63*(i%5-2),y=63*(Math.floor(i/5)-2);
  return dot(x,y,30,'#528a93')+dot(x,y,26,'#a8d7ce')+(i*7%25<25-18*t?cell(x,y,18):'');
 });
 case 6:return line('M140 0L70 121H-70L-140 0L-70 -121H70Z',light,6,'#4989a7')+repeat(Math.round(t*6),j=>`<g transform="rotate(${60*j})">`+dot(140,0,15,amber)+dot(149,9,10,'#ed8043')+'</g>');
 case 7:return repeat(5,j=>line('M-158 '+(j*65-130)+'h316','#426476',2))+line('M-160 -150V150H160')+line(`M-150 0 Q0 ${520*t-260} 150 0`,amber,10);
 }
}
function strategyImage(k,mode,art=strategyArt){
 const pair=mode==='pair',width=pair?960:480;
 const view=(x,t)=>`<g transform="translate(${x} 340)">${art(k,t)}</g>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="720" viewBox="0 0 ${width} 720"><defs><linearGradient id="o" x2="0" y2="1"><stop stop-color="#155369"/><stop offset="1" stop-color="#061c33"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#o)"/>${pair?view(240,0)+view(720,1)+'<path d="M480 65V615" stroke="#688691" stroke-width="2"/>':view(240,mode)}</svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const strategyPlates={};
strategyViews.forEach(([habitat,title,name,left,right,task,question,a,b,c,why,p,q],k)=>{
 const lesson=marineCycleThreeIds[k],step=[2,0,2,1,3,3,1,0][k],source=strategyReferences[k][2];
 const images=[0,1,'pair'].map(t=>strategyImage(k,t));
 strategyPlates[lesson]={title,step,images,place:habitat,caps:[left,right,left+' et '+right]};
 scopeSlides.push({lesson,step,habitat,title,name,diagram:images[2],alt:left+' à gauche. '+right+' à droite.',task,question,
  options:[a,b,c],answer:k%3,why,limit:strategyLessons[k].sections[5][1],ref:[source[1],source[3]],
  points:[p,q].map(([x,y,label])=>[x/960,y/720,label])});
});
function showStrategyPlate(id,fourth=false){
 const ids=fourth?marineCycleFourIds:marineCycleThreeIds,art=fourth?oceanArt:strategyArt,start=fourth?25:17;
 const k=ids.indexOf(id),x=(fourth?oceanPlates:strategyPlates)[id],l=(fourth?oceanLessons:strategyLessons)[k],s=scopeSlides.find(row=>row.lesson===id);
 const [factor,unit,m,n,u,v2]=(fourth?oceanConfig:strategyConfig).measures[k];
 const prompts=fourth?oceanViews.map(row=>row.at(-1)):['Décaler les deux nuages','Élargir les disques','Augmenter la compensation','Ouvrir la deuxième issue','Tourner de 350° à 10° par le nord','Réduire le nombre de symbiotes','Ajouter des sites occupés','Inverser le contour'];
 v.innerHTML=`<section class="sea-mission"><button data-campus-click="showSpace|Atlas naturaliste marin">‹ Atlas naturaliste</button>
 <p>Cycle ${fourth?'IV':'III'} · Cours ${start+k} · ${s.name}</p><h2 tabindex="-1">${x.title}</h2>
 <p>${s.task} Compare les deux extrêmes avec le curseur.</p>
 <div class="card"><img data-model alt="" class="strategy-view">
 <label>${prompts[k]}<input type="range" min="0" max="${(fourth?[0,2].includes(k):k===3)?1:20}" value="0" data-change></label>
 <output aria-live="polite"></output><div class="sea-controls"><button data-low>A</button><button data-high>B</button><button data-pair>A et B</button></div>
 <small>Modèle explicatif hors échelle. Les positions intermédiaires illustrent une hypothèse. Elles ne constituent pas une mesure.</small></div>
 <details><summary>Pourquoi cette différence ?</summary><p>${l.sections[x.step][1]}</p><p>${s.why}</p></details>
 <details><summary>Lire les résultats</summary>${marineFigure(id,2)}<p>${marineMethods[id].title} · ${m} / ${n} et ${u} / ${v2}, résultats exprimés en ${unit}${factor===100?' après multiplication par 100':''}. Données simulées.</p></details>
 <button data-observe>Tester mon observation</button><button data-strategy-trip>Mission scientifique</button>
 <button data-campus-click="spaceLesson|biologie-marine|${id}|marine-step-${x.step}">Revenir au cours ${start+k}</button>
 <button data-campus-click="marineAtlas|${fourth?'avenir-':'strategie-'}${ids[(k+1)%8]}">Planche suivante</button></section>`;
 const q=sel=>v.querySelector('.sea-mission '+sel),slider=q('[data-change]');
 const draw=t=>{
  const img=q('[data-model]'),label=t==='pair'?'A et B · '+x.caps[2]:t===0?'A · '+x.caps[0]:t===1?'B · '+x.caps[1]:'Entre A et B · '+Math.round(t*100)+' % du curseur';
  img.src=t==='pair'?x.images[2]:strategyImage(k,t,art);img.alt=label;q('output').textContent=label;
 };
 slider.oninput=()=>draw(slider.value/slider.max);
 q('[data-low]').onclick=()=>{slider.value=0;draw(0)};
 q('[data-high]').onclick=()=>{slider.value=slider.max;draw(1)};
 q('[data-pair]').onclick=()=>draw('pair');
 q('[data-observe]').onclick=()=>{scopeSession.index=scopeSlides.indexOf(s);showSpace('Microscope virtuel')};
 q('[data-strategy-trip]').onclick=()=>showSpace('Plongée virtuelle',id);
 draw('pair');q('h2').focus();
}
