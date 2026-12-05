const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium,devices}=require('playwright');

const rows=[
 ['intro-psychologie',/10 erreurs.*repère 7.*repère 5/,/écart descriptif de 1 document n’atteint pas le seuil annoncé/],
 ['methodes',/24 volontaires.*12 avec surlignage.*13\/20.*12\/20/,/ne rend pas les volontaires représentatifs/],
 ['mesures-psy',/presque dans le même ordre deux fois.*leur langue habituelle/,/Répéter une mesure avec le même clavier ne retire pas ce doute/],
 ['ethique-psy',/même durée.*n’est pas annoncée.*motif personnel inutile/,/Un code ne rend pas anonyme/],
 ['prereg-psy',/18 participants chacun.*2 paires en AB et 5 en BA/,/11 \+ 8 = 19 paires sur 24/],
 ['perception',/même taille et même luminance.*18 réponses.*9 sur 24/,/une différence de décision paraît plausible/],
 ['attention',/25 cibles.*22 trouvées seul.*18 pendant.*4 réponses sur 5/,/90 % et 70 %, soit 20 points d’écart/],
 ['mecanismes-memoire',/deux listes de 12 noms.*produit 3 noms.*identifie correctement 8/i,/Un choix au hasard vaut 1 sur 4 par question/],
 ['memoire',/Après 7 jours.*8 mots sur 15.*5 sur 15/,/La facilité immédiate n’est pas la rétention/],
 ['apprentissage',/30 min le lundi.*10 min le lundi.*1 jour chez B et 5 chez A/,/le délai depuis le dernier contact est identique/],
 ['conditionnement-psy',/annonce l’ouverture.*sans jeu.*premier décor/,/un essai immédiat et un essai différé dans chacun des deux décors/],
 ['developpement-psy',/2 329 bébés monolingues de 67 laboratoires.*n’est pas un suivi de chaque enfant/,/2 min d’écart n’est pas « chaque enfant a gagné 2 min »/],
 ['cerveau-comportement',/troisième tâche lente.*Aucune intervention sur le cerveau/,/Un signal indirect et l’activité d’un neurone ne sont pas la même mesure/],
 ['emotions',/15 battements par minute.*s’attend à parler en public/,/Une question ouverte puis une échelle commune/],
 ['distributions-psy',/4, 5, 6, 8, 17.*remplace seulement 17 par 10/,/40\/5 = 8 et 35\/5 = 7/],
 ['sociale',/7 personnes sur 20.*13 sur 20 à voix haute/,/à passage constant.*compatible avec le poids du regard/],
 ['detection-signal-psy',/20 anomalies et 20 tableaux sans anomalie.*11 détections et 3 fausses alertes.*15 et 7/,/60 % et 8 %.*80 % et 28 %/],
 ['incertitude-psy',/\[−2 ; \+8\].*\[\+1 ; \+5\].*\+4 points/,/les largeurs valent 6 et 3 points/i],
 ['replication-psy',/\+4 points.*même fichier et du même code.*\+3 points/,/La différence de statut statistique n’établit pas une contradiction/],
 ['culture-psy',/même item traduit.*formule indirecte.*ni exemples de réponses/,/Une traduction correcte des mots ne prouve pas une mesure comparable/]
];

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']), p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(ids=>{
   const course=glossaryCourses().find(c=>c.key==='psychologie');
   return {catalogue:course.lessons.map(l=>l.id),legacy:ids.map(id=>a1InquiryFor('psychologie',id).slice(0,8)),
    plan:a1SubjectBlocks('psychologie').map(row=>row[2]),
    text:Object.fromEntries(ids.map(id=>[id,a1InquiryFor('psychologie',id)]))};
  },rows.map(row=>row[0]));
  assert.equal(new Set(rows.map(([id])=>id)).size,20);
  assert.deepEqual(scope.catalogue.sort(),rows.map(row=>row[0]).sort());
  assert.deepEqual(scope.plan.map(ids=>ids.length),[5,6,4,5]);
  assert.equal(createHash('sha256').update(JSON.stringify(scope.legacy)).digest('hex'),
    '17f22db9087fb63b3c3c57f1ad7219f79f64aa15c9af56059164f8b87414f0b3');
  const pct=(n,d)=>100*n/d,mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
  assert.equal(pct(7-5,10),20);
  assert.equal(13-12,1);
  assert.deepEqual([18-2,18-5,(18-2)+(18-5)],[16,13,29]);
  assert.equal(pct(18-9,24),37.5);
  assert.deepEqual([pct(22,25),pct(18,25),pct(22-18,25)],[88,72,16]);
  assert.equal(pct(8-5,15),20);
  assert.equal(14-11,3);
  assert.deepEqual([[4,5,6,8,17],[5,6,7,8,9],[4,5,6,8,10],[2,4,6,8,20],[4,5,7,8,11]].map(mean),[8,7,6.6,8,7]);
  assert.equal(pct(13-7,20),30);
  assert.equal(pct(12-5,20),35);
  assert.deepEqual([11,3,15,7].map(n=>pct(n,20)),[55,15,75,35]);
  assert.deepEqual([15,2,20,7].map(n=>pct(n,25)),[60,8,80,28]);
  assert.deepEqual([8-(-2),5-1,5-(-1),3.5-.5],[10,4,6,3]);
  const check=async(answered)=>{
   for(const [id,dossier,guide] of rows){
    await p.evaluate(id=>spaceLesson('psychologie',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),dossier,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),id===answered?1:0,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details[open]').count(),0,id);
    assert.match(await p.locator('#view').textContent(),guide,id);
   }
  };
  await check();
  const copy=await p.evaluate(()=>offlineCourseDocument(glossaryCourses().find(c=>c.key==='psychologie')));
  for(const [id,dossier,guide] of rows){assert.match(copy,dossier,id);assert.match(copy,guide,id);}
  await p.evaluate(()=>spaceLesson('psychologie','detection-signal-psy'));
  const box=p.locator('#a1-inquiry-opening'),attempt='Les détections et les fausses alarmes ne partagent pas le même type d’essai.';
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await box.locator('[data-a1-inquiry-feedback] details').textContent(),/Les détections passent de 55 à 75 %/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('psychologie','detection-signal-psy'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('detection-signal-psy');
  assert.deepEqual(errors,[]);
  console.log('Psychologie A1 : 20 dossiers et exemples, quatre cycles, corrections et calculs de contrôle, export et copie hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
