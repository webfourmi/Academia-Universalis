const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(4500);p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await ctx.setOffline(true);await p.reload();
  const el=s=>p.locator(s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const adjust=(s,n)=>el(s).evaluate((b,n)=>{b.value=n;b.dispatchEvent(new Event('input',{bubbles:true}));},n);
  await p.evaluate(()=>go(11));await click('[data-space="Réseaux trophiques marins"]');
  const graph=el('.web-figure svg');
  for(let i=0;i<3;i++){
   await el('#web-case').selectOption(String(i));await fit();
   assert.equal(await graph.isVisible(),false);
   await click('[data-prediction="0"]');assert.match(await el('.web-answer').innerText(),/à revoir/);
   await click(i===2?'[data-prediction="-1"]':'[data-prediction="1"]');
   assert.match(await el('.web-answer').innerText(),/confirmée/);
   assert.equal(await graph.locator('g').count(),5);await fit();
   if(!i&&process.env.WEB_SHOT)await graph.screenshot({path:'/tmp/webgraph.png'});
   await adjust('#web-time',0);assert.match(await el('.web-result').innerText(),/aucun changement/);
   await click('[data-web-next]');await click('[data-web-prev]');
   await adjust('#web-loss',0);assert.match(await el('.web-result').innerText(),/Témoin/);
   await click('[data-web-reset]');assert.equal(await el('#web-time').inputValue(),'12');
   await click('[data-web-level="1"]');assert.ok(await el('.web-theory').isVisible());
   await click('[data-web-level="2"]');await click('.web-research summary');await fit();
   const before=await graph.textContent();
   await adjust('#web-weight',30);
   if(i===1)assert.notEqual(before,await graph.textContent());
   await click('[data-web-level="0"]');assert.equal(await graph.textContent(),before);
  }
  await click('.web-lab [data-campus-click^="spaceLesson"]');await el('#marine-lab').waitFor();
  const entry='[data-campus-click="showSpace|Réseaux trophiques marins"]';
  await click(entry);await el('#web-case').waitFor();
  await p.evaluate(()=>showSpace('Laboratoire'));await click(entry);await el('#web-case').waitFor();
  assert.deepEqual(errors,[]);console.log('Réseaux marins · scénarios, niveaux, hypothèses, contrôle et navigation hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
