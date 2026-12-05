const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext({...devices['Pixel 7'],timezoneId:'Europe/Paris'});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const lessons=course=>p.evaluate(course=>glossaryCourses().find(c=>c.key===course).lessons.map(l=>l.id),course);
  assert.equal((await lessons('litterature')).length,39);
  assert.equal((await lessons('psychologie')).length,20);
  const capture=async (course,id,visibleText)=>{
   await p.evaluate(([c,id])=>spaceLesson(c,id),[course,id]);
   await p.getByText(visibleText).first().waitFor({state:'attached'});
  };
  await capture('litterature','langage-poetique',/La Nature est un temple/);
  const poet=await p.evaluate(()=>locateLesson('litterature','langage-poetique').lesson);
  assert.match(poet.dossier,/La Nature est un temple.*Laissent parfois sortir/);
  assert.match(poet.seminar,/document B/);
  assert.match(poet.assessmentGuide.answer,/le sujet et « Laissent » le verbe/);
  const xfers=p.locator('#a1-inquiry-transfer');
  async function submit(prompt,solution){
   await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
   assert.match(await xfers.textContent(),prompt);
   assert.equal(await xfers.locator('[data-a1-inquiry-feedback] details').count(),0);
   await xfers.locator('textarea').fill('Lecture autonome et justification test : '+String(prompt));
   await xfers.getByRole('button',{name:'Enregistrer ma tentative'}).click();
   assert.match(await xfers.locator('[data-a1-inquiry-feedback] details[open] p').first().textContent(),solution);
  }
  await submit(/Les murs se taisent/,/Les murs se taisent\. Enfin/);
  for(const [id,title] of [['han-kang-memoire','Après la présentation, une voix dans le roman'],['dostoievski-woolf','La rectification reconfigure le portrait'],['leguin-wright','Le trajet du serpent organise les lieux']]){
   await capture('litterature',id,new RegExp(title));
   assert.ok(await p.locator('.a1-textual-example').filter({hasText:title}).getByRole('link').count()===1,id);
  }
  const calculations=await p.evaluate(()=>{
   const course=glossaryCourses().find(c=>c.key==='psychologie');
   const signal=course.lessons.find(l=>l.id==='detection-signal-psy');
   const rep=course.lessons.find(l=>l.id==='replication-psy');
   return {table:signal.diagram[2],body:signal.sections.at(-1)[1],intervals:rep.sections.at(-1)[1]};
  });
  assert.deepEqual(calculations.table.map(row=>row.slice(1).map(cell=>+cell.match(/^\d+/)[0])),[[12,8,2,18],[16,4,5,15]]);
  assert.ok(calculations.table.every(([,a,b,c,d])=>parseInt(a)+parseInt(b)===20&&parseInt(c)+parseInt(d)===20));
  assert.match(calculations.body,/12\/20 = 60 % et 2\/20 = 10 %, puis 16\/20 = 80 % et 5\/20 = 25 %/);
  assert.match(calculations.intervals,/5 − 1 = 4 points et 5 − \(−1\) = 6 points/);
  assert.match(calculations.intervals,/3 − 2 = 1 point/);
  await c.setOffline(true);
  await p.reload();
  await capture('litterature','langage-poetique',/La Nature est un temple/);
  assert.match(await xfers.locator('textarea').inputValue(),/Lecture autonome/);
  assert.equal(await xfers.locator('[data-a1-inquiry-feedback] details[open]').count(),0);
  await capture('psychologie','mesures-psy',/Autonomie|Suivre un indice indépendant/);
  assert.match(await p.locator('#view').textContent(),/4 omissions sur 20 cibles/);
  await capture('psychologie','prereg-psy',/Journal d’une étude fictive de lecture/);
  await submit(/Journal d’une étude fictive de lecture/,/comparaison non calculable/);
  assert.deepEqual(errors,[]);
  console.log('Excellence A1 : dossiers hors ligne, indices localisés, quatre cases, calculs et tentatives en mobile simulé.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
