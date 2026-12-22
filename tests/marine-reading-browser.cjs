const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const ids=await p.evaluate(()=>[...marineCycleOneIds,...marineCycleTwoIds,...marineCycleThreeIds,...marineCycleFourIds]);
  const open=id=>p.evaluate(id=>spaceLesson('biologie-marine',id),id);
  for(const id of ids){
   await open(id);
   for(const i of [1,2,0]){
    const choice=p.locator('[data-power-choice="'+i+'"]');
    await choice.click({timeout:4000});
    assert.equal(await choice.getAttribute('aria-pressed'),'true');
    await p.locator('.power-step').evaluateAll(ns=>ns.forEach(n=>n.open=true));
    assert.equal(await p.locator('[data-power-question]:visible').count(),i===2?4:0);
    assert.equal(await p.locator('.power-extra[open]').count(),i?4:0);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321),id);
   }
   assert.equal(await p.locator('.power-figure svg[aria-label]').count(),3);
   const broken=await p.evaluate(()=>{
    const links=[...document.querySelectorAll('#history-quiz a[data-plan-link]')];
    if(links.length<5)return ['quiz'];
    return links.filter(a=>{
     a.click();
     return document.activeElement.id!==a.hash.slice(1)||!document.activeElement.getClientRects().length;
    }).map(a=>a.hash);
   });
   assert.deepEqual(broken,[],id);
   await p.locator('[data-power-next="0"]').click();
   assert.ok(await p.locator('#marine-step-1').isVisible(),id);
   await p.locator('[data-power-next="3"]').click();
   assert.ok(await p.locator('#history-quiz').isVisible(),id);
  }
  await p.context().setOffline(true);
  await p.reload();
  await p.evaluate(()=>go(7));
  assert.match(await p.locator('#charte-lecture').innerText(),/19 décembre 2026/);
  for(const id of ids){
   await open(id);
   assert.equal(await p.locator('.power-step').count(),4);
   assert.equal(await p.locator('.power-figure svg').count(),3);
  }
  const pack=await p.evaluate(()=>{
   const html=offlineCourseDocument(marineBiologyCourse);
   const d=new DOMParser().parseFromString(html,'text/html');
   const answers=[...d.querySelectorAll('details')].filter(el=>el.firstElementChild?.textContent==='Réponse');
   const links=answers.flatMap(el=>[...el.querySelectorAll('a')]);
   return [answers.length,links.length>=40&&links.every(el=>d.getElementById(el.hash.slice(1))),d.querySelectorAll('.power-figure svg').length,new Set([...d.querySelectorAll('[data-marine-reading] h3')].map(n=>n.id)).size];
  });
  assert.deepEqual(pack,[160,true,96,241]);
  assert.deepEqual(errors,[]);
  console.log('Biologie marine · 32 cours à 320 px, 3 niveaux, renvois des quiz, 241 passages et 96 schémas hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
