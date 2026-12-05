/* Leçons V0.63.4. Les textes annotables historiques restent à leurs index. */
function physicsInquiryItem(id){
 const catalogs=[physicsInquiryCycle1,physicsInquiryCycle2,physicsInquiryCycle3,physicsInquiryCycle4,physicsInquiryCycle5,physicsInquiryCycle6,physicsInquiryExtras];
 for(const c of catalogs)if(Object.hasOwn(c,id))return c[id];
}
function installPhysicsInquiry(){
 const collision=physique.find(l=>l.id==='quantite-mouvement');
 if(collision)collision.quiz=[
   'Un chariot rebondit sur un butoir fixé au sol. Si le système est le chariot seul, pourquoi sa quantité de mouvement peut-elle changer ?',
   ['Le butoir exerce une impulsion extérieure sur le chariot.', 'La masse du chariot change de signe.', 'Le sens de la vitesse change mais ne compte pas dans la quantité de mouvement.'],
   0,'La quantité de mouvement dépend de la vitesse orientée. Le butoir n’est pas dans le système et exerce une force pendant le contact : son impulsion change la quantité de mouvement du chariot.'];
 const induction=physique.find(l=>l.id==='induction-ondes-em');
 if(induction)induction.quiz=[
   'Le flux par spire augmente, puis revient à sa valeur initiale. Que peut-on affirmer sur l’intervalle complet ?',
   ['La tension est nulle à chaque instant.','La moyenne des valeurs absolues est nécessairement nulle.','La tension moyenne signée est nulle, mais des tensions non nulles peuvent apparaître.'],
   2,'La variation totale de flux vaut zéro. Une variation pendant l’intervalle peut néanmoins produire une tension ; les deux signes peuvent se compenser dans la moyenne signée.'];
 for(const lesson of physique)if(physicsInquiryItem(lesson.id)){
  const baseline=lesson.id==='mesures'?4:lesson.id==='vitesse-acceleration'?2:1;
  const excellence=lesson.id==='forces'||Object.hasOwn(physicsExcellenceSeminars,lesson.id)?1:0;
  lesson.revision=(lesson.revision??1)+baseline+excellence;
 }
 installPhysicsCharterReading();
 if(typeof registerA1CharterCases==='function')registerA1CharterCases({physique:physicsCharterCases});
}
function physicsInquiryFeedback(item,lesson){
 return `<div class="au-inquiry-result" tabindex="-1">
   <h4>Mettre la prédiction à l’épreuve</h4><p>${e(item.test)}</p>
   <h4>Ce que montre le cas</h4>${item.result.split('\n').map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}
   <h4>Pourquoi ?</h4><p>${e(item.explanation)}</p>
   <p><strong>Piège à éviter :</strong> ${e(item.trap)}</p>
   ${lesson.id==='mesures'?`<details class="card"><summary>Aller plus loin : de la dispersion à l’incertitude de la moyenne</summary>
     <p>Pour 10,0 ; 10,2 ; 10,4 cm, la moyenne vaut 10,2 cm. Les écarts à cette moyenne sont −0,2 ; 0 ; +0,2 cm. Leurs carrés totalisent 0,08 cm². L’écart-type expérimental vaut √(0,08/2) = 0,20 cm. Il décrit la dispersion des lectures.</p>
     <p>Si les trois lectures sont indépendantes et prises dans les mêmes conditions, la contribution statistique à l’incertitude-type de la moyenne vaut 0,20/√3 ≈ 0,115 cm. Ce nombre ne corrige pas un biais et ne comprend pas à lui seul la résolution ni l’incertitude de l’étalon. Une dispersion observée nulle n’élimine pas ces autres contributions.</p>
     <p><a href="https://www.bipm.org/en/doi/10.59161/jcgm100-2008e" target="_blank" rel="noopener">Guide du BIPM, §4.2 (connexion requise)</a></p>
   </details>`:''}
   <p><a href="#lesson-section-${lesson.physicsExplained.start}" data-inquiry-reading>Reprendre le fil du cours</a>
      · <a href="${e(item.source[1])}" target="_blank" rel="noopener">Vérifier la référence : ${e(item.source[0])}</a> <small>(connexion requise)</small></p>
  </div>`;
}
function physicsInquirySetup(item){
 if(!item.setup)return '';
 return `<p><strong>Données du problème.</strong> ${e(item.setup)}</p>${item.readings?.length?`<table class="physics-inquiry-readings">
  <caption>Les trois lectures de chaque appareil (en cm)</caption>
  <thead><tr><th scope="col">Appareil</th><th scope="col">Lecture 1</th><th scope="col">Lecture 2</th><th scope="col">Lecture 3</th></tr></thead>
  <tbody>${item.readings.map(([label,...row])=>`<tr><th scope="row">${e(label)}</th>${row.map(value=>`<td>${e(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}
  ${item.prompts?.length?`<ol data-inquiry-prompts>${item.prompts.map(prompt=>`<li>${e(prompt)}</li>`).join('')}</ol>`:''}`;
}
function physicsInquiryOpening(lesson){
 const item=physicsInquiryItem(lesson.id);if(!item)return '';
 const saved=physicsStudyRecord(lesson.id).inquiry||{};
 return `<section class="card au-physics-inquiry" id="physics-inquiry" data-physics-inquiry tabindex="-1" aria-labelledby="physics-inquiry-title">
   <h3 id="physics-inquiry-title">Avant la théorie : ${e(item.question)}</h3>
   ${physicsInquirySetup(item)}
   <p>${e(item.prediction)}</p>
   <details><summary>Un prérequis, si tu en as besoin</summary><p>${e(item.prerequisite)}</p></details>
   <form>
     <label for="physics-inquiry-draft">${item.prompts?'Mes réponses 1 et 2, avec mes raisons':'Ma prédiction et sa raison'}</label>
     <textarea id="physics-inquiry-draft" rows="4" maxlength="6000" required>${e(saved.draft||'')}</textarea>
     <button type="submit">Mettre ma prédiction à l’épreuve</button>
     <p role="status">${saved.attempt?'Prédiction enregistrée.':''}</p>
   </form>
   <div data-inquiry-results>${saved.attempt?`<details><summary>Relire l’expérience et l’explication</summary>${physicsInquiryFeedback(item,lesson)}</details>`:''}</div>
 </section>`;
}
function bindPhysicsInquiry(view,lesson){
 const root=view.querySelector('[data-physics-inquiry]');if(!root)return;
 const item=physicsInquiryItem(lesson.id),id=lesson.id,form=root.querySelector('form');
 const field=form.querySelector('textarea'),status=form.querySelector('[role=status]'),result=root.querySelector('[data-inquiry-results]');
 function persist(submit=false){
   const text=field.value, record=physicsStudyRecord(id);
   if(submit&&!text.trim()){status.textContent='Écris une prédiction et la raison de ton choix.';return false;}
   const inquiry={...record.inquiry,draft:text,...(submit?{attempt:text.trim()}:{} )};
   return auditSave({physicsStudy:{...S.physicsStudy,[id]:{...record,inquiry}}});
 }
 field.oninput=()=>persist();
 form.onsubmit=event=>{
   event.preventDefault();
   if(!persist(true))return;
   status.textContent='Prédiction enregistrée. Compare-la maintenant au résultat.';
   result.innerHTML=`<details open><summary>Relire l’expérience et l’explication</summary>${physicsInquiryFeedback(item,lesson)}</details>`;
   result.querySelector('.au-inquiry-result').focus();
 };
 root.addEventListener('click',event=>{
   const target=event.target.closest('a[data-inquiry-reading]');
   if(!target||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
   event.preventDefault();jumpToStudySection(target.hash.slice(1));
 });
}

function physicsMeasurementExample(delta){
 const readings=[150,151,152].map(x=>(x+Math.round(delta*10))/10);
 const mean=(readings[0]+readings[1]+readings[2])/3;
 return {readings,mean,halfRange:0.1};
}
function bindPhysicsMeasurementLab(view){
 const section=document.createElement('section');section.className='card';
 section.innerHTML=`<h3 id="lesson-physics-lab" class="au-activity-heading au-lab-heading" tabindex="-1">Laboratoire virtuel · Un décalage se cache dans les mesures</h3>
   <p>Nouvel exemple simulé : la référence est de 15,0 cm. Avant de bouger le curseur, la série de départ est 15,0 ; 15,1 ; 15,2 cm : sa moyenne est déjà de 15,1 cm. Le curseur ajoute le même décalage aux trois lectures. Il ne représente donc pas à lui seul l’écart à la référence.</p>
   <form>
     <label for="physics-m-offset">Décalage ajouté (cm)</label>
     <input id="physics-m-offset" type="range" min="-0.5" max="0.5" step="0.1" value="0.2">
     <output id="physics-m-offset-display" for="physics-m-offset"></output>
     <div class="au-measure-inputs">
       <label>Moyenne prévue (cm)<input name="mean" type="number" step="any" required inputmode="decimal"></label>
       <label>Demi-étendue prévue (cm)<input name="range" type="number" step="any" min="0" required inputmode="decimal"></label>
     </div>
     <button type="submit">Comparer au modèle</button>
     <p role="status"></p>
   </form>
   <details><summary>Carnet expérimental</summary>
     <p>Consigne : modifie le décalage, puis explique pourquoi il ne change pas la demi-étendue. Ces données simulées ne sont pas un bilan d’incertitude.</p>
     <label>Hypothèse et prédiction<textarea rows="4" data-physics-note="hypothese"></textarea></label>
     <label>Résultats et interprétation<textarea rows="5" data-physics-note="interpretation"></textarea></label>
   </details>`;
 const form=section.querySelector('form'),offset=section.querySelector('input[type=range]');
 const output=section.querySelector('output'),status=section.querySelector('[role=status]');
 const fmt=new Intl.NumberFormat('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:3});
 function update(){output.value=fmt.format(offset.valueAsNumber)+' cm';status.textContent='';}
 offset.oninput=update;update();
 form.onsubmit=event=>{
  event.preventDefault();
  const meanGuess=form.elements.mean.valueAsNumber,halfGuess=form.elements.range.valueAsNumber;
  if(!Number.isFinite(meanGuess)||!Number.isFinite(halfGuess))return;
  const delta=offset.valueAsNumber;
  const {readings,mean,halfRange:half}=physicsMeasurementExample(delta);
  status.textContent='Lectures calculées : '+readings.map(x=>fmt.format(x)).join(' ; ')+' cm. Moyenne : '+fmt.format(mean)+' cm (écart : '+fmt.format(meanGuess-mean)+' cm). Demi-étendue : '+fmt.format(half)+' cm (écart : '+fmt.format(halfGuess-half)+' cm). Biais estimé (moyenne moins la référence de 15,0 cm) : '+fmt.format(Math.round((mean-15)*10)/10)+' cm. Ajouter la même valeur déplace la moyenne, pas les écarts entre lectures.';
 };
 section.querySelectorAll('textarea').forEach(input=>{
   const key='physique:mesures:laboratoire-'+input.dataset.physicsNote;
   input.value=S.notes[key]||'';installSavedAnswer(input,key);
 });
 view.querySelector('#lesson-labs')?.append(section);
}

/* Archives, normes et expériences de référence, distinctes des laboratoires virtuels. */
const physicsCharterCases={
 'intro-physique':['Document métrologique de référence ; BIPM, définition SI issue de la révision de 2018 entrée en vigueur en 2019.','BIPM · Le mètre défini par la célérité de la lumière','https://www.bipm.org/en/si-base-units/metre','Le document fixe par définition c = 299 792 458 m/s dans le vide : le trajet correspond à environ 0,300 m par nanoseconde. Si deux appareils donnent des distances différentes, quelle quantité faut-il contrôler ? La différence porte sur la mesure du temps, le trajet et ses conditions, pas sur une incertitude affectée à ce nombre fixé.', 'Une valeur exacte de définition n’est pas une réalisation sans incertitude. Lien seul ; calcul original, aucune illustration reproduite.'],
 mesures:['Guide institutionnel de métrologie ; JCGM 100:2008 (GUM), §4.2, équations (3) à (5).','JCGM · Une série de mesures ne suffit pas à tout estimer','https://www.bipm.org/en/doi/10.59161/jcgm100-2008e','Le guide distingue la moyenne, la variance expérimentale et la variance de la moyenne pour des observations indépendantes. Sur les lectures simulées 10,0 ; 10,2 ; 10,4 cm, la dispersion expérimentale vaut 0,20 cm, et sa contribution à l’incertitude-type de la moyenne vaut environ 0,115 cm. Si la règle ajoute systématiquement 0,30 cm, ni cette dispersion ni ce calcul ne révèlent ce biais.', 'Les nombres de l’exercice sont simulés, pas extraits du guide. L’estimation ne traite à elle seule ni biais, corrélations, résolution, ni incertitude d’étalon. Lien seul.'],
 'gravitation-chute':['Archive vidéo et compte rendu de mission ; David Scott, Apollo 15, 1971 ; NASA SP-289.','NASA · Le marteau et la plume','https://science.nasa.gov/resource/the-apollo-15-hammer-feather-drop/','Scott relâche les deux objets sur la Lune : leurs arrivées sont indiscernables à la précision du lâcher et de l’enregistrement. La différence de masse ne suffit donc pas à expliquer les vitesses de chute très différentes observées dans l’air. Demande ce qu’il faudrait contrôler avant de transformer la vidéo en mesure précise de g.', 'C’est une démonstration documentée, pas une mesure de g à partir d’images ni une preuve de synchronisme exact. Ne pas reproduire de lâcher en hauteur. Vidéo non intégrée ; lien seul.'],
 'agitation-thermique':['Document institutionnel SI ; BIPM, définition du kelvin par la constante de Boltzmann.','BIPM · Le kelvin et la constante qui relie énergie et température','https://www.bipm.org/en/si-base-units/kelvin','La valeur numérique de kB est fixée en J/K. Vérifie que le produit kBT est donc une énergie, et explique pourquoi on n’obtient pas le même rapport si l’on remplace 293,15 K et 313,15 K par 20 et 40 sans convertir. Le calcul du cours ajoute une hypothèse sur le gaz, pas une nouvelle définition du kelvin.', 'La définition du kelvin ne dit pas que toutes les particules ont la même énergie. Lien seul et exemple original.'],
 'interference-diffraction':['Article de recherche original, A. Tonomura et coll., American Journal of Physics 57, 117–120 (1989), DOI 10.1119/1.16104 ; notice expérimentale.','Tonomura et coll. · Accumulation d’un motif d’interférences','https://doi.org/10.1119/1.16104','L’équipe enregistre des impacts d’électrons un par un dans un montage à biprisme ; le motif apparaît à l’accumulation et ne se lit pas sur un impact unique. Décris la distinction entre événement localisé et distribution statistique. Le rapprochement avec les franges de la leçon porte sur le motif, pas sur la géométrie des fentes.', 'Le biprisme électronique n’est ni le montage lumineux simulé ni un appareil à reproduire. Lien à la notice/papier, pas de redistribution des figures.'],
 relativite:['Publication technique primaire NIST TN 1385, N. Ashby et M. Weiss, 1999.','NIST · Horloges et relativité dans les récepteurs GPS','https://www.nist.gov/publications/global-positioning-system-receivers-and-relativity','Le document traite l’usage d’horloges du système de navigation, dont les indications exigent de préciser le repère et les corrections. Imagine qu’un calcul ne retienne que leur vitesse : saisis ce qu’il manque quand les horloges ne restent pas au même potentiel gravitationnel, plutôt que de prendre une différence d’affichage pour un temps propre.', 'La relativité restreinte du cours n’est pas un algorithme complet de positionnement et ne suffit pas à prédire tous les décalages du GPS. Lien seul.'],
 'photons-photoelectrique':['Article expérimental de R. A. Millikan, Physical Review 7, 355–388 (1916), DOI 10.1103/PhysRev.7.355 ; archive Caltech.','Millikan · Relier potentiel d’arrêt et fréquence','https://authors.library.caltech.edu/records/45t7b-bvc23','Situe la mesure : la tension d’arrêt donne l’énergie cinétique maximale via e fois la valeur absolue de la tension. Si l’on trace cette tension contre la fréquence avec une convention de signe cohérente, l’équation du cours prédit une droite de pente h/e en valeur absolue. Variation de pente et décalage d’origine ne testent pas la même chose.', 'Étude documentaire uniquement : pas de montage, de source intense ou d’expérience électrique proposée. L’archive est citée sans reproduire les figures.'],
 'questions-contemporaines':['Données et figure originales de la collaboration LIGO/Virgo ; GWOSC, GW150914 (14 septembre 2015), figure 1 et légende.','GW150914 · Deux sites, une arrivée décalée','https://gwosc.org/events/GW150914/','La légende documente une arrivée à Hanford environ 6,9 ms après Livingston (−0,4 ; +0,5 ms). À c ≈ 300 km/ms, l’écart de trajets projetés vaut environ 2 070 km, avec un intervalle correspondant d’environ 1 950 à 2 220 km pour cette seule contribution. Repère qu’un tracé superposé est décalé dans le temps et inversé pour comparer les orientations des détecteurs.', 'Ce nombre n’est ni la distance à la source ni une localisation complète ; le 7 ms du cours est un arrondi pédagogique. Courbes consultables par lien, sans reproduction.']
};
