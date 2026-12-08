const assert = require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({
  localStorage:{},
  document:{querySelector(){return null;}},
  window:{addEventListener(){}}
});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js')vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const evaluate=source=>vm.runInContext(source,context);
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,actual+' ≠ '+expected);

assert.equal(evaluate('curricula.mecatronique.years.length'),5);
assert.equal(evaluate('curricula.mecatronique.years.reduce((sum,y)=>sum+y.hours,0)'),3500);
assert.equal(evaluate('curricula.mecatronique.years.flatMap(y=>y.semesters).length'),10);
assert.equal(evaluate('new Set(allStudyCourses().map(c=>c.key)).size===allStudyCourses().length'),true);
assert.equal(evaluate('allStudyCourses().every(course=>new Set(course.lessons.map(l=>l.id)).size===course.lessons.length)'),true);
assert.equal(evaluate("[...curriculumReferences.get('mecatronique')].every(ref=>curriculumLesson(ref))"),true);
assert.equal(evaluate('engineeringMissions.every(([, , , reference])=>curriculumLesson(reference))'),true);
const holes=evaluate('allStudyCourses().flatMap(c=>c.lessons).filter(l=>l.glossary?.length&&l.assessmentGuide).filter(l=>editorialStatus(l)!=="Structure complète").map(l=>l.title).join(",")');
assert.equal(holes,'');
assert.equal(evaluate('Object.keys(engineeringLabs).length'),47);
const flexionAt=(loadPosition,cutPosition,force=12)=>Array.from(
  evaluate(`engineeringLabs['statique-flexion'].calculate({span:500,force:${force},loadPosition:${loadPosition},cutPosition:${cutPosition}}).metrics`),
  ([,value])=>value
);
for(const [loadPosition,cutPosition,force,expected] of [
  [40,0,12,[200,7.2,4.8,0,0,1.44]],
  [40,40,12,[200,7.2,4.8,200,1.44,1.44]],
  [40,70,12,[200,7.2,4.8,350,.72,1.44]],
  [40,100,12,[200,7.2,4.8,500,0,1.44]],
  [70,70,12,[350,3.6,8.4,350,1.26,1.26]],
  [0,50,12,[0,12,0,250,0,0]],
  [100,50,12,[500,0,12,250,0,0]],
  [40,40,0,[200,0,0,200,0,0]]
]){
  flexionAt(loadPosition,cutPosition,force).forEach((value,i)=>close(value,expected[i]));
}
const sourceLab=(load,connected,internal=100)=>Array.from(
  evaluate(`engineeringLabs['source-charge-reseau'].calculate({E:4,internal:${internal},load:${load},connected:${connected}}).metrics`),
  ([,value])=>value
);
for(const [load,connected,internal,expected] of [
  [900,0,100,[4,4,0,0]],
  [900,1,100,[4,3.6,4,.4]],
  [300,1,100,[4,3,10,1]],
  [300,1,0,[4,4,40/3,0]]
]){
  sourceLab(load,connected,internal).forEach((value,i)=>close(value,expected[i]));
}
const reactionsAt=position=>Array.from(
  evaluate(`engineeringLabs['reactions-appuis'].calculate({L:40,position:${position},F:10}).metrics`),
  ([,value])=>value
);
for(const [position,expected,contact] of [
  [0,[0,10,0,0,0,0],'Appui B sans effort de contact'],
  [50,[20,5,5,-.2,.2,0],'Les deux appuis poussent vers le haut'],
  [100,[40,0,10,-.4,.4,0],'Appui A sans effort de contact'],
  [150,[60,-5,15,-.6,.6,0],'Maintien vers le bas nécessaire en A']
]){
  const values=reactionsAt(position);
  expected.forEach((value,i)=>close(values[i],value));
  assert.equal(values[6],contact);
}
assert.equal(evaluate('Object.keys(engineeringTutor).length'),8);
assert.equal(evaluate(`(()=>{
  const lesson=locateLesson('robotique','reperes-odometrie').lesson;
  const items=studyItems();
  const byRef=new Map(items.map(item=>[item.course.key+':'+item.lesson.id,item]));
  return planningPrerequisites({course:{key:'robotique'},lesson},byRef).length;
})()`),2);

assert.equal(evaluate('engineeringProjectRubric.reduce((sum,[,,value])=>sum+value,0)'),20);
assert.equal(evaluate('engineeringMissions.length'),12);
assert.equal(evaluate('engineeringProjectDefinition("au-01").requirements.map(([id])=>id).join(",")'),
  'F01,F02,F03,F04,F05,F06,F07,F08,F09,F10,F11,F12');
assert.equal(evaluate('engineeringExams["dossier-annuel"].minutes'),240);
assert.equal(evaluate('engineeringExamAnswer("engineering:au-01:exam:0").id'),'synthese');
assert.equal(evaluate('engineeringExamAnswer("engineering:au-01:exam:dossier-annuel:4:revision").revised'),true);

assert.equal(evaluate('engineeringExamItems.length'),5);
assert.equal(evaluate('Object.values(engineeringExams).every(exam=>exam.items.length===5&&exam.items.every(item=>!item[4]||curriculumLesson(item[4])))'),true);
assert.equal(evaluate('curricula.mecatronique.years[0].semesters.every(groups=>groups.length===7&&groups.every(group=>group[2].length))'),true);
assert.equal(evaluate('curricula.mecatronique.years[0].workload.reduce((total,row)=>total+row.units.reduce((subtotal,h)=>subtotal+h,row.project),0)'),615);
assert.equal(evaluate('new Set(curriculumYearReferences(curricula.mecatronique.years[0])).size'),86);
assert.equal(evaluate(`curricula.mecatronique.years[0].semesters.every((_,index)=>
  curriculumSemesterReferences(curricula.mecatronique.years[0],index).filter(ref=>ref.startsWith('robotique:')).length===6)`),true);
assert.equal(evaluate(`Object.keys(engineeringRobotPrerequisites).every(id=>{
  const reference='robotique:'+id;
  const refs=curriculumYearReferences(curricula.mecatronique.years[0]);
  return refs.includes(reference)&&engineeringRobotPrerequisites[id].every(parent=>refs.includes(parent)&&parent!==reference);
})`),true);

assert.equal(evaluate('Object.values(engineeringYearOneLessons).flat().every(l=>l.practice?.length&&l.learningSummary&&l.revisionQuestions.length&&l.sources.every(source=>[engineeringSourceDate,roboticsYearOneSourceDate].includes(source[6])))'),true);
assert.equal(evaluate("Object.values(engineeringYearOneLessons).flat().every(l=>!l.lab||Object.hasOwn(engineeringLabs,l.lab))"),true);
assert.equal(evaluate("validEngineeringProjects({'au-01':{trials:{obstacle:{simulation:{criterion:'',evidence:'',outcome:'conforme'}}}}})"),false);
assert.equal(evaluate("validEngineeringProjects({'au-01':{trials:{obstacle:{physical:{criterion:'sol A',evidence:'',outcome:'pending'},simulation:{criterion:'seuil',evidence:'mesure',outcome:'conforme'}}}}})"),true);
assert.equal(evaluate('validEngineeringProjects(undefined)'),true);
assert.equal(evaluate("validEngineeringProjects({'au-01':{missions:{1:{completed:true,evidence:''}}}})"),false);
assert.equal(evaluate("validEngineeringProjects({'au-01':{proofs:{physical:'Essai documenté'}}})"),true);
assert.equal(evaluate("validEngineeringProjects({'au-01':{grades:{initial:{science:5,design:4,program:3,build:3,test:4,document:2}}}})"),false);

close(evaluate('robotPose(.2,.2,.2,2).x'),.4);
close(evaluate('robotPose(-.1,.1,.2,2).angle'),2);
close(evaluate('robotPose(-.1,.1,.2,2).x'),0);
close(evaluate('robotPose(.1,.2,.2,2).y'),0.3*(1-Math.cos(1)));
close(evaluate('projectArm(.2,.15,0,Math.PI/2).tip[1]'),.15);
close(evaluate('engineeringLabs.circuits.calculate({volts:6,first:100,second:200,parallel:1}).metrics[1][1]'),90);
close(evaluate('engineeringLabs.circuits.calculate({volts:6,first:100,second:200,parallel:0}).metrics[1][1]'),20);
close(evaluate('engineeringLabs.moments.calculate({force:12,arm:.05,angle:-90}).metrics[0][1]'),-.6);
close(evaluate('engineeringLabs.transmissions.calculate({input:12,output:48,rpm:800,torque:.04,efficiency:80}).metrics[2][1]'),.128);
close(evaluate('engineeringLabs.energie.calculate({volts:6,ah:2,usable:75,idle:1,driving:5,share:50}).metrics[2][1]'),3);
close(evaluate('sensorStatistics([198,200,202],200,1).mean'),200);
close(evaluate('sensorStatistics([200,200,200],200,1).uncertainty'),1/Math.sqrt(12));
assert.equal(evaluate('mapLabGrid(5,1).path.length'),0);
assert.equal(evaluate('mapLabGrid(3,7).path.length'),11);
assert.ok(evaluate('simulatePid({kp:2,ki:3,kd:0,target:.6}).points.every(p=>p.y<=.5&&p.u>=0&&p.u<=1)'));
close(evaluate('integrateTrapezoids([[0,0],[1,1],[2,4]])'),3);
close(evaluate('firstOrderStep(0,.3,.4,.4,1)[1].exact'),.3*(1-Math.exp(-1)));
close(evaluate('engineeringLabs.instrumentation.calculate({source:5,upper:100,lower:100,meter:1000}).metrics[2][1]'),50/21);
close(evaluate('engineeringLabs.tolerances.calculate({part:10,slot:10.25,partTol:.05,slotTol:.05,margin:.02}).metrics[1][1]'),.11);
const workedCases={
 'mathematiques-appliquees:rang-projection':/a=5 et b=3/,
 'conception-numerique:reception-coupons':/0,26 et 0,32 mm/,
 'materiaux:energie-stockee':/180 J.*3 W/,
 'electronique:source-charge-reseau':/10 Ω.*4,5 V/,
 'genie-mecanique:axes-roulements':/R_B=8 N.*R_A=10−8=2 N/,
 'anglais-technique:revue-bilingue':/Neither displayed reading/,
 'robotique:cycle-validation':/80,1 mm.*n’établit pas la conformité/
};
for(const [ref,result] of Object.entries(workedCases)){
 const [course,id]=ref.split(':');
 const lesson=evaluate(`locateLesson('${course}','${id}').lesson`);
 const position=lesson.sections.findIndex(([heading])=>heading.startsWith('Exemple guidé :'));
 assert.ok(position>=4,ref);
 assert.match(lesson.sections[position][1],result);
 assert.equal(lesson.plan[position][0],position);
}
assert.match(evaluate("locateLesson('robotique','etalonnage-transformations').lesson.activity"),/y = 6 \+ 1,02x.*159 mm/);
assert.match(evaluate("locateLesson('robotique','essais-banc-sol').lesson.correction"),/une répétition sur dix/);
const [presetA,presetB]=[(8+2)/2,(8-2)/2];
assert.deepEqual([presetA,presetB],[5,3]);
close(.29-.03,.26);
close(.29+.03,.32);
const averageCycleWatts=(2*45+6*15)/60;
close(averageCycleWatts,3);
close(9/averageCycleWatts,3);
const sourceSeriesOhms=(5-4)/.1;
close(sourceSeriesOhms,10);
close(5-.05*sourceSeriesOhms,4.5);
const supportB=10*.080/.100,supportA=10-supportB;
close(supportB,8);close(supportA,2);
close(supportA*.100,10*.020);
assert.equal([9.8,10.2].filter(v=>v>=9.9&&v<=10.1).length,0);
close(79.9+.2,80.1);
close((159-6)/1.02,150);
console.log('Catalogue, références, barème et modèles mécatroniques vérifiés.');

const modelChecks=evaluate(`Object.entries(engineeringLabs).flatMap(([id,lab])=>{
  const variants=lab.parameters.reduce((rows,[name,,min,max,,initial])=>{
    const values=Array.isArray(min)?min.map(([value])=>Number(value)):[...new Set([min,initial,max])];
    return rows.flatMap(row=>values.map(value=>({...row,[name]:value})));
  },[{}]);
  const invalid=variants.filter(params=>{
    const result=lab.calculate(params);
    return !result.metrics?.length||result.metrics.some(([,value])=>typeof value==='number'&&!Number.isFinite(value))
      || /NaN|Infinity/.test(result.plot||'');
  });
  return invalid.length?[[id,invalid[0]]]:[];
})`);
assert.equal(JSON.stringify(modelChecks),'[]','Sorties non finies : '+JSON.stringify(modelChecks));

assert.equal(evaluate(`(()=>{
  const before=S;
  S={...S,curriculum:'mecatronique',history:{'methode:protocole-robotique':true,'physique:moments':true},engineeringProjects:{}};
  try{
    const plan={dailyMinutes:Array(7).fill(60),priority:'',from:'',to:''};
    const items=curriculumStudyItems();
    const schedule=adaptiveSchedule(plan,items,new Date(2026,11,2,12));
    return ['cours','projet','pratique'].every(kind=>schedule.some(slot=>slot.kind===kind))
      && schedule.filter(slot=>slot.kind==='projet').length===1
      && schedule.some(slot=>slot.kind==='pratique'&&slot.id==='moments')
      && adaptiveSchedule({...plan,dailyMinutes:Array(7).fill(20)},items,new Date(2026,11,2,12))
        .every(slot=>slot.kind!=='pratique'&&slot.kind!=='projet');
  }finally{S=before;}
})()`),true);

assert.equal(evaluate('engineeringAssessments().every(assessment=>assessment.items.length===6&&assessment.items.every(({lesson,quiz})=>lesson&&quiz[1][quiz[2]]&&quiz[3]))'),true);
assert.equal(evaluate('new Set(assessmentOptions().map(assessment=>assessment.key)).size===assessmentOptions().length'),true);
