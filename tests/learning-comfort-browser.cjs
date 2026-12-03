const {validateEssential}=require('./helpers/lesson-path.cjs');
const assert=require('node:assert/strict');
const {mkdtemp,rm}=require('node:fs/promises');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const {chromium}=require('playwright');

const address=process.env.CAMPUS_URL||'http://localhost:8765/';
async function quizRecipe(page,context){
  await page.goto(address);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const open=id=>page.evaluate(id=>spaceLesson('histoire',id,'history-quiz'),id);
  await open('evolution-humaine');
  const form=page.locator('#history-quiz');
  const key='histoire:evolution-humaine:principal';
  const [correct,wrong]=await page.evaluate(()=>{
    const [,options,correct]=historyQuiz(civilisations[0]);
    return [correct,options.findIndex((_,i)=>i!==correct)];
  });
  const result=form.locator('#quiz-result');
  await form.locator('input').nth(wrong).check();
  await form.getByRole('button',{name:'Vérifier ma réponse'}).click();
  assert.match(await result.textContent(),/Réponse attendue/);
  await form.evaluate(el=>el.dispatchEvent(new Event('submit',{cancelable:true})));
  assert.equal(await page.evaluate(key=>Object.values(S.quizAttempts[key])[0].attempts.length,key),1);

  await open('nil');
  await open('evolution-humaine');
  assert.equal(await form.locator('input').nth(wrong).isChecked(),true);
  assert.match(await result.textContent(),/Réponse attendue/);
  await form.getByRole('button',{name:'Refaire le quiz'}).click();
  await form.locator('input').nth(correct).check();
  await form.getByRole('button',{name:'Vérifier ma réponse'}).click();
  assert.match(await form.locator('.quiz-attempt-history').textContent(),/Premier 0\/1, dernier 1\/1, meilleur 1\/1/);

  await page.reload();
  await open('evolution-humaine');
  assert.equal(await form.locator('input').nth(correct).isChecked(),true);
  const extra=page.locator('[data-evo-answer]').first().locator('..');
  await extra.locator('input').first().check();
  await extra.getByRole('button',{name:'Vérifier',exact:true}).click();
  assert.match(await extra.locator('[role=status]').textContent(),/Réponse correcte/);

  await page.evaluate(()=>showMath('fondements-1'));
  await page.evaluate(()=>jumpToStudySection('math-main-quiz'));
  const math=page.locator('[data-math-model-quiz]');
  for(const field of await math.locator('fieldset').all())await field.locator('input').first().check();
  await math.getByRole('button',{name:'Corriger le quiz'}).click();
  const mathResult=await math.locator('[data-math-quiz-score]').textContent();
  await page.evaluate(()=>showMath('fondements-2'));
  await page.evaluate(()=>showMath('fondements-1'));
  assert.equal(await math.locator('[data-math-quiz-score]').textContent(),mathResult);

  await page.evaluate(()=>go(15));
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter ma sauvegarde'}).click();
  const backup=await downloading;
  await page.evaluate(()=>auditSave({quizAttempts:{}}));
  await page.locator('input[onchange="restore(this)"]').setInputFiles(await backup.path());
  await page.getByText('Sauvegarde restaurée.').waitFor();
  assert.equal(await page.evaluate(key=>Object.values(S.quizAttempts[key])[0].attempts.length,key),2);
  await open('evolution-humaine');
  await page.evaluate(()=>{
    civilisations[0].quiz[0]+=' (version suivante)';
    spaceLesson('histoire','evolution-humaine','history-quiz');
  });
  assert.match(await result.textContent(),/questionnaire a changé/);
  assert.equal(await form.locator('input:checked').count(),0);
  assert.match(await form.locator('.quiz-attempt-history').textContent(),/Version antérieure/);
  await context.setOffline(true);
  await page.reload();
  await open('evolution-humaine');
  assert.match(await result.textContent(),/Réponse correcte/);
}

async function tutorRecipe(page){
  const expectTutor=async(id)=>{
    const tutor=page.locator('[data-lesson-tutor]');
    assert.equal(await tutor.count(),1);
    assert.equal(await tutor.evaluate(node=>node.open),false);
    await tutor.locator('#lesson-tutor').click();
    assert.equal(await tutor.locator('select').first().locator('option').count(),8);
    await tutor.locator('select').first().selectOption('Correcteur');
    assert.match(await tutor.locator('textarea').inputValue(),/Rôle : Correcteur/);
    const title=await page.locator('#view h2').first().evaluate(h=>Array.from(h.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim());
    assert.ok((await tutor.locator('textarea').inputValue()).includes(title.trim()),id);
    return tutor;
  };
  await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-reading'));
  await expectTutor('histoire');
  await page.evaluate(()=>showMath('fondements-2'));
  assert.ok(await page.evaluate(()=>curriculumContains('math','fondements-2')));
  const math=await expectTutor('math');
  assert.match(await math.locator('textarea').inputValue(),/tests de frontière/);
  await page.evaluate(()=>spaceLesson('physique','forces','lesson-reading'));
  await page.locator('[data-jump="lesson-tutor"]').click();
  assert.equal(await page.locator('[data-lesson-tutor]').evaluate(node=>node.open),true);
  assert.match(await page.locator('[data-lesson-tutor] textarea').inputValue(),/grandeur|unités/);
}

async function pathRecipe(page){
  await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-reading'));
  const panel=page.locator('[data-learning-path]');
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  assert.deepEqual(await panel.locator('[data-path-choice]').allTextContents(),['Essentiel','Universitaire','Recherche']);
  assert.equal(await panel.locator('.lesson-path-segments progress').count(),3);
  assert.equal(await panel.locator('.lesson-path-segments progress').first().getAttribute('value'),'0');
  await panel.locator('[data-path-declare="lecture"]').check();
  assert.equal(await panel.locator('.lesson-path-segments progress').first().getAttribute('value'),'1');
  await validateEssential(page);
  assert.match(await panel.locator('[data-path-choice="0"]').textContent(),/Validé/);
  assert.doesNotMatch(await panel.locator('[data-path-choice="1"]').textContent(),/Validé/);
  assert.equal(await panel.locator('.lesson-path-segments progress').first().getAttribute('aria-valuetext'),'Validé');
  assert.equal(await panel.locator('[aria-label="Parcours essentiel validé"]').count(),1);
  await panel.locator('[data-path-choice="1"]').click();
  assert.equal(await panel.locator('[data-path-choice="1"]').getAttribute('aria-pressed'),'true');
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  await panel.locator('[data-path-anchor="lesson-exercise"]').click();
  const exercise=page.locator('.written-exercise');
  await exercise.locator('textarea').fill('Comparer les dépôts et leurs phases.');
  await exercise.locator('#save-exercise').click();
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  await exercise.getByText('Lire le corrigé et relire ma réponse',{exact:true}).click();
  for(const criterion of await exercise.locator('select[name^=criterion-]').all())await criterion.selectOption('2');
  await exercise.locator('#save-exercise-review').click();
  await panel.locator('[data-path-anchor="lesson-history-td"]').click();
  const td=page.locator('[data-history-copy="histoire:nubie-kerma:td:0"]');
  await td.fill('Compter les fosses contemporaines.');
  await td.locator('..').getByRole('button',{name:'Enregistrer',exact:true}).click();
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  const grades=page.locator('[data-seminar-grades="histoire:nubie-kerma:td:0"]');
  await grades.locator('[name=first]').fill('0');
  await grades.getByRole('button',{name:'Enregistrer les notes'}).click();
  assert.match(await panel.textContent(),/Note saisie · 0/);
  await page.locator('#seminar-answer').fill('Comparer des preuves à la même échelle.');
  await panel.locator('[data-path-declare="seminaire"]').check();
  await panel.locator('[data-path-award]').click();
  assert.equal(await panel.locator('[aria-label="Parcours universitaire validé"]').count(),1);
  await panel.locator('[data-path-choice="2"]').click();
  await panel.locator('[data-path-anchor="lesson-history-seminar"]').first().click();
  await panel.locator('[data-path-declare="sources"]').check();
  await page.locator('#advanced-seminar-answer').fill('Une preuve réfutable à partir des réserves.');
  await panel.locator('[data-path-declare="avance"]').check();
  await panel.locator('[data-path-award]').click();
  assert.equal(await panel.locator('[aria-label="Parcours recherche validé"]').count(),1);
  await panel.locator('[data-path-choice="0"]').click();
  assert.equal(await panel.locator('[data-path-choice]').filter({hasText:'Validé'}).count(),3);
  await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-reading'));
  assert.equal(await panel.locator('[data-path-choice="0"]').getAttribute('aria-pressed'),'true');
  assert.equal(await panel.locator('[data-path-choice]').filter({hasText:'Validé'}).count(),3);
  await page.evaluate(()=>showCivilisations());
  assert.equal(await page.locator('[aria-label="Parcours recherche validé"]').count(),1);
  await page.evaluate(()=>go(13));
  await page.getByText(/Parcours acquis/).click();
  assert.equal(await page.locator('[aria-label="Parcours recherche validé"]').count(),1);
  await page.evaluate(()=>{
    auditSave({history:{...S.history,ameriques:true}});
    spaceLesson('histoire','ameriques','lesson-reading');
  });
  assert.match(await panel.textContent(),/Validation historique/);
  assert.equal(await page.evaluate(()=>S.lessonPaths.ameriques?.level),undefined);
}

async function editorRecipe(page,context){
  await page.evaluate(()=>spaceLesson('physique','forces','history-notes'));
  const field=page.locator('#history-notes');
  const toolbar=page.locator('.scientific-input').filter({has:page.locator('[data-formula-insert]')});
  const editor=field.locator('xpath=preceding-sibling::details[contains(@class,"scientific-input")][1]');
  assert.ok(await toolbar.count()>0);
  await field.fill('Loi: x, calcul ');
  await field.evaluate(input=>{input.focus();input.setSelectionRange(5,6);});
  await editor.getByText('Clavier scientifique',{exact:true}).click();
  await editor.getByText('Lettres grecques',{exact:true}).click();
  await editor.getByRole('button',{name:'α',exact:true}).click();
  assert.equal(await field.inputValue(),'Loi: α, calcul ');
  await field.evaluate(input=>input.setSelectionRange(input.value.length,input.value.length));
  await editor.getByText('Construire une formule',{exact:true}).click();
  const builder=editor.locator('.scientific-builder');
  await builder.getByLabel('Numérateur').fill('x+1');
  await builder.getByLabel('Dénominateur').fill('2');
  await builder.getByRole('button',{name:'Insérer la formule'}).click();
  assert.match(await field.inputValue(),/\\frac\{x\+1\}\{2\}/);
  for(const [kind,expected] of [
    ['Puissance',String.raw`^{n+1}`],['Indice',String.raw`_{n+1}`],['Racine',String.raw`\sqrt{x}`],
    ['Intégrale',String.raw`\int_{0}^{1}`],['Somme',String.raw`\sum_{i=1}^{n}`],
    ['Vecteur',String.raw`\vec{v}`],['Matrice',String.raw`\begin{pmatrix}`],['Système',String.raw`\begin{cases}`]
  ]){
    await field.evaluate(input=>input.setSelectionRange(input.value.length,input.value.length));
    await builder.getByLabel('Structure').selectOption({label:kind});
    assert.equal(await builder.locator('[data-formula-preview] .katex').count(),1,kind);
    await builder.getByRole('button',{name:'Insérer la formule'}).click();
    assert.ok((await field.inputValue()).includes(expected),kind);
  }
  const formula=String.raw`Loi \(\frac{x+1}{2}\) puis \(\int_{0}^{1}t^2\,\mathrm{d}t\), \(x^{n+1}\) et \(\begin{pmatrix}1&0\\0&1\end{pmatrix}\).`;
  await field.fill(formula);
  assert.equal(await editor.locator('[data-text-preview] .katex').count(),4);
  await page.locator('#history-notes + div + button').click();
  assert.equal(await page.locator('#history-notes + div .katex').count(),4);
  await page.evaluate(()=>openSubjectNotebook('Physique'));
  const note=page.locator('[data-note-key="physique:forces"]');
  assert.equal(await note.locator('.note-text .katex').count(),4);
  await page.evaluate(()=>spaceLesson('physique','forces','lesson-reading'));
  const passage=page.locator('.passage-tools').first();
  await passage.locator(':scope > summary').click();
  const annotation=passage.getByRole('textbox',{name:'Annotation personnelle'});
  await annotation.fill('Annotation scientifique ');
  await annotation.press('End');
  const annotationTools=passage.locator('.scientific-input');
  await annotationTools.getByText('Clavier scientifique',{exact:true}).click();
  await annotationTools.getByText('Construire une formule',{exact:true}).click();
  await annotationTools.getByRole('button',{name:'Insérer la formule'}).click();
  await passage.getByRole('button',{name:'Enregistrer l’annotation'}).click();
  assert.equal(await passage.locator('[data-note-preview] .katex').count(),1);
  await page.evaluate(()=>go(15));
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter ma sauvegarde'}).click();
  const backup=await downloading;
  await page.evaluate(()=>auditSave({notes:{},readingTools:{theme:'light',size:100,marks:{}}}));
  await page.locator('input[onchange="restore(this)"]').setInputFiles(await backup.path());
  await page.getByText('Sauvegarde restaurée.').waitFor();
  assert.equal(await page.evaluate(()=>S.notes['physique:forces']),formula);
  await page.evaluate(()=>spaceLesson('physique','forces','lesson-reading'));
  await passage.locator(':scope > summary').click();
  assert.equal(await passage.locator('[data-note-preview] .katex').count(),1);

  await page.evaluate(()=>spaceLesson('physique','forces','lesson-exercise'));
  const writing=page.locator('.written-exercise');
  await writing.locator('textarea').fill(formula);
  await writing.locator('#save-exercise').click();
  await page.locator('#lesson-tutor').click();
  const tutor=page.locator('[data-lesson-tutor]');
  await tutor.getByLabel('Joindre au prompt').selectOption('Exercice');
  assert.ok((await tutor.locator('textarea').inputValue()).includes(formula));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3));
  await context.setOffline(true);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','forces','history-notes'));
  assert.equal(await field.inputValue(),formula);
  assert.equal(await page.locator('#history-notes + div .katex').count(),4);
}

async function sectionRecipe(page){
  await page.evaluate(()=>spaceLesson('histoire','uruk','lesson-reading'));
  const exercises=page.locator('[data-learning-section=exercices]');
  const application=exercises.locator('[data-learning-section=exercice-1]');
  assert.equal(await exercises.evaluate(el=>el.open),false);
  await page.locator('[data-jump="lesson-exercise"]').click();
  assert.equal(await application.evaluate(el=>el.open),true);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-exercise');
  const response=application.locator('textarea');
  await response.fill('Un brouillon conservé pendant la fermeture.');
  await exercises.locator(':scope > summary').click();
  assert.equal(await response.isVisible(),false);
  await exercises.locator(':scope > summary').click();
  assert.equal(await response.inputValue(),'Un brouillon conservé pendant la fermeture.');
  assert.equal(await application.getByText('Lire le corrigé et relire ma réponse',{exact:true}).locator('..').evaluate(el=>el.open),false);
  await application.locator('#save-exercise').click();
  assert.match(await application.locator('[data-exercise-state]').textContent(),/Réponse enregistrée/);
  const cite=page.locator('#lesson-reading .citation-ref').first();
  await cite.click();
  const documents=page.locator('[data-learning-section=documents]');
  assert.equal(await documents.evaluate(el=>el.open),true);
  const source=await page.evaluate(()=>document.activeElement.id);
  assert.match(source,/^source-/);
  await documents.getByRole('button',{name:'Retour au passage'}).click();
  assert.match(await page.evaluate(()=>document.activeElement.id),/^citation-/);
}

async function mathAnnotationRecipe(page){
  await page.goto(address);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const oldMark={highlight:false,note:'Annotation d’histoire à conserver',ranges:[]};
  const mathNote='Note générale de maths à conserver';
  await page.evaluate(({oldMark,mathNote})=>{
    auditSave({
      notes:{...S.notes,'math:fondements-1':mathNote},
      readingTools:{theme:'dark',size:130,marks:{'histoire:evolution-humaine:0':oldMark}}
    });
    showMath('fondements-1');
  },{oldMark,mathNote});
  const paragraph=page.locator('#math-section-1 ~ p:nth-of-type(2)');
  const passage=paragraph.locator('xpath=following-sibling::*[1][self::details]');
  assert.equal(await passage.count(),1,'Un paragraphe de maths doit avoir ses commandes d’annotation.');
  await passage.locator(':scope > summary').tap();
  const selected=await paragraph.evaluate(p=>{
    const range=document.createRange(),node=p.firstChild;
    range.setStart(node,0);
    range.setEnd(node,node.textContent.indexOf(' est'));
    const selection=getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return range.toString();
  });
  await passage.getByRole('button',{name:'Surligner la sélection'}).tap();
  assert.equal(await paragraph.locator('mark').innerText(),selected);
  const note=passage.getByRole('textbox',{name:'Annotation personnelle'});
  await note.fill('Commentaire de maths');
  await passage.getByRole('button',{name:'Enregistrer l’annotation'}).tap();
  assert.equal(await passage.locator('[data-note-preview]').innerText(),'Commentaire de maths');
  await page.context().setOffline(true);
  await page.reload();
  await page.evaluate(()=>openSubjectNotebook('Mathématiques'));
  const entry=page.locator('[data-passage-entry]').filter({hasText:'Commentaire de maths'});
  assert.equal(await entry.isVisible(),true,'Le carnet de maths doit retrouver l’annotation.');
  await entry.getByRole('button',{name:'Revenir au passage annoté / modifier'}).tap();
  assert.equal(await passage.locator('[data-note-preview]').isVisible(),true);
  assert.equal(await paragraph.locator('mark').innerText(),selected);
  await passage.getByRole('button',{name:'Modifier l’annotation'}).tap();
  await note.fill('Commentaire révisé');
  await passage.getByRole('button',{name:'Enregistrer l’annotation'}).tap();
  await page.getByRole('button',{name:'Retour à la note'}).tap();
  assert.equal(await page.locator('[data-passage-entry]').filter({hasText:'Commentaire révisé'}).isVisible(),true);
  assert.deepEqual(await page.evaluate(()=>S.readingTools.marks['histoire:evolution-humaine:0']),oldMark);
  assert.equal(await page.evaluate(()=>S.notes['math:fondements-1']),mathNote);
  const uncovered=await page.evaluate(()=>mathFoundationLessons.filter(lesson=>{
    showMath(lesson.id);
    return [...document.querySelectorAll('h3[id^="math-section-"]')].some(heading=>
      [...heading.parentElement.querySelectorAll(':scope > p')].some(p=>!p.nextElementSibling?.matches('.passage-tools')));
  }).map(lesson=>lesson.id));
  assert.deepEqual(uncovered,[]);
}

async function restartQuizRecipe(){
  const profile=await mkdtemp(join(tmpdir(),'academia-quiz-'));
  const open=()=>chromium.launchPersistentContext(profile,{
    executablePath:process.env.CHROMIUM_PATH||undefined,viewport:{width:1366,height:768}
  });
  const lesson=()=>spaceLesson('histoire','nubie-kerma','history-quiz');
  let context;
  try {
    context=await open();
    let page=context.pages()[0];
    await page.goto(address);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await page.evaluate(lesson);
    await page.locator('#history-quiz input').first().check();
    await page.locator('#history-quiz').getByRole('button',{name:'Vérifier ma réponse'}).click();
    const previous=await page.locator('#quiz-result').textContent();
    await context.close();
    context=await open();
    page=context.pages()[0];
    await context.setOffline(true);
    await page.goto(address);
    await page.evaluate(lesson);
    assert.equal(await page.locator('#history-quiz input').first().isChecked(),true);
    assert.equal(await page.locator('#quiz-result').textContent(),previous);
  } finally {
    await context?.close();
    await rm(profile,{recursive:true,force:true});
  }
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    page.on('dialog',dialog=>dialog.accept());
    {
      const mathContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      try{await mathAnnotationRecipe(await mathContext.newPage());}finally{await mathContext.close();}
    }
    await quizRecipe(page,context);
    await tutorRecipe(page);
    await pathRecipe(page);
    await sectionRecipe(page);
    console.log("Sections : ouverture directe, brouillon et retour depuis une source.");
    await editorRecipe(page,context);
    console.log("Saisie scientifique : insertion, sélection, rendu, carnet, prompt et hors ligne.");
    console.log("Parcours : validation cumulative et héritage sans niveau inventé.");
    console.log('Tutorat : panneau unique, huit rôles et consignes de mécatronique préservées.');
    console.log('Quiz principaux, complémentaires et mathématiques : navigation, restauration, version, reprise hors ligne.');
    const desktop=await browser.newContext({viewport:{width:1366,height:768}});
    try{
      const desktopPage=await desktop.newPage();
      desktopPage.on('dialog',dialog=>dialog.accept());
      await desktopPage.goto(address);
      await desktopPage.waitForFunction(()=>navigator.serviceWorker.controller);
      await editorRecipe(desktopPage,desktop);
    }finally{await desktop.close();}
  }finally{await browser.close();}
  await require('./seminar-flow-browser.cjs')();
  await restartQuizRecipe();
  console.log('Saisie scientifique sur ordinateur et reprise d’un quiz hors ligne après arrêt du navigateur.');
})().catch(error=>{console.error(error);process.exitCode=1;});
