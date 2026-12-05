const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)) if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=vm.runInContext(`JSON.stringify(physique.map(l=>({id:l.id,activity:l.activity,seminar:l.seminar,extra:physicsExcellenceSeminars[l.id],method:physicsMethodCases[l.id]})))`,context);
const lessons=JSON.parse(result);
const newLessons=lessons.filter(lesson=>lesson.extra);
assert.equal(lessons.length,40);
assert.equal(newLessons.length,26);
for(const lesson of newLessons){
 const [question,solution,rubric]=lesson.extra;
 const normalize=s=>s.split(' Indique la relation')[0].split(' Justifie le choix')[0].trim();
 assert.equal(normalize(lesson.activity),normalize(lesson.seminar),lesson.id+' : contrôle du chevauchement historique');
 assert.notEqual(normalize(question),normalize(lesson.seminar),lesson.id+' : sujet de transfert distinct');
 assert.ok(question.length>160&&solution.length>200,lesson.id);
 assert.equal(rubric.split('|').length,4,lesson.id);
 assert.ok(new Set(rubric.split('|')).size===4,lesson.id);
}
const checks={
 'gravitation-chute':[Math.sqrt(2*1.80/9.81).toFixed(3).replace('.',',')],
 'frottements-equilibre':[((12-7)/2).toFixed(1).replace('.',',')],
 'conservation-energie':[(0.50*9.81*0.80-0.50*0.50*3**2).toFixed(2).replace('.',',')],
 'quantite-mouvement':[((0.40*1.5-0.60*0.50+0.40*0.30)/0.60).toFixed(2).replace('.',',')],
 'etats-matiere':[(100*240/300).toFixed(0)],
 'pression-fluides':[(1000*9.81*0.50*0.0012).toFixed(3).replace('.',',')],
 'agitation-thermique':[((1+1+9+9)/(4*2**2)-1)*100+' %'],
 'chaleur-changements':[(8.35/334*1000).toFixed(0)+' g'],
 'thermodynamique-premier':['+'+(90-40)+' J',(-20-40)+' J'],
 'entropie-second':[(200/250-200/400).toFixed(2).replace('.',',')],
 'oscillations-pendules':[(0.56*(3/1.5)**2).toFixed(2).replace('.',',')+' m'],
 'son-acoustique':[((340*0.024-2)/2).toFixed(2).replace('.',',')+' m'],
 'interference-diffraction':[(0-(-2))+' mm'],
 'reflexion-refraction':[(1.5*Math.sin(50*Math.PI/180)).toFixed(3).replace('.',',')],
 'lentilles-images':[(1/(1/12-1/8)).toFixed(0).replace('-','−')+' cm'],
 'charges-coulomb':[(2*9e9*2e-6*1e-6/0.30**2).toFixed(2).replace('.',',')+' N'],
 'champ-potentiel':[((-4-2)*(-3))+' µJ'],
 'courant-resistance':[(8/0.030).toFixed(0)+' Ω'],
 'kirchhoff-circuits':[(200*6/300).toFixed(1).replace('.',',')+' V'],
 'champs-magnetiques':[(2*250*0.4).toFixed(0)+' µN'],
 'induction-ondes-em':[(50*0.002/0.20).toFixed(2).replace('.',',')+' V'],
 'limites-classique':[((1/(1-0.3**2)**0.5-1)*100).toFixed(2).replace('.',',')+' %'],
 'photons-photoelectrique':[(3.0-2.4).toFixed(1).replace('.',',')+' eV'],
 'quantique-introduction':[((3**2-1**2)*0.30).toFixed(2).replace('.',',')+' eV'],
 'noyaux-radioactivite':[(800*0.5**2).toFixed(0)],
 'questions-contemporaines':[(300*5).toFixed(0)+' km']
};
assert.deepEqual(new Set(newLessons.map(l=>l.id)),new Set(Object.keys(checks)));
for(const l of newLessons)for(const expected of checks[l.id]){
 const minus=String(expected).replace(/^-/, '−');
 assert.ok(l.extra[1].includes(minus),l.id+' : résultat explicité '+minus);
}
assert.deepEqual(lessons.filter(l=>l.method).map(l=>l.id).sort(),['forces','mesures','vitesse-acceleration']);
assert.ok(lessons.find(l=>l.id==='forces').method.tasks['method-transfer'][1].includes('−10 N'));
console.log('Sciences physiques : 26 sujets de transfert, calculs de contrôle, anciens séminaires distincts et trois pilotes.');
