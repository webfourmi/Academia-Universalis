const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const answers={
 aristote:[1,0,1,2,0],
 'epicure-plaisir':[1,1,2,0,1],
 'epictete-maitrise':[1,0,2,1,0],
 'laozi-non-agir':[1,1,0,2,1],
 'bouddhisme-attachement':[1,0,1,2,0],
 'sens-existence':[0,0,1,2,0],
 'fondements-morale':[0,0,1,2,0],
 kant:[1,1,0,2,0],
 'bentham-mill-utilite':[1,2,0,1,2],
 'mencius-xunzi-nature':[2,1,2,0,1],
 'care-responsabilite':[1,0,1,2,0],
 'bioethique-dilemmes':[1,1,0,2,0],
 'cite-justice-anciens':[1,0,1,2,0],
 'contrat-social':[1,0,1,2,0],
 'personne-communaute-afrique':[0,1,0,2,0],
 'rawls-equite':[1,1,2,0,1],
 'beauvoir-liberte-situation':[1,0,1,2,0],
 'droits-desobeissance':[1,0,1,2,0],
 'etre-metaphysique':[1,1,0,2,0],
 'corps-esprit':[0,0,1,2,0],
 'identite-conscience':[1,0,1,2,0],
 'liberte-determinisme':[0,0,1,2,0],
 'dieu-religions':[1,0,1,2,0],
 'ia-conscience-humanite':[1,0,1,2,0],
 nietzsche:[0,0,1,2,0]
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>showA1Course('philosophie'));
  for(let cycle=1;cycle<=6;cycle++){
   const list=page.locator(`section[aria-labelledby="annual-philosophie-${cycle}"] > ol`);
   assert.equal(await list.getByRole('button').count(),6);
  }
  await page.locator('#annual-philosophie-3 + ol').getByRole('button',{name:/Aristote/}).click();
  assert.match(await page.locator('#lesson-reading').textContent(),/bien choisi pour lui-même/);
  const scope=await page.evaluate(()=>philosophie.map(lesson=>({
   id:lesson.id, cycle:lesson.philosophieCycle,
   total:Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+(lesson.quizComplement?.length||0)
  })));
  assert.equal(scope.length,37);
  assert.ok(scope.every(row=>row.total===5));
  assert.deepEqual(scope.filter(row=>row.cycle>=3||row.id==='nietzsche').map(row=>row.id).sort(),Object.keys(answers).sort());

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('philosophie',id,'history-quiz'),id);
  for(const [id,[principal,...complement]] of Object.entries(answers)){
   await open(id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const fields=extra.getByRole('group');
   assert.equal(await fields.count(),4,id);
   const validTargets=await extra.locator('a[href^="#lesson-section-"]').evaluateAll(links=>
    links.map(link=>document.getElementById(link.hash.slice(1))?.id));
   assert.equal(validTargets.length,4,id);
   assert.ok(validTargets.every(Boolean),id);
   await main.getByRole('radio').nth(principal).check();
   await main.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
   await main.locator('#quiz-result').filter({hasText:'Réponse correcte'}).waitFor();
   for(const [index,response] of complement.entries())await fields.nth(index).getByRole('radio').nth(response).check();
   await extra.getByRole('button',{name:'Vérifier mes réponses',exact:true}).click();
   await extra.getByRole('status').filter({hasText:'4 / 4'}).waitFor();
  }

  await page.evaluate(()=>showA1Course('philosophie'));
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async url=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie de philosophie indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   return [...copy.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
    .filter(summary=>summary.textContent==='Réponse').length);
  },url);
  assert.deepEqual(copies,Array(37).fill(5));
  for(const id of Object.keys(answers)){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),4,id);
   await extra.getByRole('status').filter({hasText:'4 / 4'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('Philosophie A1 : 37 leçons et 185 questions dans la copie hors connexion. Les 125 réponses du lot sont enregistrées.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
