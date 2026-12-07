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
   ['koush-meroe',0,[0,2,2,0]],
   ['aksoum-monnaie',2,[2,2,1,0]],
   ['nok-contextes',1,[1,1,1,2]],
   ['mesoamerique-tikal',1,[0,2,0,0]],
   ['andes-moche-nasca',1,[1,0,0,1]],
   ['oceanie-lapita',0,[1,0,0,1]]
  ];
  await page.evaluate(()=>showCivilisations());
  await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
  const navigation=page.getByRole('heading',{name:'Cycle V · Mondes africains, américains et océaniens',exact:true}).locator('+ ul');
  assert.equal(await navigation.getByRole('button').count(),scope.length);
  await navigation.getByRole('button',{name:/Koush/}).click();
  const reading=page.locator('#lesson-reading');
  assert.match(await reading.textContent(),/Le bronze a été découvert à Méroé sous un passage de temple/);
  assert.match(await reading.textContent(),/La notice de Cambridge porte sur un moulage moderne/);

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=id=>page.evaluate(id=>spaceLesson('histoire',id,'history-quiz'),id);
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
  await page.evaluate(()=>showCivilisations());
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
    const article=articles[histoire.lessons.findIndex(lesson=>lesson.id===id)];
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
  console.log('Histoire V : six chapitres, trente réponses et copie hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
