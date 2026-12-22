// Les rencontres sont des stations documentaires et non des aires de répartition.
const diveStops=[
 {start:0,z:20,zone:'Épipélagique',name:'Diatomées',habitat:'Pleine eau',
  scene:'Ces microalgues utilisent la lumière pour fabriquer de la matière organique. Leur enveloppe de silice dessine des motifs que tu peux examiner dans le microscope du cursus.',
  question:'Une eau très claire suffit-elle à garantir une forte production de microalgues ?',
  options:['Oui, la lumière suffit','Non, les nutriments comptent aussi'],
  correct:1,why:'Même en pleine lumière, un manque d’azote ou de phosphore peut limiter la croissance. Compare les deux facteurs dans le laboratoire du cours 1.',
  ref:['Diatoms of North America · Coscinodiscus','https://diatoms.org/genera/coscinodiscus/guide']},
 {start:200,z:700,zone:'Mésopélagique',name:'Vampire des abysses',habitat:'Pleine eau',
  scene:'Vampyroteuthis infernalis déploie deux filaments collants. Ils recueillent de minuscules débris qui tombent depuis les eaux de surface. On appelle cette pluie de particules la neige marine.',
  question:'Quelle observation soutient le mieux cette stratégie alimentaire ?',
  options:['Des débris sur les filaments','Une peau sombre'],
  correct:0,why:'Les débris constituent un indice direct de collecte. La couleur renseigne peu sur le régime alimentaire. Une partie de la production de surface nourrit ainsi les animaux plus bas.',
  ref:['MBARI · Vampire squid','https://www.mbari.org/animal/vampire-squid/']},
 {start:1000,z:2000,zone:'Bathypélagique',name:'Baudroie abyssale',habitat:'Pleine eau',
  scene:'Observe le filament au-dessus de la gueule. Chez de nombreuses femelles de baudroies abyssales, un leurre lumineux peut attirer des proies à portée des mâchoires.',
  question:'Un point lumineux à cette profondeur prouve-t-il que le soleil pénètre jusque-là ?',
  options:['Oui, il reste du soleil','Non, la lumière peut être produite sur place'],
  correct:1,why:'La bioluminescence est une émission de lumière par le vivant. Le capteur de cette simulation représente uniquement la lumière solaire descendante.',
  ref:['MBARI · Deep-sea anglerfish','https://www.mbari.org/animal/deep-sea-anglerfish/']},
 {start:4000,z:4500,zone:'Abyssale',name:'Cochon de mer',habitat:'Fond sédimentaire',
  scene:'Cette holothurie du genre Scotoplanes avance sur de longs pieds ambulacraires. Elle exploite la matière organique déposée sur les sédiments. La caméra s’est ici déplacée vers une plaine abyssale.',
  question:'À 4 500 m, un filet en pleine eau suffit-il pour recenser cette espèce ?',
  options:['Non, il faut observer le fond','Oui, la profondeur suffit'],
  correct:0,why:'La profondeur et le type d’habitat sont deux informations distinctes. Un animal benthique vit au contact du fond, que le filet peut ne jamais atteindre.',
  ref:['MBARI · Sea pig','https://www.mbari.org/animal/sea-pig/']},
 {start:6000,z:7900,zone:'Hadale',name:'Amphipode prédateur',habitat:'Fosse océanique',
  scene:'Dans la fosse d’Atacama, quatre spécimens de Dulcibella camanchaca ont été collectés à 7 902 m. Ce petit crustacé utilise des appendices préhensiles pour capturer d’autres amphipodes.',
  question:'Ces quatre captures permettent-elles de connaître sa densité dans toutes les fosses ?',
  options:['Oui, toutes les fosses se ressemblent','Non, il faut comparer plusieurs sites'],
  correct:1,why:'La collecte établit une présence locale. Pour comparer des densités, il faudrait mesurer l’effort d’échantillonnage et tenir compte des différences entre sites et engins.',
  ref:['Woods Hole Oceanographic Institution · Fosse d’Atacama','https://www.whoi.edu/press-room/news-release/dulcibella-camanchaca/']}
];
// Profil fictif de pleine mer stratifiée, interpolation linéaire par segments.
const diveTemperatures=[[0,23],[50,23],[200,16],[700,7],[1000,5],[2000,3],[4500,2],[8000,2]];
function diveReadings(z,k=.035){
 const end=diveTemperatures.findIndex(([depth],i)=>i>0&&depth>=z);
 const [a,t]=diveTemperatures[end-1],[b,u]=diveTemperatures[end];
 return {zone:diveStops.filter(s=>s.start<=z).length-1,pressure:marineDepthPressure(z),
  temp:t+(z-a)*(u-t)/(b-a),sun:100*Math.exp(-k*z),limit:Math.log(100)/k};
}

function diveIllustration(i){
 const repeat=(n,draw)=>Array.from({length:n},(_,j)=>draw(j)).join('');
 const cells=repeat(3,j=>`<g transform="translate(${[52,122,103][j]} ${[51,37,75][j]}) scale(${[1,.74,.46][j]})">
 <circle r="33" fill="#79582b" stroke="#ffe997" stroke-width="3"/><circle r="28" fill="#ce9638" stroke="#fff5aa"/>
 ${repeat(24,k=>`<path transform="rotate(${k*15})" d="M0 10V27" stroke="#fff3ac" stroke-width="3" stroke-dasharray="2 2"/>`)}
 <circle r="8" fill="#fbe79c"/></g>`);
 const squid=`<path d="M50 54Q19 81 5 31M58 67Q32 109 1 77" stroke="#ffd394" fill="none" stroke-width="1.8"/>
 <path d="M104 39Q121 3 143 17L137 38Q163 64 129 75L112 91L89 68Z" fill="#dd6e53"/>
 <path d="M74 34Q140 14 143 49Q141 79 72 69Q48 81 31 90L43 69L22 59L41 49L26 19Q55 29 74 34" fill="#a64048" stroke="#ffac7e" stroke-width="2"/>
 <path d="M76 48L29 21M73 53L24 59M73 58L33 88" stroke="#ff9970" stroke-width="3"/>
 <circle cx="87" cy="48" r="13" fill="#88e3ed"/><circle cx="85" cy="47" r="9" fill="#102039"/><circle cx="82" cy="43" r="3" fill="white"/>`;
 const fish=`<path d="M116 50L159 32L153 56L162 79L112 68" fill="#507799" stroke="#96caec"/>
 <path d="M32 44Q70 2 120 46L139 58Q104 99 53 89L22 71L70 68Z" fill="#284966" stroke="#99bbcf" stroke-width="2"/>
 <path d="M73 32Q39 -14 16 26" stroke="#a9eddc" stroke-width="2" fill="none"/>
 <circle cx="16" cy="26" r="15" fill="#8affda" opacity=".18"/><circle cx="16" cy="26" r="6" fill="#beffda"/>
 <path d="M92 59L119 72L101 77Z" fill="#87a9c1"/>
 <circle cx="68" cy="41" r="7" fill="#ffce78"/><circle cx="68" cy="41" r="4"/>
 ${repeat(6,j=>`<path d="M${31+j*6} 70l2 -${14-j} 3 ${14-j}M${34+j*5} ${46+j*3}l2 11 2 -9" fill="#faf6d8"/>`)}`;
 const pig=`<path d="M18 53Q22 26 55 27L39 6Q66 9 73 28H94L119 7L111 32Q157 40 146 62Q138 77 112 72H45Q18 71 18 53" fill="#e393a0" stroke="#ffd9cd" stroke-width="2"/>
 ${repeat(5,j=>`<path d="M${36+j*22} 61q8 20 -7 25" stroke="#ffc2be" stroke-width="9" stroke-linecap="round"/>`)}
 <path d="M29 51Q65 33 126 49" stroke="#ffcebd" stroke-width="7" stroke-dasharray="3 6" fill="none"/>`;
 const shrimp=`<path d="M44 38Q16 3 2 17M39 39Q17 29 3 45M89 71L100 91L82 81" fill="none" stroke="#ffe6aa" stroke-width="2"/>
 ${repeat(7,j=>`<g transform="translate(${40+j*14} ${41+(j-2)**2*1.6}) rotate(${j*9-19})">
 <path d="M-10 -14Q1 -22 13 -14L10 15L-7 12Z" fill="#ecd7ae" stroke="#a77752"/>
 <path d="M0 12L-7 22L5 32" stroke="#ffe7bc" fill="none" stroke-width="3"/></g>`)}
 <path d="M54 50L26 75L19 54L28 63L41 47M123 71L99 88L127 86L150 73Z" fill="#ffbb74"/>`;
 return `<svg viewBox="0 0 170 100" aria-hidden="true">${repeat(19,j=>`<circle cx="${j*83%169}" cy="${j*37%98}" r="${j%3*.55+.5}" fill="white" opacity=".38"/>`)}
 ${i>2?'<path d="M0 83Q38 77 90 87T170 80V100H0Z" fill="#636071"/>':''}
 ${[cells,squid,fish,pig,shrimp][i]}</svg>`;
}

function showDive(){
 const fmt=(n,d=0)=>n.toLocaleString('fr-FR',{maximumFractionDigits:d});
 const source=([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 v.innerHTML=`<section class="au-dive">
 <button data-campus-click="go|11">Retour au Campus</button>
 <h2>Plongée virtuelle</h2>
 <button data-missions>Cycle II · Huit missions scientifiques</button>
 <button data-strategies>Cycle III · Huit stratégies du vivant</button>
 <button data-avenir>Cycle IV · L’avenir de l’océan</button>
 <h3>Cycle I · La colonne d’eau</h3>
 <p>Choisis une station ou déplace la sonde. À quelle profondeur la lumière du soleil devient-elle trop faible pour soutenir la plupart des microalgues ?</p>
 <div class="dive-levels" role="group" aria-label="Niveau de lecture">${['Essentiel','Universitaire','Recherche'].map((l,i)=>`<button data-dive-level="${i}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
 <div class="dive-dial">
 <label for="dive-depth">Sonde · <output for="dive-depth"></output></label>
 <input id="dive-depth" type="range" min="0" max="8000" value="20" step="10">
 <div class="dive-values">${['Pression','Température','Soleil restant'].map(t=>`<div><small>${t}</small><strong></strong></div>`).join('')}</div>
 </div>
 <label class="dive-water" hidden>Transparence de l’eau<select id="dive-water"><option value="0.035">Claire</option><option value="0.07">Intermédiaire</option><option value="0.14">Trouble</option></select></label>
 <div class="dive-column" role="group" aria-label="Cinq stations, échelle verticale variable">
 ${diveStops.map((s,i)=>`<button data-stop="${i}" aria-label="${s.zone}, station à ${s.z} mètres, ${s.name}">
 <span><strong>${s.zone}</strong><small>${fmt(s.start)} – ${fmt(diveStops[i+1]?.start||8000)} m</small></span>${diveIllustration(i)}</button>`).join('')}
 </div>
 <small>Coupe schématique, sans échelle uniforme. La zone hadale se poursuit au-delà de 8 000 m. Les dessins sont agrandis et éclairés pour l’observation.</small>
 <p class="dive-reading" role="status"></p>
 <article class="card dive-stop"></article>
 <section class="card dive-uni" hidden><h3>Interpréter les mesures</h3>
 <p>La pression absolue inclut l’atmosphère. On ajoute environ 1 bar par tranche de 10 m. Cette approximation ignore les changements de densité et ne sert pas à préparer une plongée réelle.</p>
 <p>Compare 50, 200 et 700 m. La température baisse rapidement dans la thermocline, puis plus lentement en profondeur. Le profil simulé représente une mer stratifiée fictive.</p>
 <p>Le seuil de 1 % de lumière de surface est un repère pour la photosynthèse. Il varie avec la transparence et ne coïncide pas forcément avec la limite conventionnelle de 200 m.</p></section>
 <section class="card dive-research" hidden><h3>Comparer deux eaux</h3>
 <p>Place la sonde à 100 m. Passe d’une eau claire à une eau trouble. Quelles grandeurs changent quand seule l’atténuation optique varie ?</p>
 <p class="dive-k"></p>
 <details><summary>Calcul et interprétation</summary><p>Le pourcentage de lumière descendante vaut 100 × exp(−Kz), avec z en mètres. Pour atteindre 1 %, on résout z = ln(100) / K. Doubler K divise cette profondeur par deux. La pression et la température restent identiques dans cette expérience.</p>
 <p>Les trois coefficients sont fictifs et constants. En mer, la longueur d’onde, les particules et la profondeur modifient l’atténuation. Les couleurs de la coupe désignent les zones et ne mesurent pas la lumière.</p></details></section>
 <p><small>Profil simulé et rencontres provenant de plusieurs régions. Chaque espèce illustre une station précise, sans représenter toute la zone.</small></p>
 <details><summary>Sources océanographiques</summary>
 ${[['NOAA · Lumière','https://oceanexplorer.noaa.gov/ocean-fact/light-distributed/'],['NOAA · Pression','https://oceanservice.noaa.gov/facts/pressure.html'],['NOAA · Thermocline','https://oceanservice.noaa.gov/facts/thermocline.html'],['WHOI · Zones océaniques','https://www.whoi.edu/ocean-elevator/index.html'],['NASA · Optique marine (PDF)','https://oceancolor.gsfc.nasa.gov/files/resources/docs/protocols/Protocols_Ver4_VolVI.pdf']].map(ref=>'<p>'+source(ref)+'</p>').join('')}</details>
 <button data-campus-click="spaceLesson|biologie-marine|ocean-monde-vivant|marine-lab">Cours 1 · Explorer la colonne d’eau</button></section>`;
 const root=v.querySelector('.au-dive'),q=s=>root.querySelector(s);
 q('[data-avenir]').onclick=()=>showSpace('Plongée virtuelle','avenir');
 q('[data-strategies]').onclick=()=>showSpace('Plongée virtuelle','strategies');
 q('[data-missions]').onclick=()=>showSpace('Plongée virtuelle','missions');
 const slider=q('#dive-depth'),water=q('#dive-water'),buttons=[...root.querySelectorAll('[data-stop]')];
 const answers=[];
 let active=-1,level=0;
 function station(i){
  const s=diveStops[i],panel=q('.dive-stop');
  panel.innerHTML=`<small>Station à ${fmt(s.z)} m · ${s.habitat}</small>
   <h3>${s.name}</h3><p>${s.scene}</p>
   <p>${source(s.ref)}</p><h4>${s.question}</h4>
   ${s.options.map((o,j)=>`<button data-dive-choice="${j}">${o}</button>`).join('')}
   <p role="status" class="dive-feedback"></p>
   <button data-dive-next>${i===4?'Remonter à la première station':'Station suivante'}</button>`;
  function answer(j){
   answers[i]=j;
   panel.querySelectorAll('[data-dive-choice]').forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)));
   q('.dive-feedback').textContent=(j===s.correct?'Bien vu. ':'À revoir. ')+s.why;
  }
  panel.querySelectorAll('[data-dive-choice]').forEach((b,j)=>b.onclick=()=>answer(j));
  if(answers[i]!==undefined)answer(answers[i]);
  q('[data-dive-next]').onclick=()=>{choose((i+1)%5);slider.focus({preventScroll:true});q('.dive-dial').scrollIntoView({block:'center'});};
 }
 function draw(){
  const z=+slider.value,k=level===2?+water.value:.035,r=diveReadings(z,k),s=diveStops[r.zone];
  q('output').textContent=fmt(z)+' m · '+s.zone;
  slider.setAttribute('aria-valuetext',fmt(z)+' mètres, zone '+s.zone);
  const values=[fmt(r.pressure)+(r.pressure===1?' bar':' bars'),fmt(r.temp,1)+' °C',r.sun<.01?'< 0,01 %':fmt(r.sun,2)+' %'];
  root.querySelectorAll('.dive-values strong').forEach((el,j)=>el.textContent=values[j]);
  q('.dive-reading').textContent=z>=1000?'Le soleil ne fournit plus de lumière significative. Des organismes peuvent encore produire leur propre lumière.':z>r.limit?'La lumière solaire est sous le seuil indicatif de 1 %.':'Il reste au moins 1 % de la lumière de surface. Les nutriments peuvent encore limiter la production.';
  q('.dive-k').textContent='K = '+fmt(k,3)+' m⁻¹ · seuil de 1 % à '+fmt(r.limit,1)+' m.';
  if(active!==r.zone){
   active=r.zone;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));station(active);
  }
 }
 function choose(i){slider.value=diveStops[i].z;draw();}
 buttons.forEach((b,i)=>b.onclick=()=>choose(i));
 const levels=root.querySelectorAll('[data-dive-level]');
 levels.forEach((b,i)=>b.onclick=()=>{
  level=i;levels.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  q('.dive-uni').hidden=!i;q('.dive-research').hidden=q('.dive-water').hidden=i!==2;draw();
 });
 slider.oninput=water.onchange=draw;draw();
}
