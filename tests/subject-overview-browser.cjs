const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const context=await browser.newContext({...devices['Pixel 7'],viewport:{width:390,height:844}});
 try{
  const page=await context.newPage(),errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.evaluate(()=>auditSave({history:{...S.history,'biologie-marine:ocean-monde-vivant':true},done:{...S.done,['math-'+mathFoundationLessons[0].id]:true},studentProfile:{displayName:'Étudiant'}}));
  const nav=page.locator('#campus-shortcuts');
  await nav.getByRole('button',{name:'Cours',exact:true}).click();
  await page.locator('#view [data-campus-click="go|1"]').click();
  const marine=page.locator('.subject-card').filter({has:page.locator('[data-campus-click="course|0|8"]')});
  assert.equal(await marine.locator('[data-campus-click="course|0|8"]').count(),1);
  assert.equal(await marine.locator('progress').getAttribute('value'),'1');
  assert.equal(Number(await marine.locator('progress').getAttribute('max')),await page.evaluate(()=>marineBiologyCourse.lessons.length));
  const math=page.locator('.subject-card').filter({has:page.locator('h3 [data-campus-click="showMath"]')});
  assert.equal(await math.locator('progress').getAttribute('value'),'1');
  for(const width of [320,390,1366]){
   await page.setViewportSize({width,height:844});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Cartes à ${width}px`);
   assert.ok((await marine.locator('h3 button').boundingBox()).height>=44);
  }
  await marine.locator('h3 button').click();
  assert.ok(await page.locator('[data-lesson="0"]').count());
  await nav.getByRole('button',{name:'Accueil',exact:true}).click();
  await page.getByRole('heading',{name:'Bonjour, Étudiant'}).waitFor();
  assert.ok(await page.locator('.next-session').isVisible());assert.ok(await page.locator('.student-today').isVisible());
  assert.equal(await page.locator('.au-desk-links [data-campus-click="go|12"]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Cartes matières : progression réelle, titre unique et affichage 320/390/1366 px.');
 }finally{await context.close();await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
