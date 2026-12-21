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
const marineRounds={quiz:null,terrain:null};
function marineAsset(id,field){
 return field?marineMediterraneanPhotos['quiz-'+id]:marinePhotoAssets[id]??marineMediterraneanPhotos[id]??marineOceanPhotos[id];
}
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
function atlasImage(id,field=false){
 const p=marineAsset(id,field);
 return `<img src="data:image/webp;base64,${p.image}" alt="${e(field?marineFieldQuiz[id].alt:marineAtlas[id].alt)}" width="${p.width}" height="${p.height}">`;
}
function atlasCredit(id,field=false){
 const p=marineAsset(id,field);
 const link=(url,label)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
 return `<small>${link(p.source,p.credit)} · ${p.rights?link(p.rights,p.label):e(p.label)} · ${e(p.change)}</small>`;
}
function marineAtlasMatches(id){
 const item=marineAtlas[id],{query,group}=marineAtlasFilter;
 const med=Object.hasOwn(marineFieldQuiz,id);
 if(group==='med'?!med:group&&group!==item.group&&group!==item.place)return false;
 const words=searchableText([med?'Méditerranée':'',item.name,item.scientific,item.group,item.place,item.alt,...item.features].join(' '));
 return searchableText(query).trim().split(/\s+/).every(t=>words.includes(t));
}
function showMarineAtlas(page){
 if(typeof page==='string'&&page.startsWith('avenir-')&&Object.hasOwn(oceanPlates,page.slice(7)))return showStrategyPlate(page.slice(7),true);
 if(typeof page==='string'&&page.startsWith('strategie-')&&Object.hasOwn(strategyPlates,page.slice(10)))return showStrategyPlate(page.slice(10));
 if(typeof page==='string'&&page.startsWith('milieu-')&&Object.hasOwn(ecosystemPlates,page.slice(7)))return showEcosystemPlate(page.slice(7));
 if(page==='poulpe')return showOctopus();
 if(page==='anatomie-etoile')return showSeaStar();
 if(typeof page==='string'&&page.startsWith('anatomie-')&&Object.hasOwn(shoreAtlas,page.slice(9)))return showShore(page.slice(9));
 if(page==='anatomie-sar')return showBream();
 if(page==='anatomie-meduse')return showJelly();
 const ids=Object.keys(marineAtlas);
 if(!Object.hasOwn(marineAtlas,page)&&!Object.hasOwn(marineRounds,page))page='';
 rememberCampusRoute('space',{name:'Atlas naturaliste marin',projectId:page});
 const shell=body=>{
  v.innerHTML=`<section class="sea-atlas"><nav>${page?'<button type="button" data-atlas-home>‹ Atlas marin</button>':''}<button type="button" data-campus-click="go|11">Campus</button></nav>${body}</section>`;
  const back=v.querySelector('[data-atlas-home]');
  if(back)back.onclick=()=>showMarineAtlas();
 };
 if(Object.hasOwn(marineRounds,page)){
  const field=page==='terrain';
  const pool=field?Object.keys(marineFieldQuiz):marineCycleOneIds;
  const start=list=>{marineRounds[page]=newMarineRound(list);showMarineAtlas(page);};
  marineRounds[page]??=newMarineRound(pool);
  renderMarineQuiz(shell,marineRounds[page],start,pool,field);
  return;
 }
 if(page){
  const filtered=ids.filter(marineAtlasMatches);
  const sequence=filtered.includes(page)?filtered:ids;
  const item=marineAtlas[page],index=sequence.indexOf(page);
  const target='marine-step-'+(item.step??marinePhotoAssets[page].step);
  shell(`<article><p class="sea-meta">${index+1} / ${sequence.length} · ${e(item.group)}</p>
   <h2>${e(item.name)}</h2><p><i>${e(item.scientific)}</i><br>${e(item.place)}</p>
   <figure>${atlasImage(page)}<figcaption>${atlasCredit(page)}</figcaption></figure>
   ${page==='invertebres'?'<button type="button" data-campus-click="marineAtlas|poulpe">Explorer l’anatomie du poulpe</button>':''}
   ${page==='etoile'?'<button type="button" data-campus-click="marineAtlas|anatomie-etoile">Explorer l’anatomie de l’étoile</button>':''}
   ${page==='sar'?'<button type="button" data-campus-click="marineAtlas|anatomie-sar">Explorer la planche anatomique</button>':''}
   ${page==='meduse'?'<button type="button" data-campus-click="marineAtlas|anatomie-meduse">Explorer la planche anatomique</button>':''}
   ${page==='paracentrotus-lividus'?'<button type="button" data-campus-click="marineAtlas|anatomie-oursin">Anatomie interactive · L’oursin violet</button>':''}
   ${page==='poissons-vertebres'?'<button type="button" data-campus-click="marineAtlas|anatomie-hippocampe">Anatomie interactive · L’hippocampe moucheté</button>':''}
   <h3>Deux indices à repérer</h3><ol>${item.features.map(x=>'<li>'+e(x)+'</li>').join('')}</ol>
   <aside><strong>Jusqu’où peut-on conclure ?</strong><p>${e(item.limit)}</p></aside>
   <p>Pour vérifier · <a href="${e(item.ref[1])}" target="_blank" rel="noopener noreferrer">${e(item.ref[0])} ↗</a></p>
   <button type="button" data-campus-click="spaceLesson|biologie-marine|${item.lesson??page}|${target}">${item.lesson?'Voir le cours · '+e(marineReading[item.lesson][item.step][1]):'Revoir le passage du cours'}</button>
   <nav ${sequence.length===1?'hidden':''}><button type="button" data-atlas-prev>‹ Précédente</button><button type="button" data-atlas-next>Suivante ›</button></nav></article>`);
  v.querySelector('[data-atlas-prev]').onclick=()=>showMarineAtlas(sequence[(index+sequence.length-1)%sequence.length]);
  v.querySelector('[data-atlas-next]').onclick=()=>showMarineAtlas(sequence[(index+1)%sequence.length]);
  return;
 }
 const pending=key=>marineRounds[key]&&marineRounds[key].index<marineRounds[key].questions.length;
 const begin=key=>{
  if(!pending(key))marineRounds[key]=null;
  showMarineAtlas(key);
 };
 const groups=[...new Set(ids.map(id=>marineAtlas[id].group))];
 const families=[...new Set(Object.keys(marineOceanPhotos).map(id=>marineAtlas[id].place))].sort((a,b)=>a.localeCompare(b,'fr'));
 shell(`<p class="sea-meta">Biologie marine · Cycles I à IV</p><h2>Atlas naturaliste marin</h2>
  <h3>Cycle IV · L’avenir de l’océan</h3>
  <div class="marine-plates">${Object.entries(oceanPlates).map(([id,x],i)=>`<button data-campus-click="marineAtlas|avenir-${id}">${i+25} · ${x.title}</button>`).join('')}</div>
  <h3>Cycle III · Les stratégies du vivant</h3>
  <div class="marine-plates">${Object.entries(strategyPlates).map(([id,x],i)=>`<button data-campus-click="marineAtlas|strategie-${id}">${i+17} · ${x.title}</button>`).join('')}</div>
  <h3>Cycle II · Huit espèces dans leur milieu</h3>
  <div class="marine-plates">${Object.entries(ecosystemPlates).map(([id,x])=>`<button type="button" data-campus-click="marineAtlas|milieu-${id}">${x.number} · ${x.title} · ${x.place}</button>`).join('')}</div>
  <h3>Cycle I · Planches et photographies</h3>
  <p>50 espèces et un copépode identifié au genre. Choisis une fiche, puis compare les indices en passant à la suivante.</p>
  <div class="marine-plates"><button type="button" data-campus-click="marineAtlas|poulpe">Anatomie interactive · Le poulpe commun</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-etoile">Anatomie interactive · L’étoile de mer rouge</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-sar">Anatomie interactive · Le sar à tête noire</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-meduse">Anatomie interactive · La méduse œuf au plat</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-crabe">Anatomie interactive · Le crabe vert</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-oursin">Anatomie interactive · L’oursin violet</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-moule">Anatomie interactive · La moule commune</button>
  <button type="button" data-campus-click="marineAtlas|anatomie-hippocampe">Anatomie interactive · L’hippocampe moucheté</button></div>
  <button type="button" data-campus-click="marineKey">Clé de détermination · 8 espèces méditerranéennes</button>
  <button class="sea-start" type="button" data-atlas-field>${pending('terrain')?'Reprendre le défi Méditerranée':'Défi Méditerranée · 8 photos inédites'}</button>
  <button class="sea-basics" type="button" data-atlas-start>${pending('quiz')?'Reprendre le quiz visuel':'Quiz du cours · 8 photos'}</button>
  <div class="sea-filters"><label>Rechercher<input type="search" placeholder="Nom, lieu ou indice…" value="${e(marineAtlasFilter.query)}"></label>
  <label>Collection<select><option value="">Toutes</option><option value="med">Défi Méditerranée</option><optgroup label="Grands groupes">${groups.map(g=>'<option>'+e(g)+'</option>').join('')}</optgroup><optgroup label="Séries photographiques">${families.map(g=>'<option>'+e(g)+'</option>').join('')}</optgroup></select></label></div>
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
  let count=0;
  for(const card of cards){
   card.hidden=!marineAtlasMatches(card.dataset.specimen);
   if(!card.hidden)count++;
  }
  clear.hidden=!select.value&&!input.value;
  v.querySelector('#sea-count').textContent=count?count+' fiche'+(count===1?'':'s')+' sur '+ids.length:'Aucune fiche trouvée.';
 }
 clear.onclick=()=>{input.value=select.value='';filter();input.focus();};
 input.oninput=select.onchange=filter;
 filter();
 v.querySelector('[data-atlas-start]').onclick=()=>begin('quiz');
 v.querySelector('[data-atlas-field]').onclick=()=>begin('terrain');
}
function renderMarineQuiz(shell,round,start,all,field){
 const series=field?'Défi Méditerranée':'Quiz visuel';
 const {questions,index}=round;
 const misses=questions.filter(q=>q.answer!==null&&q.answer!==0);
 const focusTop=()=>{
  const title=v.querySelector('.sea-atlas h2');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
  title.scrollIntoView({block:'start',behavior:'instant'});
 };
 if(index===questions.length){
  shell(`<h2>${series} · Résultat</h2><p class="sea-score">${index-misses.length} / ${index}</p>
   ${misses.length?'<h3>À revoir</h3>'+misses.map(q=>'<p><button class="title-action" data-campus-click="marineAtlas|'+q.id+'">'+e(marineAtlas[q.id].name)+'</button> · '+e(marineAtlas[q.id].features[0])+'</p>').join('')+'<button type="button" data-atlas-retry>Revoir mes erreurs</button>':'<p>Toutes les photos ont été reconnues.</p>'}
   <button type="button" data-atlas-replay>Rejouer les huit photos</button>`);
  if(misses.length)v.querySelector('[data-atlas-retry]').onclick=()=>{start(misses.map(q=>q.id));focusTop();};
  v.querySelector('[data-atlas-replay]').onclick=()=>{start(all);focusTop();};
  return;
 }
 const q=questions[index],item=(field?marineFieldQuiz:marineAtlas)[q.id];
 shell(`<h2>${series} · ${index+1} / ${questions.length}</h2>
  <progress max="${questions.length}" value="${index}" aria-label="Photos traitées"></progress>
  <figure>${atlasImage(q.id,field)}</figure>
  <fieldset><legend>${e(item.prompt.replace(' ?', ' ?'))}</legend>${q.order.map(i=>`<button type="button" data-pick="${i}">${e(item.choices[i])}</button>`).join('')}</fieldset>
  <div role="status" class="sea-answer"></div><button type="button" data-atlas-continue hidden>${index+1===questions.length?'Voir mon résultat':'Photo suivante ›'}</button>
  ${atlasCredit(q.id,field)}`);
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
  result.innerHTML=`<aside><strong>${q.answer===0?'Bien vu !':'À revoir'} · ${e(marineAtlas[q.id].name)}</strong><p>${e(item.why)}</p></aside>
   ${field?`<details class="sea-compare"><summary>Comparer avec la fiche</summary>
    <div><figure>${atlasImage(q.id,true)}<figcaption>Défi</figcaption></figure>
    <figure>${atlasImage(q.id)}<figcaption>Atlas</figcaption></figure></div>
    <p>${e(marineAtlas[q.id].features.join(' '))}</p>${atlasCredit(q.id)}</details>`:''}`;
  next.hidden=false;
  if(scroll){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});}
 }
 for(const button of buttons)button.onclick=()=>{
  if(q.answer!==null)return;
  q.answer=Number(button.dataset.pick);
  feedback(true);
 };
 if(q.answer!==null)feedback(false);
 next.onclick=()=>{if(q.answer===null)return;round.index++;renderMarineQuiz(shell,round,start,all,field);focusTop();};
}
// Les noms des photos sont ceux des notices. Les caractères sont confrontés aux fiches DORIS.
const dorisMarine=slug=>['DORIS · FFESSM','https://doris.ffessm.fr/Especes/'+slug];
Object.assign(marineAtlas,{
 saupe:{
  name:'Saupe',scientific:'Sarpa salpa',group:'Vertébrés',place:'Catane · Sicile',lesson:'reseaux-trophiques',step:0,
  alt:'Poisson argenté de profil, traversé de fines lignes dorées parallèles sur toute sa longueur.',
  features:['Suis les dix à douze lignes jaunes de la tête vers la queue.','Compare la petite bouche et le grand œil sur une tête courte.'],
  limit:'Le sar à tête noire peut aussi présenter de fines lignes jaunes. Cherche les deux larges bandes sombres du sar avant de choisir.',
  ref:dorisMarine('Sarpa-salpa-Saupe-431')
 },
 sar:{
  name:'Sar à tête noire',scientific:'Diplodus vulgaris',group:'Vertébrés',place:'Cabo de Palos · Espagne',lesson:'poissons-vertebres',step:0,
  alt:'Poisson argenté avec une large bande noire derrière la tête et une autre devant la queue.',
  features:['Localise la première barre sombre derrière la tête.','Cherche la seconde au rétrécissement du corps, juste avant la nageoire caudale.'],
  limit:'L’intensité des bandes varie. Une tache à la base de la queue seule ne suffit pas à le distinguer des autres sars.',
  ref:dorisMarine('Diplodus-vulgaris-Sar-a-tete-noire-161')
 },
 merou:{
  name:'Mérou brun',scientific:'Epinephelus marginatus',group:'Vertébrés',place:'Cabo de Palos · Espagne',lesson:'poissons-vertebres',step:0,
  alt:'Gros poisson au profil massif, à bouche large et à queue arrondie, marqué de plages plus claires.',
  features:['Repère la tête massive et la grande bouche, avec la mâchoire inférieure en avant.','Observe le bord arrondi de la queue et les marques claires irrégulières.'],
  limit:'La livrée varie avec l’âge et la situation. Le brun ne suffit pas. Compare le profil de la tête, la bouche et la nageoire caudale.',
  ref:dorisMarine('Epinephelus-marginatus-Merou-brun-474')
 },
 etoile:{
  name:'Étoile de mer rouge',scientific:'Echinaster sepositus',group:'Invertébrés',place:'Banyuls-sur-Mer · France',lesson:'invertebres',step:0,
  alt:'Cinq bras rouges, allongés et légèrement irréguliers, rayonnent autour d’un petit disque central.',
  features:['Compare le petit centre à la longueur des bras, généralement au nombre de cinq.','Suis le relief irrégulier de leur surface rouge orangé.'],
  limit:'Il existe d’autres étoiles rouges. Le nombre de bras peut varier, en particulier après une blessure. Observe aussi leur section et le relief de la peau.',
  ref:dorisMarine('Echinaster-Echinaster-sepositus-Etoile-de-mer-rouge-260')
 },
 meduse:{
  name:'Méduse œuf au plat',scientific:'Cotylorhiza tuberculata',group:'Invertébrés',place:'Sant’Antioco · Sardaigne',lesson:'plancton',step:0,
  alt:'Une ombrelle claire porte un dôme orangé. De petites extrémités rondes pendent en grappes sous le disque.',
  features:['Suis le bord aplati de l’ombrelle jusqu’au dôme jaune orangé au centre.','Sous le disque, repère les petits boutons clairs et violets des bras oraux.'],
  limit:'La couleur du dôme change selon la lumière. Regarde aussi les extrémités en boutons et la silhouette de l’ombrelle.',
  ref:dorisMarine('Cotylorhiza-tuberculata-Meduse-oeuf-au-plat-307')
 }
});
const marineFieldQuiz={
 saupe:{
  alt:'Un poisson de profil au-dessus du fond. Des traits dorés fins et continus parcourent ses flancs.',
  prompt:'Quel poisson montre ses lignes dorées sur ce fond rocheux ?',
  choices:['La saupe','Le sar à tête noire','Le mérou brun'],
  why:'Les lignes fines longent le flanc sans les deux barres noires du sar. Cette saupe a été photographiée à Tenerife, dans l’Atlantique. La même espèce vit aussi en Méditerranée.'
 },
 sar:{
  alt:'Un poisson argenté devant un herbier. Une bande sombre suit sa tête et une autre précède sa queue.',
  prompt:'Quel poisson passe devant les feuilles de cet herbier ?',
  choices:['Le sar à tête noire','La saupe','Le mérou brun'],
  why:'Sur ce cliché pris en Toscane, les deux marques sombres encadrent le flanc. La première se trouve derrière la tête et la seconde à la naissance de la queue.'
 },
 merou:{
  alt:'Un poisson tacheté à la tête imposante et à la large bouche nage devant une paroi rocheuse.',
  prompt:'Quelle espèce reconnais-tu près de cette paroi ?',
  choices:['Le mérou brun','Le sar à tête noire','La saupe'],
  why:'La grande ouverture de la bouche, la silhouette massive et les taches claires sont ici plus utiles que la couleur. À Malte, ce poisson se détache peu de la roche.'
 },
 etoile:{
  alt:'Cinq bras orangés couverts de petits reliefs sont étalés sur un fond clair.',
  prompt:'Quel animal observe-t-on sur cette roche ?',
  choices:['Une étoile de mer rouge','Une anémone de mer','Un poulpe commun'],
  why:'Les bras allongés partent d’un petit centre et leur surface est irrégulière. Sur la Côte Bleue, ce spécimen paraît plus orangé que celui de Banyuls.'
 },
 meduse:{
  alt:'Un corps translucide en forme de disque possède un centre bombé jaune et des boutons violets sous son bord.',
  prompt:'Quelle méduse correspond à ce profil ?',
  choices:['La méduse œuf au plat','La méduse lune','La pélagie'],
  why:'En mer Ionienne, ce spécimen présente un dôme pâle mais bien délimité. Les boutons violets sous l’ombrelle complètent l’identification.'
 },
 'algues-plantes':{
  alt:'Des touffes de longs rubans verts dressés alternent avec des plages de roche nue.',
  prompt:'Quel habitat cette photographie de Portofino illustre-t-elle ?',
  choices:['Un herbier de posidonies','Un champ de gorgones','Un tapis d’algues en grappes'],
  why:'Cherche les longs rubans réunis en faisceaux. Le couvert est discontinu, mais les feuilles gardent la même forme que dans l’herbier de La Ciotat.'
 },
 invertebres:{
  alt:'Un animal beige à œil saillant étend des bras souples entre les roches. On distingue des disques clairs sous certains bras.',
  prompt:'Quel animal se dissimule sur le fond ?',
  choices:['Un poulpe commun','Une étoile de mer rouge','Une anémone de mer'],
  why:'L’œil au-dessus des bras et les ventouses orientent vers le poulpe. Sa teinte claire diffère de celle de la fiche. La couleur seule aurait été trompeuse.'
 },
 'poissons-vertebres':{
  alt:'Un petit poisson orangé se tient presque à la verticale. Le museau est tubulaire et la queue recourbée.',
  prompt:'À quel groupe ce poisson de Sardaigne appartient-il ?',
  choices:['Les hippocampes','Les murènes','Les mérous'],
  why:'Suis le museau en tube, le cou coudé et la queue préhensile. Ces indices permettent de reconnaître un hippocampe. Le nom d’espèce est fourni par la notice.'
 }
};
