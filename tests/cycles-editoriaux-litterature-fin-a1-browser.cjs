const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const answers={
 'langage-poetique':[0,1,1,2,0],
 'sappho-sor-juana':[1,2,2,0,1],
 'li-bai-du-fu':[1,0,0,2,1],
 'rumi-hafez-darwich':[2,0,1,0,2],
 'basho-hwang-jini':[1,2,2,0,1],
 'baudelaire-harjo-bacon':[1,2,0,1,2],
 'antigone-conflit':[1,1,1,2,0],
 'hamlet-monologue':[0,2,0,1,2],
 'tartuffe-table':[0,0,0,2,1],
 'zeami-no-atsumori':[1,0,0,1,2],
 'kalidasa-pansori':[0,1,0,1,2],
 'soyinka-dramaturgies':[2,0,2,0,1],
 'cervantes-quichotte':[0,0,0,1,2],
 'austen-sand':[0,0,0,1,2],
 'cao-xueqin-pavillon':[0,1,1,0,2],
 'mahfouz-el-saadawi':[0,1,1,2,0],
 'dostoievski-woolf':[0,0,1,2,0],
 'grace-wendt':[0,0,1,0,2],
 'han-kang-memoire':[0,1,1,0,2],
 'luxun-cho':[1,0,0,1,2],
 'achebe-salih':[0,0,2,0,1],
 'borges-marquez-morrison':[0,0,0,1,2],
 'shelley-tolkien':[0,0,0,1,2],
 'leguin-wright':[1,0,0,1,2]
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>showA1Course('litterature'));
  const scope=await page.locator('section[aria-labelledby^=literature-cycle-] .lesson-list [data-lesson]').evaluateAll(buttons=>buttons.map(button=>{
   const index=Number(button.dataset.lesson);
   const lesson=litterature[index];
   return {index, id:lesson.id, cycle:lesson.literatureCycle,
    total:Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+(lesson.quizComplement?.length||0)};
  }));
  assert.equal(scope.length,36);
  assert.ok(scope.every(row=>row.total===5));
  assert.deepEqual(scope.filter(row=>row.cycle>=3).map(row=>row.id),Object.keys(answers));

  const main=page.locator('#history-quiz');
  const application=page.locator('#lesson-practice-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('litterature',id,'history-quiz'),id);
  await open('langage-poetique');
  assert.match(await page.locator('#lesson-reading').textContent(),/l’objet est déjà commencé/);
  const links=extra.locator('a[href^="#lesson-section-"]');
  const firstTarget=(await links.first().getAttribute('href')).slice(1);
  await links.first().click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),firstTarget);
  for(const [id,[principal,transfer,...complement]] of Object.entries(answers)){
   await open(id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const fields=extra.getByRole('group');
   assert.equal(await fields.count(),3,id);
   const targets=await links.evaluateAll(items=>items.map(link=>document.getElementById(link.hash.slice(1))?.id));
   assert.equal(targets.length,3,id);
   assert.ok(targets.every(Boolean),id);
   await main.getByRole('radio').nth(principal).check();
   await main.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
   await main.locator('#quiz-result').filter({hasText:'Réponse correcte'}).waitFor();
   await application.getByRole('radio').nth(transfer).check();
   await application.getByRole('button',{name:'Vérifier cet exercice',exact:true}).click();
   await application.getByRole('status').filter({hasText:'Réponse correcte'}).waitFor();
   for(const [index,response] of complement.entries())await fields.nth(index).getByRole('radio').nth(response).check();
   await extra.getByRole('button',{name:'Vérifier mes réponses',exact:true}).click();
   await extra.getByRole('status').filter({hasText:'3 / 3'}).waitFor();
  }

  await page.evaluate(()=>showA1Course('litterature'));
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async({url,indexes})=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie de littérature indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   const articles=copy.querySelectorAll('article');
   return indexes.map(index=>[...articles[index].querySelectorAll('summary')]
    .filter(summary=>summary.textContent==='Réponse').length);
  },{url,indexes:scope.map(row=>row.index)});
  assert.deepEqual(copies,Array(36).fill(5));
  for(const id of Object.keys(answers)){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await application.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),3,id);
   await extra.getByRole('status').filter({hasText:'3 / 3'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('Littérature A1 : 180 questions dans la copie hors connexion et 120 réponses du lot enregistrées sur mobile.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
