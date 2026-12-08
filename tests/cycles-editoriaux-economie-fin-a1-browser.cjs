const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const answers={
 'concurrence-economie':[0,1,2,0,1],
 'externalites-economie':[1,0,1,2,0],
 institutions:[0,0,1,2,0],
 'travail-inegalites':[0,1,2,0,1],
 'pib-prix-volume':[0,1,2,0,1],
 'emploi-activite':[1,0,1,2,0],
 'inflation-indices':[1,1,0,2,0],
 monnaie:[0,0,1,2,0],
 crises:[0,0,1,2,0],
 'taux-transmission':[0,0,1,2,0],
 'budget-stabilisation':[0,2,0,1,2],
 'commerce-avantages':[1,0,1,2,0],
 'changes-economie':[0,0,1,2,0],
 'developpement-environnement':[0,0,1,2,0],
 'enquete-economique':[0,1,2,0,1]
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>showA1Course('economie'));
  const scope=await page.evaluate(()=>a1SubjectBlocks('economie').map(([, ,ids])=>ids.map(id=>{
   const {lesson}=locateLesson('economie',id);
   return {id,total:Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+(lesson.quizComplement?.length||0)};
  })));
  assert.deepEqual(scope.map(cycle=>cycle.length),[5,4,5,6]);
  assert.ok(scope.flat().every(row=>row.total===5));
  assert.deepEqual(scope.slice(1).flat().map(row=>row.id),Object.keys(answers));

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('economie',id,'history-quiz'),id);
  await open('concurrence-economie');
  const reading=page.locator('#lesson-reading');
  assert.match(await reading.textContent(),/40² \+ 30² \+ 20² \+ 10² = 3 000/);
  assert.match(await reading.textContent(),/40² \+ 50² \+ 10² = 4 200/);
  assert.equal(await page.locator('.lesson-plan').getByRole('link',{name:'Mesurer la concentration',exact:true}).count(),1);
  const links=extra.locator('a[href^="#lesson-section-"]');
  const concentrationTarget=(await links.last().getAttribute('href')).slice(1);
  await links.last().click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),concentrationTarget);
  for(const [id,[principal,...complement]] of Object.entries(answers)){
   await open(id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const fields=extra.getByRole('group');
   assert.equal(await fields.count(),4,id);
   const targets=await links.evaluateAll(items=>items.map(link=>document.getElementById(link.hash.slice(1))?.id));
   assert.equal(targets.length,4,id);
   assert.ok(targets.every(Boolean),id);
   await main.getByRole('radio').nth(principal).check();
   await main.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
   await main.locator('#quiz-result').filter({hasText:'Réponse correcte'}).waitFor();
   for(const [index,response] of complement.entries())await fields.nth(index).getByRole('radio').nth(response).check();
   await extra.getByRole('button',{name:'Vérifier mes réponses',exact:true}).click();
   await extra.getByRole('status').filter({hasText:'4 / 4'}).waitFor();
  }

  await page.evaluate(()=>showA1Course('economie'));
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async url=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie d’économie indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   return [...copy.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
    .filter(summary=>summary.textContent==='Réponse').length);
  },url);
  assert.deepEqual(copies,Array(20).fill(5));
  for(const id of Object.keys(answers)){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),4,id);
   await extra.getByRole('status').filter({hasText:'4 / 4'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('Économie A1 : 100 corrections dans la copie hors connexion et 75 réponses du lot enregistrées sur mobile.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
