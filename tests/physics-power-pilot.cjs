const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const crypto=require('node:crypto');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const l=physique.find(l=>l.id==='puissance');
 const start=l.powerPilot.start;
 const baseline={sections:l.sections.slice(0,start),quiz:[l.quiz,...l.quizComplement.map(row=>row.slice(0,4))],sources:l.sources.slice(0,2),activity:l.activity,correction:l.correction,revision:l.revision-1,seminar:l.seminar,diagram:l.diagram};
 const rendered=renderPhysicsExplained(l,x=>x);
 return {baseline,lesson:l,start,previousStart:l.powerPilot.previousStart,
  active:l.sections.slice(start),anchors:l.quizComplement.map(row=>row[4]),
  rendered,lab:[5,20,60].map(t=>l.physicsAnnualLab.model(t)),
  sameLesson:locateLesson('physique','puissance').lesson===l&&curriculumLesson('physique:puissance').lesson===l,
  key:curriculumLesson('physique:puissance').studyKey};
})())`,context));
const {lesson:l,active,start}=result;
assert.equal(crypto.createHash('sha256').update(JSON.stringify(result.baseline)).digest('hex'),'2fc3f6506a3c4419d73fd981d0bb1c7cce94db0f929dc0a01f81fb8211e3870f','Conservation intégrale des anciens passages, exercices, sources et quiz');
assert.equal(result.previousStart,5);
assert.equal(start,8);
assert.equal(l.physicsExplained.start,start);
assert.equal(l.revision,7);
assert.equal(active.length,10);
const words=active.map(([,text])=>text).join(' ').match(/\p{L}[\p{L}\p{M}\p{N}]*(?:[’'’-][\p{L}\p{M}\p{N}]+)*/gu).length;
assert.ok(words>=2000&&words<=4000,'Profondeur : '+words);
assert.equal(l.sources.length,7);
const refs=[...active.map(([,text])=>text).join(' ').matchAll(/\[(\d+(?:,\d+)*)\]/g)].flatMap(m=>m[1].split(',').map(Number));
assert.deepEqual([...new Set(refs)].sort(),[1,2,3,4,5,6,7]);
assert.equal(result.baseline.quiz.length,5);
assert.deepEqual(result.anchors,[9,13,10,10]);
assert.ok(l.sources[3][3].endsWith('/38060.pdf'));
assert.ok(l.glossary.length>=8);
assert.deepEqual(result.lab,[120,30,10]);
assert.ok(Math.abs(5.296610*0.944-5)<0.000001);
assert.ok(Math.abs(5.296610/(12.1*2*Math.PI/60)-4.18)<0.01);
assert.ok(Math.abs(1173.7/12.1-97)<1e-10);
assert.ok(result.sameLesson);
assert.ok(result.key.includes('puissance'));
assert.equal([...result.rendered.plan.matchAll(/#lesson-section-/g)].length,10);
for(let i=0;i<18;i++) assert.ok(result.rendered.body.includes('id="lesson-section-'+i+'"'),'Ancre '+i);
assert.match(result.rendered.body,/physics-reference-notes/);
assert.match(active[2][1],/147 W.*8 s de montée.*221 W/);
const figures=vm.runInContext('powerFigure',context);
context.document.createElement=()=>({content:{textContent:""},set innerHTML(value){this.content.textContent=value;}});
const offline=vm.runInContext("offlineCourseDocument({...glossaryCourses().find(c=>c.key==='physique'),lessons:[locateLesson('physique','puissance').lesson]})",context);
for(const body of [result.rendered.body,offline]){
 assert.equal((body.match(/data-power-figure=/g)||[]).length,7);
 for(const id of ['levage','traction','aire','rendement','rotation','eolienne','synthese'])assert.ok(body.includes('data-power-figure="'+id+'"'));
}
const {steps,more,examples,essential}=vm.runInContext('({steps:powerSteps,more:powerDeeper,examples:powerExample,essential:powerEssential})',context);
assert.equal(essential.reduce((total,i)=>total+steps[i][1],0),36);
for(const body of [result.rendered.body,offline]){
 assert.equal((body.match(/data-power-step=/g)||[]).length,10);
 assert.equal((body.match(/class="power-extra"/g)||[]).length,13);
 assert.equal((body.match(/class="power-rule"/g)||[]).length,10);
 assert.equal((body.match(/class="power-trap"/g)||[]).length,10);
}
if(process.argv.includes('--preview')){
 fs.mkdirSync('docs/puissance',{recursive:true});
 const md=['# Travail et puissance — cours pilote','', 'Physique · Academia Universalis · version de travail (non publiée)','', 'Ouvre les séquences à ton rythme. En parcours Essentiel, suis les étapes 1, 2, 3, 4, 6 et 10 (environ 36 min). Le parcours Universitaire comprend les dix séquences et les démonstrations. En Recherche, mène aussi l’enquête de la séquence 8.','', '## Objectifs','',l.goal,'','## Cours',''];
 active.forEach(([h,t],i)=>{
  const [title,minutes,formula,meaning,take,trap]=steps[i];
  md.push('<details'+(i===0?' open':'')+'><summary><strong>'+(i+1)+'. '+title+'</strong> · '+minutes+' min'+(essential.includes(i)?'':' · complément')+'</summary>','','### '+h,'');
  t.split('\n\n').forEach((paragraph,j)=>{
   const key=i+'-'+j,calc=examples[key],fold=more[key]||(calc?'Lire le raisonnement complet':'');
   if(calc)md.push('1. **'+calc[0]+'** — '+calc[1],'2. **'+calc[2]+'** — '+calc[3],'');
   if(fold)md.push('<details><summary>'+fold+'</summary>','');
   md.push(paragraph.replace(/([.!?] [^.!?]+[.!?]) (?=[A-ZÀÉÈÎÇ])/gu,'$1\n\n'),'');
   if(fold)md.push('</details>','');
   if(!j)md.push('> **'+formula+'**','>','> '+meaning,'');
   const f=figures(i,j);
   if(!f)return;
   const file='puissance/'+f.name+'.svg';
   fs.writeFileSync('docs/'+file,f.svg.replace('width="100%"','width="360" height="238"')+'\n');
   md.push('!['+f.title+']('+file+')','','*'+f.caption+'*','');
  });
  if(i===7)md.push('**Recherche** — Retrouve dans le tableau 5-1 deux données de conception. Quel relevé faudrait-il ajouter pour estimer la production d’un mois ? Explique comment tu traiterais les périodes d’arrêt.','');
  md.push('**À retenir** — '+take,'','**Erreur fréquente** — '+trap,'','</details>','');
 });
 md.push('## Laboratoire', '', 'Faire varier la durée de transfert de 600 J entre 5 et 60 s. Prévoir la puissance avant de comparer au modèle. Le graphique dans l’application représente P = 600/t.','');
 if(l.activity)md.push('## Exercice existant','',typeof l.activity==='string'?l.activity:JSON.stringify(l.activity),'');
 if(l.correction)md.push('<details><summary>Corrigé</summary>','',typeof l.correction==='string'?l.correction:JSON.stringify(l.correction),'','</details>','');
 md.push('## Quiz (5 questions)','');
 result.baseline.quiz.forEach(([q,options,answer,exp],i)=>{if(!Array.isArray(options))return;md.push('### '+(i+1)+'. '+q,'',...options.map((o,j)=>'- '+String.fromCharCode(65+j)+'. '+o),'','<details><summary>Correction</summary>','',String.fromCharCode(65+answer)+'. '+(exp||options[answer]),'','</details>','');});
 md.push('## Glossaire','',...l.glossary.map(([name,def])=>'- **'+name+'** : '+def),'','## Sources','');
 l.sources.forEach(([author,title,date,url,description],i)=>md.push((i+1)+'. '+author+' — ['+title+']('+url+'), '+date+'. '+(description||''),''));
 fs.writeFileSync('docs/pilote-puissance-v1.md',md.join('\n').trimEnd()+'\n');
}
console.log('Pilote puissance : '+words+' mots, 10 sections, 5 QCM, 7 références, anciennes données et laboratoire vérifiés.');
