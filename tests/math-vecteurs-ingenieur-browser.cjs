const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(()=>{if(!localStorage.au)localStorage.au=JSON.stringify({
   curriculum:'mecatronique',notes:{'mathematiques-appliquees:fonctions-vecteurs':'Ancienne annotation ingénieur'},
   history:{'mathematiques-appliquees:fonctions-vecteurs':true},hours:6,
   a1Inquiry:{'mathematiques-appliquees:fonctions-vecteurs':{opening:{draft:'Le déplacement pointe vers la gauche.'}}}
  });});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const oldQuestion=await p.evaluate(()=>{
   const {course,lesson}=locateLesson('mathematiques-appliquees','fonctions-vecteurs');
   const quiz=historyQuiz(lesson);
   auditSave(quizAttemptFields(lessonQuizKey(course.key,lesson.id),[quiz],[quiz[2]]));
   return quiz[0];
  });
  async function open(){
   await p.evaluate(()=>openCurriculumYear(0));
   const link=p.locator('[data-curriculum-lesson="mathematiques-appliquees:fonctions-vecteurs"]');
   assert.match(await link.textContent(),/Vecteurs, trigonométrie et vitesse instantanée/);
   assert.equal(await link.evaluate(el=>Array.from(el.closest('ul').querySelectorAll('button')).indexOf(el)),2);
   await link.click();
  }
  await open();
  const opener=p.locator('details[data-learning-section=avant-theorie]');
  assert.equal(await opener.locator(':scope > summary').textContent(),'Avant la théorie');
  const theory=p.locator('details[data-learning-section=cours]');
  assert.equal(await theory.locator('#a1-inquiry-opening').count(),0);
  assert.match(await theory.getByRole('heading',{name:'Introduction et problématique'}).locator('xpath=following-sibling::p[1]').textContent(),/la distance seule ne suffit pas/);
  assert.equal(await theory.locator('#lesson-plan').count(),1);
  assert.match(await theory.locator('#math-section-5 + p').textContent(),/x′\(t\)/);
  assert.match(await opener.locator('[data-a1-inquiry-setup]').textContent(),/0,50 m.*120°/);
  assert.deepEqual(await opener.evaluate(el=>{
   const setup=el.querySelector('[data-a1-inquiry-setup]'),q=el.querySelector('.a1-inquiry-question'),form=el.querySelector('form');
   const after=(a,b)=>Boolean(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);
   return [after(setup,q),after(q,form),after(el,document.querySelector('[data-learning-section=cours]'))];
  }),[true,true,true]);
  assert.match(await opener.locator('textarea').inputValue(),/pointe vers la gauche/);
  await opener.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  await opener.getByRole('heading',{name:'Conclusion et limites'}).waitFor();
  await p.getByRole('button',{name:'Quiz',exact:true}).click();
  const quiz=p.locator('#history-quiz');
  assert.equal(await quiz.locator('fieldset').count(),6);
  assert.equal(await quiz.locator('input:checked').count(),0);
  await quiz.getByText('Historique du quiz · 1 tentative').click();
  await quiz.getByText(/Version antérieure/).click();
  await quiz.locator('.quiz-attempt-history details details summary').click();
  assert.match(await quiz.locator('.quiz-attempt-history ol').innerText(),new RegExp(oldQuestion.replace(/[?]/g,'\\?')));
  for(const [i,n] of [1,3,0,2,3,1].entries())
   await quiz.locator('fieldset').nth(i).locator('input').nth(n).check();
  await quiz.getByRole('button',{name:'Vérifier mes réponses'}).click();
  await quiz.getByText('6 / 6 réponses correctes.').waitFor();
  await c.setOffline(true);
  await p.reload();
  await open();
  assert.match(await opener.locator('textarea').inputValue(),/pointe vers la gauche/);
  assert.equal(await p.locator('#history-notes').inputValue(),'Ancienne annotation ingénieur');
  await p.getByRole('button',{name:'Quiz',exact:true}).click();
  await quiz.getByText('6 / 6 réponses correctes.').waitFor();
  assert.equal(await p.evaluate(()=>Object.keys(S.quizAttempts['mathematiques-appliquees:fonctions-vecteurs:principal']).length),2);
  const copy=await p.evaluate(()=>{
   const {course,lesson}=locateLesson('mathematiques-appliquees','fonctions-vecteurs');
   return offlineCourseDocument({...course,lessons:[lesson]});
  });
  assert.match(copy,/Avant la théorie.*0,50 m.*120°.*Introduction et problématique/s);
  assert.match(copy,/composante verticale/);
  assert.deepEqual(errors,[]);
  console.log('Parcours ingénieur : troisième entrée, énoncé séparé et quiz remplacé sans perte d’historique, hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
