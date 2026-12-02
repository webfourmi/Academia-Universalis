const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../engineering-project.js'),'utf8');
const ctx=vm.createContext({});
vm.runInContext(source+ `
let S={};
let failSave=false;
function auditSave(fields){if(failSave)return false;S={...S,...fields};return true;}
`,ctx);
const run=code=>vm.runInContext(code,ctx);
const cases=[
 ['legacy empty', 'validEngineeringProjects(undefined)&&validEngineeringProjects({})'],
 ['legacy full', `validEngineeringProjects({'au-01':{fields:{journal:'Été <test>'},missions:{12:{completed:true,evidence:'preuve'}},proofs:{theory:'calcul'},trials:{obstacle:{simulation:{outcome:'conforme',criterion:'50 mm',evidence:'60 mm'}}},grades:{initial:{science:4,design:4,program:3,build:3,test:4,document:2}}}})`],
 ['unknown project', "!validEngineeringProjects({'unknown':{}})"],
 ['planned project', "!validEngineeringProjects({'au-02':{}})"],
 ['invalid mission', "!validEngineeringProjects({'au-01':{missions:{13:{completed:false,evidence:''}}}})"],
 ['missing evidence', "!validEngineeringProjects({'au-01':{missions:{1:{completed:true,evidence:' '}}}})"],
 ['oversize field', "!validEngineeringProjects({'au-01':{fields:{journal:'x'.repeat(16001)}}})"],
 ['invalid grade', "!validEngineeringProjects({'au-01':{grades:{initial:{science:5,design:4,program:3,build:3,test:4,document:2}}}})"],
 ['invalid trial', "!validEngineeringProjects({'au-01':{trials:{obstacle:{physical:{outcome:'conforme',criterion:'',evidence:''}}}}})"],
 ['preserve existing fields', "S={notes:{x:'note'},engineeringProjects:{'au-01':{fields:{journal:'ancien'}}}};saveEngineeringProject({proofs:{theory:'calcul'}})&&S.notes.x==='note'&&engineeringProject().fields.journal==='ancien'"],
 ['reject unknown save', "let before=JSON.stringify(S);!saveEngineeringProject({fields:{}},'au-02')&&JSON.stringify(S)===before"],
 ['failed storage', "failSave=true;!saveEngineeringProject({fields:{journal:'nouveau'}})&&JSON.stringify(S)===before"],
 ['grade total', "engineeringGradeTotal({science:4,design:4,program:3,build:3,test:4,document:2})===20"]
];
for(const [name,code] of cases){assert.equal(run(code),true,name);console.log('PASS',name);}
console.log(cases.length+' tests passed');
