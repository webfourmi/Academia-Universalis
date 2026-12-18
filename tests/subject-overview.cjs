const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({});
for(const [file,start,end] of [
 ['civilisations.js','function lessonProgressKey(', 'function evolutionFossils('],
 ['curriculum.js','function studyItemComplete(', 'function openStudyItem('],
 ['student-profile.js','function subjectProgressItems(',null]
]){
 const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf(start),end?s.indexOf(end):undefined),context);
}
vm.runInContext(`const S={history:{ancien:true,'marine:a':true},lessonPaths:{'marine:b':{level:0}},done:{'math-t':true}};const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');`,context);
const result=vm.runInContext(`(()=>{
 const items=subjectProgressItems([{key:'histoire',lessons:[{id:'ancien'}]},{key:'marine',lessons:[{id:'a'},{id:'b'},{id:'c'}]},{key:'marine',lessons:[{id:'a'}]},undefined]);
 return [items.map(i=>i.key).join(','),subjectProgressMarkup(items,'Matière'),subjectProgressMarkup([{key:'math-t',legacyMath:true}],'Mathématiques'),subjectProgressMarkup([],'Futur')];
})()`,context);
assert.equal(result[0],'ancien,marine:a,marine:b,marine:c');
assert.match(result[1],/3 \/ 4 leçons validées/);assert.match(result[1],/value="3" max="4"/);
assert.match(result[2],/1 \/ 1 leçons validées/);assert.match(result[3],/Cours à venir/);assert.doesNotMatch(result[3],/<progress/);
console.log('Cartes matières : identité historique, dédoublonnage, validation existante, mathématiques et cours à venir.');
