// Indices pédagogiques de biomasse, sans unité. Ordre des groupes du bas vers le haut.
const webGroups=['Phytoplancton','Zooplancton','Sprat','Hareng','Morue'];
const webCases=[
 {title:'Disparition du prédateur',target:4,loss:100,observe:0,
  prompt:'La morue disparaît. Après propagation des effets, que devient le phytoplancton ?',
  why:'Les sprats et les harengs subissent moins de prédation. Plus nombreux dans ce modèle, ils consomment davantage de zooplancton. Le phytoplancton, moins brouté, augmente. La morue agit donc sur lui sans le manger.',
  caveat:'En Baltique, le sprat a joué un rôle majeur. Le hareng n’a pas suivi la même trajectoire. Les deux espèces ne sont pas interchangeables.'},
 {title:'Surpêche du sprat',target:2,loss:70,observe:3,
  prompt:'Les prélèvements maintiennent le sprat à un niveau bas. Comment réagit le hareng ?',
  why:'Les sprats consomment moins de zooplancton au total. Le hareng trouve davantage de nourriture. La morue perd une partie de ses proies et exerce moins de pression sur le hareng. Ces deux effets favorisent ici le hareng.',
  caveat:'On impose une baisse du stock de sprats, sans calculer le rendement de la pêche. Dans la nature, la morue pourrait reporter sa chasse sur le hareng.'},
 {title:'Recul du phytoplancton',target:0,loss:50,observe:4,
  prompt:'Le phytoplancton reste moins abondant. Quel effet atteint la morue ?',
  why:'Le zooplancton dispose de moins de nourriture. Les deux poissons qui le consomment diminuent à leur tour. La morue trouve alors moins de proies. Cette cascade remonte le réseau depuis sa base.',
  caveat:'Une biomasse faible peut aussi résulter d’un broutage intense. Ici la baisse est imposée. Le modèle ne permet pas de déduire la production primaire à partir de la seule biomasse.'}
];
function marineCascade(scenario,loss,weight=.7){
 const target=webCases[scenario].target;
 const x=[0,0,0,0,0];
 x[target]=-loss;
 const rows=[x];
 for(let t=1;t<=12;t++){
  const [p,z,s,h,c]=rows[t-1],fish=weight*s+(1-weight)*h;
  const next=[.4*p-.24*z,.4*z+.32*p-.24*fish,.4*s+.32*z-.24*c,
              .4*h+.32*z-.12*c,.4*c+.32*fish];
  next[target]=-loss;
  rows.push(next);
 }
 return rows.map(row=>row.map(d=>100+d));
}

function marineWebDiagram(row,target){
 const centers=[[170,354],[170,248],[82,142],[258,142],[170,36]];
 const arrows=['M170 319V288','M145 213L111 181','M195 213L229 181','M107 107L141 75','M233 107L199 75'];
 const fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
 const descriptions=webGroups.map((name,j)=>name+' '+fmt(row[j]));
 return `<svg viewBox="0 0 340 392" role="img" aria-label="${descriptions.join(', ')}. Le zooplancton mange le phytoplancton. Sprat et hareng mangent le zooplancton. La morue mange ces deux poissons.">
 <defs><marker id="web-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="#59a6a4" d="M0 0L6 3L0 6Z"/></marker></defs>
 ${arrows.map(d=>`<path d="${d}" stroke="#59a6a4" stroke-width="3" marker-end="url(#web-arrow)"/>`).join('')}
 ${centers.map(([x,y],j)=>{
   const delta=row[j]-100,sign=delta>0?'↑':delta<0?'↓':'=';
   const color=delta>0?'#00645a':delta<0?'#883921':'#234763';
   return `<g transform="translate(${x} ${y})" text-anchor="middle" fill="white">
    <rect x="-78" y="-33" width="156" height="66" rx="14" fill="${color}" stroke="${j===target?'#ebb94b':'none'}" stroke-width="4"/>
    <text y="-6" font-size="16" font-weight="600">${webGroups[j]}</text>
    <text y="19" font-size="20" font-weight="700">${sign} ${fmt(row[j])}</text></g>`;
 }).join('')}</svg>`;
}

function showMarineWeb(){
 v.innerHTML=`<section class="web-lab">
 <button data-campus-click="go|11">Retour au Campus</button>
 <h2>Réseaux trophiques marins</h2>
 <p>Cycle I · Que se passe-t-il quand une ressource ou un prédateur se raréfie ?</p>
 <div class="web-levels" role="group" aria-label="Niveau de lecture">${['Essentiel','Universitaire','Recherche'].map((l,i)=>`<button data-web-level="${i}" aria-pressed="${i===0}">${l}</button>`).join('')}</div>
 <p class="web-hint" role="status">Choisis une expérience et formule ton hypothèse pour révéler le schéma.</p>
 <label>Expérience<select id="web-case">${webCases.map((s,i)=>`<option value="${i}">${s.title}</option>`).join('')}</select></label>
 <div class="card web-question"></div>
 <div class="web-results" hidden>
 <h3 tabindex="-1">Observer la cascade</h3>
 <p class="web-verdict"></p>
 <p>Chaque groupe part de 100. Le cadre doré désigne le groupe modifié. Les flèches vont de la proie au consommateur.</p>
 <div class="web-controls">
 <label><span id="web-loss-label"></span> <output for="web-loss"></output><input id="web-loss" type="range" min="0" max="100" step="5"></label>
 <label hidden>Poids du sprat dans les interactions <output for="web-weight"></output><input id="web-weight" type="range" min="30" max="90" value="70" step="10"></label>
 <label>Étape <output for="web-time"></output><input type="range" id="web-time" min="0" max="12" value="12"></label>
 </div>
 <div class="web-figure"></div>
 <div class="web-levels"><button data-web-prev>− 1 étape</button><button data-web-next>+ 1 étape</button><button data-web-reset>Réinitialiser</button></div>
 <p class="web-result" role="status"></p>
 <div class="card web-answer"></div>
 <div class="card web-theory" hidden><h3>Lire les résultats</h3>
 <p>Un indice de 80 représente une biomasse inférieure de 20 % à la référence du groupe. Deux indices identiques peuvent correspondre à des masses très différentes. À l’étape 0, seule la perturbation est appliquée. Chaque étape suivante propage les effets d’un lien supplémentaire.</p>
 <p>La prédation exerce un contrôle descendant. La disponibilité des ressources exerce un contrôle ascendant. Compare les étapes 1 et 3 pour séparer effets directs et indirects.</p></div>
 <div class="card web-research" hidden><h3>Tester une hypothèse du modèle</h3>
 <p>Choisis la surpêche du sprat. Fixe sa baisse à 70 % et compare la morue à l’étape 12 pour un poids du sprat de 30 puis 90 %. Quel paramètre faudrait-il mesurer en mer ?</p>
 <details><summary>Interprétation et équations</summary><p>Plus le sprat pèse dans le régime de la morue, plus son recul pénalise le prédateur. Il faudrait vérifier les régimes alimentaires et la capacité de la morue à changer de proie. Le même poids sert ici pour la consommation de zooplancton et pour le régime de la morue. Cette simplification confond deux mécanismes.</p>
 <p>Chaque lettre désigne l’écart à 100. P et Z représentent les deux planctons, S le sprat, H le hareng, M la morue. Avec le poids w exprimé en fraction, F = wS + (1 − w)H. Les cinq valeurs sont actualisées simultanément à partir de l’étape précédente.</p>
 <p>P′ = 0,4P − 0,24Z<br>Z′ = 0,4Z + 0,32P − 0,24F<br>S′ = 0,4S + 0,32Z − 0,24M<br>H′ = 0,4H + 0,32Z − 0,12M<br>M′ = 0,4M + 0,32F</p>
 <p>Le groupe perturbé garde son écart imposé. Les coefficients sont fictifs. Ces équations ne décrivent ni un bilan de matière ni un calendrier réel.</p></details></div>
 </div>
 <p><small>Simulation pédagogique inspirée de la Baltique. Les indices sont fictifs et ne prédisent aucune population réelle.</small></p>
 <details><summary>Études et limites du modèle</summary>
 <p><a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2587786/">Casini et al. (2008) · Mer Baltique</a> ont étudié la cascade estivale associée au recul de la morue. La disparition complète est une expérience de pensée.</p>
 <p><a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5338393/">Stock et al. (2017) · Productivité et pêche</a> montrent l’importance des transferts trophiques pour relier productivité et captures. Notre réseau omet notamment les autres proies, la température et les migrations.</p></details>
 <button data-campus-click="spaceLesson|biologie-marine|reseaux-trophiques|marine-lab">Cours 8 · Transferts et position trophique</button>
 </section>`;
 const root=v.querySelector('.web-lab'),q=sel=>root.querySelector(sel);
 const select=q('#web-case'),loss=q('#web-loss'),time=q('#web-time'),weight=q('#web-weight');
 const levels=root.querySelectorAll('[data-web-level]');
 let level=0;
 function draw(){
  const index=+select.value,s=webCases[index],step=+time.value;
  const row=marineCascade(index,+loss.value,level===2?weight.value/100:.7)[step];
  q('#web-loss-label').textContent='Baisse imposée · '+webGroups[s.target];
  q('[for=web-loss]').textContent=loss.value+' %';
  q('[for=web-time]').textContent=step+' / 12';
  q('[for=web-weight]').textContent=weight.value+' %';
  q('.web-figure').innerHTML=marineWebDiagram(row,s.target);
  q('[data-web-prev]').disabled=step===0;
  q('[data-web-next]').disabled=step===12;
  const diff=row[s.observe]-100;
  q('.web-result').textContent=!+loss.value?'Témoin · Les cinq indices restent à 100.':
   webGroups[s.observe]+' · '+(diff===0?'aucun changement à cette étape.':(diff>0?'hausse de ':'baisse de ')+Math.abs(diff).toLocaleString('fr-FR',{maximumFractionDigits:2})+' % par rapport au témoin.');
 }
 function reset(){
  loss.value=webCases[select.value].loss;time.value=12;weight.value=70;draw();
 }
 function ask(){
  const index=+select.value,s=webCases[index];
  q('.web-results').hidden=true;
  q('.web-question').innerHTML=`<h3>Ton hypothèse</h3><p>${s.prompt}</p>
   <p>${webGroups[s.target]} · baisse imposée de ${s.loss} %</p>
   <div class="web-levels">${['Baisse','Stabilité','Hausse'].map((word,i)=>`<button data-prediction="${i-1}">${word}</button>`).join('')}</div>`;
  root.querySelectorAll('[data-prediction]').forEach(b=>b.onclick=()=>{
   reset();
   const final=marineCascade(index,s.loss)[12][s.observe],direction=Math.sign(final-100);
   const ok=+b.dataset.prediction===direction;
   q('.web-verdict').textContent=(ok?'Hypothèse confirmée. ':'Hypothèse à revoir. ')+webGroups[s.observe]+' · '+(direction>0?'hausse':'baisse')+' à l’étape 12 avec les réglages de départ.';
   q('.web-answer').innerHTML=`<h3>${ok?'Hypothèse confirmée':'Hypothèse à revoir'}</h3>
    <p>Pour la baisse initiale de ${s.loss} % et les réglages de départ, à l’étape 12, l’indice du groupe « ${webGroups[s.observe]} » passe de 100 à ${final.toLocaleString('fr-FR',{maximumFractionDigits:2})}.</p>
    <p>${s.why}</p><p><strong>Limite</strong> · ${s.caveat}</p>`;
   q('.web-results').hidden=false;
   const h=q('.web-results h3');h.focus({preventScroll:true});h.scrollIntoView({block:'center'});
  });
 }
 levels.forEach((b,i)=>b.onclick=()=>{
  q('.web-hint').textContent=['Choisis une expérience et formule ton hypothèse pour révéler le schéma.','Après ton hypothèse, compare les étapes 1 et 3 pour distinguer effets directs et indirects.','Après ton hypothèse, modifie le poids du sprat et confronte les résultats aux équations.'][i];
  level=i;levels.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
  q('.web-theory').hidden=i===0;q('.web-research').hidden=weight.closest('label').hidden=i!==2;
  if(!q('.web-results').hidden)draw();
 });
 select.onchange=ask;
 loss.oninput=time.oninput=weight.oninput=draw;
 q('[data-web-prev]').onclick=()=>{time.stepDown();draw();};
 q('[data-web-next]').onclick=()=>{time.stepUp();draw();};
 q('[data-web-reset]').onclick=reset;
 ask();
}
