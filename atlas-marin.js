// Les noms proviennent des notices. Les questions portent sur les formes visibles.
const marineAtlas = {
 'ocean-monde-vivant':{
  name:'Ver tubicole géant',scientific:'Riftia pachyptila',group:'Invertébrés',place:'Sources hydrothermales · Galápagos',
  alt:'Des panaches rouges dépassent de longs tubes blancs dressés en bouquets sur la roche.',
  features:['Suis un tube blanc de la base au sommet.','Repère le panache rouge qui dépasse de son ouverture.'],
  limit:'Plusieurs vers des sources hydrothermales portent des panaches rouges. Le lieu et la notice de la NOAA précisent ici l’identification.',
  choices:['Des vers tubicoles','Des anémones de mer','Des éponges en tubes'],prompt:'Quels animaux portent les panaches rouges au bout des tubes blancs ?',
  why:'Le panache sort du tube qui protège le corps du ver. Les petits bouquets de tentacules clairs visibles plus bas appartiennent à d’autres animaux.',
  ref:['NOAA Ocean Exploration','https://origin.oceanexplorer.noaa.gov/wp-content/uploads/2025/04/vent-food-web.pdf#page=10']
 },
 'cellule-marine':{
  name:'Diatomée centrique',scientific:'Coscinodiscus radiatus',group:'Microscopie',place:'Phytoplancton · Vue au microscope',
  alt:'Un disque à bord net est couvert de petits motifs disposés suivant des rayons.',
  features:['Repère le contour circulaire de la valve.','Du centre vers le bord, suis les rangées de ponctuations dans la silice.'],
  limit:'La forme ronde seule ne distingue pas les espèces. Il faut notamment examiner l’ornementation de la valve avec une échelle adaptée.',
  choices:['Une diatomée centrique','Une larve de crustacé','Un filament d’algue'],prompt:'Quelle identification correspond au disque central ?',
  why:'Une valve circulaire et des motifs rayonnants orientent vers une diatomée centrique. Aucune patte articulée ni succession de cellules en fil ne se dessine.',
  ref:['Diatoms of North America','https://diatoms.org/genera/coscinodiscus/guide']
 },
 'origine-evolution':{
  name:'Dickinsonia',scientific:'Dickinsonia costata',group:'Fossiles',place:'Édiacarien · Spécimen de musée',
  alt:'Dans la roche, une empreinte ovale à axe médian présente de nombreux reliefs allongés répétés.',
  features:['Suis la ligne médiane du fossile.','Observe les unités répétées qui s’étendent vers le bord ovale.'],
  limit:'L’empreinte montre une organisation du corps. Les marqueurs chimiques qui renseignent sur sa parenté ont été étudiés sur d’autres spécimens.',
  choices:['Une empreinte de Dickinsonia','Une coquille spiralée d’ammonite','Un oursin à symétrie pentaradiée'],prompt:'Quel fossile présente cette organisation ?',
  why:'Les reliefs se répètent de part et d’autre d’un axe. On ne voit ni enroulement en spirale ni organisation en cinq secteurs.',
  ref:['Bobrovskiy et coll. · Science','https://researchportalplus.anu.edu.au/en/publications/ancient-steroids-establish-the-ediacaran-fossil-dickinsonia-as-on/']
 },
 'plancton':{
  name:'Copépode',scientific:'Corycaeus sp.',group:'Microscopie',place:'Zooplancton · Vue au microscope',
  alt:'Deux lentilles arrondies surmontent un corps translucide muni de petits appendices latéraux.',
  features:['Repère les deux lentilles frontales, tout en haut du cliché.','Cherche les appendices garnis de soies qui dépassent sur les côtés.'],
  limit:'La mention « sp. » indique que la source précise le genre, sans donner de nom d’espèce. Tous les copépodes ne présentent pas de telles lentilles.',
  choices:['Un copépode','Une diatomée centrique','Un œuf de poisson sans embryon visible'],prompt:'Quel organisme porte ces deux grandes lentilles ?',
  why:'Les appendices latéraux et les deux lentilles caractéristiques de ce spécimen orientent vers un petit crustacé. Le contour translucide seul serait un mauvais indice.',
  ref:['Otto Larink · Plankton Net','https://commons.wikimedia.org/wiki/File:Corycaeus_sp..png']
 },
 'algues-plantes':{
  name:'Posidonie',scientific:'Posidonia oceanica',group:'Plantes',place:'Herbier méditerranéen · La Ciotat',
  alt:'De nombreuses feuilles vertes, longues et étroites, émergent en faisceaux serrés du fond marin.',
  features:['Suis une feuille en ruban, aux bords presque parallèles.','Regarde comment les feuilles sont regroupées en faisceaux.'],
  limit:'Les feuilles orientent vers un herbier. Les rhizomes, les racines et les fleurs ne sont pas visibles ici. D’autres plantes marines ont des feuilles rubanées.',
  choices:['Un herbier de posidonies','Un tapis d’algues en grappes','Une colonie de coraux ramifiés'],prompt:'Quel habitat méditerranéen reconnais-tu à ses longs rubans verts ?',
  why:'Les rubans souples et groupés forment un herbier. La notice de La Ciotat identifie la posidonie, une plante à fleurs marine.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Posidonia-oceanica-Posidonie-265']
 },
 'invertebres':{
  name:'Poulpe commun',scientific:'Octopus vulgaris',group:'Invertébrés',place:'Fond rocheux · Méditerranée',
  alt:'Un animal au corps souple étale ses bras sur la roche. Des ventouses sont visibles sous les bras recourbés.',
  features:['Localise l’œil au-dessus de la base des bras.','Observe la face inférieure des bras recourbés et ses rangées de ventouses.'],
  limit:'Le poulpe commun a huit bras, dont certains peuvent être cachés sur le cliché. La couleur varie et ne permet pas à elle seule de reconnaître l’espèce.',
  choices:['Un poulpe','Une étoile de mer','Une anémone'],prompt:'Quel animal se confond ici avec la roche ?',
  why:'Des bras flexibles portant des ventouses rejoignent une tête avec un œil bien développé. Une simple silhouette en étoile serait trompeuse.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Octopus-vulgaris-Poulpe-commun-847']
 },
 'poissons-vertebres':{
  name:'Hippocampe moucheté',scientific:'Hippocampus guttulatus',group:'Vertébrés',place:'Aquarium de Monterey · Hippocampe à long museau',
  alt:'Un poisson jaune moucheté, au museau en tube, présente un cou coudé et une longue queue effilée.',
  features:['Suis le profil du museau jusqu’à la courbure du cou.','Observe la queue effilée qui prolonge le tronc sans grande nageoire terminale.'],
  limit:'La couleur et les taches varient. Pour le distinguer d’un hippocampe à museau court, il faut notamment comparer les proportions du museau sur un bon profil.',
  choices:['Un hippocampe','Un poisson-globe','Une murène'],prompt:'Quel poisson présente cette tête coudée et cette queue effilée ?',
  why:'Le museau tubulaire et la tête inclinée par rapport au tronc sont de bons indices. Le jaune n’est pas un critère fiable.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Hippocampus-guttulatus-Hippocampe-mouchete-302']
 },
 'reseaux-trophiques':{
  name:'Loutre de mer',scientific:'Enhydra lutris',group:'Vertébrés',place:'Pacifique Nord · Relation prédateur-proie',
  alt:'Un mammifère moustachu flotte sur le dos et tient un oursin contre son ventre avec ses pattes antérieures.',
  features:['Observe le museau court garni de longues moustaches.','Repère les deux petites pattes qui maintiennent la proie sur le ventre.'],
  limit:'La posture et la manipulation de la proie sont des indices complémentaires. Une scène de repas ne suffit pas à établir le régime habituel de la population.',
  choices:['Une loutre de mer','Un phoque commun','Un dauphin'],prompt:'Quel mammifère tient ici l’oursin ?',
  why:'Les petites pattes antérieures qui manipulent la proie et la posture sur le dos orientent vers la loutre. Les moustaches seules pourraient faire penser à un phoque.',
  ref:['Monterey Bay Aquarium','https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/sea-otter']
 }
};

const marineAtlasFilter={query:'',group:''};
let marineRound=null;
function marineShuffle(values){
 const result=values.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}
function newMarineRound(ids){
 return {questions:marineShuffle(ids).map(id=>({id,order:marineShuffle([0,1,2]),answer:null})),index:0};
}
function atlasImage(id){
 const p=marinePhotoAssets[id];
 return `<img src="data:image/webp;base64,${p.image}" alt="${e(marineAtlas[id].alt)}" width="${p.width}" height="${p.height}">`;
}
function atlasCredit(id){
 const p=marinePhotoAssets[id];
 const link=(url,label)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
 return `<small>${link(p.source,p.credit)} · ${p.rights?link(p.rights,p.label):e(p.label)} · ${e(p.change)}</small>`;
}
function showMarineAtlas(page){
 const ids=Object.keys(marineAtlas);
 if(!Object.hasOwn(marineAtlas,page)&&page!=='quiz')page='';
 rememberCampusRoute('space',{name:'Atlas naturaliste marin',projectId:page});
 const shell=body=>{
  v.innerHTML=`<section class="sea-atlas"><nav>${page?'<button type="button" data-atlas-home>‹ Atlas marin</button>':''}<button type="button" data-campus-click="go|11">Campus</button></nav>${body}</section>`;
  const back=v.querySelector('[data-atlas-home]');
  if(back)back.onclick=()=>showMarineAtlas();
 };
 const start=list=>{marineRound=newMarineRound(list);showMarineAtlas('quiz');};
 if(page==='quiz'){
  marineRound??=newMarineRound(ids);
  renderMarineQuiz(shell,marineRound,start);
  return;
 }
 if(page){
  const item=marineAtlas[page],index=ids.indexOf(page);
  const target='marine-step-'+marinePhotoAssets[page].step;
  shell(`<article><p class="sea-meta">${index+1} / ${ids.length} · ${e(item.group)}</p>
   <h2>${e(item.name)}</h2><p><i>${e(item.scientific)}</i><br>${e(item.place)}</p>
   <figure>${atlasImage(page)}<figcaption>${atlasCredit(page)}</figcaption></figure>
   <h3>Deux indices à repérer</h3><ol>${item.features.map(x=>'<li>'+e(x)+'</li>').join('')}</ol>
   <aside><strong>Jusqu’où peut-on conclure ?</strong><p>${e(item.limit)}</p></aside>
   <p>Pour vérifier · <a href="${e(item.ref[1])}" target="_blank" rel="noopener noreferrer">${e(item.ref[0])} ↗</a></p>
   <button type="button" data-campus-click="spaceLesson|biologie-marine|${page}|${target}">Revoir le passage du cours</button>
   <nav><button type="button" data-atlas-prev>‹ Précédente</button><button type="button" data-atlas-next>Suivante ›</button></nav></article>`);
  v.querySelector('[data-atlas-prev]').onclick=()=>showMarineAtlas(ids[(index+ids.length-1)%ids.length]);
  v.querySelector('[data-atlas-next]').onclick=()=>showMarineAtlas(ids[(index+1)%ids.length]);
  return;
 }
 const resume=marineRound&&marineRound.index<marineRound.questions.length;
 const groups=[...new Set(ids.map(id=>marineAtlas[id].group))];
 shell(`<p class="sea-meta">Biologie marine · Cycle I</p><h2>Atlas naturaliste marin</h2>
  <p>Compare les formes visibles. Le nom scientifique de chaque fiche vient de la notice du spécimen.</p>
  <button class="sea-start" type="button" data-atlas-start>${resume?'Reprendre le quiz visuel':'Quiz visuel · 8 photos'}</button>
  <div class="sea-filters"><label>Rechercher<input type="search" placeholder="Nom, lieu ou indice…" value="${e(marineAtlasFilter.query)}"></label>
  <label>Collection<select><option value="">Toutes</option>${groups.map(g=>'<option>'+e(g)+'</option>').join('')}</select></label></div>
  <p role="status" id="sea-count"></p><div class="sea-grid">${ids.map(id=>{
    const item=marineAtlas[id];
    return `<button type="button" data-specimen="${id}">${atlasImage(id)}<strong>${e(item.name)}</strong><i>${e(item.scientific)}</i></button>`;
  }).join('')}</div>
  <button type="button" data-atlas-clear hidden>Effacer les filtres</button>`);
 const input=v.querySelector('.sea-filters input'),select=v.querySelector('.sea-filters select'),clear=v.querySelector('[data-atlas-clear]');
 select.value=marineAtlasFilter.group;
 const cards=[...v.querySelectorAll('[data-specimen]')];
 for(const card of cards)card.onclick=()=>showMarineAtlas(card.dataset.specimen);
 function filter(){
  marineAtlasFilter.query=input.value;
  marineAtlasFilter.group=select.value;
  const terms=searchableText(input.value).trim().split(/\s+/);
  let count=0;
  for(const card of cards){
   const item=marineAtlas[card.dataset.specimen];
   const words=searchableText([item.name,item.scientific,item.group,item.place,item.alt,...item.features].join(' '));
   card.hidden=Boolean(select.value&&select.value!==item.group)||!terms.every(t=>words.includes(t));
   if(!card.hidden)count++;
  }
  clear.hidden=!select.value&&!input.value;
  v.querySelector('#sea-count').textContent=count?count+' fiche'+(count===1?'':'s')+' sur '+ids.length:'Aucune fiche trouvée.';
 }
 clear.onclick=()=>{input.value=select.value='';filter();input.focus();};
 input.oninput=select.onchange=filter;
 filter();
 v.querySelector('[data-atlas-start]').onclick=()=>resume?showMarineAtlas('quiz'):start(ids);
}
function renderMarineQuiz(shell,round,start){
 const all=Object.keys(marineAtlas);
 const {questions,index}=round;
 const misses=questions.filter(q=>q.answer!==null&&q.answer!==0);
 const focusTop=()=>{
  const title=v.querySelector('.sea-atlas h2');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
  title.scrollIntoView({block:'start',behavior:'instant'});
 };
 if(index===questions.length){
  shell(`<h2>Résultat du quiz visuel</h2><p class="sea-score">${index-misses.length} / ${index}</p>
   ${misses.length?'<h3>À revoir</h3>'+misses.map(q=>'<p><button class="title-action" data-campus-click="marineAtlas|'+q.id+'">'+e(marineAtlas[q.id].name)+'</button> · '+e(marineAtlas[q.id].features[0])+'</p>').join('')+'<button type="button" data-atlas-retry>Revoir mes erreurs</button>':'<p>Toutes les photos ont été reconnues.</p>'}
   <button type="button" data-atlas-replay>Rejouer les huit photos</button>`);
  if(misses.length)v.querySelector('[data-atlas-retry]').onclick=()=>{start(misses.map(q=>q.id));focusTop();};
  v.querySelector('[data-atlas-replay]').onclick=()=>{start(all);focusTop();};
  return;
 }
 const q=questions[index],item=marineAtlas[q.id];
 shell(`<h2>Quiz visuel · ${index+1} / ${questions.length}</h2>
  <progress max="${questions.length}" value="${index}" aria-label="Photos traitées"></progress>
  <figure>${atlasImage(q.id)}</figure>
  <fieldset><legend>${e(item.prompt.replace(' ?', ' ?'))}</legend>${q.order.map(i=>`<button type="button" data-pick="${i}">${e(item.choices[i])}</button>`).join('')}</fieldset>
  <div role="status" class="sea-answer"></div><button type="button" data-atlas-continue hidden>${index+1===questions.length?'Voir mon résultat':'Photo suivante ›'}</button>
  ${atlasCredit(q.id)}`);
 const buttons=[...v.querySelectorAll('[data-pick]')],next=v.querySelector('[data-atlas-continue]');
 function feedback(scroll){
  for(const b of buttons){
   const i=Number(b.dataset.pick);
   b.disabled=true;
   if(i===0)b.textContent='✓ '+item.choices[i];
   else if(i===q.answer)b.textContent='✗ '+item.choices[i];
  }
  v.querySelector('.sea-atlas progress').value=index+1;
  const result=v.querySelector('.sea-answer');
  result.innerHTML=`<aside><strong>${q.answer===0?'Bien vu !':'À revoir'} · ${e(item.name)}</strong><p>${e(item.why)}</p></aside>`;
  next.hidden=false;
  if(scroll){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});}
 }
 for(const button of buttons)button.onclick=()=>{
  if(q.answer!==null)return;
  q.answer=Number(button.dataset.pick);
  feedback(true);
 };
 if(q.answer!==null)feedback(false);
 next.onclick=()=>{if(q.answer===null)return;round.index++;renderMarineQuiz(shell,round,start);focusTop();};
}
