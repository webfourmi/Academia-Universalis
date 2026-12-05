const assert = require('node:assert/strict');
const {chromium,devices} = require('playwright');

async function transfer(editor, kind, {text, html, file=false}={}) {
  return editor.evaluate((element,{kind,text,html,file})=>{
    const data=new DataTransfer();
    if(text!==undefined)data.setData('text/plain',text);
    if(html!==undefined)data.setData('text/html',html);
    if(file)data.items.add(new File(['Annexe de test'],'annexe.txt',{type:'text/plain'}));
    element.focus();
    const range=document.createRange();
    range.selectNodeContents(element);
    range.collapse(false);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    const rect=element.getBoundingClientRect();
    const opts={bubbles:true,cancelable:true};
    const event=kind==='paste'
      ? new ClipboardEvent(kind,{...opts,clipboardData:data})
      : new DragEvent(kind,{...opts,dataTransfer:data,clientX:rect.left+16,clientY:rect.top+16});
    element.dispatchEvent(event);
    return event.defaultPrevented;
  },{kind,text,html,file});
}

async function verifyPlainIngress(editor) {
  const marker='Énergie & unités < masse\nÇa reste du texte.';
  assert.equal(await transfer(editor,'paste',{text:marker,html:'<strong>Autre présentation</strong>'}),true);
  assert.match(await editor.innerText(),/Énergie & unités < masse\nÇa reste du texte\./);
  assert.equal(await editor.locator('strong').count(),0);
  const initial=await editor.innerText();
  assert.equal(await transfer(editor,'paste',{html:'<em>Présentation sans texte</em>'}),true);
  assert.equal(await editor.innerText(),initial);
  assert.equal(await transfer(editor,'drop',{text:'Annexe',file:true}),true);
  assert.equal(await editor.innerText(),initial);
  assert.equal(await transfer(editor,'drop',{html:'<mark>Sans texte séparé</mark>'}),true);
  assert.equal(await editor.innerText(),initial);
  assert.equal(await transfer(editor,'drop',{text:'Rappel à J+7',html:'<mark>Rappel à J+7</mark>'}),true);
  assert.match(await editor.innerText(),/Rappel à J\+7/);
  assert.equal(await editor.locator('mark').count(),0);
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context=await browser.newContext(devices['Pixel 7']);
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
    await page.evaluate(()=>{
      const item=studyItems().find(item=>item.lesson.quiz);
      showLesson(item.course,item.index);
    });
    const passage=page.locator('.passage-tools').first();
    await passage.locator(':scope > summary').click();
    const note=passage.getByRole('textbox',{name:'Annotation personnelle'});
    await verifyPlainIngress(note);
    await passage.getByRole('button',{name:'Enregistrer l’annotation'}).click();
    await page.evaluate(()=>go(6));
    const annotation=page.locator('[data-passage-entry]').first();
    assert.match(await annotation.innerText(),/unités < masse\nÇa reste du texte\./);
    await annotation.getByRole('button',{name:'Modifier ici'}).click();
    const editable=annotation.getByRole('textbox',{name:'Annotation',exact:true});
    await editable.fill('');
    await verifyPlainIngress(editable);
    await editable.fill('Rappel\nDeuxième ligne');
    await editable.evaluate(element=>{
      const range=document.createRange();
      range.selectNodeContents(element);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    });
    await annotation.getByRole('button',{name:'Gras',exact:true}).click();
    await annotation.getByRole('button',{name:'Enregistrer',exact:true}).click();
    assert.match(await annotation.locator('b,strong').first().innerText(),/Rappel/);
    const stored=await page.evaluate(()=>Object.values(JSON.parse(localStorage.au).readingTools.marks)[0]);
    assert.match(stored.note,/Rappel\n+Deuxième ligne/);
    assert.deepEqual(errors,[]);
    console.log('Annotations (cours et carnet) : collage/dépôt en texte, formatage et sauts de ligne conservés.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
