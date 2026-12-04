const glossaryCommonTerms = [
 ['Hypothèse','Proposition explicative provisoire dont on peut confronter les conséquences aux observations.'],
 ['Corrélation','Association entre variables, qui ne suffit pas à établir un lien causal.'],
 ['Biais de confirmation','Tendance à privilégier les éléments favorables à une conviction et à négliger ceux qui la contredisent.'],
 ['Variable indépendante','Facteur manipulé dans une expérience pour étudier ses effets.'],
 ['Variable dépendante','Résultat mesuré pour apprécier les effets du facteur étudié.'],
 ['Échantillon','Sous-ensemble de la population étudiée.'],
 ['Réfutabilité','Possibilité de mettre une proposition en défaut par des observations incompatibles avec elle.'],
 ['Théorie','Ensemble structuré de propositions expliquant des phénomènes observés.'],
 ['Validité','Degré auquel une mesure saisit effectivement ce qu’elle vise à mesurer.'],
 ['Réplication','Nouvelle réalisation d’une étude afin de vérifier si ses résultats se retrouvent.']
];

// Normalisation moins agressive que la recherche : conserver les accents pour
// ne pas confondre deux mots ni des syllabes chinoises qui ont des tons distincts.
const glossaryKey = text => text.normalize('NFC').trim().replace(/\s+/gu,' ').replace(/['’]/gu,'’').toLocaleLowerCase('fr');
const glossarySearch = text => searchableText(String(text)).replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/’/g,"'");

function legacyGlossaryPairs(body) {
  // Seules les rubriques identifiées comme glossaires passent par cette lecture.
  // Ne pas indexer les questions, ni les exercices, ni les paragraphes ordinaires.
  return body.matchAll(/(?:^|;\s*|\.\s+|\n)([^.;:\n—]{1,65}?)\s*(?::|\s—\s)\s*(.+?)(?=;\s*[^.;:\n—]{1,65}?\s*(?::|\s—\s)|\.\s+[^.;:\n—]{1,65}?\s*(?::|\s—\s)|\n|$)/gu);
}

function lessonGlossaryEntries(course,lesson) {
  const local=new Map();
  function add(row) {
    if(!Array.isArray(row)||typeof row[0]!=='string'||typeof row[1]!=='string')return;
    const term=row[0].trim().replace(/\s*\?$/u,''), definition=row[1].trim();
    if(!term||!definition||term.includes('?')||!/^\p{L}/u.test(term))return;
    const key=glossaryKey(term);
    if(!local.has(key))local.set(key,[term,definition]);
  }
  (lesson.glossary||[]).forEach(add);
  (glossaryLessonTerms[course.key+':'+lesson.id]||[]).forEach(add);
  if(course.key==='math') (mathFoundationGuides[lesson.id]?.terms || (lesson.id==='fondements-1'?[
    ['Axiome','Énoncé admis comme point de départ d’une théorie.'],
    ['Conjecture','Énoncé proposé dont on cherche une preuve ou une réfutation.'],
    ['Théorème','Énoncé établi par une démonstration.']
  ]:[])).forEach(add);
  if(course.key==='histoire') (historyCityStudies[lesson.id]?.glossary||[]).forEach(add);
  const [,columns,rows]=lesson.diagram||[];
  if(glossaryKey(columns?.[0]||'')==='notion'&&glossaryKey(columns?.[1]||'')==='définition') {
    for(const row of rows||[])if(!row[0].includes(' · '))add(row);
  }
  for (const [heading,body] of lesson.sections||[]) {
    if(!/^(glossaire(?: complémentaire)?|notions? (?:à retenir|du séminaire))$/iu.test(heading)||typeof body!=='string')continue;
    for(const [,term,definition] of legacyGlossaryPairs(body)) {
      if(!/^(?:oui|non|vrai|faux)[.!]?$/iu.test(definition.trim()))add([term,definition]);
    }
  }
  return [...local.values()];
}

function glossaryCourses() {
  return [
    ...allStudyCourses(),
    {key:'math',title:'Mathématiques',year:1,lessons:mathFoundationLessons}
  ];
}

const glossaryCollator=new Intl.Collator('fr',{sensitivity:'base',numeric:true});
function buildUniversityGlossary(courses=glossaryCourses()) {
  const entries=new Map(), labels=new Map();
  function add(term,definition,source){
    const key=glossaryKey(term);
    let entry=entries.get(key);
    if(!entry)entries.set(key,entry={term,senses:new Map()});
    const defKey=glossaryKey(definition).replace(/\.$/,'');
    if(!entry.senses.has(defKey))entry.senses.set(defKey,{definition,sources:[]});
    const sources=entry.senses.get(defKey).sources;
    if(!sources.some(item=>item.key===source.key&&item.id===source.id))sources.push(source);
  }
  glossaryCommonTerms.forEach(([term,definition])=>add(term,definition,{key:'commun'}));
  for (const course of courses) {
    course.lessons.forEach((lesson,index)=>{
      const pairs=lessonGlossaryEntries(course,lesson);
      if(!pairs.length)return;
      const label=course.year>1?'Année '+course.year+' · '+course.title:course.title;
      labels.set(course.key,label);
      for(const [term,def] of pairs)add(term,def,{key:course.key,id:lesson.id,title:lesson.title,label,course,index});
    });
  }
  return {entries:[...entries.values()].sort((a,b)=>glossaryCollator.compare(a.term,b.term)),labels};
}

function glossaryPanel({courseKey}={}) {
  const panel=document.createElement('details');
  panel.className='card au-university-glossary';
  panel.innerHTML='<summary>Glossaire universitaire</summary><p>Les définitions viennent des leçons. Un même mot peut avoir plusieurs sens selon le cours.</p><div class="au-glossary-filters"><label>Rechercher une notion <input type="search" autocomplete="off"></label><label>Enseignement <select><option value="">Tous les enseignements</option></select></label></div><p role="status"></p><dl></dl><button type="button" data-glossary-more hidden>Afficher plus de notions</button>';
  const input=panel.querySelector('input'),filter=panel.querySelector('select'),list=panel.querySelector('dl');
  const more=panel.querySelector('[data-glossary-more]'),status=panel.querySelector('[role=status]');
  const pageSize=25;
  let catalog, matches=[], shown=0;
  function showNext() {
    const fragment=document.createDocumentFragment();
    for(const {term,senses} of matches.slice(shown,shown+pageSize)){
      const dt=document.createElement('dt');dt.textContent=term;fragment.append(dt);
      for(const {definition,sources} of senses){
        const dd=document.createElement('dd'),body=document.createElement('p');
        body.textContent=definition;dd.append(body);
        const refs=document.createElement('ul');refs.className='au-glossary-sources';
        for(const source of sources) {
          const li=document.createElement('li');
          if(source.key==='commun'){
            li.innerHTML='<a href="https://openstax.org/books/psychology-2e/pages/2-key-terms" target="_blank" rel="noopener">Repères généraux : OpenStax, Psychology 2e, chapitre 2</a>';
          }else{
            const button=document.createElement('button');button.type='button';button.className='title-action';
            button.textContent=source.title;button.onclick=()=>source.key==='math'?showMath(source.id):showLesson(source.course,source.index);
            li.append(document.createTextNode(source.label+' · '),button);
          }
          refs.append(li);
        }
        dd.append(refs);fragment.append(dd);
      }
    }
    const firstNew=fragment.firstElementChild;
    list.append(fragment);shown=Math.min(matches.length,shown+pageSize);
    more.hidden=shown>=matches.length;
    status.textContent=matches.length===0?'Aucune notion trouvée.':shown+' sur '+matches.length+' notions';
    return firstNew;
  }
  function draw() {
    const q=glossarySearch(input.value.trim()),key=filter.value;
    matches=[];
    for(const entry of catalog.entries){
      const exactTerm=glossarySearch(entry.term).includes(q);
      const senses=[];
      for(const sense of entry.senses.values()){
        if(!exactTerm&&!glossarySearch(sense.definition).includes(q))continue;
        const sources=sense.sources.filter(source=>!key||source.key===key);
        if(sources.length)senses.push({...sense,sources});
      }
      if(senses.length)matches.push({term:entry.term,senses});
    }
    shown=0;list.replaceChildren();showNext();
  }
  panel.addEventListener('toggle',()=>{
    if(!panel.open||catalog)return;
    catalog=buildUniversityGlossary();
    for(const [key,label] of [...catalog.labels].sort((a,b)=>glossaryCollator.compare(a[1],b[1]))){
      filter.append(new Option(label,key));
    }
    if(catalog.labels.has(courseKey))filter.value=courseKey;
    draw();
  });
  input.oninput=filter.onchange=()=>{if(catalog)draw();};
  more.onclick=()=>{const next=showNext();if(next){next.tabIndex=-1;next.focus();}};
  return panel;
}
