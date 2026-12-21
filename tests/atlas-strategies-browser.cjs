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
  await p.evaluate(()=>go(11));await click('[data-space="Atlas naturaliste marin"]');
  for(const id of await p.evaluate(()=>marineCycleThreeIds)){
   await click('[data-campus-click="marineAtlas|strategie-'+id+'"]');
   for(const action of ['low','high','pair']){
    await click('[data-'+action+']');
    assert.equal(await el('[data-model]').evaluate(async img=>{await img.decode();return img.naturalWidth}),action==='pair'?960:480);
    await fit();
   }
   await click('[data-strategy-trip]');
   await click('[data-campus-click="marineAtlas|strategie-'+id+'"]');
   await click('[data-observe]');
   await el('canvas[data-ready]').waitFor();
   assert.equal(await p.evaluate(()=>scopeSlides[scopeSession.index].lesson),id);
   await p.evaluate(id=>spaceLesson('biologie-marine',id),id);
   await p.getByRole('navigation',{name:'Sommaire de la leçon',exact:true}).getByRole('button',{name:'Laboratoire',exact:true}).click();
   await click('[data-campus-click="marineAtlas|strategie-'+id+'"]');
   await click('[data-campus-click="showSpace|Atlas naturaliste marin"]');
  }
  assert.deepEqual(errors,[]);
  console.log('Atlas III · 24 affichages, accès aux observations et retours depuis les cours hors ligne.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
