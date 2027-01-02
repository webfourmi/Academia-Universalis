'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const patch='a1-edition-litterature-phase5.js';
function assemble(withPatch){
 const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
 for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file==='pwa.js'||(!withPatch&&(file===patch||file==='a1-edition-litterature-figures.js')))continue;
  vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
 }
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
 return JSON.parse(vm.runInContext(`(()=>{
  const course=allStudyCourses().find(c=>c.key==='litterature');
  return JSON.stringify({lessons:course.lessons,copy:offlineCourseDocument(course),reading:course.lessons.map(l=>renderLessonPlan(l,e,'litterature').body)});
 })()`,env));
}


const {lessons,copy}=assemble(true);
const a=lessons.filter((l,i)=>i<6||l.literatureCycle);
assert.equal(a.length,36);
let refs=0;
for(const l of a)for(const s of l.sources){
 assert.ok(s.length>=8,l.id);
 assert.ok(s[3].startsWith('https://'),l.id);
 assert.ok(s[4].includes('Nature :')||l.id==='leguin-wright'&&s[6]==='01/01/2027',l.id);
 refs++;
}
assert.equal(refs,90);
assert.equal(a.find(l=>l.id==='leguin-wright').sources.length,4);
assert.ok(copy.includes('https://www.bookbrowse.com/excerpts/index.cfm/book_number/2251/page_number/1/carpentaria'));
const tiers=new Function(fs.readFileSync('campus.js','utf8')+';return documentTiers')();
for(const l of a)for(const s of l.sources)assert.ok(tiers.has(s[3]),s[3]);
assert.ok(fs.readFileSync('sw.js','utf8').includes('a1-edition-litterature-sources-audit.js'));
console.log('36 cours, 90 références avec provenance et classement, liens et copie autonome contrôlés.');
