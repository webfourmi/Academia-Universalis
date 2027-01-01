const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

const answers={
 'gilgamesh-enheduanna':[1,0,[2,1,2]],
 'mahabharata-ramayana':[2,1,[1,0,2]],
 'ovide-marie-france':[0,1,[1,2,0]],
 'nuits-recit-cadre':[1,1,[0,2,0]],
 'soundiata-oralite':[0,2,[2,1,2]],
 'popol-vuh-oceanie':[0,0,[2,0,1]],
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
  const navigation=page.locator('section[aria-labelledby="literature-cycle-two"] .lesson-list');
  assert.equal(await navigation.getByRole('button').count(),Object.keys(answers).length);
  await navigation.getByRole('button',{name:/Gilgamesh/}).click();
  const reading=page.locator('#lesson-reading');
  assert.match(await reading.textContent(),/la colombe revient, l’hirondelle revient, puis le corbeau ne revient pas/);
  assert.match(await reading.textContent(),/une leçon qui parle du repas rituel de la prêtresse/);
  await page.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  assert.match(await reading.textContent(),/la curiosité appartient au cadre/);

  const main=page.locator('#history-quiz');
  const application=page.locator('#lesson-practice-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('litterature',id,'history-quiz'),id);
  for(const [id,[principal,transfer,complement]] of Object.entries(answers)){
   await open(id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const fields=extra.getByRole('group');
   assert.equal(await fields.count(),3,id);
   const links=extra.locator('a[href^="#lesson-section-"]');
   assert.equal(await links.count(),3,id);
   const target=(await links.first().getAttribute('href')).slice(1);
   await links.first().click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),target,id);
   await page.evaluate(()=>jumpToStudySection('history-quiz'));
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
  const copies=await page.evaluate(async({url,ids})=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie de littérature indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   const articles=[...copy.querySelectorAll('article')];
   return ids.map(id=>{
    const index=locateLesson('litterature',id).course.lessons.findIndex(lesson=>lesson.id===id);
    return [...articles[index].querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length;
   });
  },{url,ids:Object.keys(answers)});
  assert.deepEqual(copies,Array(6).fill(5));
  for(const id of Object.keys(answers)){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await application.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),3,id);
   await extra.getByRole('status').filter({hasText:'3 / 3'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('Littérature II : six leçons, trente réponses et copie hors connexion contrôlées.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
