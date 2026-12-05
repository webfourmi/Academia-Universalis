/* Dossier transversal, indépendant des anciennes évaluations de maths. */
function showMathMouvement(content){
 const d=mathMouvementDossier, key=d.id;
 const dates=id=>key+':'+id;
 const sourceNumbers=new Map(d.sources.map((s,i)=>[s.id,i+1]));
 const markup=value=>String(value).split(/\n\n/).map(part=>'<p style="white-space:pre-line">'+e(part)
   .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
   .replace(/\[(@[a-z0-9-]+(?:\s*[,;]\s*@[a-z0-9-]+)*)\]/g,(_,refs)=>
     refs.split(/\s*[,;]\s*/).map(ref=>'<a href="#math-mouvement-source-'+sourceNumbers.get(ref.slice(1))+'">['+sourceNumbers.get(ref.slice(1))+']</a>').join(' '))+
   '</p>').join('');
 const table=t=>'<div class="lesson-table" tabindex="0" role="region" aria-label="'+e(t.title)+'"><table><caption>'+e(t.title)+
   '</caption><thead><tr>'+t.columns.map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+
   t.rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+e(v)+'</th>':'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const field=(id,label)=>'<label for="mouv-'+id+'">'+label+'</label><textarea id="mouv-'+id+'" rows="5" maxlength="12000">'+e(S.notes[dates(id)])+'</textarea>';
 const quiz=d.quiz.map(q=>[q.prompt,q.options,q.answer,q.explanation]);
 content.innerHTML='<article aria-label="Dossier transversal"><p><strong>'+d.durationMinutes+' min environ, hors séminaire.</strong></p>'+
  markup(d.overview)+'<h3>Prérequis</h3>'+markup(d.prerequisites.notes)+'<h3>Objectifs</h3><ul>'+d.objectives.map(o=>'<li>'+e(o)+'</li>').join('')+
  '</ul><nav aria-label="Plan du dossier"><ol>'+d.sections.map(s=>'<li><a href="#mouv-section-'+e(s.id)+'">'+e(s.title)+'</a></li>').join('')+'</ol></nav>'+
  d.sections.map(s=>'<section><h3 id="mouv-section-'+e(s.id)+'">'+e(s.title)+'</h3>'+markup(s.body)+
    (s.id==='trigonometrie-composantes'?table(d.visuals[0]):s.id==='vitesse-instantanee'?table(d.visuals[1]):'')+'</section>').join('')+
  '<section><h3>Essayer la limite</h3><p>Dans x(t) = 2t², choisis h autour de t = 3 s.</p><label>Écart h (s) <select id="mouv-h">'+
  ['-1','-0.1','-0.01','0.01','0.1','1'].map(h=>'<option value="'+h+'">'+h.replace('.',',')+'</option>').join('')+
  '</select></label><p><output id="mouv-h-result" aria-live="polite"></output></p></section>'+
  '<h3>Exercices et transfert</h3>'+d.activities.map((a,i)=>'<details><summary>'+(i<2?'Exercice '+(i+1):'Transfert à J+7')+
    '</summary>'+markup(a.prompt)+field(a.id,'Mon raisonnement')+'<div data-mouv-correction="'+a.id+'"></div></details>').join('')+
  '<h3>Quiz</h3><form id="mouv-quiz">'+d.quiz.map(q=>'<fieldset><legend>'+e(q.prompt)+'</legend>'+
    q.options.map((o,i)=>'<label><input type="radio" name="'+q.id+'" value="'+i+'"> '+e(o)+'</label><br>').join('')+'</fieldset>').join('')+
  '<button type="submit">Corriger le quiz</button><p role="status"></p><div data-mouv-feedback></div></form>'+
  '<details><summary>Séminaire · barème sur '+d.seminar.totalPoints+'</summary>'+markup(d.seminar.prompt)+
    '<ul>'+d.seminar.rubric.map(r=>'<li>'+e(r.criterion)+' : '+r.points+' points</li>').join('')+'</ul>'+
    field('seminaire','Ma réponse au séminaire')+'<div data-mouv-correction="seminaire"></div></details>'+
  '<h3>Révision espacée</h3>'+markup(d.reviewSchedule)+d.review.map(q=>'<details data-mouv-card="'+q.id+'"><summary>'+e(q.prompt)+
    '</summary>'+markup(q.answer)+'<button type="button" data-mouv-rate="yes">Retrouvée de mémoire</button> <button type="button" data-mouv-rate="no">À revoir</button>'+
    '<p role="status">'+(S.reviews?.[dates(q.id)]?'Prochain rappel le '+e(reviewDate(S.reviews[dates(q.id)])):'Carte à découvrir')+'</p></details>').join('')+
  '<details><summary>Glossaire du dossier</summary><dl>'+d.glossary.map(g=>'<dt>'+e(g.term)+'</dt><dd>'+e(g.definition)+'</dd>').join('')+'</dl></details>'+
  '<h3>Sources (facultatives)</h3><ol>'+d.sources.map((s,i)=>'<li id="math-mouvement-source-'+(i+1)+'">'+e(s.author)+'. <a href="'+e(s.url)+
    '" target="_blank" rel="noopener">'+e(s.title)+'</a> · '+e(s.role)+'</li>').join('')+'</ol>'+
  '<details><summary>Mes annotations du dossier</summary>'+field('annotation','Mes annotations')+'</details></article>';
 const h=content.querySelector('#mouv-h'),output=content.querySelector('#mouv-h-result');
 function preview(){output.textContent='Vitesse moyenne : '+(12+2*Number(h.value)).toLocaleString('fr-FR')+' m/s.';}
 h.addEventListener('change',preview);preview();
 for(const a of [...d.activities,{id:'seminaire',correction:d.seminar.correction}]){
  const block=content.querySelector('[data-mouv-correction="'+a.id+'"]');
  const update=value=>{block.innerHTML=value?.trim()?'<details><summary>Voir le corrigé indicatif</summary>'+markup(a.correction)+'</details>':
    '<p>Enregistre une tentative pour accéder au corrigé.</p>';};
  installSavedAnswer(content.querySelector('#mouv-'+a.id),dates(a.id),update);
  update(S.notes[dates(a.id)]);
 }
 installSavedAnswer(content.querySelector('#mouv-annotation'),dates('annotation'));
 const form=content.querySelector('#mouv-quiz');
 bindChoiceQuiz(form,{key:lessonQuizKey('math','vecteurs-trigonometrie-vitesse'),items:quiz,names:d.quiz.map(q=>q.id),
  onResult:(choices,score,feedback)=>{
   feedback.textContent=score+' / '+quiz.length+' réponses correctes.';
   form.querySelector('[data-mouv-feedback]').innerHTML='<ol>'+d.quiz.map((q,i)=>
     '<li><strong>'+(choices[i]===q.answer?'Correct':'À revoir')+'</strong> · '+e(q.explanation)+'</li>').join('')+'</ol>';
  },onReset:()=>form.querySelector('[data-mouv-feedback]').replaceChildren()});
 for(const button of content.querySelectorAll('[data-mouv-rate]'))button.onclick=()=>{
  const card=button.closest('[data-mouv-card]'), id=dates(card.dataset.mouvCard);
  const review=nextMemoryReview(S.reviews?.[id],button.dataset.mouvRate==='yes',localStudyDate());
  card.querySelector('[role=status]').textContent=storeMathRecord('reviews',id,review)?
    'Prochain rappel le '+reviewDate(review):'Enregistrement impossible.';
 };
}
