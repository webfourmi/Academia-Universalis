const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const run=code=>vm.runInContext(code,context);
const l=run("physique.find(l=>l.id==='moments')");
const start=l.physicsExplained.start;
assert.equal(start,7);
assert.equal(l.sections.length,15);
assert.equal(l.sources.length,4);
assert.equal(l.quizComplement.length,4);
assert.match(l.quizComplement[0][0],/vers le bas/);
assert.equal(run("physicsQuizSection(physique.find(l=>l.id==='moments'))"),9);
const rendered=run("renderPhysicsExplained(physique.find(l=>l.id==='moments'),x=>x)");
assert.equal((rendered.body.match(/data-power-figure=/g)||[]).length,7);
assert.equal((rendered.body.match(/data-power-step=/g)||[]).length,8);
for(let i=0;i<15;i++)assert.ok(rendered.body.includes('id="lesson-section-'+i+'"'));
for(const [P,L,x,a,b] of [[12,.2,.05,9,3],[12,.2,.18,1.2,10.8],[10,.5,.3,4,6],[12,.2,.075,7.5,4.5]]){
 assert.ok(Math.abs(P-a-b)<1e-8&&Math.abs(P*x-b*L)<1e-8);
 assert.ok(Math.abs(P*(L-x)-a*L)<1e-8);
}
if(process.argv.includes('--preview')){
 const md=['# Forces et moments sur un châssis','','Physique · Mécatronique · Première année','','**Essentiel** · 1 à 5 et 7, environ 34 minutes. **Universitaire** · les huit séquences. **Recherche** · ajouter les questions expérimentales.','','Les valeurs sont des exemples calculés. Dans les dessins, les distances horizontales sont proportionnelles aux positions indiquées.',''];
 fs.mkdirSync('docs/moments',{recursive:true});
 l.sections.slice(start).forEach(([h,t],i)=>{
  const [,minutes,formula,note,take,trap]=run('momentSteps')[i];
  md.push('<details'+(i?'':' open')+'><summary><strong>'+(i+1)+'. '+h+'</strong> · '+minutes+' min</summary>','');
  t.split('\n\n').forEach((p,j)=>{
   const fold=run('momentDeep')[i+'-'+j];
   if(fold)md.push('<details><summary>'+fold+'</summary>','');
   md.push(p,'');
   if(fold)md.push('</details>','');
   if(!j)md.push('> **'+formula+'**','>','> '+note,'');
   const f=run('momentFigure')(i,j);
   if(f){
    const path='moments/'+f.name+'.svg';
    fs.writeFileSync('docs/'+path,f.svg.replace('width="100%"','width="360" height="204"')+'\n');
    md.push('!['+f.title+']('+path+')','','*'+f.caption+'*','');
   }
  });
  md.push('**À retenir** — '+take,'','**Erreur fréquente** — '+trap,'','**Recherche** — '+(run('momentPrompts')[i]||'Comment distinguer un défaut de zéro et un déséquilibre de charge en permutant les instruments ?'),'','</details>','');
 });
 md.push('## Exercice', '',l.activity,'','<details><summary>Correction</summary>','',l.correction,'','</details>','','## Quiz','');
 for(const [q,options,a,r] of [l.quiz,...l.quizComplement])md.push('**'+q+'**','',...options.map(o=>'- '+o),'','<details><summary>Réponse</summary>','',options[a]+' — '+r,'','</details>','');
 md.push('## Recherche','',l.research,'','## Séminaire', '',l.seminar,'',...l.assessmentGuide.rubric.map(t=>'- '+t),'','<details><summary>Résultat attendu</summary>','',l.assessmentGuide.answer,'','</details>','','## Glossaire','',...l.glossary.map(([t,d])=>'- **'+t+'** — '+d),'','## Références','',...l.sources.map(([a,t,y,u],i)=>(i+1)+'. '+a+' · ['+t+']('+u+'), '+y+'.'));
 fs.writeFileSync('docs/forces-et-moments.md',md.join('\n')+'\n');
}
console.log('Moments : bilans, renvois, schémas, archive et quiz vérifiés.');
