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
assert.match(result.verif.sections[1][1],/C ← B ← A.*fréquentation des jeunes n’est pas mesurée/);
assert.match(result.verif.sections[1][1],/18 puis 24.*36 puis 30/);
assert.match(result.verif.seminar,/le rappel actif double la réussite/);
assert.match(result.data.sections[1][1],/2 lectures numériques \/ 3.*ne se place pas à zéro/);
assert.match(result.methodExam.question,/A = 6, 9, 12 ; B = 4, ≥15, 7.*strictement avant 10 s/);
assert.match(result.methodExam.correction,/2\/3 réponses acceptables.*8,67 s.*9,67 s/);
const mean=x=>x.reduce((a,b)=>a+b)/x.length, target=x=>x.filter(v=>v<10).length;
assert.equal(target([6,9,12]),target([4,15,7]));
assert.ok(mean([4,15,7])<9&&mean([4,18,7])>9);
console.log('Excellence phase 7 : audio inédit, alignement, indépendance et données bornées vérifiés.');
