const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7'],timezoneId:'Europe/Paris'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.clock.setFixedTime(new Date('2026-03-26T14:00:00Z'));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>{
    auditSave({notes:{...S.notes,'math-fondements-2-transfert-tentative':'Mon ancienne somme de rationnels.','math-math-a1-27-seminaire':'Ancienne réponse sur P(B)=0.'},
      seminarGrades:{...S.seminarGrades,'math-math-a1-27-seminaire':{first:4}},
      seminarArchive:{...S.seminarArchive,'math-math-a1-27-seminaire':[{date:new Date().toISOString(),stage:'first',text:'Mon archive sur P(B)=0.',feedback:'',grade:4}]}});
    showMath('fondements-2');
  });
  const openingCases=[
   ['fondements-1',/côtés.*entiers strictement positifs.*2\(a \+ b\)/,/C = \(d\/2 ; √3 × d\/2\)/],
   ['fondements-2',/3 L.*4 récipients.*100 cL/,/1 ÷ 0 n’est défini/],
   ['fondements-3',/trois clés.*trois casiers.*b → 1/,/répare un élément manquant, pas une collision/],
   ['fondements-4',/A peut appeler uniquement α.*B peut appeler uniquement β/,/il faudrait trouver un élève sans aucun mentor/],
   ['fondements-5',/n² = 4m.*2k \+ 1/,/Tout entier relève bien de l’un de ces cas/],
   ['fondements-6',/n ≥ 0.*deux cases.*trois cases/,/2\(n \+ 1\)\/2 = \(n \+ 1\)\(n \+ 2\)\/2/],
   ['math-a1-07',/8 − 3n euros.*n ≥ 0.*seuil est 2 €/,/nouveau modèle max\(0 ; 8 − 3n\) donne 0 €/],
   ['math-a1-08',/réel.*6 − 2x.*√y.*zéro compris/,/racine seule vaut zéro.*donc x < 3/],
   ['math-a1-09',/x² − 25.*1\/\(x − 5\).*x ≠ 5/,/4,99 et 5,01.*10 000/],
   ['math-a1-10',/64 g.*75 %.*première et la deuxième heure/,/56 g à 30 min.*55,43 g/],
   ['math-a1-11',/rayon 1.*\(1 ; 0\).*trois quarts de tour.*2π radians/,/premier maximum pour t ≥ 0 est à 9 s/],
   ['math-a1-12',/2 \+ i.*\(2 ; 1\).*i² = −1/,/les rayons ont la même longueur √5.*2 × \(−1\) \+ 1 × 2 = 0/],
   ['math-a1-13',/orthonormé en mètres.*u = \(5 ; 0\) et v = \(3 ; 4\)/,/distance au segment est donc √2 m/],
   ['math-a1-14',/x \+ 3y = 7.*2x \+ 6y = 14.*2x \+ 6y = 15/,/Si c=13, on lit 0=1/],
   ['math-a1-15',/uniquement la coordonnée horizontale.*90°.*\(1 ; 0\)/,/En faisant R puis D, l’intermédiaire est \(0 ; 1\), qui reste inchangé/],
   ['math-a1-16',/ℝ².*\(1 ; 0\), \(0 ; 1\) et \(1 ; 1\)/,/base du plan z=0/],
   ['math-a1-17',/T\(x,y\) = \(x−y, x−y\).*\(4 ; 2\) et \(7 ; 5\)/,/F\(2×1\)=4 et 2F\(1\)=2/],
   ['math-a1-18',/\(2x ; −y\).*\(1 ; 0\), \(0 ; 1\) et \(1 ; 1\)/,/la sortie après n pas vaut \(n ; 1\)/],
   ['math-a1-19',/n ≥ 1.*premier pas de 1 m.*1\/n m/,/huit premiers termes.*255\/128/],
   ['math-a1-20',/u\(t\) = 2t \+ 1.*u\(2\) = 4 ou u\(2\) = 5/,/0 < \|t−2\| < 0,1/],
   ['math-a1-21',/f\(t\) = t³.*h = 0,2 et h = 0,1.*erreur absolue/,/tolérance d’au plus 0,01.*\|x\| ≤ 0,1/],
   ['math-a1-22',/h\(t\) = t³ et k\(t\) = t²/,/maximum vaut 3 en x = 1.*pas dérivable/],
   ['math-a1-23',/\+2 m\/s.*−1 m\/s.*3 s/,/déplacement total vaut \+3 m.*5 m/],
   ['math-a1-24',/x′ = −0,5\(x−10\).*14 et x\(0\) = 6/,/e\^\(kt\)u\(t\).*y compris si u\(0\)=0/],



   ['math-a1-25',/cinq ingrédients distincts.*exactement trois.*composition/,/3\+6\/2=6 badges/],
   ['math-a1-26',/dix fiches équiprobables.*trois qui portent à la fois A et B/,/il reste PP et PF.*probabilité reste 1\/2/],
   ['math-a1-27',/1 000 objets équiprobables.*995 objets intacts, 40/,/P\(bleue\|étoile\)=2\/5.*P\(étoile\|bleue\)=2\/8/],
   ['math-a1-28',/2 points.*0, soit 4 points.*1\/2/,/Var\(X\)=\(3\/4\)×4\+\(1\/4\)×36=12 min²/],
   ['math-a1-29',/5, 6, 6, 7, 8.*5, 6, 6, 7, 26/,/mêmes effectifs par classe, mais donnent 11 et 17 min/],
   ['math-a1-30',/1 000 réponses.*200 invitations.*n’est pas une réponse/,/0,8×20 %\+0,2×80 %=32 %/],

   ['math-a1-31',/cases 0 à 11.*avance de 3.*par 12/,/0 → 12 → 6 → 0/],
   ['math-a1-32',/A→D \(8 min\).*A→B \(2 min\).*B→D \(2 min\)/,/changer le chemin reconstruit\. La distance minimale reste la même/],
   ['math-a1-33',/\[−1;1\].*g\(x\)=−1.*g\(x\)=\+1/,/3\/512 ≈ 0,00586/],
   ['math-a1-34',/100 unités.*25 %.*20 % du nouveau montant/,/40\/60.*66⅔ %/],
   ['math-a1-35',/50 au départ \(t=0\).*60.*1,2 à chaque pas/,/\[69;73\].*\[71,5;72,1\]/],
   ['math-a1-36',/14 places.*effectifs entiers.*groupe A a au plus 4 places/,/A=6, B=5 devient alors l’unique optimum/],

  ];
  async function checkOpeningCases(){
   const opening=page.locator('#a1-inquiry-opening');
   for(const [id,data,reading] of openingCases){
    await page.evaluate(id=>showMath(id==='math-a1-13'?mathMouvementArchiveId:id),id);
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),data,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,id);
    assert.match(await page.locator('#view').textContent(),reading,id);
   }
  }
  await checkOpeningCases();
  const copy=await page.evaluate(()=>offlineCourseDocument({key:'math',title:'Mathématiques',lessons:mathFoundationLessons.slice(0,36)}));
  for (const [id,data] of openingCases) if(id!=='math-a1-13')assert.match(copy,data);
  assert.match(copy,/Un drone suit un segment de 120 m/);
  const foundationCopy=await page.evaluate(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html');
   const articles=Array.from(doc.querySelectorAll('article')).slice(0,6);
   return articles.map(article=>({
    answers:Array.from(article.querySelectorAll('summary')).filter(summary=>summary.textContent==='Réponse').length,
    links:Array.from(article.querySelectorAll('a[href^="#copie-"]')).every(link=>article.querySelector(link.hash))
   }));
  },copy);
  assert.deepEqual(foundationCopy,Array.from({length:6},()=>({answers:5,links:true})));
  await page.evaluate(()=>showMath('fondements-2'));
  assert.match(await page.locator('#math-section-1').locator('..').textContent(),/4k²\+4k\+1.*b²=2m²/s);
  const oldTransfer=page.locator('[data-math-transfer-feedback]');
  await page.evaluate(()=>jumpToStudySection('math-transfer'));
  assert.equal(await oldTransfer.locator('details').count(),0);
  assert.match(await page.getByText('Relire l’ancien exercice et ta réponse conservée').locator('..').textContent(),/somme de deux rationnels.*Mon ancienne somme/);
  await page.locator('[data-math-transfer]').fill('Il reste à prouver que b est aussi divisible.');
  await page.locator('[data-math-transfer-submit]').click();
  assert.match(await oldTransfer.textContent(),/9m²=3b²/);
  const note=page.locator('#math-lesson-note');
  await note.evaluate(el=>{for(let node=el.parentElement;node;node=node.parentElement){if(node.tagName==='DETAILS')node.open=true;}});
  await note.fill('Ne pas oublier la contradiction sur le dénominateur.');
  await page.locator('#math-lesson-note ~ button').click();
  await page.waitForFunction(()=>S.notes['math:fondements-2']?.includes('dénominateur'));
  await page.evaluate(()=>showMath('math-a1-27'));
  assert.equal(await page.getByRole('table',{name:/Tableau des 1 000 pièces/}).count(),1);
  const priorSeminar=page.locator('#math-seminar'), freshSeminar=page.locator('#math-seminar-v064');
  assert.match(await priorSeminar.inputValue(),/P\(B\)=0/);
  const oldSeminarBlock=priorSeminar.locator('..');
  assert.match(await oldSeminarBlock.textContent(),/S’il n’y a aucun signal/);
  assert.equal(await oldSeminarBlock.locator('input[name=first]').inputValue(),'4');
  assert.equal(await freshSeminar.inputValue(),'');
  await page.evaluate(()=>jumpToStudySection('math-seminar-v064'));
  const newModel=page.locator('#math-seminar-v064-correction [data-seminar-model]');
  assert.equal(await newModel.getAttribute('hidden'),'');
  await freshSeminar.fill('Je compare 12 erreurs signalées aux nombres totaux de signaux.');
  assert.equal(await newModel.getAttribute('hidden'),null);
  assert.match(await page.evaluate(()=>S.notes['math-math-a1-27-seminaire-v064']),/12 erreurs/);
  assert.match(await page.evaluate(()=>S.notes['math-math-a1-27-seminaire']),/P\(B\)=0/);
  const transfer=page.locator('#a1-inquiry-transfer'),recall=page.locator('#a1-inquiry-recall');
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.equal(await transfer.locator('[data-a1-inquiry-feedback] details').count(),0);
  await transfer.locator('textarea').fill('Je compte les deux catégories de signalement.');
  await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await transfer.locator('[data-a1-inquiry-feedback]').textContent(),/90 vrais et 90 faux/);
  assert.equal(await recall.locator('form').count(),0);
  await context.setOffline(true);
  await page.clock.setFixedTime(new Date('2026-04-04T14:00:00Z'));
  await page.reload();
  await page.evaluate(()=>showMath('math-a1-27'));
  assert.equal(await page.getByRole('table',{name:/Tableau des 1 000 pièces/}).count(),1);
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-recall'));
  assert.match(await recall.textContent(),/40 affiches restaurées/);
  assert.equal(await recall.locator('[data-a1-inquiry-feedback] details').count(),0);
  await recall.locator('textarea').fill('Le dénominateur est le nombre d’affiches exposées.');
  await recall.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await recall.locator('[data-a1-inquiry-feedback]').textContent(),/12\/30=40 %/);
  assert.match(await page.evaluate(()=>S.a1Inquiry['math:math-a1-27'].transfer.attempt),/catégories/);
  await checkOpeningCases();
  await page.evaluate(()=>showMath('fondements-2'));
  assert.match(await note.inputValue(),/dénominateur/);
  assert.match(await page.evaluate(()=>S.notes['math-fondements-2-transfert-v064-tentative']),/divisible/);
  assert.equal(await page.locator('#view').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  for(const id of await page.evaluate(()=>mathFoundationLessons.slice(6).map(l=>l.id))){
   await page.evaluate(id=>showMath(id==='math-a1-13'?mathMouvementArchiveId:id),id);
   assert.equal(await freshSeminar.count(),1,id);
   assert.equal(await priorSeminar.count(),1,id);
   assert.equal(await freshSeminar.locator('..').getAttribute('data-seminar-key'),'math-'+id+'-seminaire-v064');
   assert.equal(await priorSeminar.locator('..').getAttribute('data-seminar-key'),'math-'+id+'-seminaire');
   assert.equal(await newModel.locator('ol > li').count(),3,id);
   if(id!=='math-a1-27')assert.equal(await newModel.getAttribute('hidden'),'',id);
  }
  await page.evaluate(()=>showMath('math-a1-25'));
  await page.evaluate(()=>jumpToStudySection('math-seminar-v064'));
  assert.match(await freshSeminar.locator('..').textContent(),/quatre couleurs distinctes/);
  await freshSeminar.fill('Il y a 48 rangées orientées, puis des paires sans point fixe.');
  await freshSeminar.locator('..').locator('[data-archive]').click();
  assert.match(await page.evaluate(()=>S.seminarArchive['math-math-a1-25-seminaire-v064'][0].text),/48 rangées/);
  assert.equal(await page.evaluate(()=>S.seminarArchive['math-math-a1-25-seminaire']),undefined);
  await page.reload();
  await page.evaluate(()=>showMath('math-a1-25'));
  assert.match(await freshSeminar.inputValue(),/point fixe/);
  assert.equal(await priorSeminar.inputValue(),'');
  assert.match(await newModel.textContent(),/24 motifs/);
  assert.deepEqual(errors,[]);
  console.log('Excellence mathématiques : 30 séminaires nouveaux et historiques rendus, sauvegarde et J+7 hors ligne sur mobile simulé.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
