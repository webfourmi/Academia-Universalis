const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');

const runtime=vm.createContext({});
const files=['engineering-data.js','engineering-disciplines.js','engineering-year-one.js','engineering-year-one-applied.js'];
for(const file of files)vm.runInContext(fs.readFileSync(file,'utf8'),runtime,{filename:file});
const lessons=vm.runInContext("engineeringDisciplines.find(item=>item.key==='informatique').lessons.concat(engineeringYearOneLessons.informatique)",runtime);
const codeOf=id=>{const code=lessons.find(lesson=>lesson.id===id)?.code;assert.ok(code,id);return code;};
for(const id of ['python','tests','python-journal'])execFileSync('python3',['-c',codeOf(id)],{stdio:'pipe'});

const directory=fs.mkdtempSync(path.join(os.tmpdir(),'academia-embedded-'));
try{
  for(const [id,extension,compiler,standard] of [
    ['c-types-echantillons','c','gcc','c11'],['cpp-boucle-embarquee','cpp','g++','c++11']
  ]){
    const source=path.join(directory,id+'.'+extension);
    const binary=path.join(directory,id);
    fs.writeFileSync(source,codeOf(id));
    execFileSync(compiler,['-std='+standard,'-Wall','-Wextra','-Werror',source,'-o',binary],{stdio:'pipe'});
    execFileSync(binary,[],{stdio:'pipe'});
  }
  const ranging=path.join(directory,'au01-ranging');
  execFileSync('g++',['-std=c++11','-Wall','-Wextra','-Werror','-pedantic',
    'docs/au01/test_ranging.cpp','-o',ranging],{stdio:'pipe'});
  execFileSync(ranging,[],{stdio:'pipe'});
}finally{
  fs.rmSync(directory,{recursive:true,force:true});
}
console.log('Exemples Python exécutés et exemples C/C++ compilés et exécutés sur ordinateur.');
console.log('Diagnostic AU-01 : protocole I²C, fenêtres de mesure et transitions testés sur ordinateur.');
