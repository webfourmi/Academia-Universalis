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
  await p.locator('#curriculum-mode').selectOption('biologie-marine');
  await ctx.setOffline(true);await p.reload();
  const buttons=p.locator('.marine-tools button');
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for(const [i,target] of ['.sea-atlas [data-atlas-field]','.au-scope canvas[data-ready]','#marine-depth','.au-video-filters','#library-records article','.notebook-tabs [aria-pressed=true]'].entries()){
   await p.evaluate(()=>go(12));
   assert.equal(await buttons.count(),6);
   await fit();
   if(!i&&process.env.GUIDE_SHOT)await p.locator('.marine-tools').screenshot({path:'/tmp/guide.png'});
   await buttons.nth(i).click();await p.locator(target).first().waitFor();
   if(i===4)assert.match(await p.locator('[data-library-filter=discipline]').inputValue(),/Biologie marine/);
   if(i===5)assert.equal(await p.locator(target).innerText(),'Biologie marine');
  }
  await p.evaluate(()=>go(12));await p.locator('[data-curriculum-year="0"]').click();
  await p.getByText('Les outils du cycle I',{exact:true}).click();await fit();
  assert.equal(await buttons.count(),6);
  await p.locator('#curriculum-mode').selectOption('libre');
  await p.evaluate(()=>showCourse(marineBiologyCourse));
  await p.getByText('Les outils du cycle I',{exact:true}).click();
  assert.equal(await buttons.count(),6);await fit();
  await p.locator('#curriculum-mode').selectOption('mecatronique');
  assert.equal(await buttons.count(),0);assert.deepEqual(errors,[]);
  console.log('Six accès hors ligne, cursus, année, parcours libre et isolation à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
