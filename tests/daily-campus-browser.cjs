const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const context=await browser.newContext({...devices['Pixel 7'],viewport:{width:320,height:844},deviceScaleFactor:1});
 const page=await context.newPage(),errors=[];page.on('pageerror',err=>errors.push(err.message));
 try{
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  const sample=await page.evaluate(()=>{
    const days=planningCalendarDays();const minutes=Array(7).fill(0);minutes[days[1].weekday]=35;
    const studyPlan={dailyMinutes:minutes,priority:'physique',from:'',to:''};
    auditSave({studyPlan,notes:{...S.notes,'physique:forces':'Note physique','biologie-marine:ocean-monde-vivant':'Note marine'}});
    return {days,studyPlan};
  });
  await page.evaluate(()=>showSpace('Planning'));
  const planning=page.locator('.personal-planning');
  assert.match(await planning.locator('[data-planning-heading]').textContent(),/Aujourd’hui/);
  assert.equal(await planning.locator('[data-planning-day]:visible').count(),7);
  assert.equal(await planning.locator('[data-agenda-day]:visible').count(),0);
  assert.match(await planning.locator('[data-planning-empty]').textContent(),/Aucune séance/);
  assert.equal(await planning.locator('.planning-settings').evaluate(el=>el.open),false);
  await planning.locator('[data-planning-day="'+sample.days[1].day+'"]').click();
  assert.equal(await planning.locator('[data-agenda-day]:visible').count(),1);
  assert.equal(await planning.locator('[data-agenda-day]:visible time').getAttribute('datetime'),sample.days[1].day);
  await planning.getByRole('button',{name:'7 suivants',exact:true}).click();
  assert.equal(await planning.locator('[data-planning-day]:visible').count(),7);
  await planning.getByRole('button',{name:'Tout',exact:true}).click();
  assert.equal(await planning.locator('[data-agenda-day]:visible').count(),2);
  await planning.getByText('Modifier mon planning',{exact:true}).click();
  assert.equal(await planning.locator('[name=priority]').inputValue(),'physique');
  assert.deepEqual(await page.evaluate(()=>S.studyPlan),sample.studyPlan);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.getByRole('button',{name:'Enregistrer le planning',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>S.studyPlan),sample.studyPlan);
  const nav=page.locator('#campus-shortcuts');await nav.getByRole('button',{name:'Campus',exact:true}).click();
  const filter=page.getByRole('group',{name:'Catégories du campus'});
  await filter.getByRole('button',{name:'Expérimenter',exact:true}).click();
  assert.ok(await page.locator('.au-campus-space:visible').count()>0);
  assert.equal(await page.locator('.au-campus-space:visible:not([data-campus-group="1"])').count(),0);
  await page.getByRole('searchbox',{name:'Rechercher un espace'}).fill('planning');
  assert.equal(await page.locator('[data-space="Planning"]').isVisible(),true);
  await nav.getByRole('button',{name:'Carnet',exact:true}).click();
  const tabs=page.locator('.notebook-tabs');
  assert.deepEqual((await tabs.getByRole('button').allTextContents()).slice(0,3),['Toutes','Biologie marine','Physique']);
  await tabs.getByRole('button',{name:'Biologie marine',exact:true}).click();
  assert.equal(await page.locator('[data-note-key="biologie-marine:ocean-monde-vivant"]').isVisible(),true);
  assert.equal(await page.locator('[data-note-key="physique:forces"]').isVisible(),false);
  await page.locator('#note-search').fill('Note marine');
  assert.equal(await page.locator('#note-count').textContent(),'1 note');
  for(const width of [320,390,1366]){
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Carnet à ${width}px`);
  }
  assert.deepEqual(errors,[]);
  console.log('Campus, carnet et agenda : filtres, jours de repos, semaine suivante, réglages et notes.');
 }finally{await context.close();await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
