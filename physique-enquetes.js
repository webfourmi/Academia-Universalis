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
 for(const lesson of physique)if(physicsInquiryItem(lesson.id))lesson.revision=(lesson.revision??1)+1;
}
function physicsInquiryFeedback(item,lesson){
 return `<div class="au-inquiry-result" tabindex="-1">
   <h4>Mettre la prédiction à l’épreuve</h4><p>${e(item.test)}</p>
   <h4>Ce que montre le cas</h4><p>${e(item.result)}</p>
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
function physicsInquiryOpening(lesson){
 const item=physicsInquiryItem(lesson.id);if(!item)return '';
 const saved=physicsStudyRecord(lesson.id).inquiry||{};
 return `<section class="card au-physics-inquiry" id="physics-inquiry" data-physics-inquiry tabindex="-1" aria-labelledby="physics-inquiry-title">
   <h3 id="physics-inquiry-title">Avant la théorie : ${e(item.question)}</h3>
   <p>${e(item.prediction)}</p>
   <details><summary>Un prérequis, si tu en as besoin</summary><p>${e(item.prerequisite)}</p></details>
   <form>
     <label for="physics-inquiry-draft">Ma prédiction et sa raison</label>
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
   <p>Série simulée de départ : 15,0 cm ; 15,1 cm ; 15,2 cm. Le curseur ajoute exactement le même décalage à chaque lecture.</p>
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
  status.textContent='Lectures calculées : '+readings.map(x=>fmt.format(x)).join(' ; ')+' cm. Moyenne : '+fmt.format(mean)+' cm (écart : '+fmt.format(meanGuess-mean)+' cm). Demi-étendue : '+fmt.format(half)+' cm (écart : '+fmt.format(halfGuess-half)+' cm). Une translation commune déplace la moyenne, pas les écarts entre lectures.';
 };
 section.querySelectorAll('textarea').forEach(input=>{
   const key='physique:mesures:laboratoire-'+input.dataset.physicsNote;
   input.value=S.notes[key]||'';installSavedAnswer(input,key);
 });
 view.querySelector('#lesson-labs')?.append(section);
}
