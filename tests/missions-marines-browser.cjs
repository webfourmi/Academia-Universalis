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
  for(const third of [false,true,4]){
  const home=async()=>{await p.evaluate(()=>go(11));await click('[data-space="Plongée virtuelle"]');await click(third===4?'[data-avenir]':third?'[data-strategies]':'[data-missions]');};
  await home();await fit();
  const ids=await p.evaluate(t=>t===4?marineCycleFourIds:t?marineCycleThreeIds:marineCycleTwoIds,third);
  assert.equal(await el('[data-trip]').count(),8);
  for(const [i,id] of ids.entries()){
   await click('[data-trip="'+id+'"]');await fit();
   const [correct,value]=await p.evaluate(([i,t])=>{const s=(t===4?oceanSurveys:t?strategySurveys:marineSurveys)[i];return [s.correct,s.result]},[i,third]);
   await el('[name=hyp]').fill('Hypothèse <'+id+'>');
   assert.ok(await el('.sea-mission form').isHidden());
   for(let j=0;j<3;j++){
    if(!third&&i===7){
     const depth=[500,2000,4100][j];
     await el('[data-depth]').evaluate((b,d)=>{b.value=d;b.dispatchEvent(new Event('input',{bubbles:true}));},depth);
     assert.ok(await el('[data-log]').isDisabled());
     await click(j===2?'[data-west]':'[data-east]');
     if(j===1)await click('[data-east]');
     if(j===2)assert.equal(await el('[data-camera] img').count(),1);
     if(j===0){
      await click('[data-down]');assert.equal(await el('[data-depth]').inputValue(),'600');
      await click('[data-up]');assert.equal(await el('[data-depth]').inputValue(),'500');
      assert.ok(await el('[data-log]').isDisabled());await click('[data-lamp]');
      if(process.env.DIVE_SHOT)await el('.sea-pane').screenshot({path:'/tmp/mission-deep.png'});
     }
    }else await click('[data-station="'+j+'"]');
    await click('[data-log]');assert.ok(await el('[data-log]').isDisabled());
    await fit();
   }
   await el('.sea-mission [name=text]').fill('Conclusion '+id);
   if(i===0){
    await el('[name=value]').fill('0');await click('[name=choice][value="0"]');await click('.sea-mission [type=submit]');
    assert.match(await el('[data-result]').innerText(),/Calcul à revoir/);
   }
   await el('[name=value]').fill(Number.isInteger(value)?value+',0':String(value).replace('.',','));
   await click('[name=choice][value="'+correct+'"]');await click('.sea-mission [type=submit]');
   assert.match(await el('[data-result]').innerText(),/Calcul juste[\s\S]*Interprétation juste/);await fit();
   await click('.sea-mission [data-campus-click^=spaceLesson]');
   await p.getByRole('navigation',{name:'Sommaire de la leçon',exact:true}).getByRole('button',{name:'Laboratoire',exact:true}).click();
   await click('[data-survey="'+id+'"]');
   assert.equal(await el('[name=hyp]').inputValue(),'Hypothèse <'+id+'>');
   await click('[data-all]');
  }
  await p.reload();await home();await fit();
  assert.match(await el('.sea-mission').innerText(),/8 \/ 8/);
  assert.ok(await p.evaluate(()=>validDiveReports(S.diveReports)));
  await click('[data-trip="'+ids[7]+'"]');
  assert.match(await el('[data-result]').innerText(),/Calcul juste/);
  assert.equal(await el('.sea-mission [name=text]').inputValue(),'Conclusion '+ids[7]);
  }
  assert.deepEqual(errors,[]);console.log('24 missions hors ligne, pilotage, 72 relevés, correction et restauration à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
