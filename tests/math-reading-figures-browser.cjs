const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);const p=await c.newPage();const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>mathAnnualCycleLessons.slice(0,4).flatMap(rows=>rows.map(l=>l.id)));
  assert.equal(scope.length,24);
  let count=0;
  for(const id of scope){
   const info=await p.evaluate(id=>{
    showMath(id);
    const reading=document.querySelector('[data-learning-section=cours]');
    const figs=[...reading.querySelectorAll('figure[data-math-reading-figure]')];
    return {
     count:figs.length,
     all:figs.every(f=>f.dataset.mathReadingFigure===id&&f.previousElementSibling?.tagName==='P'&&
      f.querySelector('.math-figure-heading span')?.textContent.endsWith('?')&&
      f.querySelector('svg[role=img]')?.getAttribute('aria-label')?.length>50&&
      f.querySelector('figcaption small')?.textContent.includes('Schéma original')&&
      f.querySelector('svg').getBoundingClientRect().width>100&&
      f.getBoundingClientRect().right<=innerWidth+2),
     quiz:document.querySelectorAll('#math-main-quiz fieldset,#math-quiz-complement fieldset').length,
     width:document.documentElement.scrollWidth
    };
   },id);
   assert.ok(info.count>=1,id+' figure absente');
   assert.ok(info.all,id+' charte figure, position ou lisibilité');
   assert.ok(info.quiz>=5,id+' cinq questions corrigées');
   assert.ok(info.width<=await p.evaluate(()=>innerWidth)+3,id+' débordement');
   count+=info.count;
  }
  assert.equal(count,27);
  const copy=await p.evaluate(()=>offlineCourseDocument({key:'math',title:'Mathématiques',year:1,lessons:mathAnnualCycleLessons.slice(0,4).flat()}));
  assert.equal((copy.match(/data-math-reading-figure=/g)||[]).length,27);
  assert.match(copy,/math-reading-figure svg\{display:block;width:100%/);
  const cache=await p.evaluate(async name=>{
   if(!(await caches.keys()).includes(name))return false;
   const active=await caches.open(name);
   return !!(await active.match(new URL('math-reading-figures.js',location.href)));
  },'academia-v'+require('../version.json').version);
  assert.ok(cache,'Le fichier de figures doit être précaché');
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>showMath('math-a1-13'));
  assert.equal(await p.locator('[data-learning-section=cours] [data-math-reading-figure]').count(),3);
  assert.match(await p.locator('[data-learning-section=cours]').innerText(),/120 sin 30°/);
  assert.deepEqual(errors,[]);
  console.log('24 leçons · 27 figures · questions, légendes, provenance, accès mobile et copies hors ligne vérifiés.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
