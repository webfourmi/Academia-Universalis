const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:820}});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await ctx.setOffline(true);await p.reload();
  const el=s=>p.locator(s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const move=n=>el('#dive-depth').evaluate((b,n)=>{b.value=n;b.dispatchEvent(new Event('input',{bubbles:true}));},n);
  await p.evaluate(()=>go(11));await click('[data-space="Plongée virtuelle"]');
  assert.equal(await el('.dive-column svg').count(),5);
  if(process.env.DIVE_SHOT){await el('.dive-column').evaluate(e=>e.scrollIntoView({block:'center'}));await el('.dive-column').screenshot({path:'/tmp/dive.png'});}
  for(const [i,z] of [20,700,2000,4500,7900].entries()){
   await click('[data-stop="'+i+'"]');assert.equal(await el('#dive-depth').inputValue(),String(z));
   const a=[1,0,1,0,1][i];
   await click('[data-dive-choice="'+(1-a)+'"]');assert.match(await el('.dive-feedback').innerText(),/À revoir/);
   await click('[data-dive-choice="'+a+'"]');assert.match(await el('.dive-feedback').innerText(),/Bien vu/);
   await fit();await click('[data-dive-next]');
  }
  assert.equal(await el('#dive-depth').inputValue(),'20');
  assert.match(await el('.dive-feedback').innerText(),/Bien vu/);
  await move(8000);assert.match(await el('.dive-values').innerText(),/801 bars/);
  await click('[data-dive-level="1"]');assert.ok(await el('.dive-uni').isVisible());
  await move(100);await click('[data-dive-level="2"]');
  assert.match(await el('.dive-reading').innerText(),/au moins/);
  await el('#dive-water').selectOption('0.14');assert.match(await el('.dive-reading').innerText(),/sous le seuil/);
  await click('.dive-research summary');await fit();
  await click('[data-dive-level="0"]');assert.match(await el('.dive-reading').innerText(),/au moins/);
  await click('.au-dive [data-campus-click^="spaceLesson"]');await el('#marine-depth').waitFor();
  const entry='[data-campus-click="showSpace|Plongée virtuelle"]';
  await click(entry);await el('#dive-depth').waitFor();
  await p.evaluate(()=>showSpace('Laboratoire'));await click(entry);await el('#dive-depth').waitFor();
  assert.deepEqual(errors,[]);console.log('Plongée · cinq stations, quiz, niveaux, optique et navigation hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
