/* Leçon actuelle de vecteurs ; les clés du dossier v0.64.8 restent inchangées. */
const mathMouvementLessonId='math-a1-13', mathMouvementArchiveId='math-a1-13-archive';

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
function mathMouvementReading(){
 const d=mathMouvementDossier;
 return d.sections.map((s,i)=>'<section><h3 id="math-section-'+(i+1)+'" tabindex="-1">'+(i+1)+'. '+e(s.title)+'</h3>'+mathMouvementMarkup(s.body)+
    (s.id==='trigonometrie-composantes'?mathMouvementTable(d.visuals[0]):s.id==='vitesse-instantanee'?mathMouvementTable(d.visuals[1]):'')+'</section>').join('');
}
function mathMouvementSources(){
 return '<ol>'+mathMouvementDossier.sources.map((s,i)=>'<li id="math-mouvement-source-'+(i+1)+'" tabindex="-1">'+e(s.author)+'. <a href="'+e(s.url)+
    '" target="_blank" rel="noopener">'+e(s.title)+'</a> · '+e(s.role)+'</li>').join('')+'</ol>';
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
  learningSection('cours','Cours et connaissances','<h3>Introduction et problématique</h3>'+markup(d.overview)+
   '<nav aria-label="Plan de la leçon"><h3>Plan</h3><ol>'+d.sections.map((s,i)=>'<li><a href="#math-section-'+(i+1)+'" data-math-jump>'+e(s.title)+'</a></li>').join('')+'</ol></nav>'+
   mathMouvementReading(),{open:true})+
  learningSection('documents','Documents et sources','<h3 id="math-documents" tabindex="-1">Lecture guidée et bibliographie</h3>'+mathMouvementSources())+
  learningSection('exercices','Exercices d’application',d.activities.map((a,i)=>learningSection('mouv-'+a.id,
   i<2?exerciseHeading(i+1,'Exercice rédigé','',''): 'Transfert à J+7',
   markup(a.prompt)+field(a.id,'Mon raisonnement')+'<div data-mouv-correction="'+a.id+'"></div>',{inner:true})).join(''))+
  learningSection('laboratoire','Laboratoire interactif','<h3 id="mouv-lab" tabindex="-1">Essayer la limite</h3><p>Dans x(t) = 2t², choisis h autour de t = 3 s.</p><label>Écart h (s) <select id="mouv-h">'+
   ['-1','-0.1','-0.01','0.01','0.1','1'].map(h=>'<option value="'+h+'">'+h.replace('.',',')+'</option>').join('')+
   '</select></label><p><output id="mouv-h-result" aria-live="polite"></output></p>')+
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
   '<p>Pour r(t) = (t³ ; t⁶), avec t réel, élimine le paramètre t pour obtenir l’équation de la trajectoire. Compare sa tangente à l’origine et le vecteur vitesse à t = 0. Explique pourquoi le vecteur nul n’indique aucune direction.</p>'+field('recherche','Ma production de recherche')+'</details>')+
  learningSection('annotations','Mes annotations',field('annotation','Mes annotations')+
   (historicalNote?'<details><summary>Relire mon annotation de l’ancienne version</summary>'+markup(historicalNote)+'</details>':''))+
  learningSection('archive','Ancienne version et réponses conservées','<p>Le texte, le quiz et les réponses de l’ancienne version restent accessibles séparément.</p><button type="button" data-mouv-archive>Ouvrir l’ancienne version</button>');
 content.querySelector('[data-mouv-archive]').onclick=()=>showMath(mathMouvementArchiveId);
 content.querySelectorAll('[data-math-jump]').forEach(link=>link.onclick=event=>{event.preventDefault();jumpToStudySection(link.hash.slice(1));});
 const h=content.querySelector('#mouv-h'),output=content.querySelector('#mouv-h-result');
 function preview(){output.textContent='Vitesse moyenne : '+(12+2*Number(h.value)).toLocaleString('fr-FR')+' m/s.';}
 h.addEventListener('change',preview);preview();
 for(const a of [...d.activities,{id:'seminaire',correction:d.seminar.correction}]){
  const block=content.querySelector('[data-mouv-correction="'+a.id+'"]');
  const update=value=>{block.innerHTML=value?.trim()?'<details><summary>Voir le corrigé indicatif</summary>'+markup(a.correction)+'</details>':
    '<p>Enregistre une tentative pour accéder au corrigé.</p>';};
  installSavedAnswer(content.querySelector('#mouv-'+a.id),note(a.id),update);
  update(S.notes[note(a.id)]);
 }
 for(const id of ['annotation','recherche'])installSavedAnswer(content.querySelector('#mouv-'+id),note(id));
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
 bindLessonPath(content,{key:'math'},{...legacyLesson,revision:legacyLesson.revision+1},null,[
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
