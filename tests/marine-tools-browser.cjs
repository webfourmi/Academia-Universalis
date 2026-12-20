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
  const backToTool=async i=>{
   await p.goBack();
   await buttons.nth(i).waitFor();
   assert.ok(await buttons.nth(i).evaluate(b=>b===document.activeElement),'Retour sur la carte '+i);
   assert.ok(await buttons.nth(i).evaluate(b=>{const r=b.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight;}));
   await fit();
  };
  for(const [i,target] of ['.sea-atlas [data-atlas-field]','.au-scope canvas[data-ready]','#marine-depth','.au-video-filters','#library-records article','.notebook-tabs [aria-pressed=true]','.web-question','#dive-depth'].entries()){
   await p.evaluate(()=>go(12));
   assert.equal(await buttons.count(),8);
   await fit();
   if(!i&&process.env.GUIDE_SHOT)await p.locator('.marine-tools').screenshot({path:'/tmp/guide.png'});
   await buttons.nth(i).click();await p.locator(target).first().waitFor();
   if(i===4)assert.match(await p.locator('[data-library-filter=discipline]').inputValue(),/Biologie marine/);
   if(i===5)assert.equal(await p.locator(target).innerText(),'Biologie marine');
   await backToTool(i);
  }
  await p.evaluate(()=>go(12));await p.locator('[data-curriculum-year="0"]').click();
  await p.getByText('Les outils du cycle I',{exact:true}).click();await fit();
  assert.equal(await buttons.count(),8);
  await buttons.nth(1).click();await p.locator('.au-scope canvas').waitFor();await backToTool(1);
  await p.locator('[data-curriculum-lesson]').first().click();
  await p.locator('.reading-title').waitFor();
  await p.goBack();await p.locator('[data-curriculum-lesson]').first().waitFor();
  assert.equal(await buttons.first().isVisible(),false);
  await p.locator('#curriculum-mode').selectOption('libre');
  await p.evaluate(()=>showCourse(marineBiologyCourse));
  await p.getByText('Les outils du cycle I',{exact:true}).click();
  assert.equal(await buttons.count(),8);await fit();
  await buttons.first().click();await p.locator('.sea-atlas').waitFor();await backToTool(0);
  await p.addStyleTag({content:'html {font-size:200% !important} .marine-tools button {font-size:32px !important}'});
  assert.ok(await buttons.evaluateAll(list=>list.every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1&&b.getBoundingClientRect().right<=innerWidth+1)));
  await p.locator('#curriculum-mode').selectOption('mecatronique');
  assert.equal(await buttons.count(),0);assert.deepEqual(errors,[]);
  console.log('Huit accès hors ligne, cursus, année, parcours libre et isolation à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
