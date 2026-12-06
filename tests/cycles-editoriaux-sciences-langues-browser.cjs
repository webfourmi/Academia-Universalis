const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const chapters={
 physique:['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement'],
 economie:['arbitrages','consommateur-budget','equilibre','elasticite','firme-couts'],
 chinois:['tons','saluer','a1-questions','a1-nombres','a1-temps'],
 'anglais-technique':['datasheet','rapport-laboratoire','revue-bilingue']
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const principal=page.locator('#history-quiz');
  const complement=page.locator('#lesson-quiz-complement');
  const open=async(course,id)=>{
   await page.evaluate(([key,lesson])=>spaceLesson(key,lesson),[course,id]);
   await page.evaluate(()=>jumpToStudySection('history-quiz'));
  };
  for(const [course,ids] of Object.entries(chapters)){
   for(const id of ids){
    await open(course,id);
    const count=4;
    assert.equal(await complement.locator('fieldset').count(),count,id);
    const allQuestions=page.locator('#history-quiz fieldset,#lesson-practice-quiz fieldset,#lesson-quiz-complement fieldset');
    assert.equal(await allQuestions.count(),5,id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
    assert.deepEqual(await complement.locator('[data-complement-feedback]').allTextContents(),Array(count).fill(''),id);
    const firstLink=complement.getByRole('link').first();
    const target=(await firstLink.getAttribute('href')).slice(1);
    await firstLink.click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),target,id);
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    const [mainAnswer,...expected]=await page.evaluate(([key,id])=>{
     const {lesson}=locateLesson(key,id);
     return [historyQuiz(lesson),...lesson.quizComplement].map(item=>item[2]);
    },[course,id]);
    await principal.locator(`input[name=answer][value="${mainAnswer}"]`).check();
    await principal.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
    assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/,id);
    for(const [i,answer] of expected.entries()){
     await complement.locator(`input[name=complement-${i}][value="${answer}"]`).check();
    }
    await complement.getByRole('button',{name:'Vérifier mes réponses'}).click();
    assert.match(await complement.getByRole('status').textContent(),new RegExp(count+' / '+count),id);
    assert.equal(await complement.locator('[data-complement-feedback]').filter({hasText:/Réponse correcte/}).count(),count,id);
   }
   if(course==='physique'){
    await open(course,'mesures');
    assert.match(await page.locator('#view').textContent(),/Peut-on choisir entre eux en regardant seulement quelle série se répète le mieux/);
   }
   const exported=await page.evaluate(([key,references])=>{
    const current=glossaryCourses().find(course=>course.key===key);
    const html=offlineCourseDocument({...current,lessons:references.map(id=>current.lessons.find(lesson=>lesson.id===id))});
    const doc=new DOMParser().parseFromString(html,'text/html');
    return [...doc.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
     .filter(summary=>summary.textContent==='Réponse').length);
   },[course,ids]);
   assert.deepEqual(exported,ids.map(()=>5),course);
  }
  await context.setOffline(true);
  await page.reload();
  for(const [course,ids] of Object.entries(chapters)){
   await open(course,ids[0]);
   const count=4;
   assert.equal(await principal.locator('input:checked').count(),1,course);
   assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/,course);
   assert.equal(await complement.locator('input:checked').count(),count,course);
   assert.match(await complement.getByRole('status').textContent(),new RegExp(count+' / '+count),course);
  }
  assert.deepEqual(errors,[]);
  console.log('Physique, économie, mandarin et anglais technique : 19 lectures, 95 questions dans l’application et les copies, réponses reprises hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
