const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('civilisations.js','utf8');
const ctx=vm.createContext({});
vm.runInContext(`const calls=[];function jumpToStudySection(id){calls.push(id)};
function element(){return {id:'',tabIndex:0,attributes:{},dataset:{},children:[],append(x){this.children.push(x)},setAttribute(k,v){this.attributes[k]=v},hasAttribute(k){return Object.hasOwn(this.attributes,k)}}}
const document={createElement:element};`,ctx);
vm.runInContext(source.slice(source.indexOf('function addReaderSectionJump('),source.indexOf('function mountMathReaderSettings(')),ctx);
const result=vm.runInContext(`(()=>{
 const targets={cours:element(),quiz:element(),annotations:element(),tuteur:element()};targets.cours.id='cours-existant';
 const content={querySelector(q){return q==='[data-lesson-tutor]'?targets.tuteur:targets[(/data-learning-section="([^"]+)"/.exec(q)||[])[1]]}};
 const nav=mathReaderNavigation(content);nav.children[1].onclick();
 return [nav.children.map(x=>x.textContent).join(','),targets.cours.id,targets.quiz.id,targets.quiz.tabIndex,calls[0],nav.attributes['aria-label']];
})()`,ctx);
assert.equal(result[0],'Cours,Quiz,Notes,Tuteur');assert.equal(result[1],'cours-existant');assert.equal(result[2],'reader-section-quiz');assert.equal(result[3],-1);assert.equal(result[4],'reader-section-quiz');assert.equal(result[5],'Sommaire de la leçon');
console.log('Sommaire lecteur : accès prioritaires, cibles existantes conservées, aucune activité absente inventée.');
