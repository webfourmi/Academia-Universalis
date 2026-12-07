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
   ['histoire','pheniciens-carthage',0,[2,2,0,1]],
   ['antiquite','athenes',1,[2,1,0,0]],
   ['antiquite','empire-athenien',1,[2,1,0,2]],
   ['histoire','alexandre-royaumes-hellenistiques',1,[0,1,1,2]],
   ['antiquite','republique-romaine',1,[1,1,0,0]],
   ['antiquite','auguste',0,[1,2,0,1]]
  ];
  await page.evaluate(()=>showCivilisations());
  await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
  const navigation=page.getByRole('heading',{name:'Cycle IV · Méditerranée et empires',exact:true}).locator('+ ul');
  assert.equal(await navigation.getByRole('button').count(),scope.length);
  await navigation.getByRole('button',{name:/Carthage/}).click();
  await page.evaluate(()=>jumpToStudySection('lesson-section-1'));
  const ports=page.locator('#lesson-section-1').locator('..');
  assert.match(await ports.textContent(),/Appien décrit.*deux bassins/);
  const reading=page.locator('#lesson-reading');
  assert.match(await reading.textContent(),/Sur l’îlot du bassin circulaire, le rapport de Hurst/);

  const main=page.locator('#history-quiz');
  const extra=page.locator('#lesson-quiz-complement');
  const open=([course,id])=>page.evaluate(([course,id])=>spaceLesson(course,id,'history-quiz'),[course,id]);
  const answer=async(form,choices,button,feedback)=>{
   const groups=form.getByRole('group');
   assert.equal(await groups.count(),choices.length);
   for(const [index,value] of choices.entries())await groups.nth(index).getByRole('radio').nth(value).check();
   await form.getByRole('button',{name:button,exact:true}).click();
   await feedback.waitFor({state:'visible'});
  };

  for(const entry of scope){
   const [,id,original,complements]=entry;
   await open(entry);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   assert.equal(await extra.locator('a[href^="#lesson-section-"]').count(),4,id);
   await answer(main,[original],'Vérifier ma réponse',main.locator('#quiz-result').filter({hasText:'Réponse correcte'}));
   await answer(extra,complements,'Vérifier mes réponses',extra.getByRole('status').filter({hasText:'4 / 4'}));
  }
  const copies={};
  for(const course of ['histoire','antiquite']){
   await page.evaluate(course=>showCourse(course==='histoire'?histoire:antiquite),course);
   await page.locator('[data-save-pack]').click();
   await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
   copies[course]=await page.locator('[data-open-pack]').getAttribute('href');
  }
  await context.setOffline(true);
  await page.reload();
  const counts=await page.evaluate(async({copies,scope})=>{
   const countsByCourse={};
   for(const [course,url] of Object.entries(copies)){
    const response=await fetch(url);
    if(!response.ok)throw Error('Copie indisponible : '+response.status);
    const copy=new DOMParser().parseFromString(await response.text(),'text/html');
    const articles=[...copy.querySelectorAll('article')];
    const lessons=course==='histoire'?histoire.lessons:antiquite.lessons;
    countsByCourse[course]=Object.fromEntries(lessons.map((lesson,index)=>[
     lesson.id,[...articles[index].querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length
    ]));
   }
   return scope.map(([course,id])=>countsByCourse[course][id]);
  },{copies,scope});
  assert.deepEqual(counts,Array(6).fill(5));
  for(const entry of scope){
   await open(entry);
   assert.equal(await main.locator('input:checked').count(),1,entry[1]);
   assert.equal(await extra.locator('input:checked').count(),4,entry[1]);
  }
  assert.deepEqual(errors,[]);
  console.log('Histoire IV : six chapitres, trente réponses et deux copies hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
