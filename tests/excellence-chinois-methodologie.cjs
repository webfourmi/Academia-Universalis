const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
 if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=vm.runInContext(`(()=>{
 const l=(c,id)=>locateLesson(c,id).lesson;
 const exam=id=>writtenProjects.find(p=>p.id===id);
 return {aspect:l('chinois','a1-aspect-le'),listen:l('chinois','a1-ecoute-reparation'),
 chineseExam:exam('chinois-annee1-examen-v0640'),oldClip:a1MandarinClips['a1-temps'],
 verif:l('methode','verification'),data:l('methode','a1-donnees-reproductibles'),
 methodExam:exam('methode-annee1-examen-v0640'),oldChinese:exam('chinois-annee1-examen'),oldMethod:exam('methode-annee1-examen')};
})()`,context);
assert.equal(result.aspect.assessmentGuide.quiz,1);
assert.match(result.aspect.sections[1][1],/没买书/);
assert.match(result.aspect.quiz[0],/没看书/);
assert.match(result.aspect.quiz[1][result.aspect.quiz[2]],/n’a pas lu hier/);
assert.match(result.listen.quiz[1][result.listen.quiz[2]],/Confirmer le jour.*répéter le lieu/);
assert.match(result.oldChinese.question,/Jours, heures et rendez-vous/);
assert.match(result.oldChinese.correction,/22 h 30/);
assert.match(result.oldMethod.question,/NA \(chronomètre illisible\)/);
assert.match(result.oldMethod.correction,/9,33 s/);
const audio=result.chineseExam.question.match(/<audio[^>]+src="data:audio\/mpeg;base64,([A-Za-z0-9+/=]+)"/)?.[1];
assert.ok(audio&&Buffer.from(audio,'base64').length>15000);
assert.notEqual(audio,result.oldClip);
assert.doesNotMatch(result.chineseExam.question,/今天下午四点半|16 h 30|Jours, heures et rendez-vous|A1-EXAM-LISTENING/);
assert.match(result.chineseExam.correction,/今天下午四点半.*16 h 30/);
assert.match(result.verif.sections[1][1],/C ← B ← A.*un seul relevé.*le nombre de jeunes effectivement présents/s);
assert.match(result.verif.sections[1][1],/18 puis 24.*36 puis 30/);
assert.match(result.verif.seminar,/le rappel actif double la réussite/);
assert.match(result.data.sections[1][1],/2 lectures numériques \/ 3.*ne se place pas à zéro/);
assert.match(result.methodExam.question,/A = 6, 9, 12 ; B = 4, ≥15, 7.*strictement avant 10 s/);
assert.match(result.methodExam.correction,/2\/3 réponses acceptables.*8,67 s.*9,67 s/);
const mean=x=>x.reduce((a,b)=>a+b)/x.length, target=x=>x.filter(v=>v<10).length;
assert.equal(target([6,9,12]),target([4,15,7]));
assert.ok(mean([4,15,7])<9&&mean([4,18,7])>9);
console.log('Excellence phase 7 : audio inédit, alignement, indépendance et données bornées vérifiés.');
const chinese=vm.runInContext(`({
 rows:campusCatalog().find(c=>c.key==='chinois').lessons.map(l=>[l.id,a1InquiryFor('chinois',l.id)]),
 blocks:a1SubjectBlocks('chinois').map(x=>x[2]),
 exams:writtenProjects.filter(p=>/^chinois-.*examen/.test(p.id)),
 audio:a1ChinoisSupplement.audio
})`,context);
assert.equal(chinese.rows.length,17);
assert.deepEqual(Array.from(chinese.blocks,b=>b.length),[5,5,3,4]);
assert.deepEqual(Array.from(chinese.blocks.flat()).sort(),Array.from(chinese.rows,([id])=>id).sort());
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(chinese.rows.map(([,row])=>row.slice(0,8)))).digest('hex'),
 'c9ff7956a5b1fce4b5f3b368de05afd0f7904dd507b92d054ba70f45a1202d3b');
for(const [id,row] of chinese.rows)assert.ok(row.length===9&&row[8].length>=70,id);
assert.equal(chinese.exams.length,5);
for(const {id,rubric} of chinese.exams) assert.equal(rubric.reduce((sum,s)=>sum+Number(s.match(/(\d+) points$/)[1]),0),20,id);
assert.equal(Object.keys(chinese.audio).length,6);
assert.match(chinese.audio.tons[1],/mā · mǎ · má · mà/);
assert.match(chinese.audio['a1-questions'][1],/Bú shì/);
assert.match(chinese.audio['a1-nombres'][3],/Deux tasses de thé et un verre d’eau/);
assert.match(chinese.audio['a1-temps'][3],/Demain, 10 h 30, entrée de l’école/);
assert.match(chinese.audio['a1-itineraire'][3],/Tourner à droite, puis bibliothèque à gauche/);
assert.match(chinese.audio['a1-ecoute-reparation'][3],/Demain à 11 h, à l’entrée de la bibliothèque/);
assert.doesNotMatch(chinese.rows.find(([id])=>id==='a1-ecoute-reparation')[1][8],/明天|十一点|11 h|bibliothèque/);
console.log('Chinois A1 : 17 dossiers, cinq barèmes sur 20, six activités d’écoute et aucune réponse divulguée dans l’énoncé d’écoute.');
const methods=vm.runInContext(`({
 rows:campusCatalog().find(c=>c.key==='methode').lessons.map(l=>[l.id,a1InquiryFor('methode',l.id)]),
 blocks:a1SubjectBlocks('methode').map(x=>x[2]),
 exams:writtenProjects.filter(p=>/^methode-.*examen/.test(p.id))
})`,context);
assert.equal(methods.rows.length,12);
assert.deepEqual(Array.from(methods.blocks,b=>b.length),[3,3,3,3]);
assert.deepEqual(Array.from(methods.blocks.flat()).sort(),Array.from(methods.rows,([id])=>id).sort());
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(methods.rows.map(([,row])=>row.slice(0,8)))).digest('hex'),
 '6bdef1da4bb67db835b74989732f21541505827fa1344eaecab7fef671f8232d');
for(const [id,row] of methods.rows)assert.ok(row.length===9&&row[8].length>=70,id);
assert.deepEqual(Array.from(methods.exams,p=>p.id).sort(),['methode-annee1-examen','methode-annee1-examen-v0640','methode-cycle1-examen','methode-s1-examen','methode-s2-examen'].sort());
for(const {id,rubric} of methods.exams) assert.equal(rubric.reduce((sum,s)=>sum+Number(s.match(/(\d+) points$/)[1]),0),20,id);
const examById=Object.fromEntries(methods.exams.map(p=>[p.id,p]));
assert.match(examById['methode-s2-examen'].correction,/moyenne des erreurs absolues, pas sur chaque perle/);
const stats=(xs,ref)=>{
 const deviations=xs.map(x=>x-ref),abs=deviations.map(Math.abs).sort((a,b)=>a-b);
 return [mean(deviations),mean(abs),mean(abs.slice(1,3)),abs.at(-1)];
};
assert.deepEqual(stats([29,30,31,32],30),[.5,1,1,2]);
assert.deepEqual(stats([27,30,30,33],30),[0,1.5,1.5,3]);
assert.deepEqual(stats([100,100,100,107],100),[1.75,1.75,0,7]);
assert.deepEqual(stats([98,102,98,102],100),[0,2,2,2]);
assert.equal(mean([0,4,8]),4);
assert.equal(mean([0,4,0,8]),3);
assert.equal(20/25,12/15);
assert.equal(240/120,2);
assert.equal((Math.round(100*(12/20-8/20))),20);
assert.equal(Math.round(100*((12/20)/(8/20)-1)),50);
assert.equal(Math.round((Math.max(2.7,2.8,2.9)+0.2)*10)/10,3.1);
console.log('Méthodologie A1 : 12 dossiers et cinq barèmes, moyennes, critères et seuils recalculés.');
