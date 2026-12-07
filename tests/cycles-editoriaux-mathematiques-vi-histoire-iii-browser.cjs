const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await page.evaluate(()=>({
   math:mathAnnualCycleLessons[5].map(lesson=>lesson.id),
   history:histoire.lessons.filter(lesson=>lesson.historyCycle===3).map(lesson=>lesson.id)
  }));
  assert.deepEqual(scope.math,Array.from({length:6},(_,i)=>'math-a1-'+(31+i)));
  assert.deepEqual(scope.history,['perse-achemenide','inde-vedique','maurya-ashoka','zhou-bronzes','qin-administration','han-xuanquan']);

  const openMath=id=>page.evaluate(id=>{
   showMath(id);
   jumpToStudySection('math-main-quiz');
  },id);
  const openHistory=id=>page.evaluate(id=>spaceLesson('histoire',id,'history-quiz'),id);
  const noHorizontalOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3);
  const mathMain=page.locator('#math-main-quiz'),mathExtra=page.locator('#math-quiz-complement');
  const historyMain=page.locator('#history-quiz'),historyExtra=page.locator('#lesson-quiz-complement');
  const mathChoices=[[2,1,2,0],[2,2,0,2],[1,2,1,0],[1,0,2,0],[0,1,2,1],[2,0,0,2]];
  const historyChoices=[[2,2,2,0],[1,1,1,1],[1,2,2,0],[0,2,0,1],[1,0,2,2],[1,2,2,1]];
  const answer=async(form,choices,button,feedback)=>{
   const groups=form.getByRole('group');
   assert.equal(await groups.count(),choices.length);
   for(const [index,value] of choices.entries())await groups.nth(index).getByRole('radio').nth(value).check();
   await form.getByRole('button',{name:button,exact:true}).click();
   await feedback.waitFor({state:'visible'});
  };

  for(const [index,id] of scope.math.entries()){
   await openMath(id);
   assert.ok(await noHorizontalOverflow(),id);
   assert.equal(await mathExtra.locator('a[href^="#math-section-"]').count(),4,id);
   await answer(mathMain,[[0,0,0,1,0,1][index]],'Corriger le quiz',mathMain.locator('[data-math-quiz-score]').filter({hasText:'1 / 1 réponses correctes'}));
   await answer(mathExtra,mathChoices[index],'Corriger les questions complémentaires',mathExtra.locator('[data-math-quiz-score]').filter({hasText:'4 / 4 réponses correctes'}));
  }
  for(const [index,id] of scope.history.entries()){
   await openHistory(id);
   assert.ok(await noHorizontalOverflow(),id);
   assert.equal(await historyExtra.locator('a[href^="#lesson-section-"]').count(),4,id);
   await answer(historyMain,[[1,0,1,2,1,2][index]],'Vérifier ma réponse',historyMain.locator('#quiz-result').filter({hasText:'Réponse correcte'}));
   await answer(historyExtra,historyChoices[index],'Vérifier mes réponses',historyExtra.getByRole('status').filter({hasText:'4 / 4'}));
  }

  await page.evaluate(()=>{changeCurriculum('libre');showMath('accueil');});
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const mathURL=await page.locator('[data-open-pack]').getAttribute('href');
  await page.evaluate(()=>showCivilisations());
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const historyURL=await page.locator('[data-open-pack]').getAttribute('href');

  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async({mathURL,historyURL,historyIds})=>{
   const counts=async url=>{
    const response=await fetch(url);
    if(!response.ok)throw Error('Copie indisponible : '+response.status);
    const copy=new DOMParser().parseFromString(await response.text(),'text/html');
    return [...copy.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
     .filter(summary=>summary.textContent==='Réponse').length);
   };
   const math=await counts(mathURL),history=await counts(historyURL);
   return {
    math:math.slice(30,36),
    history:historyIds.map(id=>history[histoire.lessons.findIndex(lesson=>lesson.id===id)])
   };
  },{mathURL,historyURL,historyIds:scope.history});
  assert.deepEqual(copies,{math:Array(6).fill(5),history:Array(6).fill(5)});

  for(const id of scope.math){
   await openMath(id);
   assert.equal(await mathMain.locator('input:checked').count(),1,id);
   assert.equal(await mathExtra.locator('input:checked').count(),4,id);
  }
  for(const id of scope.history){
   await openHistory(id);
   assert.equal(await historyMain.locator('input:checked').count(),1,id);
   assert.equal(await historyExtra.locator('input:checked').count(),4,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Mathématiques VI et histoire III : 12 chapitres, 60 réponses et deux copies hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
