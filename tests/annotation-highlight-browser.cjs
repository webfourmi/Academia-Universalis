const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

async function choose(editor,first,last,{lose=false}={}){
  await editor.evaluate((element,{first,last})=>{
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    let offset=0,start,end;
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      if(!start&&first<offset+node.length)start=[node,first-offset];
      if(!end&&last<=offset+node.length)end=[node,last-offset];
      offset+=node.length;
    }
    const range=document.createRange();
    range.setStart(...start);range.setEnd(...end);
    const selection=window.getSelection();
    selection.removeAllRanges();selection.addRange(range);
    // Native mobile handle adjustment is reported through selectionchange.
    document.dispatchEvent(new Event('selectionchange'));
  },{first,last});
  if(lose)await editor.evaluate(()=>window.getSelection().removeAllRanges());
}
async function run(page,context){
  const open=()=>page.evaluate(()=>{
    const item=studyItems().find(item=>item.lesson.quiz);
    showLesson(item.course,item.index);
  });
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await open();
  const passage=page.locator('.passage-tools').first();
  await passage.locator(':scope > summary').click();
  const editor=passage.getByRole('textbox',{name:'Annotation personnelle'});
  await editor.fill('Avant milieu après');
  await choose(editor,6,12,{lose:true});
  await passage.getByRole('button',{name:'Surligner',exact:true}).click();
  assert.equal(await editor.locator('mark').allTextContents().then(x=>x.join('')),'milieu');
  assert.equal(await editor.innerText(),'Avant milieu après');
  await passage.getByRole('button',{name:'Gras',exact:true}).click();
  assert.match(await editor.locator('b,strong').first().textContent(),/milieu/);
  await passage.getByRole('button',{name:'Enregistrer l’annotation'}).click();
  assert.equal(await passage.locator('[data-note-preview] mark').textContent(),'milieu');

  const paragraph=passage.locator('xpath=preceding-sibling::p[1]');
  const excerpt=(await paragraph.textContent()).slice(0,12);
  await choose(paragraph,0,12,{lose:true});
  await passage.getByRole('button',{name:'Surligner la sélection'}).click();
  assert.equal(await paragraph.locator('mark[data-course-highlight]').allTextContents().then(x=>x.join('')),excerpt);
  await page.evaluate(()=>go(6));
  const card=page.locator('[data-passage-entry]').first();
  await card.getByRole('button',{name:'Modifier ici'}).click();
  const note=card.getByRole('textbox',{name:'Annotation',exact:true});
  assert.equal(await note.locator('mark').textContent(),'milieu');
  await choose(note,13,18,{lose:true});
  await card.getByRole('button',{name:'Surligner',exact:true}).click();
  assert.deepEqual(await note.locator('mark').allTextContents(),['milieu','après']);
  await card.getByRole('button',{name:'Italique',exact:true}).click();
  assert.match(await note.locator('i,em').first().textContent(),/après/);
  await card.getByRole('button',{name:'Enregistrer',exact:true}).click();
  const stored=await page.evaluate(()=>Object.values(JSON.parse(localStorage.au).readingTools.marks)[0]);
  assert.equal(stored.note,'Avant milieu après');
  assert.equal(stored.ranges[0].text,excerpt);
  assert.match(stored.rich,/<mark>/);
  await context.setOffline(true);
  await page.reload();
  await open();
  await passage.locator(':scope > summary').click();
  assert.deepEqual(await passage.locator('[data-note-preview] mark').allTextContents(),['milieu','après']);
  assert.equal(await paragraph.locator('mark[data-course-highlight]').allTextContents().then(x=>x.join('')),excerpt);
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    for(const options of [devices['Pixel 7'],{viewport:{width:1280,height:800}}]){
      const context=await browser.newContext(options);
      try{await run(await context.newPage(),context);}finally{await context.close();}
    }
    console.log('Surlignages partiels, gras/italique, carnet, sauvegarde et relecture hors ligne : mobile et bureau.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
