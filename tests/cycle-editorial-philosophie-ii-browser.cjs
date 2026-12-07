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
  const scope=[
   ['platon-connaissance',0,[0,1,2,0]],
   ['nyaya-pramana',1,[1,2,0,1]],
   ['zhuangzi-perspective',1,[0,1,2,0]],
   ['descartes',1,[1,2,0,1]],
   ['hume-induction',0,[2,0,2,1]],
   ['connaissance-scientifique-limites',1,[2,0,1,2]]
  ];
  await page.evaluate(()=>showA1Course('philosophie'));
  const navigation=page.getByRole('heading',{name:'Cycle 2 · La connaissance et la vérité',exact:true}).locator('+ ol');
  assert.equal(await navigation.getByRole('button').count(),scope.length);
  await navigation.getByRole('button',{name:/Platon/}).click();
  const reading=page.locator('#lesson-reading');
  assert.match(await reading.textContent(),/Théétète, 201a–c.*des jurés/s);
  assert.match(await reading.textContent(),/À 9 h 10, leurs méthodes ne réagiraient pas pareil/);
  await page.evaluate(()=>spaceLesson('philosophie','connaissance-scientifique-limites'));
  assert.match(await reading.textContent(),/1,5 et 2,5 min pour A, entre 7,5 et 8,5 min pour B/);

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('philosophie',id,'history-quiz'),id);
  const answer=async(form,choices,button,feedback)=>{
   const groups=form.getByRole('group');
   assert.equal(await groups.count(),choices.length);
   for(const [index,value] of choices.entries())await groups.nth(index).getByRole('radio').nth(value).check();
   await form.getByRole('button',{name:button,exact:true}).click();
   await feedback.waitFor({state:'visible'});
  };

  for(const [id,original,complements] of scope){
   await open(id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   assert.equal(await extra.locator('a[href^="#lesson-section-"]').count(),4,id);
   await answer(main,[original],'Vérifier ma réponse',main.locator('#quiz-result').filter({hasText:'Réponse correcte'}));
   await answer(extra,complements,'Vérifier mes réponses',extra.getByRole('status').filter({hasText:'4 / 4'}));
  }
  await page.evaluate(()=>showA1Course('philosophie'));
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const counts=await page.evaluate(async({url,ids})=>{
   const response=await fetch(url);
   if(!response.ok)throw Error('Copie indisponible : '+response.status);
   const copy=new DOMParser().parseFromString(await response.text(),'text/html');
   const articles=[...copy.querySelectorAll('article')];
   return ids.map(id=>{
    const article=articles[locateLesson('philosophie',id).course.lessons.findIndex(lesson=>lesson.id===id)];
    return [...article.querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length;
   });
  },{url,ids:scope.map(([id])=>id)});
  assert.deepEqual(counts,Array(6).fill(5));
  for(const [id] of scope){
   await open(id);
   assert.equal(await main.locator('input:checked').count(),1,id);
   assert.equal(await extra.locator('input:checked').count(),4,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Philosophie II : six leçons, trente réponses et copie hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
