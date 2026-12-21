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
  for(const id of await p.evaluate(()=>marineCycleTwoIds)){
   const open=()=>click('[data-campus-click="marineAtlas|milieu-'+id+'"]');
   await open();await fit();
   for(let j=0;j<3;j++){
    await cmd('layer'+j);
    assert.ok(await el('.oc-chart img').evaluate(async (img,[id,j])=>{
     await img.decode();return img.naturalWidth===627&&img.src===ecosystemPlates[id].images[j];
    },[id,j]));
    await fit();
   }
   await cmd('lesson');
   await p.getByRole('navigation',{name:'Sommaire de la leçon',exact:true}).getByRole('button',{name:'Laboratoire',exact:true}).click();
   await open();await cmd('Examen');
   for(let i=0;i<10;i++)await cmd('answer'+await el('.oc-pin').getAttribute('data-pin'));
   assert.match(await el('.oc-result h3').textContent(),/20 \/ 20/);
   await cmd('atlas');
  }
  assert.deepEqual(errors,[]);
  console.log('Atlas II hors ligne, 24 vues à 320 px, huit allers-retours et huit examens sur 20.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
