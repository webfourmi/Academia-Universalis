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
  const editorial=await page.evaluate(()=>{
   const scope=[...a1InquiryRegistry.keys(),...glossaryCourses().find(c=>c.key==='physique').lessons.filter(l=>l.physicsExplained).map(l=>'physique:'+l.id)];
   const missing=scope.flatMap(key=>{
    const [course,id]=key.split(':');
    if(course==='math'){
     const lesson=mathFoundationLessons.find(l=>l.id===id);
     return lesson?.objective&&lesson?.prerequisite&&lesson?.source?[]:[key];
    }
    const l=locateLesson(course,id)?.lesson;
    if(!l)return [key];
    const assessment=l.assessmentGuide||historyAssessmentGuidance[id];
    const quiz=l.physicsExplained?physicsQuizSection(l):assessment?.quiz;
    return l.goal&&l.prerequisite?.trim()&&l.sources?.length&&l.dossier&&Number.isInteger(quiz)&&l.sections[quiz]&&assessment?.rubric?.length
     &&(l.learningSummary||l.sections.some(([title])=>/synthèse/i.test(title)))?[]:[key];
   });
   return {total:scope.length,missing};
  });
  assert.equal(editorial.total,342);
  assert.deepEqual(editorial.missing,[],'structure éditoriale manquante');
  const opening=page.locator('#a1-inquiry-opening'),recall=page.locator('#a1-inquiry-recall'),transfer=page.locator('#a1-inquiry-transfer');
  const cycle=await page.evaluate(()=>[...a1InquiryRegistry.keys()]);
  for(const key of cycle){
   const parts=key.split(':');
   await page.evaluate(([course,id])=>course==='math'?showMath(id):spaceLesson(course,id),parts);
   assert.equal(await opening.count(),1,key);
   assert.equal(await transfer.count(),1,key);
   if(parts[0]!=='math')assert.equal(await page.locator('#lesson-plan').count(),1,key);
   assert.equal(await recall.locator('textarea').count(),0,key);
   assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,key);
  }
  const {examples,coverage}=await page.evaluate(()=>{
   const scope=glossaryCourses().filter(c=>['litterature','philosophie'].includes(c.key));
   const examples=Object.entries(a1TextualExamples).flatMap(([course,lessons])=>
    Object.entries(lessons).map(([id,rows])=>({
     course,id,sections:rows.map(([section])=>section),
     invalid:rows.filter(row=>row.length!==6||row.some(value=>typeof value!=='string'||!value.trim())||!row[3].startsWith('https://')),
    })));
   const coverage=scope.map(c=>({course:c.key,ids:c.lessons.map(l=>l.id)}));
   return {examples,coverage};
  });
  assert.equal(examples.length,76);
  assert.deepEqual(Object.fromEntries(coverage.map(c=>[c.course,c.ids.length])),{litterature:39,philosophie:37});
  for(const {course,ids} of coverage){
   assert.deepEqual(examples.filter(row=>row.course===course).map(row=>row.id).sort(),ids.sort(),course+' : couverture du catalogue');
  }
  const counts=Object.fromEntries(coverage.map(({course})=>
   [course,examples.filter(row=>row.course===course).reduce((sum,row)=>sum+row.sections.length,0)]));
  assert.deepEqual(counts,{litterature:49,philosophie:41});
  assert.ok(examples.every(row=>row.sections.length&&!row.invalid.length));
  for(const {course,id,sections} of examples){
   await page.evaluate(([key,lesson])=>spaceLesson(key,lesson),[course,id]);
   const cards=page.locator('#lesson-reading .a1-textual-example');
   assert.equal(await cards.count(),sections.length,id);
   const renderedSections=await cards.evaluateAll(nodes=>nodes.map(node=>{
    let heading=node.previousElementSibling;
    while(heading&&!heading.id.startsWith('lesson-section-'))heading=heading.previousElementSibling;
    return heading?.textContent;
   }));
   assert.deepEqual(renderedSections.sort(),sections.slice().sort(),id);
   for(const card of await cards.all()){
    assert.match(await card.textContent(),/Passage.*Ce qu’il aide à comprendre/s,id);
    const link=card.getByRole('link');
    assert.match(await link.getAttribute('href'),/^https:/,id);
    assert.equal(await link.getAttribute('target'),'_blank',id);
   }
  }
  const cases=await page.evaluate(()=>[...a1CharterCases.keys()]);
  assert.ok(cases.length>=10,'documents commentés attendus');
  for(const key of cases){
   const parts=key.split(':');
   await page.evaluate(([course,id])=>course==='math'?showMath(id):spaceLesson(course,id),parts);
   const doc=page.locator('#a1-charter-document');
   assert.equal(await doc.count(),1,key);
   await page.evaluate(()=>jumpToStudySection('a1-charter-document'));
   assert.match(await doc.getByRole('link').getAttribute('href'),/^https:\/\//,key);
   assert.equal(await doc.getByRole('link').getAttribute('target'),'_blank',key);
   assert.match(await doc.textContent(),/Limites et droits/);
  }
  await page.evaluate(()=>spaceLesson('informatique','sql-integrite'));
  assert.ok(await page.locator('#lesson-plan').count());
  await page.getByRole('button',{name:'Problème inédit',exact:true}).click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'a1-inquiry-transfer');
  await page.getByRole('button',{name:'Rappel J+7',exact:true}).click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'a1-inquiry-recall');
  assert.match(await page.locator('#history-quiz a[data-plan-link]').getAttribute('href'),/#lesson-section-1$/);
  await page.evaluate(()=>showMath('fondements-1'));
  const oldTransfer=page.locator('[data-math-transfer-feedback]');
  await page.evaluate(()=>jumpToStudySection('math-transfer'));
  await page.locator('[data-math-transfer]').fill('   ');
  await page.locator('[data-math-transfer-submit]').click();
  assert.equal(await oldTransfer.locator('details').count(),0);
  await page.locator('[data-math-transfer]').fill('Ma justification écrite.');
  assert.equal(await oldTransfer.locator('details').count(),0);
  await page.locator('[data-math-transfer-submit]').click();
  assert.equal(await oldTransfer.locator('details').count(),1);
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
  await page.locator('input[data-campus-change="restore"]').setInputFiles({name:'academia.json',mimeType:'application/json',buffer:Buffer.from(saved)});
  await page.waitForFunction(()=>S.a1Inquiry?.['math:fondements-1']?.recall?.attempt);
  assert.match(await page.evaluate(()=>S.a1Inquiry['math:fondements-1'].recall.attempt),/hypothèses/);

  await page.evaluate(()=>spaceLesson('litterature','odyssee'));
  assert.match(await page.locator('#lesson-reading .a1-textual-example').textContent(),/Mon nom est Personne/);
  await page.evaluate(()=>spaceLesson('philosophie','doute-argumentation'));
  assert.match(await page.locator('#lesson-reading .a1-textual-example').textContent(),/Méditations métaphysiques/);
  for(const [course,id] of [['litterature','heian'],['philosophie','descartes']]){
   await page.evaluate(([key,lesson])=>spaceLesson(key,lesson),[course,id]);
   const card=page.locator('#lesson-reading .a1-textual-example').first();
   await card.waitFor({state:'visible'});
   assert.match(await card.textContent(),/Passage.*Ce qu’il aide à comprendre/s,id);
   assert.match(await card.getByRole('link').getAttribute('href'),/^https:/,id);
  }
  await page.evaluate(()=>{spaceLesson('informatique','sql-integrite');jumpToStudySection('a1-charter-document');});
  await page.locator('#a1-charter-document').getByRole('heading',{name:'Document de référence commenté'}).waitFor();
  assert.match(await page.locator('#a1-charter-document').textContent(),/SQLite/);
  assert.equal(await page.evaluate(()=>validA1InquiryState({'math:fondements-1':{start:'2026-02-31'}})),false);
  assert.deepEqual(errors,[]);
  console.log('Première année : 260 entrées du tronc commun + 42 du cursus ingénieur, aucune duplication de physique, enquête et délai local J+7 sur mobile, état conservé hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
