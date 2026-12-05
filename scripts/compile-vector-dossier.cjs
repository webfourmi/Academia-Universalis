const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const file=path.join(root,'lecons/math/vecteurs-trigonometrie-vitesse.lesson.json');
const output=path.join(root,'math-mouvement-data.js');
const lesson=JSON.parse(fs.readFileSync(file,'utf8'));
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
const strings=items=>Array.isArray(items)&&items.length>0&&items.every(nonempty);
function unique(items){
 assert.ok(items.length&&items.every(x=>/^[a-z0-9-]+$/.test(x.id)));
 assert.equal(new Set(items.map(x=>x.id)).size,items.length);
}
assert.equal(lesson.schemaVersion,1);
assert.equal(lesson.id,'math:vecteurs-trigonometrie-vitesse');
assert.ok(lesson.year===1&&lesson.status==='redigee'&&strings(lesson.objectives)&&nonempty(lesson.prerequisites.notes));
for(const items of [lesson.sections,lesson.visuals,lesson.activities,lesson.quiz,lesson.review,lesson.sources])unique(items);
assert.ok(lesson.sections.every(x=>nonempty(x.title)&&nonempty(x.body)));
assert.ok(lesson.visuals.every(x=>x.type==='table'&&strings(x.columns)&&x.rows.every(r=>strings(r)&&r.length===x.columns.length)));
assert.ok(lesson.activities.every(x=>nonempty(x.prompt)&&nonempty(x.correction)));
assert.ok(lesson.quiz.every(x=>nonempty(x.prompt)&&nonempty(x.explanation)&&strings(x.options)&&
 Number.isInteger(x.answer)&&x.answer>=0&&x.answer<x.options.length));
assert.ok(lesson.review.every(x=>x.kind==='recall'&&nonempty(x.prompt)&&nonempty(x.answer)));
assert.equal(lesson.seminar.rubric.reduce((sum,row)=>sum+row.points,0),lesson.seminar.totalPoints);
assert.ok(lesson.sources.every(x=>new URL(x.url).protocol==='https:'));
const sources=new Set(lesson.sources.map(x=>x.id));
for(const section of lesson.sections){
 for(const group of section.body.matchAll(/\[(@[a-z0-9-]+(?:\s*[,;]\s*@[a-z0-9-]+)*)\]/g))
  for(const ref of group[1].split(/\s*[,;]\s*/))assert.ok(sources.has(ref.slice(1)),'Source inconnue : '+ref);
}

const exclude=new Set(['$schema','schemaVersion','id','aliases','revision','status','history','reviews']);
const canonical=v=>Array.isArray(v)?'['+v.map(canonical).join(',')+']':v&&typeof v==='object'?
 '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':JSON.stringify(v);
const hash=createHash('sha256').update(canonical(Object.fromEntries(Object.entries(lesson).filter(([k])=>!exclude.has(k))))).digest('hex');
const history=lesson.history.at(-1);
assert.equal(lesson.revision,history.revision);
if(process.argv[2]==='--record-hash'){
 assert.ok(!history.hash,'Une empreinte déjà enregistrée ne se remplace pas.');
 history.hash=hash;
 fs.writeFileSync(file,JSON.stringify(lesson,null,2)+'\n');
}
assert.equal(history.hash,hash,'Enregistrer une nouvelle révision avant de changer le contenu.');
const {$schema,history:omitted,...data}=lesson;
const generated='/* Généré par scripts/compile-vector-dossier.cjs. Modifier la source JSON. */\nconst mathMouvementDossier = '+JSON.stringify(data,null,2)+';\n';
if(process.argv[2]==='--check')assert.equal(fs.readFileSync(output,'utf8')===generated,true,'Relancer npm run content:generate');
else fs.writeFileSync(output,generated);
console.log('Dossier Vecteurs et mouvement : contenu, références et empreinte vérifiés.');
