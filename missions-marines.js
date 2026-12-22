// Les trois stations et leurs mesures sont fictives. Les références portent sur les mécanismes.
const marineSurveys=[
{
 title:'Les trouées de l’herbier',gear:'Grille photographique',source:1,
 aim:'L’herbier est-il moins couvrant à proximité des mouillages ?',
 protocol:'À 6 m de profondeur, superpose à chaque photo une grille de 50 intersections. Compte une intersection quand son centre touche une feuille de posidonie.',
 sites:[['A · Anse abritée','Les feuilles se rejoignent au-dessus du sable.',40],['B · Chenal','Deux langues de sable coupent la prairie.',32],['C · Mouillages','Des bandes de sable séparent les faisceaux.',23]],
 unit:'points sur 50',task:'Quelle est la couverture au site C, en % ?',suffix:'%',example:'Points sur feuilles ÷ 50 × 100. Avec 15 points, on obtient 30 %.',
 result:46,work:'23 ÷ 50 × 100 = 46 %. A et B couvrent 80 % et 64 %. L’écart entre A et C atteint 34 points de pourcentage.',
 choices:['Les ancres expliquent toutes les trouées.','La couverture est plus faible près des mouillages dans ce relevé.','Les trois photos montrent la même couverture.'],correct:1,
 report:'Le couvert diminue de A à C. Les ancres peuvent arracher des faisceaux, mais le fond et la houle diffèrent peut-être aussi. Comparer plusieurs zones similaires avant et après la pose de bouées, avec des zones témoins.'
},
{
 title:'Un récif qui pâlit',gear:'Suivi photographique',source:1,
 aim:'La proportion de colonies pâles revient-elle à son niveau initial après un épisode chaud ?',
 protocol:'Photographie les mêmes 40 colonies vivantes à 5 m, avec une charte de couleur. Relève les colonies dont une large surface pâlit. Ne compte pas les seules pointes claires de croissance.',
 sites:[['A · Avant','Quelques colonies ont perdu leur couleur sur de larges plages.',4],['B · Pic chaud','Des branches entières deviennent claires.',24],['C · Six semaines après','La coloration est revenue sur une partie des colonies.',10]],
 unit:'pâles sur 40',task:'De combien de points le pourcentage de colonies pâles baisse-t-il de B à C ?',suffix:'points',example:'Soustrais les pourcentages. Passer de 18 à 10 sur 40 donne (18 − 10) ÷ 40 × 100 = 20 points.',
 result:35,work:'24 ÷ 40 = 60 % et 10 ÷ 40 = 25 %. La baisse est de 35 points. Avant le pic, 4 sur 40 représentaient 10 %.',
 choices:['Toutes les colonies pâles sont mortes.','Le récif a complètement récupéré.','Le pâlissement recule mais reste plus fréquent qu’avant.'],correct:2,
 report:'À C, le pâlissement dépasse encore le niveau initial de 15 points. La perte de symbiotes peut être réversible. Suivre les mêmes individus plus longtemps et vérifier le tissu vivant permettrait de distinguer récupération et mortalité.'
},
{
 title:'Le piège des racines',gear:'Collecteur de sédiments',source:0,
 aim:'Le dépôt de particules augmente-t-il au milieu des racines échasses ?',
 protocol:'Sur une même marée, récupère trois collecteurs horizontaux de 0,25 m². Les masses indiquées sont celles des sédiments secs, après retrait de la masse du récipient.',
 sites:[['A · Vasière nue','L’eau traverse une zone dégagée.',3],['B · Lisière','Quelques racines croisent le courant.',5],['C · Racines denses','Un réseau serré entoure le collecteur.',9]],
 unit:'g',task:'Quelle masse par mètre carré a été recueillie en C sur cette marée ?',suffix:'g/m²',example:'Masse ÷ surface. Avec 4 g sur 0,25 m², on obtient 16 g/m².',
 result:36,work:'9 ÷ 0,25 = 36 g/m². A reçoit 12 g/m², B en reçoit 20. Le dépôt en C est trois fois celui de A.',
 choices:['Le dépôt mesuré augmente avec la densité des racines.','Le dépôt est identique aux trois sites.','La mangrove gagnera nécessairement du terrain chaque année.'],correct:0,
 report:'Les racines peuvent ralentir l’eau et favoriser le dépôt. Une seule marée ne mesure pas le bilan annuel, qui dépend aussi des remises en suspension. Répéter à différentes marées en mesurant la vitesse du courant.'
},
{
 title:'Refuges à marée basse',gear:'Sonde de température',source:1,
 aim:'Une fissure ombragée reste-t-elle plus fraîche que la roche exposée ?',
 protocol:'À pied sur l’estran, compare trois sondes de contact placées à la même hauteur sur le rivage, deux heures après le retrait de l’eau. Les trois mesures concernent la surface de la roche.',
 sites:[['A · Plein soleil','La roche est sèche entre les patelles.',31],['B · Bord de flaque','La roche reste humide au bord de l’eau.',26],['C · Fissure','La surface est humide et ombragée.',22]],
 unit:'°C',task:'Quel est l’écart de température entre A et C ?',suffix:'°C',example:'Température la plus haute moins la plus basse. Entre 28 et 24 °C, l’écart vaut 4 °C.',
 result:9,work:'31 − 22 = 9 °C. Le bord de flaque donne une valeur intermédiaire.',
 choices:['La sonde mesure la température interne des patelles.','La fissure offre ici un microclimat plus frais.','L’ombre explique forcément tout l’écart.'],correct:1,
 report:'Les surfaces diffèrent malgré une durée d’émersion comparable. Humidité et ombrage peuvent agir ensemble. Pour isoler leur effet, comparer des surfaces sèches et humides au soleil et à l’ombre sur plusieurs marées.'
},
{
 title:'Sous la canopée',gear:'Capteur de lumière',source:0,
 aim:'Une trouée dans le kelp laisse-t-elle passer plus de lumière vers le fond ?',
 protocol:'À 8 m, mesure la lumière sous trois couverts. Chaque capteur est apparié à un capteur de référence au-dessus des lames, qui indique ici 400 unités au même instant.',
 sites:[['A · Forêt dense','Les lames se chevauchent.',40],['B · Lisière','La voûte est interrompue par endroits.',120],['C · Trouée','Un large espace sépare les stipes.',240]],
 unit:'unités',task:'Quel pourcentage de la lumière de référence atteint le fond en B ?',suffix:'%',example:'Mesure au fond ÷ 400 × 100. Avec 80 unités, le résultat est 20 %.',
 result:30,work:'120 ÷ 400 × 100 = 30 %. Le fond reçoit 10 % en A et 60 % en C.',
 choices:['Le fond de la trouée reçoit six fois la lumière du site dense.','Les oursins ont créé la trouée.','Toutes les algues poussent six fois plus vite en C.'],correct:0,
 report:'La lumière varie avec le couvert. Le relevé ne renseigne ni sur la cause de la trouée ni sur la croissance des algues. Répéter à profondeur et turbidité comparables, puis suivre les organismes du sous-étage.'
},
{
 title:'Sous la banquise',gear:'Caméra sous glace',source:1,
 aim:'Les jeunes krills sont-ils plus nombreux dans les images prises sous les plages riches en algues ?',
 protocol:'Pilote une caméra sous la glace. Pour chaque zone, examine cinq images de même surface, sans chevauchement. Le compteur donne le total de jeunes krills visibles dans les cinq champs.',
 sites:[['A · Glace claire','Peu de pigmentation sous la glace.',10],['B · Plages dispersées','Des taches brun-vert apparaissent.',25],['C · Plages étendues','Une grande partie du plafond est colorée.',45]],
 unit:'individus',task:'Combien de jeunes krills observes-tu en moyenne par image en C ?',suffix:'par image',example:'Total ÷ nombre d’images. Pour 15 individus sur 5 images, la moyenne vaut 3.',
 result:9,work:'45 ÷ 5 = 9 par image. On en observe en moyenne 2 en A et 5 en B.',
 choices:['Chaque image de C contient exactement neuf individus.','Toute la banquise abrite la même densité.','Les individus visibles sont plus nombreux en moyenne en C.'],correct:2,
 report:'L’association est compatible avec la consommation d’algues de glace par les jeunes krills. Leur regroupement en essaims peut aussi peser sur le comptage. Répéter les transects et mesurer la quantité d’algues à plusieurs dates.'
},
{
 title:'La couleur du large',gear:'Bouée et satellite',source:0,
 aim:'Les estimations satellitaires concordent-elles avec les prélèvements de surface ?',
 protocol:'Échantillonne au passage du satellite. La sonde indique la chlorophylle mesurée dans l’eau. Chaque observation précise l’estimation satellitaire en mg/m³ quand le ciel est dégagé.',
 sites:[['A · Eau claire','Satellite · 1,1 mg/m³.',1],['B · Sous un nuage','Satellite · aucune donnée exploitable.',1.4],['C · Eau chargée','Satellite · 3,0 mg/m³.',2]],
 unit:'mg/m³',task:'En C, de combien le satellite dépasse-t-il le prélèvement, en % de la mesure dans l’eau ?',suffix:'%',example:'(Satellite − eau) ÷ eau × 100. Si le satellite donne 6 et la sonde 5, l’écart relatif vaut 20 %.',
 result:50,work:'(3 − 2) ÷ 2 × 100 = 50 %. L’écart en A est de 10 %. En B, il ne peut pas être calculé.',
 choices:['Le nuage indique une chlorophylle nulle.','La surestimation relative est plus forte en C qu’en A.','La production de carbone a triplé.'],correct:1,
 report:'Le signal optique peut être modifié par d’autres particules. Deux paires de mesures ne suffisent pas à établir un biais général. Répéter par ciel clair et mesurer aussi la turbidité. Le pigment seul ne donne pas une vitesse de production.'
},
{
 title:'La neige des abysses',gear:'Sous-marin · pièges à particules',source:1,
 aim:'Quelle fraction du flux de carbone mesuré à 500 m atteint le piège profond ?',
 protocol:'Rejoins les trois balises dans la coupe de l’océan. Règle la profondeur et le cap horizontal, allume les projecteurs puis relève le flux journalier du piège. Les pièges sont décalés sur le dessin pour faciliter le pilotage. On suppose une même colonne d’eau et un régime stable.',
 sites:[['A · 500 m','De nombreux agrégats passent dans le faisceau.',80],['B · 2 000 m','Les particules sont plus dispersées.',32],['C · 4 100 m','Le piège est suspendu au-dessus de la plaine abyssale.',12]],
 unit:'mg C/m²/j',task:'Quel pourcentage du flux mesuré en A retrouve-t-on en C ?',suffix:'%',example:'Flux profond ÷ flux de référence × 100. Si 20 unités sur 100 atteignent le fond, le transfert vaut 20 %.',
 result:15,work:'12 ÷ 80 × 100 = 15 %. En B, 32 ÷ 80 × 100 = 40 %. Le flux diminue de 68 mg de carbone par m² et par jour entre A et C.',
 choices:['Le carbone manquant est intégralement stocké dans le fond.','Le piège mesure directement la photosynthèse à 4 100 m.','Une fraction du flux de surface exporté franchit les profondeurs intermédiaires.'],correct:2,
 report:'Le flux profond représente 15 % du flux à 500 m. La consommation et la décomposition pendant la descente peuvent réduire ce transfert. Des courants latéraux peuvent aussi déplacer les particules. Répéter les mesures sur plusieurs périodes et suivre les courants.'
}
];

function showMarineSurvey(id){
 const fourth=id==='avenir'||marineCycleFourIds.includes(id);
 const third=fourth||id==='strategies'||marineCycleThreeIds.includes(id);
 const ids=fourth?marineCycleFourIds:third?marineCycleThreeIds:marineCycleTwoIds,plates=fourth?oceanPlates:third?strategyPlates:ecosystemPlates;
 const surveys=fourth?oceanSurveys:third?strategySurveys:marineSurveys,start=fourth?25:third?17:9;
 const i=ids.indexOf(id);
 if(i<0){
  const count=ids.filter(key=>S.diveReports?.[key]?.submitted).length;
  v.innerHTML=`<section class="sea-mission"><button data-first>‹ Plongée du cycle I</button>
   <h2 tabindex="-1">Missions scientifiques</h2><p>Cycle ${fourth?'IV':third?'III':'II'} · ${count} / 8 comptes rendus terminés</p>
   <p>Choisis une mission. Propose une hypothèse, compare trois relevés puis confronte ton compte rendu au corrigé. Les observations et les mesures sont simulées.</p>
   <div class="sea-trips">${surveys.map((m,j)=>{
    const key=ids[j],record=S.diveReports?.[key];
    return `<button data-trip="${key}"><img alt="" src="${plates[key].images[2]}"><span><small>Cours ${start+j} · ${record?.submitted?'Terminé':record?'À reprendre':'À explorer'}</small><strong>${m.title}</strong>${m.gear}</span></button>`;
   }).join('')}</div></section>`;
  v.querySelector('[data-first]').onclick=()=>showSpace('Plongée virtuelle');
  v.querySelectorAll('[data-trip]').forEach(b=>b.onclick=()=>showSpace('Plongée virtuelle',b.dataset.trip));
  v.querySelector('h2').focus();return;
 }
 const m=surveys[i],plate=plates[id],source=(fourth?oceanReferences:third?strategyReferences:ecosystemSources)[i][m.source],deep=!third&&i===7;
 const record={sites:[],hyp:'',value:'',choice:-1,text:'',submitted:false,...S.diveReports?.[id]};
 let current=0,light=false,x=0,z=0;
 const num=n=>n.toLocaleString('fr-FR');
 const dock=[[1,500],[3,2000],[2,4100]];
 v.innerHTML=`<section class="sea-mission">
 <button data-all>‹ Les huit missions</button>
 <small>COURS ${start+i}　/　${plate.place}　·　Simulation</small>
 <h2 tabindex="-1">${m.title}</h2><p><strong>${m.aim}</strong></p>
 <label>Mon hypothèse avant les relevés<textarea name="hyp" maxlength="800" rows="2" placeholder="Je prévois que… parce que…"></textarea></label>
 <h3>1 · ${m.gear}</h3><p>${m.protocol}</p>
 <div class="sea-pane">
 ${deep?`<svg viewBox="0 0 360 245" role="img" aria-label="Coupe schématique de l’océan avec trois balises">
 <defs><linearGradient id="depth-bg" x2="0" y2="1"><stop stop-color="#14848d"/><stop offset=".4" stop-color="#0b4563"/><stop offset="1" stop-color="#020d22"/></linearGradient></defs>
 <rect width="360" height="245" fill="url(#depth-bg)"/>
 ${[0,1000,2000,3000,4000].map(n=>`<path d="M47 ${14+n*.05}h308" stroke="#fff4" stroke-dasharray="3 5"/><text x="5" y="${18+n*.05}" fill="white" font-size="12">${n} m</text>`).join('')}
 <path fill="#546068" d="M0 235Q55 222 109 235T203 232T360 234V245H0Z"/>
 <g data-sub><path data-beam d="M13 0L72 -17V17Z" fill="#fff6a788"/><rect x="-18" y="-6" width="32" height="12" rx="6" fill="#ffb534"/><rect x="-6" y="-11" width="11" height="7" rx="2" fill="#e38020"/><circle cx="7" r="4" fill="#08304b"/><path d="M-19 -7V7" stroke="white" stroke-width="3"/></g>
 ${dock.map(([p,d],j)=>`<g transform="translate(${70+p*61} ${14+d*.05})"><circle r="12" fill="none" stroke="#fff" stroke-width="2"/><text x="16" y="5" fill="#fff" font-size="15" font-weight="bold">${'ABC'[j]}</text></g>`).join('')}</svg>
 <strong data-position></strong>
 <label>Profondeur en mètres<input type="range" min="0" max="4200" step="100" value="0" data-depth></label>
 <div class="sea-controls"><button data-up>↑ 100 m</button><button data-down>↓ 100 m</button></div>
 <div class="sea-controls"><button data-west aria-label="Vers la gauche">←</button><button data-lamp>Projecteurs</button><button data-east aria-label="Vers la droite">→</button></div>
 <small>A · colonne 1 à 500 m<br>B · colonne 3 à 2 000 m<br>C · colonne 2 à 4 100 m</small>`:
 `<div class="sea-scene${third?' strategy-scene':''}"><img src="${plate.images[2]}" alt="${e(plate.caps[2])}"></div>
 <small>${third?'Schéma du mécanisme, hors échelle. Choisis A, B ou C pour lire les mesures simulées.':'Illustration du milieu, hors échelle. Utilise les mesures de la sonde pour les calculs.'}</small>
 <div class="sea-controls">${m.sites.map((s,j)=>`<button data-station="${j}">${'ABC'[j]}</button>`).join('')}</div>`}
 <div data-camera></div>
 <div data-reading aria-live="polite"></div><button data-log>Consigner ce relevé</button></div>
 <h3>2 · Journal de terrain <span data-total></span></h3><div data-table></div>
 <p data-unlock>Consigne les trois relevés pour ouvrir le compte rendu.</p>
 <form hidden><h3>3 · Compte rendu</h3>
 <p>${m.example}</p><label>${m.task} (${m.suffix})<input name="value" required maxlength="20" inputmode="decimal" autocomplete="off"></label>
 <fieldset><legend>Quelle conclusion les données appuient-elles ?</legend>${m.choices.map((s,j)=>`<label><input type="radio" name="choice" value="${j}" required> ${s}</label>`).join('')}</fieldset>
 <label>Ma conclusion<textarea name="text" maxlength="3000" rows="5" required placeholder="Compare deux mesures, reprends ton hypothèse et propose une vérification."></textarea></label>
 <button type="submit">Comparer au corrigé</button></form>
 <div data-result tabindex="-1"></div><p role="status" data-saved></p>
 <details><summary>Source et limites</summary><p>Les données et les stations sont fictives. Les illustrations proviennent de l’atlas pédagogique. Le document éclaire le phénomène étudié.</p><a href="${e(source[3])}" target="_blank" rel="noopener noreferrer">${e(source[0])} · ${e(source[1])}</a></details>
 <button data-campus-click="spaceLesson|biologie-marine|${id}|marine-step-${plate.step}">Revoir le cours ${i+start}</button>
 <button data-campus-click="marineAtlas|${fourth?'avenir-':third?'strategie-':'milieu-'}${id}">Atlas · ${plate.title}</button>
 </section>`;
 const root=v.querySelector('.sea-mission'),q=s=>root.querySelector(s);
 q('[data-all]').onclick=()=>showSpace('Plongée virtuelle',fourth?'avenir':third?'strategies':'missions');
 const form=q('form'),result=q('[data-result]');
 function saveReport(){
  const ok=auditSave({diveReports:{...S.diveReports,[id]:{...record,sites:[...record.sites]}}});
  q('[data-saved]').textContent=ok?'Enregistré sur cet appareil · hors notation.':'Enregistrement impossible. Garde cette page ouverte.';
 }
 function display(){
  if(deep){
   current=dock.findIndex(([p,d])=>x===p&&z===d);
   q('[data-position]').textContent='Colonne '+x+' · '+num(z)+' m';
   q('[data-sub]').setAttribute('transform',`translate(${70+x*61} ${14+z*.05})`);
   q('[data-beam]').setAttribute('opacity',light?1:0);
   q('[data-up]').disabled=z===0;q('[data-down]').disabled=z===4200;
   q('[data-west]').disabled=x===0;q('[data-east]').disabled=x===4;
   q('[data-lamp]').textContent=light?'Éteindre les feux':'Allumer les feux';
   q('[data-lamp]').setAttribute('aria-pressed',String(light));
  }else{
   q('.sea-scene img').style.transformOrigin=['left center','center','right center'][current];
   root.querySelectorAll('[data-station]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===current)));
  }
  const station=m.sites[current],ready=station&&(!deep||light),known=record.sites.includes(current);
  q('[data-camera]').innerHTML=deep&&ready&&current===2?
   `<img width="100%" src="${plate.images[2]}" alt="${e(plate.caps[2])}"><small>Caméra du fond · Poisson trépied. Reconstitution de l’atlas, hors échelle.</small>`:'';
  q('[data-reading]').innerHTML=ready?`<h4>${station[0]}</h4><p>${station[1]}</p><strong>${num(station[2])} ${m.unit}</strong>`:
    station?'Balise atteinte. Allume les projecteurs pour lire le piège.':'Ajuste la profondeur et la colonne pour rejoindre une balise.';
  q('[data-log]').disabled=!ready||known;q('[data-log]').textContent=known?'Relevé consigné':'Consigner ce relevé';
  q('[data-total]').textContent=record.sites.length+' / 3';
  const max=Math.max(...m.sites.map(row=>row[2]));
  q('[data-table]').innerHTML=m.sites.map(([name,,n],j)=>{
   const logged=record.sites.includes(j);
   return `<div><span>${name}</span><strong>${logged?num(n)+' '+m.unit:'—'}</strong>
    ${logged&&record.sites.length===3&&(fourth?true:third?i!==4:i!==3)?`<span aria-hidden="true" class="trip-bar" style="width:${100*n/max}%"></span>`:''}</div>`;
  }).join('');
  form.hidden=record.sites.length!==3;q('[data-unlock]').hidden=!form.hidden;
 }
 if(deep){
  q('[data-west]').onclick=()=>{x--;display();};q('[data-east]').onclick=()=>{x++;display();};
  const depth=q('[data-depth]');
  const changeDepth=n=>{depth.value=String(n);z=Number(depth.value);display();};
  q('[data-up]').onclick=()=>changeDepth(z-100);
  q('[data-down]').onclick=()=>changeDepth(z+100);
  depth.oninput=()=>changeDepth(depth.value);
  q('[data-lamp]').onclick=()=>{light=!light;display();};
 }else root.querySelectorAll('[data-station]').forEach(b=>b.onclick=()=>{current=Number(b.dataset.station);display();});
 q('[data-log]').onclick=()=>{record.sites.push(current);saveReport();display();};
 function correct(){
  const good=Number(record.value.trim().replace(',','.'))===m.result;
  result.innerHTML=`<article class="card"><h3>Correction</h3><strong>${good?'Calcul juste':'Calcul à revoir'}</strong><p>${m.work}</p>
   <strong>${record.choice===m.correct?'Interprétation juste':'Interprétation à revoir'}</strong><p>${m.choices[m.correct]}</p>
   <h4>Exemple de compte rendu</h4><p>${m.report}</p>
   <p>Relis ton texte. As-tu chiffré le constat, discuté ton hypothèse et précisé une limite ? Le texte libre est à comparer toi-même au modèle.</p></article>`;
 }
 for(const name of ['hyp','text','value']){
  const field=q('[name='+name+']');field.value=record[name];
  field.oninput=()=>{field.setCustomValidity('');record[name]=field.value;draft();};
 }
 form.elements.choice.value=String(record.choice);
 form.onchange=event=>{if(event.target.name==='choice'){record.choice=+event.target.value;draft();}};
 function draft(){record.submitted=false;result.replaceChildren();saveReport();}
 form.onsubmit=event=>{
  event.preventDefault();
  const invalid=!/^\d+([.,]\d+)?$/.test(record.value.trim())?form.elements.value:!record.text.trim()?form.elements.text:null;
  if(invalid){invalid.setCustomValidity(invalid.name==='text'?'Écris une conclusion.':'Entre un nombre sans unité.');invalid.reportValidity();return;}
  record.submitted=true;saveReport();correct();result.focus();
 };
 display();if(record.submitted)correct();q('h2').focus();
}

// A, B et C correspondent à des relevés simulés et indépendants du TD.
const strategySurveys=[
 ['La nuit des pontes','Chronologie du récif','Les pontes rapprochées coïncident-elles avec davantage de fécondations ?','Sur trois récifs, compare 50 ovules par site au même stade. Les horaires indiquent le décalage entre les deux principales émissions.', ['5 minutes','20 minutes','45 minutes'],[39,30,18],'ovules fécondés sur 50','De combien de points le taux de A dépasse-t-il celui de C ?','points','Sur 50 observations, chaque succès vaut 2 points. Pour 20 et 12 succès, (20 − 12) × 2 = 16 points.',42,'(39 − 18) × 2 = 42 points. A atteint 78 % et C 36 %.',['Le taux diminue avec le décalage dans ces trois relevés.','Toutes les larves de A survivront.','Un décalage de 45 minutes empêche toute fécondation.'],0,'La différence de 42 points concorde avec un effet de synchronie. Les courants pourraient aussi diluer les gamètes. Comparer plusieurs récifs à courant semblable.'],
 ['Le bord du manteau','Affût photographique','Quel motif réduit le repérage sur les galets ?','Pour chaque série de 40 photos, les observateurs disposent de cinq secondes par cible. Taille et éclairage sont constants.', ['Contour continu','Petites taches internes','Taches coupant le bord'],[32,24,10],'détections sur 40','Quel pourcentage des cibles de C a échappé aux observateurs ?','%','Soustrais les détections du total. Avec 16 sur 40, il reste 24 cibles, soit 60 %.',75,'(40 − 10) ÷ 40 × 100 = 75 %.',['Les grandes taches protègent sur tous les fonds.','C est la série la moins détectée ici.','La seiche devient transparente.'],1,'Seuls 25 % des contours brouillés sont repérés, contre 80 % des contours continus. Présenter les mêmes motifs sur le sable pour tester le rôle du décor.'],
 ['L’ombre du calmar','Photomètre sous-marin','Quelle émission rend le ventre le moins visible depuis le bas ?','Le fond reste à 20 unités de luminance. Compare l’écart absolu entre la face ventrale et le fond, dans la même direction.', ['Émission faible','Émission intermédiaire','Émission forte'],[8,19,27],'unités de luminance','Quel est le plus petit écart absolu au fond ?','unité','Avec un fond de 20 et une lecture de 23, la distance vaut 3. Calcule les trois distances et garde la plus petite.',1,'Les distances à 20 sont 12, 1 et 7. Le minimum est 1.',['C est le mieux camouflé car il est le plus lumineux.','Les trois émissions sont équivalentes.','B minimise le contraste de luminance mesuré.'],2,'B est à une unité du fond. En C le ventre est plus clair que le fond. Vérifier aussi les couleurs et les autres directions de vue.'],
 ['Le choix de la seiche','Caméra de suivi','Quelle relation observe-t-on entre délai et attente réussie ?','Chaque série regroupe 20 essais. La proie immédiate reste accessible. Compte les essais où la seiche attend puis prend la favorite.', ['Délai de 5 s','Délai de 15 s','Délai de 30 s'],[17,12,7],'attentes réussies sur 20','Quel est le taux de réussite des trois séries réunies ?','%','Additionne les succès et les essais avant de diviser. Avec 6, 8 et 10 succès sur 60 essais, le taux vaut 40 %.',60,'(17 + 12 + 7) ÷ 60 × 100 = 60 %.',['La réussite diminue dans ces séries.','Chaque seiche échoue à trente secondes.','Les 60 essais correspondent forcément à 60 seiches.'],0,'Le taux passe de 85 % à 35 %. Le résultat groupé masque cette variation. Alterner les délais chez chaque individu pour contrôler la satiété.'],
 ['Le nord invisible','Boussole circulaire','Deux caps proches du nord peuvent-ils sembler opposés sur une règle graduée ?','Observe trois caps instantanés. Le nord correspond à 0° et 360°. La plus courte distance angulaire est au maximum de 180°.', ['Premier cap','Deuxième cap','Troisième cap'],[350,10,75],'degrés','Quel est le plus petit angle entre A et B ?','degrés','Si le trajet traverse le nord, additionne le trajet restant jusqu’à 360° et la partie après 0°. Entre 340° et 5° cela donne 25°.',20,'360 − 350 + 10 = 20°. L’autre arc représente 340°.',['Le cap moyen de A et B est plein sud.','A et B encadrent le nord.','Le courant est nul.'],1,'A et B sont chacun à 10° du nord. C en est à 75°. Comparer le cap à la trace de la balise pour estimer la dérive.'],
 ['Une ration pour le polype','Bilan de carbone','Une grande fraction transférée signifie-t-elle toujours un apport important ?','Sur des surfaces égales et pendant une même durée, la fixation totale vaut 40 mg en A, 80 mg en B et 100 mg en C. Relève les masses transférées.', ['40 mg fixés','80 mg fixés','100 mg fixés'],[32,48,50],'mg transférés','Quelle fraction de la fixation est transférée en B, en pourcentage ?','%','Masse transférée ÷ masse fixée × 100. Avec 12 mg sur 30 mg, le transfert atteint 40 %.',60,'48 ÷ 80 × 100 = 60 %. A transfère 80 % et C 50 %.',['A livre le plus de carbone.','Les masses sont égales.','A livre la plus grande fraction et C la plus grande masse.'],2,'A donne 32 mg, C en donne 50 malgré sa fraction plus basse. Vérifier la lumière reçue et la densité de symbiotes avant d’expliquer cet écart.'],
 ['Les cristaux persistants','Suivi pendant le dégel','À réchauffement égal, quels cristaux restent visibles ?','Chaque vue suit 25 cristaux initialement de même taille. Le relevé final est effectué au même instant dans trois milieux simulés.', ['Sans protéines','Fixation intermédiaire','Fixation forte'],[3,11,19],'cristaux restants sur 25','Quel pourcentage des cristaux de C a fondu ?','%','Sur 25 cristaux initiaux, 5 restants signifient que 20 ont fondu. Cela représente 80 %.',24,'(25 − 19) ÷ 25 × 100 = 24 %.',['La persistance est plus grande en C.','Tous les cristaux de C ont fondu.','Le poisson subit nécessairement des lésions.'],0,'Il reste 76 % des cristaux en C contre 12 % en A. Ce constat est compatible avec un frein à la fonte. Il faudrait une mesure de fonction pour conclure à un dommage.'],
 ['Écouter sans voir','Hydrophone et caméra','La réponse change-t-elle quand le contour change ?','Chaque série contient 30 diffusions au même niveau sonore. Compte les orientations dans les cinq secondes. Les contours de référence sont connus des animaux.', ['Original familier','Même contour synthétique','Contour inconnu synthétique'],[24,21,9],'orientations sur 30','De combien de points le taux de B dépasse-t-il celui de C ?','points','Divise la différence des effectifs par 30 puis multiplie par 100. Un écart de 6 réponses correspond à 20 points.',40,'(21 − 9) ÷ 30 × 100 = 40 points. B atteint 70 % et C 30 %.',['Le dauphin prononce une phrase.','Les réponses diffèrent même avec le même timbre synthétique.','Le timbre naturel est indispensable.'],1,'La différence entre B et C suggère que le contour apporte une information. La familiarité est une autre explication. Comparer plusieurs signatures également familières.']
].map(([title,gear,aim,protocol,labels,values,unit,task,suffix,example,result,work,choices,correct,report],k)=>({
 title,gear,aim,protocol,unit,task,suffix,example,result,work,choices,correct,report,source:2,
 sites:labels.map((label,j)=>['ABC'[j]+' · '+label,['Premier relevé','Deuxième relevé','Troisième relevé'][j],values[j]])
}));
