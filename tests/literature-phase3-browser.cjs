'use strict';
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  const result=await page.evaluate(()=>{
   const course=allStudyCourses().find(c=>c.key==='litterature');
   const count={questions:0,dossiers:0,chapters:0};
   course.lessons.forEach((l,i)=>{
    if(i>=6&&!l.literatureCycle)return;
    showLesson(course,i);
    const groups=[...document.querySelectorAll('#history-quiz fieldset,#lesson-practice-quiz fieldset,#lesson-quiz-complement fieldset')];
    if(groups.length!==5)throw Error(l.id+' · nombre de questions');
    for(const group of groups){
     const link=group.querySelector('a[href^="#lesson-section-"][data-plan-link]');
     if(!link||group.querySelectorAll('input[type=radio]').length!==3)throw Error(l.id+' · renvoi ou choix');
     link.click();
     if(document.activeElement.id!==link.hash.slice(1)||document.activeElement.tagName!=='H3')throw Error(l.id+' · cible incorrecte');
     count.questions++;
    }
    const dossier=document.querySelector('#lesson-practice-quiz a[href="#lesson-dossier"]');
    if(dossier){
     dossier.click();
     if(l.id!=='leguin-wright'||document.activeElement.id!=='lesson-dossier')throw Error(l.id+' · dossier');
     count.dossiers++;
    }
    count.chapters++;
   });
   return count;
  });
  assert.deepEqual(result,{questions:180,dossiers:1,chapters:36});
  const keys=await page.evaluate(()=>litterature.slice(0,6).map(l=>l.id));
  for(const id of keys){
   await page.evaluate(id=>spaceLesson('litterature',id,'history-quiz'),id);
   const main=page.locator('#history-quiz'),extras=page.locator('#lesson-quiz-complement');
   const answers=await page.evaluate(id=>{const l=locateLesson('litterature',id).lesson;return [l.quiz[2],...l.quizComplement.map(x=>x[2])];},id);
   await main.getByRole('radio').nth(answers[0]).check();
   await main.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
   assert.match(await main.locator('#quiz-result').textContent(),/Réponse correcte/);
   for(let j=0;j<4;j++)await extras.locator('fieldset').nth(j).getByRole('radio').nth(answers[j+1]).check();
   await extras.getByRole('button',{name:'Vérifier mes réponses',exact:true}).click();
   assert.match(await extras.getByRole('status').textContent(),/4 \/ 4/);
  }
  await page.reload();
  for(const id of keys){
   await page.evaluate(id=>spaceLesson('litterature',id,'history-quiz'),id);
   assert.equal(await page.locator('#history-quiz input:checked,#lesson-quiz-complement input:checked').count(),5);
  }
  assert.deepEqual(errors,[]);
  console.log('Littérature A1 · 180 renvois et dossier du cours 36, 30 réponses du cycle I persistées hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
