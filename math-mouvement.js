/* Leçon actuelle de vecteurs ; les clés du dossier v0.64.8 restent inchangées. */
const mathMouvementLessonId='math-a1-13', mathMouvementArchiveId='math-a1-13-archive';
const mathMouvementInquiryId='vecteurs-trigonometrie-vitesse';
const mathMouvementInquiry=Object.freeze([
 'Sur 120 m parcourus à 30° au-dessus de l’horizontale, le gain d’altitude vaut-il moins de 60 m, exactement 60 m, ou plus de 60 m ?',
 'Prédis la hauteur et justifie ton idée avant de regarder le calcul.',
 'Dessine un triangle rectangle avec le déplacement de 120 m pour hypoténuse. La hauteur est le côté opposé à 30°, donc elle vaut 120 × sin 30° = 120 × 1/2 = 60 m.',
 'Les 120 m mesurent le segment parcouru, non la montée. Ici, on connaît le segment complet et son angle ; on ne connaît pas la vitesse à un instant donné.',
 'Un ascenseur monte de 18 m en 6 s, puis redescend de 6 m en 3 s. En prenant le sens montant positif, calcule sa vitesse moyenne vectorielle sur l’ensemble du trajet et sa vitesse scalaire moyenne.',
 'Le déplacement est +18 − 6 = +12 m en 9 s : +4/3 m/s vers le haut. La distance parcourue est 24 m : 8/3 m/s. La seconde tient compte de l’aller et du retour.',
 'Sur une droite, la position d’un mobile est x(t) = t² en mètres, avec t ≥ 0 en secondes. À partir du quotient des accroissements, donne sa vitesse à t = 2 s.',
 'Pour h ≠ 0 et 2 + h ≥ 0, [(2 + h)² − 4]/h = 4 + h. La limite vaut 4 m/s, c’est la vitesse instantanée à 2 s.',
 'Le vol est rectiligne vers la droite. L’axe horizontal est orienté vers la droite et l’axe vertical vers le haut. L’inclinaison de 30° est mesurée depuis l’horizontale.'
]);

function isEngineeringVectorLesson(courseKey,id){
 return courseKey==='mathematiques-appliquees'&&id==='fonctions-vecteurs';
}
function engineeringVectorQuizItems(){
 return mathMouvementDossier.quiz.map(q=>[q.prompt,q.options,q.answer,q.explanation]);
}
function engineeringVectorReading(){
 const d=mathMouvementDossier;
 return '<section aria-label="Introduction et problématique"><h3>Introduction et problématique</h3>'+
  '<p>Pour décrire un déplacement, la distance seule ne suffit pas : il faut une direction. Cette leçon relie le dessin, les composantes d’un vecteur et la vitesse à un instant.</p></section>'+
  '<details class="card lesson-plan" open><summary id="lesson-plan" tabindex="-1">Plan du cours</summary><ol>'+
  d.sections.map((s,i)=>'<li><a href="#math-section-'+(i+1)+'" data-plan-link>'+e(s.title)+'</a></li>').join('')+'</ol></details>'+
  mathMouvementReading().replaceAll('data-math-jump','data-plan-link');
}

function mathMouvementMarkup(value){
 const sourceNumbers=new Map(mathMouvementDossier.sources.map((s,i)=>[s.id,i+1]));
 return String(value).split(/\n\n/).map(part=>'<p style="white-space:pre-line">'+e(part)
   .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
   .replace(/\[(@[a-z0-9-]+(?:\s*[,;]\s*@[a-z0-9-]+)*)\]/g,(_,refs)=>
     refs.split(/\s*[,;]\s*/).map(ref=>'<a href="#math-mouvement-source-'+sourceNumbers.get(ref.slice(1))+'" data-math-jump>['+sourceNumbers.get(ref.slice(1))+']</a>').join(' '))+
   '</p>').join('');
}
function mathMouvementTable(t){
 return '<div class="lesson-table" tabindex="0" role="region" aria-label="'+e(t.title)+'"><table><caption>'+e(t.title)+
   '</caption><thead><tr>'+t.columns.map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+
   t.rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+e(v)+'</th>':'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const mathMouvementIllustrations={
 'trigonometrie-composantes': `<figure class="history-overview">
  <svg viewBox="0 0 340 177" width="100%" role="img" aria-label="Triangle de projection du déplacement du drone. Le côté horizontal AC mesure environ 103,9 m, et le côté vertical CB mesure 60 m.">
   <path d="M45 145H285V6 M274 145V134H285 M83 145 A38 38 0 0 0 78 126" fill="none" stroke="currentColor" stroke-width="1.5"/>
   <path d="M45 145L285 6m-15 2 15-2-9 12" fill="none" stroke="currentColor" stroke-width="2"/>
   <g fill="currentColor" font-size="12">
    <text x="31" y="151">A</text><text x="291" y="17">B</text><text x="291" y="151">C</text>
    <text x="107" y="162">Δx ≈ 103,9 m</text><text x="291" y="82">60 m</text>
    <text x="90" y="139">30°</text><text x="141" y="70">120 m</text>
   </g>
  </svg>
  <figcaption>Quel côté représente la hauteur ? Triangle construit pour ce chapitre à partir du cas des 120 m à 30°, avec la convention de projection d’OpenStax [1].</figcaption>
 </figure>`,
 'vitesse-instantanee': `<figure class="history-overview">
  <svg viewBox="0 0 340 195" width="100%" role="img" aria-label="Position du chariot en fonction du temps, avec sécante entre 3 et 4 secondes et tangente à 3 secondes. Les pentes valent respectivement 14 et 12 mètres par seconde.">
   <path d="M30 19V157H286 M25 85H35 M25 29H35 M48 153V161 M158 153V161 M268 153V161" fill="none" stroke="currentColor" stroke-width="1"/>
   <path d="M48 125Q158 93 268 29" fill="none" stroke="currentColor" stroke-width="2.5"/>
   <path d="M158 85L268 29" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
   <path d="M86 116.4L268 37" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="1 4"/>
   <g fill="currentColor" font-size="11">
    <text x="8" y="14">x (m)</text><text x="10" y="89">18</text><text x="10" y="33">32</text>
    <text x="45" y="174">2</text><text x="155" y="174">3</text><text x="265" y="174">4</text>
    <text x="289" y="160">t (s)</text><circle cx="158" cy="85" r="3"/><circle cx="268" cy="29" r="3"/>
   </g>
  </svg>
  <figcaption>Graphique original du modèle x(t) = 2t². La sécante de 3 à 4 s est en tirets. La tangente à 3 s est en points. L’axe horizontal mesure le temps.</figcaption>
 </figure>`
};
function mathMouvementReading(){
 const d=mathMouvementDossier;
 return d.sections.map((s,i)=>'<section><h3 id="math-section-'+(i+1)+'" tabindex="-1">'+(i+1)+'. '+e(s.title)+'</h3>'+mathMouvementMarkup(s.body)+
    (mathMouvementIllustrations[s.id]||'')+
    (s.id==='trigonometrie-composantes'?mathMouvementTable(d.visuals[0]):s.id==='vitesse-instantanee'?
      '<p><math aria-label="La vitesse à t zéro est la limite, lorsque h tend vers zéro, du quotient de x de t zéro plus h moins x de t zéro par h."><mi>v</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo><mo>=</mo>'+
      '<munder><mi>lim</mi><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder>'+
      '<mfrac><mrow><mi>x</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>+</mo><mi>h</mi><mo>)</mo><mo>−</mo><mi>x</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo></mrow><mi>h</mi></mfrac></math></p>'+
      mathMouvementTable(d.visuals[1]):'')+'</section>').join('');
}
function mathMouvementSources(){
 return readingGroups(mathMouvementDossier.sources,(s,i)=>'<li value="'+(i+1)+'" id="math-mouvement-source-'+(i+1)+'" tabindex="-1">'+e(s.author)+'. <a href="'+e(s.url)+
    '" target="_blank" rel="noopener">'+e(s.title)+'</a> · '+e(s.role)+'</li>');
}
function showMathMouvement(content,legacyLesson){
 const d=mathMouvementDossier, key=d.id, note=id=>key+':'+id, markup=mathMouvementMarkup;
 const field=(id,label)=>'<label for="mouv-'+id+'">'+label+'</label><textarea id="mouv-'+id+'" rows="5" maxlength="12000">'+e(S.notes[note(id)])+'</textarea>';
 const quiz=d.quiz.map(q=>[q.prompt,q.options,q.answer,q.explanation]);
 // Respecter les mêmes clés/empreintes qu’en V0.64.8 pour relire un quiz déjà fait.
 const quizKey=lessonQuizKey('math','vecteurs-trigonometrie-vitesse');
 const refs=[[0,2],[0,1],[3,4],[2,3],[3,5],[2,4]];
 const quizMarkup=mathModelQuizMarkup(d.quiz.map((q,i)=>[...refs[i],e(q.prompt),q.options.map(e),q.answer,e(q.explanation)]));
 const historicalNote=S.notes['math:'+mathMouvementLessonId];
 content.innerHTML=
  learningSection('objectifs','Objectifs, prérequis et parcours','<section class="learning-path" data-learning-path aria-label="Parcours de validation"></section>'+
   '<h3>Objectifs</h3><ul>'+d.objectives.map(o=>'<li>'+e(o)+'</li>').join('')+'</ul><h3>Prérequis</h3>'+markup(d.prerequisites.notes)+
   '<p><strong>'+d.durationMinutes+' min environ, hors séminaire.</strong></p>',{open:true})+
  learningSection('cours','Cours et connaissances','<div id="a1-inquiry-reading" tabindex="-1">'+
   a1InquiryCard('math',mathMouvementInquiryId,'opening')+'</div><h3>Introduction et problématique</h3>'+markup(d.overview)+
   '<nav aria-label="Plan de la leçon"><h3>Plan</h3><ol>'+d.sections.map((s,i)=>'<li><a href="#math-section-'+(i+1)+'" data-math-jump>'+e(s.title)+'</a></li>').join('')+'</ol></nav>'+
   mathMouvementReading(),{open:true})+
  learningSection('documents','Documents et sources','<h3 id="math-documents" tabindex="-1">Lecture guidée et bibliographie</h3>'+mathMouvementSources())+
  learningSection('exercices','Exercices d’application',d.activities.map((a,i)=>learningSection('mouv-'+a.id,
   i<2?exerciseHeading(i+1,'Exercice rédigé','',''): 'Transfert à J+7',
   markup(a.prompt)+field(a.id,'Mon raisonnement')+'<div data-mouv-correction="'+a.id+'"></div>',{inner:true})).join('')+
   a1InquiryTransfer('math',mathMouvementInquiryId))+
  learningSection('laboratoire','Laboratoire interactif','<h3 id="mouv-lab" tabindex="-1">Essayer la limite</h3><p>Dans x(t) = 2t², choisis h autour de t = 3 s.</p><label>Écart h (s) <select id="mouv-h">'+
   ['-1','-0.1','-0.01','0.01','0.1','1'].map(h=>'<option value="'+h+'">'+h.replace('.',',')+'</option>').join('')+
   '</select></label><p><output id="mouv-h-result" aria-live="polite"></output></p>'+geometryPanel(13)+'<section class="card" data-foundation-trial></section>')+
  learningSection('quiz','Quiz',quizMarkup)+
  learningSection('travaux','Séminaire','<h3>Séminaire · barème sur '+d.seminar.totalPoints+'</h3>'+markup(d.seminar.prompt)+
   '<ul>'+d.seminar.rubric.map(r=>'<li>'+e(r.criterion)+' : '+r.points+' points</li>').join('')+'</ul>'+
   field('seminaire','Ma réponse au séminaire')+seminarGradeForm(note('seminaire'),d.seminar.totalPoints)+
   '<div data-mouv-correction="seminaire"></div>')+
  learningSection('recherche','Approfondissement et recherche','<h3>Révision espacée</h3>'+markup(d.reviewSchedule)+
   d.review.map(q=>'<details data-mouv-card="'+q.id+'"><summary>'+e(q.prompt)+'</summary>'+markup(q.answer)+
    '<button type="button" data-mouv-rate="yes">Retrouvée de mémoire</button> <button type="button" data-mouv-rate="no">À revoir</button>'+
    '<p role="status">'+(S.reviews?.[note(q.id)]?'Prochain rappel le '+e(reviewDate(S.reviews[note(q.id)])):'Carte à découvrir')+'</p></details>').join('')+
   '<details><summary>Glossaire du cours</summary><dl>'+d.glossary.map(g=>'<dt>'+e(g.term)+'</dt><dd>'+e(g.definition)+'</dd>').join('')+'</dl></details>'+
   '<details><summary>Travail de recherche</summary><h3>Quand la vitesse ne donne plus la tangente</h3>'+
   '<p>Pour r(t) = (t³ ; t⁶), avec t réel, élimine le paramètre t pour obtenir l’équation de la trajectoire. Compare sa tangente à l’origine et le vecteur vitesse à t = 0. Explique pourquoi le vecteur nul n’indique aucune direction.</p>'+field('recherche','Ma production de recherche')+'<div data-mouv-correction="recherche"></div></details>')+
  '<div data-mouv-tutor></div>'+
  learningSection('annotations','Mes annotations',field('annotation','Mes annotations')+
   (historicalNote?'<details><summary>Relire mon annotation de l’ancienne version</summary>'+markup(historicalNote)+'</details>':''))+
  learningSection('archive','Ancienne version et réponses conservées','<p>Le texte, le quiz et les réponses de l’ancienne version restent accessibles séparément.</p><button type="button" data-mouv-archive>Ouvrir l’ancienne version</button>');
 bindGeometryPanel(content,13);
 bindFoundationTrial(content,legacyLesson);
 bindA1Inquiry(content,'math',mathMouvementInquiryId);
 content.querySelector('[data-mouv-tutor]').replaceWith(tutorPanel({key:'math',title:'Mathématiques'},{
  id:mathMouvementLessonId,title:d.title,goal:d.objectives.join(' '),
  sections:d.sections.map(row=>[row.title,row.body]),activity:d.activities[0].prompt,correction:d.activities[0].correction,
  overview:d.overview,dossier:d.overview,review:d.reviewSchedule,quiz:quiz[0],seminar:d.seminar.prompt,
  seminarCorrection:d.seminar.correction,sources:d.sources.map(s=>[s.author,s.title,s.year,s.url,s.role])
 },()=>[['Exercice',S.notes[note('a01')]],['Séminaire',S.notes[note('seminaire')]],['Recherche',S.notes[note('recherche')]]]));
 content.querySelector('[data-mouv-archive]').onclick=()=>showMath(mathMouvementArchiveId);
 content.querySelectorAll('[data-math-jump]').forEach(link=>link.onclick=event=>{event.preventDefault();jumpToStudySection(link.hash.slice(1));});
 const h=content.querySelector('#mouv-h'),output=content.querySelector('#mouv-h-result');
 function preview(){output.textContent='Vitesse moyenne : '+(12+2*Number(h.value)).toLocaleString('fr-FR')+' m/s.';}
 h.addEventListener('change',preview);preview();
 const researchCorrection='On a x = t³ et y = t⁶ = (t³)² = x². Lorsque le point s’approche de l’origine, la pente de la sécante qui la relie au point (x ; x²) vaut x²/x = x pour x non nul. Elle tend vers zéro : la tangente de la trajectoire est horizontale. Pour la vitesse en t = 0, on divise r(h) − r(0) = (h³ ; h⁶) par h. Le quotient (h² ; h⁵) tend vers (0 ; 0). Le vecteur nul ne donne aucun sens, même si la trajectoire a bien une tangente.';
 for(const a of [...d.activities,{id:'seminaire',correction:d.seminar.correction},{id:'recherche',correction:researchCorrection}]){
  const block=content.querySelector('[data-mouv-correction="'+a.id+'"]');
  const update=value=>{block.innerHTML=value?.trim()?'<details><summary>Voir le corrigé indicatif</summary>'+markup(a.correction)+'</details>':
    '<p>Enregistre une tentative pour accéder au corrigé.</p>';};
  installSavedAnswer(content.querySelector('#mouv-'+a.id),note(a.id),update);
  update(S.notes[note(a.id)]);
 }
 installSavedAnswer(content.querySelector('#mouv-annotation'),note('annotation'));
 bindSeminarGrades(content);
 const form=content.querySelector('#math-main-quiz'),feedback=form.querySelectorAll('[data-math-quiz-feedback]');
 bindChoiceQuiz(form,{key:quizKey,items:quiz,names:d.quiz.map((_,i)=>'item'+i),feedback:form.querySelector('[data-math-quiz-score]'),
  onResult:(choices,score,status)=>{
   status.textContent=score+' / '+quiz.length+' réponses correctes.';
   d.quiz.forEach((q,i)=>{feedback[i].textContent=(choices[i]===q.answer?'Correct. ':'À revoir. ')+q.explanation;});
  },onReset:()=>feedback.forEach(node=>node.replaceChildren())});
 for(const button of content.querySelectorAll('[data-mouv-rate]'))button.onclick=()=>{
  const card=button.closest('[data-mouv-card]'), id=note(card.dataset.mouvCard);
  const review=nextMemoryReview(S.reviews?.[id],button.dataset.mouvRate==='yes',localStudyDate());
  card.querySelector('[role=status]').textContent=storeMathRecord('reviews',id,review)?
    'Prochain rappel le '+reviewDate(review):'Enregistrement impossible.';
 };
 const written=(id,label,level)=>({level,id:'mouv-'+id,label,anchor:'mouv-'+id,ready:()=>Boolean(S.notes?.[note(id)]?.trim())});
 bindLessonPath(content,{key:'math'},{...legacyLesson,revision:legacyLesson.revision+d.revision-1},null,[
  {level:0,id:'mouv-lecture',label:'Lire le cours',anchor:'math-section-1',ready:()=>true},
  {level:0,id:'mouv-documents',label:'Étudier les documents essentiels',anchor:'math-documents',ready:()=>true},
  {level:0,id:'mouv-quiz',label:'Réussir le quiz principal',anchor:'math-main-quiz',
   status:()=>currentQuizAttempts(quizKey,quiz).some(a=>quizResult(quiz,a.choices)===quiz.length)?'Quiz réussi':''},
  written('a01','Rédiger l’exercice et comparer au corrigé',1),
  written('a03','Résoudre le transfert',1),
  {level:1,id:'mouv-laboratoire',label:'Comparer deux durées au laboratoire',anchor:'mouv-lab',ready:()=>true},
  {...written('seminaire','Rédiger le séminaire',1),grade:()=>S.seminarGrades?.[note('seminaire')]},
  written('recherche','Produire un travail de recherche',2)
 ]);
 if(validReadingTools(S.readingTools)&&S.readingTools)applyLessonAppearance(content,S.readingTools);
}
