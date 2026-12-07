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
   math:mathAnnualCycleLessons[3].map(lesson=>lesson.id),
   info:curricula.mecatronique.years[0].semesters[1].flatMap(row=>row[2])
    .filter(ref=>ref.startsWith('informatique:')).map(ref=>ref.split(':')[1])
  }));
  assert.equal(scope.math.length,6);
  assert.equal(scope.info.length,12);
  assert.equal(new Set(scope.info).size,12);

  const answer=async(form,choices,button,score)=>{
   assert.equal(await form.getByRole('group').count(),choices.length);
   for(const [index,value] of choices.entries()){
    await form.getByRole('group').nth(index).getByRole('radio').nth(value).check();
   }
   await form.getByRole('button',{name:button,exact:true}).click();
   await score.waitFor({state:'visible'});
   assert.equal(await score.count(),1);
  };
  const openMath=id=>page.evaluate(id=>{
   showMath(id);
   jumpToStudySection('math-main-quiz');
  },id);
  const openInfo=id=>page.evaluate(id=>{
   spaceLesson('informatique',id);
   jumpToStudySection('history-quiz');
  },id);
  const noHorizontalOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3);
  const mathMain=page.locator('#math-main-quiz'),mathExtra=page.locator('#math-quiz-complement');
  const infoMain=page.locator('#history-quiz'),infoExtra=page.locator('#lesson-quiz-complement');

  await page.evaluate(()=>showMath('accueil'));
  assert.match(await page.locator('#view').textContent(),/Analyse et calcul infinitésimal/);
  for(const id of scope.math){
   await openMath(id);
   const {main,extra}=await page.evaluate(id=>({
    main:mathFoundationGuides[id].quiz.map(q=>q[4]),
    extra:mathFoundationQuizComplements[id].map(q=>q[4])
   }),id);
   assert.equal(main.length,1,id);
   assert.equal(extra.length,4,id);
   assert.ok(await noHorizontalOverflow(),id);
   await answer(mathMain,main,'Corriger le quiz',mathMain.locator('[data-math-quiz-score]').filter({hasText:'1 / 1 réponses correctes'}));
   await answer(mathExtra,extra,'Corriger les questions complémentaires',mathExtra.locator('[data-math-quiz-score]').filter({hasText:'4 / 4 réponses correctes'}));
  }
  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  await page.locator('[data-curriculum-lesson="informatique:graphes-bfs"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/Graphes et parcours en largeur/);
  for(const id of scope.info){
   await openInfo(id);
   const {main,extra}=await page.evaluate(id=>{
    const {lesson}=locateLesson('informatique',id);
    return {main:historyQuiz(lesson)[2],extra:lesson.quizComplement.map(q=>q[2])};
   },id);
   assert.equal(extra.length,4,id);
   assert.ok(await noHorizontalOverflow(),id);
   await answer(infoMain,[main],'Vérifier ma réponse',infoMain.locator('#quiz-result').filter({hasText:'Réponse correcte'}));
   await answer(infoExtra,extra,'Vérifier mes réponses',infoExtra.getByRole('status').filter({hasText:'4 / 4'}));
  }

  for(const [lesson,id,field,choice,reading] of [
   ['graphes-bfs','info-bfs','objectif','3',/Inaccessible/],
   ['automates-evenements','info-automate','scenario','2',/Mesures enregistrées\s*0/],
   ['trames-telemetrie','info-trame','cas','1',/Rejet : contrôle/]
  ]){
   await openInfo(lesson);
   await page.evaluate(id=>jumpToStudySection('engineering-lab-'+id),id);
   const lab=page.locator('#engineering-lab-'+id);
   await lab.locator('select[name="'+field+'"]').selectOption(choice);
   assert.match(await lab.locator('[data-engineering-results]').innerText(),reading,id);
  }

  await page.evaluate(()=>{changeCurriculum('libre');showMath('accueil');});
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const mathURL=await page.locator('[data-open-pack]').getAttribute('href');
  await page.evaluate(()=>go(1));
  await page.getByRole('button',{name:'Informatique',exact:true}).click();
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const infoURL=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async({mathURL,infoURL,infoIds})=>{
   const parse=html=>new DOMParser().parseFromString(html,'text/html');
   const count=article=>[...article.querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length;
   const articles=async url=>{
    const response=await fetch(url);
    if(!response.ok)throw Error('Copie indisponible : '+response.status);
    return [...parse(await response.text()).querySelectorAll('article')];
   };
   const math=await articles(mathURL),info=await articles(infoURL);
   const ids=glossaryCourses().find(course=>course.key==='informatique').lessons.map(lesson=>lesson.id);
   return {
    math:math.slice(18,24).map(count),
    info:infoIds.map(id=>count(info[ids.indexOf(id)])),
    diagrams:infoIds.filter(id=>info[ids.indexOf(id)].querySelector('table[aria-label],table caption'))
   };
  },{mathURL,infoURL,infoIds:scope.info});
  assert.deepEqual(copies.math,Array(6).fill(5));
  assert.deepEqual(copies.info,Array(12).fill(5));
  assert.ok(copies.diagrams.includes('graphes-bfs') && copies.diagrams.includes('trames-telemetrie'));

  for(const id of scope.math){
   await openMath(id);
   assert.equal(await mathMain.locator('input:checked').count(),1,id);
   assert.equal(await mathExtra.locator('input:checked').count(),4,id);
  }
  await page.evaluate(()=>changeCurriculum('mecatronique'));
  for(const id of scope.info){
   await openInfo(id);
   assert.equal(await infoMain.locator('input:checked').count(),1,id);
   assert.equal(await infoExtra.locator('input:checked').count(),4,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Mathématiques IV et informatique embarquée : 18 chapitres, 90 réponses, trois laboratoires et deux copies hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
