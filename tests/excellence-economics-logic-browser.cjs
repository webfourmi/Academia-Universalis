const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const pct=(after,before)=>(after/before-1)*100;
const fixed=(n,p=2)=>Number(n.toFixed(p));
const midpoint=(a,b)=>(b-a)/((a+b)/2);
assert.equal(midpoint(150,90)/midpoint(8,12),-1.25);
assert.equal(midpoint(90,150)/midpoint(12,8),-1.25);
assert.equal((158-140)-(130-100),-12);
assert.equal(fixed(pct(108,110)),-1.82);
assert.equal(fixed(pct(108,100)),8);
assert.equal((45-30)-(43-35),7);
const accept=(a,b,c)=>(a||b)&&!(a&&b&&c);
assert.deepEqual([[0,0,0],[1,0,0],[0,1,0],[1,1,1],[1,1,0]].map(args=>Boolean(accept(...args))),[false,true,true,false,true]);
const domain=['Ana','Bilal'],M=(x,y)=>x==='Ana'&&y==='Bilal';
assert.equal(domain.some(y=>M(y,y)),false);
assert.equal(domain.some(z=>M('Ana',z)),true);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']),p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>{
   const courses=glossaryCourses().filter(c=>['economie','logique'].includes(c.key));
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length)).length])),
    rows:[...a1WorkedExamples].filter(([key])=>/^(economie|logique):/.test(key)).map(([key,[title,data,reasoning,,url]])=>[key.split(':'),title,data,reasoning,url])};
  });
  assert.deepEqual(scope.counts,{economie:20,logique:19});
  assert.equal(scope.rows.length,8);
  const card=p.locator('[data-a1-worked-example]');
  for(const [args,title,data,reasoning,url] of scope.rows){
   const count=await p.evaluate(([c,id])=>locateLesson(c,id).lesson.sections.length,args);
   await p.evaluate(([c,id])=>spaceLesson(c,id),args);
   await card.getByRole('heading',{name:title,exact:true}).waitFor();
   assert.ok((await card.textContent()).includes(data));
   assert.ok((await card.textContent()).includes(reasoning));
   assert.equal(await card.getByRole('link').getAttribute('href'),url);
   assert.equal(await p.locator('.lesson-plan a[href^="#lesson-section-"]').count(),count);
   assert.equal(await card.locator('[id^="lesson-section-"]').count(),0);
  }
  await p.evaluate(()=>spaceLesson('logique','connecteurs-logiques'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  const box=p.locator('#a1-inquiry-transfer'),feedback=box.locator('[data-a1-inquiry-feedback] details');
  assert.equal(await feedback.count(),0);
  await box.locator('textarea').fill('Les deux pièces peuvent être compatibles.');
  await box.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await feedback.textContent(),/Quand les deux sont compatibles, la seconde règle accepte/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('logique','connecteurs-logiques'));
  assert.ok(await card.getByRole('heading',{name:'Tester les quatre cas, surtout celui où les deux options sont vraies'}).isVisible());
  assert.equal(await box.locator('textarea').inputValue(),'Les deux pièces peuvent être compatibles.');
  assert.deepEqual(errors,[]);
  console.log('Économie et logique : 39 enquêtes, 8 cas autonomes, calculs et valuations, conservation hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
