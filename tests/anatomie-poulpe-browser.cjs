const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const errors=[];
  p.setDefaultTimeout(5000);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.context().setOffline(true);await p.reload();
  const el=s=>p.locator(s),click=s=>el(s).click(),cmd=name=>click('[data-oc="'+name+'"]');
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const open=()=>click('[data-campus-click="marineAtlas|poulpe"]');
  await p.evaluate(()=>go(11));await click('[data-space="Atlas naturaliste marin"]');await open();
  await fit();
  for(let id=0;id<10;id++){
   if(id)await cmd('next');
   const aligned=await el('.oc-chart').evaluate(async chart=>{
    const img=chart.querySelector('img');await img.decode();
    const a=img.getBoundingClientRect(),b=chart.querySelector('svg').getBoundingClientRect();
    return img.naturalWidth===1254&&img.naturalHeight===1254&&['left','top','width','height'].every(k=>Math.abs(a[k]-b[k])<1);
   });
   assert.ok(aligned,'alignement au repère '+(id+1));
   assert.equal(await el('.oc-pin[aria-pressed=true]').getAttribute('data-pin'),String(id));
  }
  await cmd('layer0');
  if(process.env.OC_SCREEN)await el('.oc-lab').screenshot({path:'/tmp/oc.png'});
  await cmd('layer1');await click('[data-pin="7"]');
  assert.equal(await el('.oc-info h3').textContent(),'Cœur systémique');
  for(let i=0;i<3;i++)await cmd('plus');
  assert.equal(await el('.oc-scale output').textContent(),'250 %');await fit();
  await cmd('prev');
  assert.equal(await el('.oc-scale output').textContent(),'250 %');
  assert.equal(await el('.oc-info h3').textContent(),'Branchies');
  await cmd('next');
  await cmd('layer2');await click('[data-pin="9"]');await fit();
  await cmd('fiche');await open();await p.goBack();
  assert.equal(await el('.sea-atlas h2').textContent(),'Poulpe commun');
  await click('[data-campus-click^="spaceLesson"]');await open();
  await cmd('Examen');
  const seen=new Set();
  for(let i=0;i<10;i++){
   const id=await el('.oc-pin').getAttribute('data-pin');
   seen.add(id);
   assert.equal(await el('.oc-info strong').count(),0);
   if(i===0)await el('.oc-choices button:not([data-oc="answer'+id+'"])').first().click();
   else await cmd('answer'+id);
  }
  assert.equal(seen.size,10);
  assert.match(await el('.oc-result h3').textContent(),/18 \/ 20/);
  const first=[...seen][0];
  await el('.oc-result details summary').first().click();
  await cmd('see'+first);
  assert.equal(await el('.oc-pin[aria-pressed=true]').getAttribute('data-pin'),first);
  await cmd('next');await cmd('backResult');
  assert.match(await el('.oc-result h3').textContent(),/18 \/ 20/);
  assert.equal(await el('.oc-result details[open] button').getAttribute('data-oc'),'see'+first);
  await cmd('retry');await cmd('answer'+[...seen][0]);
  assert.match(await el('.oc-info strong').textContent(),/Correct/);
  await cmd('advance');assert.match(await el('.oc-result h3').textContent(),/2 \/ 2/);
  await cmd('Explorer');await cmd('backResult');
  assert.match(await el('.oc-result h3').textContent(),/2 \/ 2/);
  await cmd('again');await cmd('Explorer');await fit();
  await p.setViewportSize({width:1100,height:850});await cmd('layer1');await fit();
  if(process.env.OC_SCREEN)await el('.oc-lab').screenshot({path:'/tmp/ocwide.png'});
  assert.deepEqual(errors,[]);
  console.log('Poulpe hors ligne · accès, retour, zoom, couches, examen et correction ciblée.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
