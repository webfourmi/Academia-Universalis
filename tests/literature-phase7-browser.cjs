'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({viewport:{width:320,height:800}});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  const ids=await page.evaluate(()=>litterature.filter((l,i)=>i<6||l.literatureCycle).map(l=>l.id));
  assert.equal(ids.length,36);
  let paragraphs=0,figures=0;
  for(const id of ids){
   await page.evaluate(id=>spaceLesson('litterature',id,'lesson-reading'),id);
   const audit=await page.evaluate(()=>{
    const root=document.querySelector('#lesson-reading');
    const ps=[...root.querySelectorAll('p[data-lesson-paragraph]')];
    const labels=ps.map(p=>p.nextElementSibling?.querySelector('summary')?.getAttribute('aria-label'));
    const fs=[...root.querySelectorAll('figure.literature-study-figure')];
    return {paragraphs:ps.length,labels,figures:fs.length,
     figuresOK:fs.every(f=>['aria-labelledby','aria-describedby'].every(a=>document.getElementById(f.getAttribute(a))?.textContent.trim())),
     widthOK:root.scrollWidth<=root.clientWidth+3};
   });
   assert.ok(audit.paragraphs&&audit.labels.every(l=>l&&l.includes('paragraphe ')),id);
   assert.equal(new Set(audit.labels).size,audit.labels.length,id);
   assert.ok(audit.figuresOK&&audit.widthOK,id);
   paragraphs+=audit.paragraphs;figures+=audit.figures;
  }
  assert.equal(paragraphs,333);assert.equal(figures,25);
  await page.evaluate(id=>spaceLesson('litterature',id,'lesson-reading'),ids[0]);
  const plan=page.locator('#lesson-reading a[data-plan-link][href^="#lesson-section-"]').first();
  const target=(await plan.getAttribute('href')).slice(1);
  await plan.focus();await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.id),target);
  const passage=page.locator('#lesson-reading details.passage-tools[data-passage-key]').first();
  // Le panneau de saisie scientifique contient ses propres <summary> imbriqués.
  const summary=passage.locator(':scope > summary');
  await summary.focus();await page.keyboard.press('Enter');
  assert.ok(await passage.evaluate(d=>d.open));
  await passage.getByRole('textbox',{name:'Annotation personnelle',exact:true}).fill('Réception clavier');
  await passage.locator('[data-save-note]').focus();await page.keyboard.press('Enter');
  assert.match(await summary.getAttribute('aria-label'),/^Annotation du passage/);
  await page.reload();
  await page.evaluate(id=>spaceLesson('litterature',id,'lesson-reading'),ids[0]);
  assert.match(await summary.getAttribute('aria-label'),/^Annotation du passage/);
  const copy=await page.evaluate(()=>{
   const c=allStudyCourses().find(c=>c.key==='litterature');
   return offlineCourseDocument({...c,lessons:c.lessons.filter((l,i)=>i<6||l.literatureCycle)});
  });
  const reader=await context.newPage();
  await reader.setContent(copy);
  assert.equal(await reader.locator('.literature-source-metadata').count(),90);
  assert.equal(await reader.locator('.literature-exam-copy').count(),8);
  const correction=reader.locator('.literature-exam-copy details').first();
  assert.equal(await correction.evaluate(d=>d.open),false);
  await correction.locator('summary').focus();await reader.keyboard.press('Enter');
  assert.equal(await correction.evaluate(d=>d.open),true);
  assert.deepEqual(errors,[]);
  console.log('36 lectures sur 320 px hors connexion, 333 commandes nommées, 25 figures, annotation au clavier persistante, export autonome et correction repliable.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
