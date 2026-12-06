/* Recensement des questions corrigées visibles dans les quiz des leçons. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const sandbox=vm.createContext({
 localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}
});
const html=read('index.html');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
 if(file!=='pwa.js')vm.runInContext(read(file),sandbox,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],sandbox);
const rows=JSON.parse(vm.runInContext(`
 JSON.stringify(glossaryCourses().flatMap(course=>course.lessons.map(lesson=>{
  const id=lesson.id;
  const applied=isEngineeringVectorLesson(course.key,id);
  const vectors=course.key==='math'&&id===mathMouvementLessonId;
  let items;
  if(applied||vectors)items=engineeringVectorQuizItems();
  else if(course.key==='math'){
   const quiz=id==='fondements-1'?mathModelQuiz:mathFoundationGuides[id]?.quiz;
   items=[...(quiz||[]),...(mathFoundationQuizComplements[id]||[])].map(item=>item.slice(2));
  }else{
   items=[lesson.quiz,lesson.practiceQuiz,...(lesson.quizComplement||[])];
   if(course.key==='histoire'&&id==='evolution-humaine')items.push(...evolutionQuizItems);
  }
  const questions=new Set();
  for(const item of items.filter(Boolean)){
   const [prompt,options,answer,explanation]=item;
   if(typeof prompt==='string'&&prompt.trim()&&Array.isArray(options)&&options.length>=2&&
    options.every(o=>typeof o==='string'&&o.trim())&&Number.isInteger(answer)&&
    answer>=0&&answer<options.length&&typeof explanation==='string'&&explanation.trim()){
     questions.add(prompt.normalize('NFC').trim().replace(/\\s+/gu,' ').toLocaleLowerCase('fr'));
   }
  }
  return {year:course.year||1,key:course.key+':'+id,title:vectors?mathMouvementDossier.title:lesson.title,count:questions.size};
 })))
`,sandbox));
assert.equal(new Set(rows.map(row=>row.key)).size,rows.length,'Identifiants de leçon dupliqués');
if(process.argv.includes('--tsv')){
 console.log('année\tclé\ttitre\tquestions\tmanque');
 for(const {year,key,title,count} of rows)console.log([year,key,title.replace(/[\t\r\n]/g,' '),count,Math.max(0,5-count)].join('\t'));
}else{
 const groups=new Map();
 for(const {year,key,count} of rows){
  const label=year+' · '+key.split(':')[0];
  const bucket=groups.get(label)||{total:0,ready:0,missing:0};
  bucket.total++;
  bucket.ready+=Number(count>=5);
  bucket.missing+=Math.max(0,5-count);
  groups.set(label,bucket);
 }
 for(const [label,{total,ready,missing}] of groups)console.log(`${label}: ${ready}/${total}, manque ${missing}`);
 console.log(`Total : ${rows.filter(row=>row.count>=5).length}/${rows.length} cours, ${rows.reduce((n,row)=>n+Math.max(0,5-row.count),0)} questions manquantes.`);
}
