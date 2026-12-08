const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const answers={
 caracteres:[1,1,2,0,1],
 'a1-traits':[1,2,0,1,2],
 'a1-famille':[2,0,1,2,0],
 'a1-itineraire':[1,1,2,0,1],
 'a1-commerce':[1,2,0,1,2],
 'a1-aspect-le':[1,2,0,1,2],
 'a1-ecoute-reparation':[1,0,2,1,0],
 'a1-ecrit-fonctionnel':[2,0,2,0,1],
 qin:[1,1,2,0,1],
 han:[0,2,0,1,2],
 'a1-civilisation-objets':[0,1,2,0,1],
 'a1-civilisation-continuite':[1,1,2,0,1]
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>showA1Course('chinois'));
  const scope=await page.evaluate(()=>a1SubjectBlocks('chinois').map(([, ,ids])=>ids.map(id=>{
   const {lesson}=locateLesson('chinois',id);
   return {id,total:Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+(lesson.quizComplement?.length||0)};
  })));
  assert.deepEqual(scope.map(cycle=>cycle.length),[5,5,3,4]);
  assert.ok(scope.flat().every(row=>row.total===5));
  assert.deepEqual(scope.slice(1).flat().map(row=>row.id),Object.keys(answers));

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('chinois',id,'history-quiz'),id);
  await open('caracteres');
  assert.match(await page.locator('#lesson-reading').textContent(),/马 mǎ, « cheval », avec 妈 mā/);
  const links=extra.locator('a[href^="#lesson-section-"]');
  const firstTarget=(await links.first().getAttribute('href')).slice(1);
  await links.first().click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),firstTarget);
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

  await page.evaluate(()=>spaceLesson('chinois','a1-ecoute-reparation'));
  const player=page.locator('#a1-mandarin-audio');
  assert.equal(await player.locator('details').evaluate(details=>details.open),false);
  assert.match(await player.locator('audio').getAttribute('src'),/^data:audio\/mpeg;base64,/);
  assert.doesNotMatch(await page.locator('#lesson-reading').textContent(),/明天上午十一点|demain à 11 h|十一点/);

  await page.evaluate(()=>showA1Course('chinois'));
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async url=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie de chinois indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   return [...copy.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
    .filter(summary=>summary.textContent==='Réponse').length);
  },url);
  assert.deepEqual(copies,Array(17).fill(5));
  for(const id of Object.keys(answers)){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),4,id);
   await extra.getByRole('status').filter({hasText:'4 / 4'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('Chinois A1 : 85 corrections dans la copie hors connexion et 60 réponses du lot enregistrées sur mobile.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
