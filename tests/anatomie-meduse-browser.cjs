const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],viewport:{width:360,height:780}});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.context().setOffline(true);await p.reload();
  const cmd=name=>p.click('[data-oc="'+name+'"]');
  for(const species of ['meduse','sar','crabe','oursin','moule','hippocampe']){
  const open=()=>p.click('[data-campus-click="marineAtlas|anatomie-'+species+'"]');
  if(species==='meduse'){await p.evaluate(()=>go(11));await p.click('[data-space="Atlas naturaliste marin"]');}await open();
  await p.locator('.oc-chart img').evaluate(img=>img.decode());
  if(!['crabe','moule'].includes(species)){await cmd('fiche');await open();}
  await cmd('plus');
  for(let id=0;id<10;id++){
   if(id)await cmd('next');
   assert.equal(await p.locator('.oc-pin[aria-pressed=true]').getAttribute('data-pin'),String(id));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  await cmd('Examen');
  const seen=new Set();
  for(let i=0;i<10;i++){
   const id=await p.locator('.oc-pin').getAttribute('data-pin');
   seen.add(id);
   assert.equal(await p.locator('.oc-choices button').count(),3);
   await cmd('answer'+id);
  }
  assert.equal(seen.size,10);
  assert.match(await p.textContent('.oc-result h3'),/20 \/ 20/);
  await p.locator('.oc-result summary').first().click();await cmd('see'+[...seen][0]);await cmd('backResult');
  await cmd('atlas');
  }
  await p.click('[data-campus-click="marineAtlas|poulpe"]');
  assert.match(await p.textContent('.oc-lab h2'),/poulpe/);
  assert.deepEqual(errors,[]);
  console.log('Méduse, sar et littoral · 60 repères hors ligne, examen, bilan et navigation vers le poulpe.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
