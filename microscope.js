// Les positions des repères sont relatives au cliché entier, depuis son coin supérieur gauche.
const scopeSlides=[
 {
  photo:marinePhotoAssets['cellule-marine'],lesson:'cellule-marine',step:0,
  title:'Une diatomée centrique',name:'Coscinodiscus radiatus',
  alt:'Un disque à bord net présente une multitude de ponctuations régulièrement disposées.',
  task:'Centre le grand disque. Agrandis-le, puis suis une rangée de points jusqu’au bord.',
  points:[[.747,.46,'Bord circulaire'],[.46,.42,'Motifs réguliers']],
  question:'Quelle structure correspond à ce disque ornementé ?',
  options:['Un œil de crustacé','Une valve de diatomée','Une chaîne de cellules'],answer:1,
  why:'Le contour continu et les rangées de ponctuations caractérisent ici une valve, une des pièces de la paroi siliceuse. Les points correspondent à une ornementation de cette pièce, pas à une multitude de cellules.',
  limit:'La forme ronde seule ne détermine pas l’espèce. Le nom précis vient de la notice du cliché.',
  ref:['Diatoms of North America','https://diatoms.org/genera/coscinodiscus/guide']
 },
 {
  photo:marinePhotoAssets.plancton,lesson:'plancton',step:0,
  title:'Un copépode de face',name:'Corycaeus sp.',
  alt:'Un corps translucide porte deux lentilles en haut et des appendices aux bords garnis de soies.',
  task:'Examine le sommet du corps, puis descends vers les appendices latéraux. Quels indices vont par paire ?',
  points:[[.425,.21,'Lentille frontale'],[.8,.72,'Appendice latéral']],
  question:'Quelle hypothèse explique à la fois les lentilles et les appendices ?',
  options:['Un petit crustacé','Une valve de diatomée','Un grain minéral'],answer:0,
  why:'Les deux lentilles frontales et les appendices garnis de soies appartiennent ici à un copépode. Les lentilles ne sont pas deux cellules isolées dans le champ.',
  limit:'La notice précise le genre Corycaeus. Elle ne permet pas de donner un nom d’espèce. La capacité à lutter contre le courant ne se mesure pas sur cette image fixe.',
  ref:['Otto Larink · Plankton Net','https://commons.wikimedia.org/wiki/File:Corycaeus_sp..png']
 },
 {
  photo:scopePhotos['D-10_(200X)_pic_11_copy'],lesson:'plancton',step:1,
  title:'Des diatomées en chaîne',name:'Chaetoceros',
  alt:'Des lignes courbes ou droites sont formées de petits éléments répétitifs. Deux lignes se croisent à droite.',
  task:'Suis une ligne isolée au centre puis compare-la au croisement sur la droite. Cherche les limites entre unités.',
  points:[[.432,.65,'Répétition des unités'],[.838,.686,'Croisement apparent']],
  question:'Quelle description rend le mieux compte de la répétition observée ?',
  options:['Une seule cellule à deux cornes','Un animal à pattes articulées','Plusieurs cellules en chaîne'],answer:2,
  why:'Les unités se succèdent le long des chaînes de Chaetoceros. Au croisement, chacune conserve sa direction. Une superposition sur une photographie ne prouve pas une connexion.',
  limit:'La notice propose Chaetoceros furcellatus. On reste au genre pour cet exercice. Les détails fins des soies ne sont pas assez nets pour contrôler l’espèce.',
  ref:['Diatoms of North America','https://diatoms.org/genera/chaetoceros/guide']
 },
 {
  photo:scopePhotos.Ceratium_furca,lesson:'plancton',step:0,
  title:'Une cellule à prolongements',name:'Tripos furca',
  alt:'Une région centrale anguleuse se prolonge à gauche par une pointe et à droite par deux pointes inégales.',
  task:'Pars du centre et suis le contour de chaque pointe. Vérifie si des unités successives se répètent.',
  points:[[.23,.49,'Prolongement gauche'],[.72,.554,'Deux pointes inégales']],
  question:'Quelle interprétation correspond au contour visible ?',
  options:['Une file de cellules identiques','Un dinoflagellé à prolongements','Un copépode avec deux yeux'],answer:1,
  why:'Les trois prolongements rejoignent un seul corps central sans répétition des unités observées sur la lame précédente. La notice utilise l’ancien nom Ceratium furca. WoRMS retient Tripos furca.',
  limit:'Ces pointes ne sont pas les flagelles. Une photographie fixe ne montre ni leur mouvement ni la trajectoire de la cellule.',
  ref:['WoRMS · Nomenclature','https://www.marinespecies.org/aphia.php?p=taxlist&tName=Ceratium+furca']
 },
 {
  photo:scopePhotos.Noctiluca_scintillans_unica,lesson:'cellule-marine',step:1,
  title:'Une noctiluque',name:'Noctiluca scintillans',
  alt:'Grand contour arrondi et translucide, avec une encoche en haut et des zones internes très contrastées.',
  task:'Compare ce contour à celui de la lame 1. Observe la zone brillante interne. Peux-tu déterminer l’origine de la lumière ?',
  points:[[.48,.13,'Encoche du contour'],[.49,.59,'Contrastes internes']],
  question:'Quelle conclusion est justifiée sur ce cliché de noctiluque ?',
  options:['La cellule émet nécessairement la lumière visible','Le fond sombre prouve une prise de vue nocturne','Le cliché seul ne démontre pas la bioluminescence'],answer:2,
  why:'On observe une cellule globuleuse et des contrastes. Cette espèce peut produire de la lumière, mais la luminosité de la photo dépend aussi de l’éclairage et de la prise de vue.',
  limit:'Il faudrait connaître les conditions d’acquisition et disposer d’un enregistrement de l’émission sans éclairage parasite. Un fond noir ne donne pas cette information.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Noctiluca-scintillans-Noctiluque-2678']
 },
 {
  photo:scopePhotos.Diatoms_through_the_microscope,lesson:'plancton',step:3,
  title:'Un assemblage antarctique',name:'Diatomées du détroit de McMurdo',
  alt:'Plusieurs formes allongées, un disque et une série de bandes parallèles se superposent sur fond sombre.',
  task:'Compare le disque en haut à droite aux formes allongées. Agrandis la zone striée du bas puis reviens au champ entier.',
  points:[[.61,.32,'Forme circulaire'],[.49,.81,'Série striée']],
  question:'Peut-on déduire le nombre exact d’espèces en comptant les silhouettes ?',
  options:['Non, il faut d’autres caractères et d’autres vues','Oui, chaque forme correspond à une espèce','Oui, en comptant seulement les objets nets'],answer:0,
  why:'Cette photographie de diatomées associées à la glace de mer montre plusieurs morphologies. Une même cellule peut présenter des profils différents selon son orientation. Des espèces distinctes peuvent aussi se ressembler.',
  limit:'Un seul champ ne représente pas toute la communauté. Il faudrait des champs comparables et une identification fondée sur plusieurs caractères pour estimer la diversité.',
  ref:['NOAA Corps Collection · McMurdo','https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg']
 }
];

const scopeSession={index:0,answers:[]};
function showMicroscope(){
 const state=scopeSession,i=state.index,s=scopeSlides[i],p=s.photo;
 const levels=['Essentiel','Universitaire','Recherche'];
 const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 const score=()=>scopeSlides.filter((x,j)=>state.answers[j]===x.answer).length;
 v.innerHTML=`<section class="au-scope">
 <button data-campus-click="go|11">Retour au Campus</button>
 <h2 tabindex="-1">Microscope virtuel</h2>
 <small>Biologie marine · Cycle I</small>
 <div class="scope-row">${levels.map((level,j)=>`<button data-slide="${j*2}" aria-pressed="${Math.floor(i/2)===j}">${level}</button>`).join('')}</div>
 <div class="scope-row">${[i-i%2,i-i%2+1].map(j=>`<button data-slide="${j}" aria-pressed="${i===j}">Lame ${j+1}${state.answers[j]===scopeSlides[j].answer?' ✓':''}</button>`).join('')}</div>
 <p>${s.task}</p>
 <canvas width="960" height="720" tabindex="0" role="img" aria-label="${s.alt} Utilise les flèches pour déplacer la photo agrandie."></canvas>
 <div class="scope-row"><button data-zoom="-1" aria-label="Réduire">−</button><output></output><button data-zoom="1" aria-label="Agrandir">+</button><button data-reset>Vue entière</button></div>
 <small>Zoom numérique · Fais glisser la photo agrandie ou utilise les flèches. Le zoom ne donne pas la taille réelle.</small>
 <details><summary>Repères guidés</summary>${s.points.map((pt,j)=>`<button data-point="${j}">${pt[2]}</button>`).join(' ')}</details>
 <details><summary>Crédit et licence</summary>${link(p.source,p.file)} · ${p.credit} · ${p.rights?link(p.rights,p.label):p.label}. WebP adapté.</details>
 <form class="card"><h3>Mon hypothèse</h3><fieldset><legend>${s.question}</legend>
 ${s.options.map((x,j)=>`<label><input type="radio" name="choice" value="${j}" required> ${x}</label>`).join('')}</fieldset>
 <button type="submit">Vérifier mon hypothèse</button></form>
 <div class="scope-result" tabindex="-1"></div>
 <p class="scope-score"></p>
 <button data-restart>Recommencer les six lames</button></section>`;
 const root=v.querySelector('.au-scope'),q=sel=>root.querySelector(sel);
 function move(j){
  state.index=j;showMicroscope();
  const heading=v.querySelector('.au-scope h2');
  heading.focus();heading.scrollIntoView({block:'center'});
 }
 root.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>move(+b.dataset.slide));
 q('[data-restart]').onclick=()=>{state.answers=[];move(0);};
 mountScopeImage(root,s);
 const form=q('form'),result=q('.scope-result');
 function feedback(){
  const choice=state.answers[i],ok=choice===s.answer;
  q('.scope-score').textContent=score()+' / 6 lames résolues · Entraînement temporaire, sans effet sur tes notes.';
  if(choice===undefined)return;
  form.elements.choice.value=String(choice);
  q('fieldset').disabled=true;q('[type=submit]').hidden=true;
  result.innerHTML=`<h3>${ok?'Bien vu !':'À revoir'} · ${s.title}</h3>
   <p><strong>${s.options[s.answer]}</strong> · <i>${s.name}</i></p><p>${s.why}</p>
   <p><strong>Limite de l’observation</strong> · ${s.limit}</p>
   <p>${link(...s.ref)}</p><button data-campus-click="spaceLesson|biologie-marine|${s.lesson}|marine-step-${s.step}">Revoir le cours</button>
   ${ok?'':'<button data-retry>Réessayer</button>'}
   ${score()===6?'<p>Les six lames sont résolues.</p>':'<button data-next>Lame suivante</button>'}`;
  if(!ok)q('[data-retry]').onclick=()=>{delete state.answers[i];move(i);};
  if(q('[data-next]'))q('[data-next]').onclick=()=>{
   let next=(i+1)%6;
   while(state.answers[next]===scopeSlides[next].answer)next=(next+1)%6;
   move(next);
  };
 }
 form.onsubmit=event=>{event.preventDefault();state.answers[i]=Number(form.elements.choice.value);feedback();result.focus();};
 feedback();
}

function mountScopeImage(root,s){
 const c=root.querySelector('canvas'),ctx=c.getContext('2d'),img=new Image();
 let x=.5,y=.5,z=1,mark=null,drag=null;
 function draw(){
  if(!img.naturalWidth)return;
  const scale=z*Math.min(c.width/img.naturalWidth,c.height/img.naturalHeight);
  const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  const clamp=(n,m)=>m >= .5 ? .5 : Math.max(m,Math.min(1-m,n));
  x=clamp(x,480/w);y=clamp(y,360/h);
  const left=480-x*w,top=360-y*h;
  ctx.clearRect(0,0,960,720);ctx.drawImage(img,left,top,w,h);
  if(mark){
   ctx.beginPath();ctx.arc(left+mark[0]*w,top+mark[1]*h,48,0,2*Math.PI);
   ctx.lineWidth=9;ctx.strokeStyle='#062337';ctx.stroke();
   ctx.lineWidth=5;ctx.strokeStyle='#ffdf69';ctx.stroke();
  }
  root.querySelector('output').textContent='× '+z.toLocaleString('fr-FR');
  root.querySelector('[data-zoom="-1"]').disabled=z===1;
  root.querySelector('[data-zoom="1"]').disabled=z===4;
  c.dataset.ready='true';
 }
 img.onload=draw;img.src='data:image/webp;base64,'+s.photo.image;
 root.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{z+=.5*Number(b.dataset.zoom);draw();});
 root.querySelector('[data-reset]').onclick=()=>{x=y=.5;z=1;mark=null;draw();};
 root.querySelectorAll('[data-point]').forEach(b=>b.onclick=()=>{
  mark=s.points[b.dataset.point];[x,y]=mark;z=2.5;draw();c.focus({preventScroll:true});
 });
 c.onpointerdown=e=>{if(e.isPrimary&&img.naturalWidth){c.setPointerCapture(e.pointerId);drag=e;}};
 c.onpointermove=e=>{
  if(!drag||drag.pointerId!==e.pointerId)return;
  const scale=z*Math.min(c.clientWidth/img.naturalWidth,c.clientHeight/img.naturalHeight);
  x-=(e.clientX-drag.clientX)/(scale*img.naturalWidth);
  y-=(e.clientY-drag.clientY)/(scale*img.naturalHeight);drag=e;draw();
 };
 c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>{drag=null;};
 c.onkeydown=e=>{
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(delta){e.preventDefault();x+=delta[0]*.1/z;y+=delta[1]*.1/z;draw();}
 };
}
