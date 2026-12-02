function changeCurriculum(value) {
  if (!validCurriculum(value) || !value || value === curriculumMode()) return;
  if (!auditSave({curriculum:value})) {
    document.querySelector('#curriculum-mode').value = curriculumMode();
    document.querySelector('#curriculum-status').textContent = 'Le choix du parcours n’a pas pu être enregistré.';
    return;
  }
  document.querySelector('#curriculum-status').textContent = '';
  go(12);
}

function curriculumLesson(reference) {
  const [key,id] = reference.split(':');
  if (key === 'math') {
    const lesson = mathFoundationLessons.find(item=>item.id===id);
    return lesson && {lesson, done:Boolean(S.done['math-'+id]), open:()=>showMath(id)};
  }
  const target = locateLesson(key,id);
  if (!target) return undefined;
  const {course,lesson,index} = target;
  return {lesson, done:Boolean(S.history?.[lessonProgressKey(key,id)]), open:()=>showLesson(course,index)};
}

function curriculumYearStatus(year, catalog) {
  const groups = year.semesters.flat(1);
  const count = groups.reduce((sum,[, , refs = []])=>sum+refs.filter(ref=>catalog.has(ref)).length,0);
  if (year.coverage && groups.every(([, , refs = []])=>refs.length&&refs.every(ref=>catalog.has(ref)))) return year.coverage;
  return count ? 'En développement' : 'À venir';
}

function showCurriculum(yearIndex) {
  const id = curriculumMode();
  const program = curricula[id];
  if (!program) return go(12);
  if (Number.isInteger(yearIndex)) rememberCampusRoute('curriculum',{yearIndex});
  const catalog = new Map([...curriculumReferences.get(id)].map(ref=>[ref,curriculumLesson(ref)]).filter(([,item])=>item));
  const year = program.years[yearIndex];
  if (!year) {
    const hours = program.years.reduce((sum,item)=>sum+item.hours,0);
    v.innerHTML = `<h2>${e(program.faculty)}</h2><p class="curriculum-intro">${curriculumBadge()}${e(program.title)}</p>
      <p>Cinq ans · dix semestres · ${hours.toLocaleString('fr-FR')} h indicatives. Formation personnelle sans diplôme officiel.</p>
      <div class="grid">${program.years.map((item,index)=>`<article class="card curriculum-year">
        <h3><button type="button" class="title-action" data-curriculum-year="${index}">Année ${index+1} · ${e(item.title)}</button></h3>
        <p>Semestres ${index*2+1} et ${index*2+2} · ${item.hours} h</p>
        <p>${e(item.project)}</p><p class="curriculum-state">${curriculumYearStatus(item,catalog)}</p>
      </article>`).join('')}</div>${engineeringCompetencyPanel()}`;
    bindEngineeringCompetencies();
    v.querySelectorAll('[data-curriculum-year]').forEach(button=>button.onclick=()=>showCurriculum(Number(button.dataset.curriculumYear)));
    return;
  }
  v.innerHTML = `<button type="button" id="curriculum-back">Toutes les années du parcours</button>
    <h2>Année ${yearIndex+1} · ${e(year.title)}</h2>
    <p>${year.hours} h indicatives · ${e(year.project)}</p>
    ${year.workload?'<p>Les durées incluent les lectures, travaux dirigés, révisions et essais personnels.</p>':''}
    ${yearIndex===0?`<p><button type="button" onclick="showSpace('Hangar robotique')">${curriculumBadge()}Ouvrir AU-01</button>
    <button type="button" onclick="showEngineeringExam()">Examen de synthèse</button></p>`:''}
    ${year.semesters.map((groups,index)=>`<section class="curriculum-semester" aria-labelledby="semester-${index}">
      <h3 id="semester-${index}">Semestre ${yearIndex*2+index+1}</h3>
      ${yearIndex===0?`<p><button type="button" onclick="showEngineeringExam('semestre${index+1}')">Examen du semestre ${index+1}</button></p>`:''}
      ${year.workload?.[index]?`<p>${year.workload[index].units.reduce((sum,hours)=>sum+hours,year.workload[index].project)} h de travail indicatif, dont ${year.workload[index].project} h de projet intégré.</p>`:''}
      <div class="grid">${groups.map(([name,topics,references = []],unitIndex)=>{
        const ready = references.filter(reference=>catalog.has(reference));
        return `<article class="card curriculum-unit"><h4>${curriculumBadge()}${e(name)}</h4><p>${e(topics)}${year.workload?.[index]?' · '+year.workload[index].units[unitIndex]+' h indicatives':''}</p>
          ${ready.length?`<ul>${ready.map(reference=>{
            const {lesson,done}=catalog.get(reference);
            return `<li><button type="button" class="title-action" data-curriculum-lesson="${e(reference)}">${curriculumBadge()}${e(lesson.title)}${done?' ✓':''}</button></li>`;
          }).join('')}</ul><p class="curriculum-state">Leçons disponibles${year.coverage?'':' · module en développement'}</p>`:'<p class="curriculum-state">À venir</p>'}
        </article>`;
      }).join('')}</div></section>`).join('')}`;
  v.querySelector('#curriculum-back').onclick=()=>go(12);
  v.querySelectorAll('[data-curriculum-lesson]').forEach(button=>button.onclick=()=>catalog.get(button.dataset.curriculumLesson).open());
}

function curriculumMathItems() {
  return mathFoundationLessons.map(lesson=>({
    key:'math-'+lesson.id,
    course:{key:'math',title:'Mathématiques',year:1},
    lesson,
    legacyMath:true
  }));
}

function curriculumStudyItems() {
  const items = studyItems();
  const references = curriculumReferences.get(curriculumMode());
  if (!references) return items;
  const byReference = new Map([...items,...curriculumMathItems()].map(item=>
    [item.course.key+':'+item.lesson.id,item]
  ));
  return [...references].map(reference=>byReference.get(reference)).filter(Boolean);
}

function curriculumProgressCards() {
  const program = curricula[curriculumMode()];
  if (!program) return '';
  return `<section class="card" id="curriculum-progress"><h3>${curriculumBadge()}Progression du parcours ingénieur</h3>
    <p>Les leçons du socle commun comptent dès leur validation. Les modules à venir ne sont pas inclus.</p>
    <div class="grid">${program.years.map((year,index)=>{
      const items = [...new Set(year.semesters.flat(1).flatMap(([, , references = []])=>references))]
        .map(curriculumLesson).filter(Boolean);
      const done = items.filter(item=>item.done).length;
      return `<article><h4><button type="button" class="title-action" onclick="openCurriculumYear(${index})">Année ${index+1} · ${e(year.title)}</button></h4>
        ${items.length?`<p>${done} / ${items.length} leçons disponibles validées</p><progress aria-label="Leçons validées en année ${index+1} du cursus" value="${done}" max="${items.length}"></progress>`:'<p>Leçons à venir</p>'}
      </article>`;
    }).join('')}</div></section>`;
}

function openCurriculumYear(index) {
  go(12);
  showCurriculum(index);
}

function studyItemComplete(item) {
  return Boolean(item.legacyMath ? S.done[item.key] : S.history?.[item.key]);
}

function openStudyItem(item, section) {
  if (item.legacyMath) {
    showMath(item.lesson.id);
    return;
  }
  showLesson(item.course,item.index);
  if (section) jumpToStudySection(section);
}

const engineeringCompetencies = [
  [
    "units",
    "Mesurer et convertir",
    [],
    [
      "math:fondements-2",
      "physique:mesures"
    ]
  ],
  [
    "models",
    "Modéliser un mouvement",
    [
      "units"
    ],
    [
      "math:fondements-3",
      "mathematiques-appliquees:fonctions-vecteurs",
      "physique:referentiels",
      "physique:vitesse-acceleration",
      "physique:prevoir-mouvement"
    ]
  ],
  [
    "logic",
    "Formaliser une décision",
    [],
    [
      "logique:premisses",
      "logique:validite",
      "logique:boole",
      "logique:algorithmes-etats"
    ]
  ],
  [
    "code",
    "Programmer et tester",
    [
      "logic"
    ],
    [
      "informatique:python",
      "informatique:tests",
      "informatique:python-journal"
    ]
  ],
  [
    "cad",
    "Concevoir une pièce",
    [
      "units"
    ],
    [
      "conception-numerique:chassis",
      "conception-numerique:cao-cotation",
      "conception-numerique:fabrication-coupon"
    ]
  ],
  [
    "evidence",
    "Documenter une preuve",
    [
      "units"
    ],
    [
      "methode:verification",
      "methode:synthese-documentee",
      "methode:protocole-robotique",
      "methode:validation-experimentale",
      "anglais-technique:datasheet",
      "anglais-technique:rapport-laboratoire"
    ]
  ],
  [
    "mechanics",
    "Dimensionner la mécanique",
    [
      "models",
      "cad"
    ],
    [
      "physique:forces",
      "physique:energie",
      "physique:moments",
      "genie-mecanique:transmissions",
      "genie-mecanique:axes-roulements",
      "genie-mecanique:moteurs-et-point-de-service"
    ]
  ],
  [
    "materials",
    "Choisir les matériaux",
    [
      "units",
      "cad"
    ],
    [
      "materiaux:polymeres-structure",
      "materiaux:energie-stockee",
      "materiaux:metaux-rigidite"
    ]
  ],
  [
    "electrical",
    "Analyser les circuits",
    [
      "units"
    ],
    [
      "electronique:circuits",
      "electronique:composants-rc",
      "electronique:instrumentation-basse-tension",
      "electronique:commande-et-protection"
    ]
  ],
  [
    "embedded",
    "Programmer un système embarqué",
    [
      "code",
      "electrical"
    ],
    [
      "informatique:embarque",
      "informatique:c-types-echantillons",
      "informatique:cpp-boucle-embarquee"
    ]
  ],
  [
    "robot",
    "Intégrer un robot mobile",
    [
      "mechanics",
      "embedded",
      "evidence",
      "materials"
    ],
    [
      "robotique:mobile-differentiel",
      "robotique:capteurs-obstacles",
      "robotique:actionneurs-integration"
    ]
  ],
  [
    "control",
    "Réguler une boucle (année 2)",
    [
      "robot"
    ],
    [
      "automatique:pid"
    ]
  ],
  [
    "analysis",
    "Calculer et analyser les modèles",
    [
      "models"
    ],
    [
      "mathematiques-appliquees:equations-calibrage",
      "mathematiques-appliquees:derivees-optimisation",
      "mathematiques-appliquees:integration-matrices",
      "mathematiques-appliquees:integration-numerique",
      "mathematiques-appliquees:complexes-rotation",
      "mathematiques-appliquees:equations-differentielles",
      "mathematiques-appliquees:statistiques-essais"
    ]
  ],
  [
    "physics-electro",
    "Expliquer les phénomènes électromagnétiques",
    [
      "units",
      "models"
    ],
    [
      "physique:puissance",
      "physique:induction-rotation",
      "physique:champs-et-courant"
    ]
  ]
];
function engineeringCompetencyPanel(){
 const byId=new Map(engineeringCompetencies.map(c=>[c[0],c]));
 return `<section class="card" id="engineering-competencies"><h3>Arbre des compétences</h3><p>Les prérequis sont des recommandations, jamais des blocages. La validation des leçons ne prouve pas la maîtrise.</p>${engineeringCompetencies.map(([id,title,parents,refs])=>{const available=refs.map(ref=>[ref,curriculumLesson(ref)]).filter(([,item])=>item);const done=available.filter(([,item])=>item.done).length;return `<details><summary>${e(title)} · ${done}/${available.length} leçons validées</summary><p>Prérequis conseillés : ${parents.length?parents.map(p=>e(byId.get(p)[1])).join(' ; '):'aucun dans cet arbre'}</p><p>Maîtrise : non évaluée par cet indicateur.</p><ul>${available.map(([ref,item])=>`<li><button type="button" class="title-action" data-competency-ref="${e(ref)}">${e(item.lesson.title)}${item.done?' ✓':''}</button></li>`).join('')}</ul></details>`}).join('')}</section>`;
}
function bindEngineeringCompetencies(){v.querySelectorAll('[data-competency-ref]').forEach(button=>button.onclick=()=>curriculumLesson(button.dataset.competencyRef)?.open());}
