const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7'],timezoneId:'Europe/Paris'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.clock.setFixedTime(new Date('2026-03-26T23:15:00Z')); // 27 mars en France
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const stats=await page.evaluate(()=>{
   const scope=glossaryCourses().filter(c=>['histoire','antiquite','math','philosophie','litterature','psychologie','economie','logique','chinois','methode','informatique'].includes(c.key));
   const expected=scope.flatMap(c=>c.lessons.map(l=>c.key+':'+l.id));
   const applied=['mathematiques-appliquees','conception-numerique','materiaux','electronique','genie-mecanique','anglais-technique','robotique'];
   const engineering=[...new Set(curriculumYearReferences(curricula.mecatronique.years[0]).filter(key=>applied.includes(key.split(':')[0])))];
   const actual=[...a1InquiryRegistry.keys()];
   const duplicatePrompts=actual.filter(key=>{
    const row=a1InquiryRegistry.get(key);return new Set([row[0],row[4],row[6]]).size!==3;
   });
   return {total:expected.length,engineering:engineering.length,missing:[...expected,...engineering].filter(key=>!a1InquiryRegistry.has(key)),unexpected:actual.filter(key=>!expected.includes(key)&&!engineering.includes(key)),duplicatePrompts,physics:actual.some(key=>key.startsWith('physique:'))};
  });
  assert.equal(stats.total,260);
  assert.equal(stats.engineering,42);
  assert.deepEqual(stats.unexpected,[]);
  assert.deepEqual(stats.missing,[]);
  assert.deepEqual(stats.duplicatePrompts,[]);
  assert.equal(stats.physics,false);
  const opening=page.locator('#a1-inquiry-opening'),recall=page.locator('#a1-inquiry-recall'),transfer=page.locator('#a1-inquiry-transfer');
  const cycle=await page.evaluate(()=>[...a1InquiryRegistry.keys()]);
  for(const key of cycle){
   const parts=key.split(':');
   await page.evaluate(([course,id])=>course==='math'?showMath(id):spaceLesson(course,id),parts);
   assert.equal(await opening.count(),1,key);
   assert.equal(await transfer.count(),1,key);
   assert.equal(await recall.locator('textarea').count(),0,key);
   assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,key);
  }
  await page.evaluate(()=>showMath('fondements-1'));
  const field=opening.locator('textarea');
  await field.fill('  ');
  await opening.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await opening.locator('form > p[role=status]').textContent(),/Écris une réponse/);
  await field.fill('Un cas isolé ne constitue pas toujours une preuve.');
  await page.reload();
  await page.evaluate(()=>showMath('fondements-1'));
  assert.match(await field.inputValue(),/preuve/);
  assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0);
  await opening.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  await opening.getByRole('heading',{name:'Conclusion et limites'}).waitFor();
  assert.match(await recall.textContent(),/3 avril 2026/);
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  await transfer.locator('textarea').fill('Je cherche de quelles hypothèses dépend la conclusion.');
  await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.equal(await transfer.locator('[data-a1-inquiry-feedback] > details').evaluate(el=>el.open),true);
  await page.clock.setFixedTime(new Date('2026-04-02T21:59:00Z'));
  await page.evaluate(()=>showMath('fondements-1'));
  assert.equal(await recall.locator('form').count(),0);
  await page.clock.setFixedTime(new Date('2026-04-02T22:15:00Z'));
  await context.setOffline(true);
  await page.reload();await page.evaluate(()=>go(0));
  const due=page.locator('[data-a1-inquiry-dashboard]');
  await due.locator('summary').click();
  await due.locator('[data-a1-due="math:fondements-1"]').click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'a1-inquiry-recall');
  assert.equal(await recall.locator('[data-a1-inquiry-feedback] details').count(),0);
  await recall.locator('textarea').fill('Un exemple doit satisfaire les hypothèses pour servir de contre-exemple.');
  await recall.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await page.evaluate(()=>go(0));
  assert.equal(await due.count(),0);
  assert.equal(await page.evaluate(()=>validA1InquiryState(S.a1Inquiry)),true);
  const saved=await page.evaluate(()=>JSON.stringify(S));
  await page.evaluate(()=>{delete S.a1Inquiry;save();go(6);});
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('input[onchange="restore(this)"]').setInputFiles({name:'academia.json',mimeType:'application/json',buffer:Buffer.from(saved)});
  await page.waitForFunction(()=>S.a1Inquiry?.['math:fondements-1']?.recall?.attempt);
  assert.match(await page.evaluate(()=>S.a1Inquiry['math:fondements-1'].recall.attempt),/hypothèses/);

  assert.equal(await page.evaluate(()=>validA1InquiryState({'math:fondements-1':{start:'2026-02-31'}})),false);
  assert.deepEqual(errors,[]);
  console.log('Première année : 260 entrées du tronc commun + 42 du cursus ingénieur, aucune duplication de physique, enquête et délai local J+7 sur mobile, état conservé hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
