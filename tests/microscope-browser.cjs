const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(4500);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await ctx.setOffline(true);await p.reload();
  const el=s=>p.locator(s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.evaluate(()=>go(11));await click('[data-space="Microscope virtuel"]');
  const c=el('.au-scope canvas[data-ready]');
  await c.waitFor();await fit();
  await click('[data-zoom="1"]');
  const pixels=()=>c.evaluate(n=>n.toDataURL().slice(0,20000));
  const before=await pixels(),box=await c.boundingBox();
  const client=await ctx.newCDPSession(p);
  for(const [type,dx] of [['touchStart',0],['touchMove',45],['touchEnd',null]]){
   await client.send('Input.dispatchTouchEvent',{type,touchPoints:dx===null?[]:[{x:box.x+90+dx,y:box.y+55}]});
  }
  assert.ok(before!==await pixels());await click('[data-reset]');
  assert.equal(await el('.au-scope output').innerText(),'× 1');
  for(let i=0;i<6;i++){
   await c.waitFor();await fit();
   assert.equal(await p.evaluate(()=>scopeSession.index),i);
   await click('.au-scope details:first-of-type summary');
   for(let j=0;j<2;j++)await click('[data-point="'+j+'"]');
   assert.equal(await el('.au-scope output').innerText(),'× 2,5');
   const a=await p.evaluate(i=>scopeSlides[i].answer,i);
   async function answer(j){
    await click('.au-scope [name=choice][value="'+j+'"]');await click('.au-scope [type=submit]');
    assert.match(await el('.scope-result').innerText(),/Limite de l’observation/);
   }
   if(!i){await answer((a+1)%3);await click('[data-retry]');}
   await answer(a);await fit();
   if(i<5)await click('[data-next]');
  }
  assert.match(await el('.scope-score').innerText(),/6 \/ 6/);
  for(const j of [4,2]){
   await click('div.scope-row:first-of-type [data-slide="'+j+'"]');await click('.scope-result [data-campus-click]');
   await el('#marine-lab').waitFor({state:'attached'});
   await p.getByRole('navigation',{name:'Sommaire de la leçon',exact:true}).getByRole('button',{name:'Laboratoire',exact:true}).click();
   await click('[data-campus-click="showSpace|Microscope virtuel"]');await c.waitFor();
  }
  await click('[data-cycle="1"]');
  for(let i=6;i<30;i++){
   if(i===22)await click('[data-cycle="3"]');
   if(i===14)await click('[data-cycle="2"]');
   await c.waitFor();await fit();
   const item=await p.evaluate(()=>{const s=scopeSlides[scopeSession.index];return [scopeSession.index,s.lesson,s.answer,s.step,s.ref[1]]});
   assert.equal(item[0],i);
   await click('.au-scope details:first-of-type summary');
   for(let j=0;j<2;j++)await click('[data-point="'+j+'"]');
   await click('.au-scope [name=choice][value="'+item[2]+'"]');await click('.au-scope [type=submit]');
   assert.equal(await el('.scope-result a').getAttribute('href'),item[4]);
   await click('.scope-result [data-campus-click]');
   await el('#marine-step-'+item[3]).waitFor({state:'attached'});
   await p.getByRole('navigation',{name:'Sommaire de la leçon',exact:true}).getByRole('button',{name:'Laboratoire',exact:true}).click();
   await click('[data-scope-lesson="'+item[1]+'"]');await c.waitFor();await fit();
   assert.equal(await p.evaluate(()=>scopeSession.index),i);
   if(i!==13&&i!==21&&i<29)await click('[data-next]');
  }
  assert.match(await el('.scope-score').innerText(),/8 \/ 8/);
  await click('[data-restart]');assert.match(await el('.scope-score').innerText(),/0 \/ 8/);
  await click('[data-cycle="0"]');assert.match(await el('.scope-score').innerText(),/6 \/ 6/);
  await click('[data-restart]');assert.match(await el('.scope-score').innerText(),/0 \/ 6/);
  await p.evaluate(()=>showSpace('Laboratoire'));await click('[data-campus-click="showSpace|Microscope virtuel"]');await c.waitFor();
  assert.deepEqual(errors,[]);console.log('Microscope · 14 lames et 16 schémas hors ligne, tactile, corrections et navigation à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
