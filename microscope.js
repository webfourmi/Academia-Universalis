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

const cycleOneSize=scopeSlides.length;
function ecosystemSlide(key,lesson,step,habitat,title,name,alt,task,points,question,options,answer,why,limit,ref){
 const photo=scopeEcosystems[key];
 return {photo,lesson,step,habitat,title,name,alt,task,points,question,options,answer,why,limit,ref:ref||['Notice de la planche',photo.source]};
}
scopeSlides.push(
 ecosystemSlide('posidonie','herbier-mediterraneen',0,'Herbier','Une feuille habitée','Posidonia oceanica',
 'Quatre vues électroniques. Des ovales marqués par des étoiles apparaissent en bas à gauche.',
 'Compare A (jeune feuille) et C (feuille âgée) au même grossissement. Cherche les ovales marqués par des étoiles. B et D agrandissent les carrés blancs.',
 [[.12,.29,'A · zone agrandie'],[.224,.715,'C · étoile blanche']],
 'Où les grandes formes ovales sont-elles les plus apparentes ?',['Sur A','Sur C','Uniquement sur B'],1,
 'Sur C, les étoiles signalent des diatomées. Ces organismes vivent à la surface de la feuille. On les appelle épiphytes. Une feuille de posidonie constitue donc aussi un habitat.',
 'Deux champs ne permettent pas de mesurer un effet général de l’âge. Il faudrait comparer plusieurs feuilles à surface observée égale.',
 ['Kohn et coll. · Biofilms de posidonie','https://doi.org/10.3389/fmicb.2020.01458']),
 ecosystemSlide('corail','recifs-coralliens',1,'Récif','Les partenaires du polype','Zooxanthelles',
 'Nombreux disques brun doré au contenu granuleux sur un fond clair.',
 'Observe une cellule dorée puis le fond entre les cellules. Le corail héberge ces algues dans ses tissus. Imagine deux prélèvements de même surface avant et après un épisode chaud.',
 [[.41,.32,'Cellule dorée'],[.74,.62,'Autre cellule']],
 'Quelle comparaison testerait une perte de cellules symbiotiques ?',['Leur nombre par surface de tissu','Le diamètre du plus grand disque','La largeur de la photo'],0,
 'Comparer la même surface de tissu avec la même méthode permet de repérer une baisse de densité. La perte de symbiotes peut contribuer au blanchissement.',
 'Ce champ isolé ne renseigne ni sur la température passée ni sur la survie du corail.',
 ['NOAA · Coraux et zooxanthelles','https://oceanservice.noaa.gov/education/tutorial_corals/coral02_zooxanthellae.html']),
 ecosystemSlide('vase','mangroves',2,'Mangrove','Des diatomées sur le fond','Diatomées marines',
 'Formes allongées et striées qui se chevauchent sur un cliché électronique.',
 'Suis le bord de la forme centrale, puis les stries de celle de gauche. Ce cliché marin sert de comparaison. En mangrove, on peut chercher de telles cellules dans les premiers millimètres du sédiment.',
 [[.56,.54,'Contours superposés'],[.22,.55,'Stries transversales']],
 'Comment comparer le fond près des racines et à découvert ?',['Choisir le champ le plus dense','Compter toutes les stries','Répéter des relevés de même surface à marée comparable'],2,
 'Les stries appartiennent à la paroi des cellules. On compare des effectifs sur des surfaces équivalentes. Nunes et ses collègues ont étudié les diatomées du fond dans 17 estuaires à mangrove en Afrique du Sud.',
 'La provenance de cette photo ne permet pas de la rattacher à ces estuaires. Il faudrait aussi tenir compte du type de sédiment.',
 ['Nunes et coll. · Estuaires à mangrove','https://pubmed.ncbi.nlm.nih.gov/39002218/']),
 ecosystemSlide('cypris','estran-rocheux',2,'Estran','Avant la fixation','Larve cypris de balane',
 'Corps translucide en forme de goutte, avec un point sombre et une barre de 0,5 mm.',
 'La larve nage avant de se fixer. Compare sa longueur à la barre en bas à gauche. Combien de fois la barre tient-elle entre ses deux extrémités ?',
 [[.56,.60,'Tache sombre'],[.24,.88,'Échelle de 0,5 mm']],
 'Quel ordre de grandeur obtiens-tu ?',['0,1 mm','1 mm','10 mm'],1,
 'Le grand axe représente un peu plus de deux barres, soit environ 1,1 mm. La répartition des adultes sur le rivage dépend en partie des endroits où les larves se fixent.',
 'La barre et la larve grandissent ensemble au zoom. Cette vue ne permet pas de prévoir le site de fixation ni la survie après fixation.'),
 ecosystemSlide('kelp','forets-kelp',0,'Kelp','Une forêt à ses débuts','Saccharina latissima',
 'Six vues. En b, de petits points dorés bordent un tissu brun. En f, une structure dressée est attachée à un filament.',
 'Agrandis b. Les sporanges (sp) libèrent de minuscules spores. Compare avec f, où les triangles désignent de très jeunes algues issues de la reproduction sexuée.',
 [[.735,.18,'b · spores libérées'],[.68,.8,'f · jeune sporophyte']],
 'Après la disparition des grandes lames, que pourrait manquer un relevé de surface ?',['Des stades microscopiques','La couleur du ciel','La hauteur des vagues'],0,
 'Les spores donnent des gamétophytes, visibles en d et e. Après fécondation apparaît le jeune sporophyte, stade qui formera la grande algue. La canopée ne révèle donc pas tous les stades présents.',
 'La planche réunit plusieurs observations à différentes échelles. Elle ne suit pas une seule spore et ne garantit pas la reconstitution de la forêt.',
 ['Goecke et coll. · Figure 2','https://doi.org/10.1007/s10126-022-10137-9']),
 ecosystemSlide('glace','banquise-australe',1,'Banquise','Une diatomée polaire','Fragilariopsis cylindrus',
 'Une forme allongée en diagonale sur fond noir avec une barre de 5 micromètres.',
 'Repère les deux extrémités de la cellule. Compare sa longueur à la barre de 5 µm en bas à droite. Cette diatomée peut vivre dans la glace de mer.',
 [[.16,.71,'Extrémité inférieure'],[.79,.955,'Barre de 5 µm']],
 'La cellule mesure environ quatre barres. Quelle est sa longueur approximative ?',['4 µm','5 µm','20 µm'],2,
 'Quatre fois 5 µm donnent environ 20 µm. Pour étudier les ressources disponibles pour le krill, il faudrait aussi connaître l’abondance de ces algues au fil des saisons.',
 'La photo documente la forme d’une cellule. Elle ne date pas la floraison et ne localise pas le prélèvement en Antarctique.',
 ['Fragilariopsis cylindrus et la vie au froid','https://pubmed.ncbi.nlm.nih.gov/36856453/']),
 ecosystemSlide('pelagos','haute-mer',2,'Haute mer','Une armure de plaques','Emiliania huxleyi',
 'Deux vues électroniques. Une sphère faite de plaques ovales à gauche et une plaque isolée à droite.',
 'Cherche sur la sphère un motif ressemblant à la plaque de droite. Les plaques calcaires de cette algue unicellulaire sont appelées coccolithes.',
 [[.23,.54,'Plaques assemblées'],[.76,.52,'Plaque isolée']],
 'Que représente la vue de droite ?',['Une colonie','Un coccolithe','Un pixel satellite'],1,
 'Plusieurs coccolithes entourent une seule cellule. Une plaque détachée reste une particule qui peut diffuser la lumière. Une mesure optique de surface ne compte donc pas directement les cellules.',
 'Les deux vues n’ont pas nécessairement la même échelle. Elles ne mesurent pas la production de carbone.',
 ['Neukermans et Fournier · Diffusion de la lumière','https://doi.org/10.3389/fmars.2018.00146']),
 ecosystemSlide('benthos','plaines-abyssales',1,'Abysses','Des loges sur le fond','Foraminifères benthiques',
 'Quatre vues sur fond noir. À gauche, plusieurs renflements dessinent des spirales. En bas à droite, ils composent une forme allongée.',
 'Compare les contours en haut à gauche et en bas à droite. Suis les séparations entre les loges de chaque enveloppe, appelée test.',
 [[.24,.23,'Loges en spirale'],[.76,.74,'Loges étagées']],
 'Que peut-on décrire avec cette seule planche ?',['La disposition des loges','La profondeur du prélèvement','La quantité de nourriture reçue'],0,
 'Le test d’un seul foraminifère peut comporter plusieurs loges. Leur disposition varie entre ces spécimens benthiques, qui vivent sur le fond ou dans le sédiment.',
 'Benthique ne signifie pas forcément abyssal. Ces exemples de l’USGS ne prouvent pas une origine abyssale. Pour étudier les apports alimentaires, il faudrait mesurer aussi le flux de particules.')
);

const cycleThreeStart=scopeSlides.length;
const scopeSession={index:0,answers:[]};
function showMicroscope(){
 const state=scopeSession,i=state.index,s=scopeSlides[i],p=s.photo;
 const levels=['Essentiel','Universitaire','Recherche'];
 const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 const fourth=i>=cycleFourStart,third=i>=cycleThreeStart,second=i>=cycleOneSize,start=fourth?cycleFourStart:third?cycleThreeStart:second?cycleOneSize:0,end=fourth?scopeSlides.length:third?cycleFourStart:second?cycleThreeStart:cycleOneSize,total=end-start;
 const score=()=>scopeSlides.slice(start,end).filter((x,j)=>state.answers[start+j]===x.answer).length;
 const indices=second?Array.from({length:total},(_,j)=>start+j):[i-i%2,i-i%2+1];
 v.innerHTML=`<section class="au-scope">
 <button data-campus-click="go|11">Retour au Campus</button>
 <h2 tabindex="-1">Microscope virtuel</h2>
 <nav class="scope-row" aria-label="Cycle de biologie marine">
 <button data-cycle="0" aria-pressed="${!second}">Cycle I · Plancton</button>
 <button data-cycle="1" aria-pressed="${second&&!third}">Cycle II · Écosystèmes</button>
 <button data-cycle="2" aria-pressed="${third&&!fourth}">Cycle III · Stratégies</button>
 <button data-cycle="3" aria-pressed="${fourth}">Cycle IV · Océan</button></nav>
 ${second?'<h3>Cours '+(i-cycleOneSize+9)+' · '+s.habitat+'</h3>':`
 <div class="scope-row">${levels.map((level,j)=>`<button data-slide="${j*2}" aria-pressed="${Math.floor(i/2)===j}">${level}</button>`).join('')}</div>`}
 <div class="scope-row">${indices.map(j=>`<button data-slide="${j}" aria-pressed="${i===j}">${second?scopeSlides[j].habitat:'Lame '+(j+1)}${state.answers[j]===scopeSlides[j].answer?' ✓':''}</button>`).join('')}</div>
 ${third?'<p><strong>Observation comparée · Schéma simulé hors échelle</strong></p>':''}<p>${s.task}</p>
 <canvas width="960" height="720" tabindex="0" role="img" aria-label="${s.alt} Utilise les flèches pour déplacer la vue agrandie."></canvas>
 <div class="scope-row"><button data-zoom="-1" aria-label="Réduire">−</button><output></output><button data-zoom="1" aria-label="Agrandir">+</button><button data-reset>Vue entière</button></div>
 <small>Zoom numérique · Fais glisser la vue agrandie ou utilise les flèches. Le zoom ne donne pas la taille réelle.</small>
 <details><summary>Repères guidés</summary>${s.points.map((pt,j)=>`<button data-point="${j}">${pt[2]}</button>`).join(' ')}</details>
 ${third?'<p>Schéma original · Academia Universalis</p>':`<details><summary>Crédit et licence</summary>${link(p.source,p.file)} · ${p.credit} · ${p.rights?link(p.rights,p.label):p.label}. WebP adapté.</details>`}
 <form class="card"><h3>Mon hypothèse</h3><fieldset><legend>${s.question}</legend>
 ${s.options.map((x,j)=>`<label><input type="radio" name="choice" value="${j}" required> ${x}</label>`).join('')}</fieldset>
 <button type="submit">Vérifier mon hypothèse</button></form>
 <div class="scope-result" tabindex="-1"></div>
 <p class="scope-score"></p>
 <button data-restart>Recommencer ce cycle</button></section>`;
 const root=v.querySelector('.au-scope'),q=sel=>root.querySelector(sel);
 function move(j){
  state.index=j;showMicroscope();
  const heading=v.querySelector('.au-scope h2');
  heading.focus();heading.scrollIntoView({block:'center'});
 }
 root.querySelectorAll('[data-cycle]').forEach(b=>b.onclick=()=>move([0,cycleOneSize,cycleThreeStart,cycleFourStart][+b.dataset.cycle]));
 root.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>move(+b.dataset.slide));
 q('[data-restart]').onclick=()=>{state.answers.fill(undefined,start,end);move(start);};
 mountScopeImage(root,s);
 const form=q('form'),result=q('.scope-result');
 function feedback(){
  const choice=state.answers[i],ok=choice===s.answer;
  q('.scope-score').textContent=score()+' / '+total+' observations résolues · Entraînement temporaire, sans effet sur tes notes.';
  if(choice===undefined)return;
  form.elements.choice.value=String(choice);
  q('fieldset').disabled=true;q('[type=submit]').hidden=true;
  result.innerHTML=`<h3>${ok?'Bien vu !':'À revoir'} · ${s.title}</h3>
   <p><strong>${s.options[s.answer]}</strong> · <i>${s.name}</i></p><p>${s.why}</p>
   <p><strong>Limite de l’observation</strong> · ${s.limit}</p>
   <p>${link(s.ref[1],s.ref[0])}</p><button data-campus-click="spaceLesson|biologie-marine|${s.lesson}|marine-step-${s.step}">Revoir le cours</button>
   ${ok?'':'<button data-retry>Réessayer</button>'}
   ${score()===total?'<p>Toutes les observations du cycle sont résolues.</p>':'<button data-next>Observation suivante</button>'}`;
  if(!ok)q('[data-retry]').onclick=()=>{delete state.answers[i];move(i);};
  if(q('[data-next]'))q('[data-next]').onclick=()=>{
   let next=start+(i-start+1)%total;
   while(state.answers[next]===scopeSlides[next].answer)next=start+(next-start+1)%total;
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
 img.onload=draw;img.src=s.diagram||'data:image/webp;base64,'+s.photo.image;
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
