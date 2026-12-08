const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const vm=require('node:vm');
const os=require('node:os');
const path=require('node:path');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const ev=s=>vm.runInContext(s,context);
const course=ev("campusCatalog().find(c=>c.key==='informatique')");
const core=ev('infoPythonIds'), embedded=ev('infoEmbeddedIds');
assert.equal(core.length,9);
assert.equal(embedded.length,3);
const blocks=ev('infoAnnualBlocks');
assert.deepEqual(Array.from(blocks,b=>b[2].length),[9,3,3,9]);
const annualIds=Array.from(blocks).flatMap(b=>Array.from(b[2]));
assert.equal(new Set(annualIds).size,24);
assert.deepEqual([...course.lessons.map(l=>l.id)].sort(),annualIds.slice().sort());
assert.ok([...core,...embedded].every(id=>annualIds.includes(id)));
assert.ok(annualIds.every(id=>ev("curriculumLesson('informatique:"+id+"')")));
assert.ok(course.lessons.every(l=>l.overview&&l.learningSummary&&l.plan.length===l.sections.length&&l.revisionQuestions.length));
assert.equal(ev("courseCampusActivities(campusCatalog().find(c=>c.key==='informatique'),'Laboratoire').length"),10);
const added=ev('infoLessons');
for(const lesson of added){
  assert.equal(lesson.plan.length,4,lesson.id);
  assert.ok(lesson.practice?.[0]?.[2].length>70,lesson.id);
  assert.ok(lesson.revisionQuestions.length>0,lesson.id);
  assert.ok(lesson.sources.every(r=>r[6]==='03/12/2026'),lesson.id);
}
const definitions=ev('infoAnnualDefinitions');
assert.equal(definitions.length,12);
assert.equal(ev('Object.keys(infoAnnualRecall).length'),12);
for(const def of definitions){
 const lesson=course.lessons.find(l=>l.id===def.id);
 const [prompt,answer]=ev('infoAnnualRecall')[def.id];
 assert.notEqual(prompt,def.td[0],def.id);
 assert.notEqual(answer,def.td[1],def.id);
 assert.equal(lesson.revisionQuestions[0].prompt,prompt,def.id);
 assert.equal(lesson.practice[0][1],def.td[0],def.id);
 assert.ok(ev(`a1InquiryFor('informatique','${def.id}')`));
}
const sql=course.lessons.find(l=>l.id==='sql-integrite');
assert.match(sql.correction,/B a zéro mesure non nulle, moyenne NULL/);
assert.match(sql.code,/\("B", 0, None, 1\)/);
assert.match(course.lessons.find(l=>l.id==='c-memoire').sections[3][1],/ne prouve ni la durée de vie ni la taille/);
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'academia-info-a1-'));
const nativeLanguages={
 'c-types-echantillons':'c','c-memoire':'c','temps-sans-blocage':'c',
 'cpp-boucle-embarquee':'cpp',embarque:'cpp'
};
const expectedOutput={
 'graphes-bfs':['A → B → D (2 arcs)','E : Inaccessible','A (0 arc)'],
 'sql-integrite':['A : effectif 1, moyenne 0 mm','B : effectif 0, moyenne NULL'],
 'projet-reproductible':['[200, 300] cm : moyenne 2.5 m','[100, 100, 400] cm : moyenne 2 m','[0] cm : moyenne 0 m','[] cm : moyenne absente']
};
const serialDouble=String.raw`#include <cassert>
#include <string>

struct PortSerie {
    int baud = 0;
    int count = 0;
    void begin(int rate) { baud = rate; }
    void println(const char *text) { assert(std::string(text) == "ARRET"); ++count; }
} Serial;
int pauses = 0;
void delay(int duration) { assert(duration == 200); ++pauses; }
`;
const serialCheck=String.raw`
int main() {
    setup();
    loop();
    loop();
    assert(Serial.baud == 9600 && Serial.count == 2 && pauses == 2);
}
`;
try{
 for(const def of definitions)assert.ok(def.source.length&&def.td[1].length>70,def.id);
 for(const lesson of course.lessons){
  const {id,code}=lesson;
  assert.ok(code,id);
  assert.equal(Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+lesson.quizComplement.length,5,id);
  const language=nativeLanguages[id];
  if(language){
   const src=path.join(scratch,id+'.'+language),bin=path.join(scratch,id);
   const compilation=language==='c'?['gcc','-std=c11']:['g++','-std=c++11'];
   fs.writeFileSync(src,id==='embarque'?serialDouble+code+serialCheck:code);
   execFileSync(compilation[0],[compilation[1],'-Wall','-Wextra','-Werror','-pedantic',src,'-o',bin]);
   execFileSync(bin);
  }else{
   const output=execFileSync('python3',['-c',code],{encoding:'utf8',stdio:'pipe'});
   if(expectedOutput[id])assert.deepEqual(output.trim().split('\n'),expectedOutput[id],id);
   if(id==='graphes-bfs'){
    execFileSync('python3',['-c',code+'\ng["A"].reverse()\nassert chemin(g, "A", "D") == ["A", "C", "D"]'],{stdio:'pipe'});
   }
  }
 }
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
assert.equal(ev("engineeringLabs['info-binary'].calculate({cible:4}).metrics[0][1]"),1);
const bfs=ev("engineeringLabs['info-bfs']");
assert.equal(bfs.parameters[0][2][3][1],'E');
assert.equal(bfs.calculate({objectif:2}).metrics[1][1],'A → B → D');
assert.equal(bfs.calculate({objectif:2}).metrics[2][1],2);
assert.equal(bfs.calculate({objectif:3}).metrics[1][1],'Inaccessible');
assert.equal(bfs.calculate({objectif:3}).metrics[2][1],'Non définie');
assert.equal(bfs.calculate({objectif:0}).metrics[2][1],0);
assert.equal(ev("engineeringLabs['info-boutisme'].calculate({a:1,b:2}).metrics[1][1]"),513);
assert.equal(ev("engineeringLabs['info-automate'].calculate({scenario:2}).metrics[2][1]"),0);
assert.equal(ev("engineeringLabs['info-trame'].calculate({cas:2}).metrics[0][1]"),'Rejet : plage');
for(const id of ['informatique-python-examen','informatique-annuel-examen']){
 const project=ev("writtenProjects.find(p=>p.id==='"+id+"')");
 assert.equal(project.rubric.reduce((sum,row)=>sum+Number(row.match(/(\d+) points$/)[1]),0),20);
}
assert.match(ev("noteTitle('synthese:informatique-annuel-examen-note-revisee')"),/Épreuve annuelle.*révisée/);
assert.match(fs.readFileSync('sw.js','utf8'),/informatique-suite-a1\.js/);
const moduleLesson=added.find(l=>l.id==='modules-purs');
const out=execFileSync('python3',['-c','namespace={"__name__":"analyse"}\nexec('+JSON.stringify(moduleLesson.code)+',namespace)\nassert abs(namespace["moyenne_m"]([.2,.4])-.3)<1e-10']);
assert.equal(out.toString(),'');
const csv=added.find(l=>l.id==='fichiers-csv');
execFileSync('python3',['-c',csv.code+
 '\nassert traiter_csv(StringIO("capteur,distance_mm\\nA,4000\\nA,0\\nB,\\nC,nan\\nC,4001\\n")) == ([("A",4.0),("A",0.0)],[(3,"absent"),(4,"hors domaine"),(5,"hors domaine")])'+
 '\nassert traiter_csv(StringIO("capteur,distance_mm\\nA,3,4\\nA,abc\\n")) == ([],[(1,"structure"),(2,"illisible")])'+
 '\ntry:\n    traiter_csv(StringIO("capteur,distance_m\\nA,4\\n"))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("unité acceptée à tort")\n']);
const tests=added.find(l=>l.id==='tests-contrat');
assert.throws(()=>execFileSync('python3',['-c',tests.code.replace('mm <= 4000','mm < 4000')],{stdio:'pipe'}),/test_borne_haute_incluse/);
assert.equal(ev("engineeringLabs['info-comparaisons'].calculate({n:100,q:10}).metrics[0][1]"),1000);
assert.equal(ev("engineeringLabs['info-journal-valide'].calculate({lot:2}).metrics[0][1]"),0);
assert.equal(ev("engineeringLabs['info-couverture'].calculate({defaut:1,jeu:1}).metrics[1][1]"),0);
assert.equal(ev("engineeringLabs['info-couverture'].calculate({defaut:1,jeu:2}).metrics[1][1]"),1);
const exam=ev("writtenProjects.find(p=>p.id==='informatique-python-examen')");
assert.equal(exam.rubric.reduce((sum,row)=>sum+Number(row.match(/(\d+) points$/)[1]),0),20);
assert.match(fs.readFileSync('sw.js','utf8'),/informatique-annee1\.js/);
console.log('Informatique A1 : 24 programmes affichés exécutés avec Python, SQLite, C et C++, dont la sortie série Arduino simulée. Catalogue, cinq questions par leçon, CSV et barèmes vérifiés.');
const review=ev(`campusCatalog().find(c=>c.key==='informatique').lessons.map(l=>[l.id,a1InquiryFor('informatique',l.id)])`);
assert.equal(Object.keys(ev('informatiqueA1WorkedCases')).length,24);
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(review.map(([,row])=>row.slice(0,8)))).digest('hex'),
 '234c9ca3684c2fe5bcb1908042fda345c082ff6b5a8c697080b385ecd0cd1853');
for(const [id,row] of review) assert.ok(row.length===9&&row[8].length>=70,id);
assert.match(ev("writtenProjects.find(p=>p.id==='informatique-annuel-examen').correction"),/compter mesure.id plutôt que COUNT\(\*\)/);
execFileSync('python3',['-c',String.raw`
from io import StringIO
from csv import reader
from sqlite3 import connect, IntegrityError
from bisect import bisect_left
from collections import deque
from math import isfinite
x=[0,None,6]
kept=[v for v in x if v is not None]
assert sum(kept)/len(kept)==3 and sum(filter(None,x))==6
assert [0<=x<=100 for x in [-1,0,100,101]]==[False,True,True,False]
assert not isfinite(float("nan"))
assert list(reader(StringIO('18,"salle, est",0.00\n')))==[['18','salle, est','0.00']]
assert [bisect_left([2,5,5,9],v) for v in [5,10]]==[1,4]
assert [bisect_left([0,258,258,4000],v) for v in [258,300]]==[1,3]
assert sorted([('Lina',2),('Sam',1),('Jo',2)],key=lambda p:p[1])==[('Sam',1),('Lina',2),('Jo',2)]
q=deque('ABC'); stack=list('ABC')
assert [q.popleft(),q.popleft()]==['A','B'] and [stack.pop(),stack.pop()]==['C','B']
assert [int.from_bytes(bytes([2,16]),order) for order in ['big','little']]==[528,4098]
assert (0x14-0xfffffff0)%2**32==36
assert sum([255]*8)==2040 and (2040).bit_length()==11
assert abs(180/100*2-3.6)<1e-12
cx=connect(':memory:')
cx.executescript("""
PRAGMA foreign_keys=ON;
CREATE TABLE capteur(id TEXT PRIMARY KEY NOT NULL);
CREATE TABLE mesure(id INTEGER PRIMARY KEY, capteur_id TEXT NOT NULL REFERENCES capteur(id), mm INTEGER NOT NULL CHECK(mm BETWEEN 0 AND 4000));
INSERT INTO capteur VALUES ('A'),('B');
INSERT INTO mesure VALUES (1,'A',0);
""")
assert cx.execute('SELECT COUNT(*),AVG(mm) FROM mesure WHERE capteur_id=?',('A',)).fetchone()==(1,0.0)
assert cx.execute('SELECT COUNT(*),AVG(mm) FROM mesure WHERE capteur_id=?',('B',)).fetchone()==(0,None)
assert cx.execute('SELECT c.id,COUNT(m.id),AVG(m.mm),COUNT(*) FROM capteur c LEFT JOIN mesure m ON c.id=m.capteur_id GROUP BY c.id ORDER BY c.id').fetchall()==[('A',1,0.0,1),('B',0,None,1)]
try:
    with cx:
        cx.execute("INSERT INTO mesure VALUES (2,'A',3)")
        cx.execute("INSERT INTO mesure VALUES (3,'99',3)")
except IntegrityError:
    pass
else:
    raise AssertionError('foreign key not enforced')
assert cx.execute('SELECT COUNT(*) FROM mesure').fetchone()==(1,)
`],{stdio:'pipe'});
console.log('Informatique A1 : 24 énoncés autonomes, données historiques intactes, Python et SQL exécutés sur cas limites.');
for(const [id,[,example]] of Object.entries(ev('informatiqueA1WorkedCases'))){
 assert.doesNotMatch(example,/\[\d+(?:, *\d+)*\]/,id+' : ne pas confondre données numériques et renvois');
}
assert.ok(course.lessons.filter(l=>l.glossary?.length&&l.assessmentGuide)
 .every(l=>ev('editorialStatus')(l)==='Structure complète'));
