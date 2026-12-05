const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'academia-lecture-'));
const json='content/litterature-a1/langage-poetique.json';
const script='scripts/compile-literature-pilot.cjs';
try{
 const folder='content/litterature-a1';
 const files=fs.readdirSync(folder).filter(name=>name.endsWith('.json')).map(name=>path.join(folder,name));
 for(const file of [...files,script,'litterature-cycle3.js']){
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
 const paraphraseFile=path.join(root,folder,'sappho-sor-juana.json');
 const paraphrases=fs.readFileSync(paraphraseFile,'utf8');
 for(const [mutate,message] of [
  [d=>{d.corpus.paraphrases.reverse();},/paraphrases attribuées/],
  [d=>{d.corpus.paraphrases[0].source='inconnue';},/paraphrases attribuées/],
  [d=>{d.corpus.paraphrases[0].quotation=true;},/paraphrases attribuées/],
  [d=>{d.corpus.note='';},/paraphrases attribuées/]
 ]){
  const edited=JSON.parse(paraphrases);mutate(edited);
  fs.writeFileSync(paraphraseFile,JSON.stringify(edited));
  const result=run();
  assert.equal(result.status,1);
  assert.match(result.stderr,message);
 }
 fs.rmSync(paraphraseFile);
 assert.match(run().stderr,/périmètre du cycle III/);

 const content=read(),js=fs.readFileSync('litterature-cycle3.js','utf8');
 const actual=vm.runInNewContext(js+'; JSON.stringify([literatureCycleThreeSources,literatureCycleThree])',
   {installLiteratureCycle(){}});
 // Empreinte du code effectivement chargé en V0.64.6 (six leçons + références).
 assert.equal(createHash('sha256').update(actual).digest('hex'),
   'fc87856a44ab1fb5a5c7fd8a442dbb49a34e7bd4a60929a6de7f3cc53c7102f8',
   'Le contenu chargé reste identique à la V0.64.6 pour cette migration.');
 const output=vm.runInNewContext(js.split('installLiteratureCycle(literatureCycleThree')[0]+';literatureCycleThree[0]');
 assert.equal(output.id,content.id);
 assert.ok(output.docs.includes(content.corpus.quotation.lines.join(' / ')));
 assert.ok(output.docs.includes(content.corpus.quotation.locator));
 assert.equal(output.seminarKey,content.seminar.guidance);
 console.log('Corpus, attribution, appareil de références et correction vérifiés par le compilateur.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
