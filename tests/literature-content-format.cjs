const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'academia-lecture-'));
const json='content/litterature-a1/langage-poetique.json';
const script='scripts/compile-literature-pilot.cjs';
try{
 for(const file of [json,script,'litterature-cycle3.js']){
  fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});
  fs.copyFileSync(file,path.join(root,file));
 }
 const read=()=>JSON.parse(fs.readFileSync(json,'utf8'));
 const run=()=>spawnSync(process.execPath,[script,'--check'],{cwd:root,encoding:'utf8'});
 assert.equal(run().status,0);
 for(const [mutate,message] of [
  [d=>{d.corpus.quotation.author='Anonyme';},/citation, auteur/],
  [d=>{d.corpus.quotation.lines=[];},/citation, auteur/],
  [d=>{d.sources[1]='inconnue';},/références connues/],
  [d=>{d.quiz.correctIndex=d.quiz.choices.length;},/quiz/],
  [d=>{d.exercise.prompt+=' Variation.';},/content:generate/]
 ]){
  const edited=read();mutate(edited);
  fs.writeFileSync(path.join(root,json),JSON.stringify(edited));
  const result=run();
  assert.equal(result.status,1);
  assert.match(result.stderr,message);
 }
 const content=read(),js=fs.readFileSync('litterature-cycle3.js','utf8');
 const output=vm.runInNewContext(js.split('installLiteratureCycle(literatureCycleThree')[0]+';literatureCycleThree[0]');
 assert.equal(output.id,content.id);
 assert.ok(output.docs.includes(content.corpus.quotation.lines.join(' / ')));
 assert.ok(output.docs.includes(content.corpus.quotation.locator));
 assert.equal(output.seminarKey,content.seminar.guidance);
 console.log('Corpus, attribution, appareil de références et correction vérifiés par le compilateur.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
