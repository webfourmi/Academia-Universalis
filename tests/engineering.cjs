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
assert.equal(evaluate('Object.keys(engineeringLabs).length'),11);
assert.equal(evaluate('Object.keys(engineeringTutor).length'),8);
assert.equal(evaluate('engineeringProjectRubric.reduce((sum,[,,value])=>sum+value,0)'),20);
assert.equal(evaluate('engineeringMissions.length'),12);
assert.equal(evaluate('engineeringExamItems.length'),5);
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
console.log('Catalogue, références, barème et modèles mécatroniques vérifiés.');
