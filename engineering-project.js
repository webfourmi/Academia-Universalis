const engineeringProjectKey = 'au-01';
const engineeringWorkspaces = {
  'Bureau d’études':'Préparer le cahier des charges, les plans et les pièces du robot.',
  'Hangar robotique':'Suivre les missions, documenter les essais et constituer le portfolio.'
};
const engineeringMissions = [
  ['Cahier des charges','Quantifie l’encombrement, la masse cible, l’autonomie et la condition d’arrêt. Décris le terrain et les personnes présentes.','Un tableau besoin → exigence → méthode → seuil.', 'methode:protocole-robotique'],
  ['Dimensionnement','Choisis les dimensions de roue, la voie et la vitesse maximale. Prédis la vitesse de rotation et estime la puissance.','Un calcul coté et ses hypothèses, avec marge.', 'robotique:mobile-differentiel'],
  ['Forces et frottements','Établis un bilan des efforts et une borne d’adhérence pour les roues motrices. Fournis un scénario défavorable.','Un schéma des forces et la plage de terrain prévue.', 'physique:forces'],
  ['Modélisation du châssis','Construis une esquisse FreeCAD avec des paramètres d’interface séparés. Réserve l’accès à l’alimentation et le passage des câbles.','Le plan coté ou sa référence, et deux essais de dimensions.', 'conception-numerique:cao-cotation'],
  ['Fabrication du châssis','Prépare un coupon avec l’Ender-3 V3 Plus, vérifie l’échelle et les jeux, puis imprime le châssis si le coupon est conforme.','Profil du trancheur, orientation, cotes du coupon et anomalies.', 'conception-numerique:fabrication-coupon'],
  ['Choix des moteurs','Vérifie régime après réduction, couple utile et courant au démarrage sous la tension disponible.','Une comparaison chiffrée des options accessibles.', 'genie-mecanique:moteurs-et-point-de-service'],
  ['Circuit électrique','Dessine l’alimentation basse tension, la coupure, le pilote et le retour commun lorsque nécessaire. Vérifie la documentation avant le montage.','Schéma avec tensions, courants et limites. Relevés de continuité et polarité hors mouvement.', 'electronique:commande-et-protection'],
  ['Programmation du microcontrôleur','Teste la boucle lecture, validité, décision, commande et journal. Pour le premier essai, remplace la commande des moteurs par un message série.','Code commenté, référence de version et tests des branches logiques sur traces fictives.', 'informatique:cpp-boucle-embarquee'],
  ['Installation et étalonnage des capteurs','Aligne le capteur et compare plusieurs lectures à des distances de référence. Identifie les cibles et éclairages difficiles.','Tableau des lectures, unité, correction du biais éventuel et dispersion.', 'methode:protocole-robotique'],
  ['Programmation des déplacements','Simule ligne droite, rotation sur place et arc. Vérifie les signes gauche et droite avant un essai roues levées.','Prévisions, code et comparaison avec mesures indépendantes au sol.', 'robotique:mobile-differentiel'],
  ['Évitement des obstacles','Teste une lecture normale, une lecture périmée et un obstacle proche. Arrête sur lecture invalide. Vérifie le seuil d’arrêt en zone dégagée.','Seuil calculé, cas limites et relevés de freinage.', 'robotique:capteurs-obstacles'],
  ['Tests et documentation','Rejoue le plan de validation. Classe les anomalies et justifie chaque écart. Rassemble des preuves de calcul, simulation et essai réel.','Résultats liés aux exigences et portfolio final.', 'methode:validation-experimentale']
];
const engineeringProjectFields = [
  ['requirements','Cahier des charges'],['drawings','Plans et fichiers de conception'],
  ['parts','Nomenclature des composants'],['budget','Budget prévisionnel'],
  ['code','Code source ou référence de version'],['journal','Journal expérimental'],
  ['results','Résultats et mesures'],['issues','Anomalies et remédiation'],['portfolio','Portfolio et liens vers les preuves']
];
const engineeringTrials = [
  ['gabarit','Gabarit du châssis','Cotes, masse et dégagement des roues. Indique les instruments et une marge par cote.'],
  ['demarrage','Mise sous tension et arrêt','Roues levées, délai de coupure et comportement à réception d’une lecture invalide.'],
  ['ligne-droite','Trajectoire rectiligne','Distance commandée, distance mesurée, écart latéral et conditions du sol.'],
  ['obstacle','Détection et freinage','Type de cible, vitesse initiale, délai et distance maximale jusqu’à immobilité.'],
  ['endurance','Autonomie sur un scénario','Profil de charge, tension relevée, durée utilisable, éventuelles chutes ou anomalies.']
];
const engineeringTrialOutcomes = {pending:'À faire',conforme:'Conforme au critère',ecart:'Écart à examiner'};

const engineeringAcceptanceModes = {
  analysis:'Calcul ou revue du dossier',
  simulation:'Simulation',
  physical:'Robot ou pièce physique'
};
const engineeringAcceptanceHistoryLimit = 10;
const engineeringAcceptanceConfigurationLimit = 600;
const engineeringAcceptanceEvidenceLimit = 2400;

// Les seuils proviennent du cahier des charges AU-01, révision B.
const engineeringRequirements = [
  ['F01','Encombrement',true,'Assemblage complet ≤ 250 × 220 × 150 mm.',['analysis','physical']],
  ['F02','Masse',true,'Assemblage complet avec alimentation ≤ 2 kg.',['physical']],
  ['F03','Vitesse',true,'Vitesse commandée ≤ 0,20 m/s. Le protocole relève aussi la vitesse réelle sur un segment mesuré.',['simulation','physical']],
  ['F04','Lecture invalide ou périmée',true,'Arrêt commandé sur lecture invalide ou d’âge > 100 ms. Aucun redémarrage automatique.',['simulation','physical']],
  ['F05','Coupure indépendante',true,'Coupure accessible indépendante du logiciel. Alimentation nominale ≤ 12 V CC.',['analysis','physical']],
  ['F06','Arrêt devant une cible fixe',true,'Dix essais sans contact à ≤ 0,20 m/s, avec distance finale ≥ 50 mm à chaque essai. Cible plane, opaque, fixe, largeur ≥ 200 mm et hauteur couvrant le faisceau.',['simulation','physical']],
  ['F07','Trajectoire rectiligne',false,'Cinq trajets de 1 m avec écart latéral final absolu ≤ 100 mm à chaque essai.',['simulation','physical']],
  ['F08','Rotation sur place',false,'Cinq rotations de 90° avec erreur absolue ≤ 15° à chaque essai, mesurée indépendamment.',['simulation','physical']],
  ['F09','Autonomie',false,'20 min sur le cycle 30 s marche / 30 s arrêt, sans anomalie ni dépassement des limites du fabricant. Consigner les conditions et le relevé.',['analysis','physical']],
  ['F10','Impression et accès',true,'Pièces ≤ 230 × 200 mm et accès aux fixations et à la coupure.',['analysis','physical']],
  ['F11','Budget',false,'Composants ≤ 200 € TTC, hors imprimante, outils et livraison. Nomenclature et prix datés.',['analysis']],
  ['F12','Reproductibilité du dossier',true,'Plans, nomenclature, schéma, code versionné et résultats identifiables.',['analysis']]
];


const engineeringProjectRubric = [
  ['science','Compréhension scientifique',4],['design','Conception et dimensionnement',4],
  ['program','Programmation et intégration',3],['build','Réalisation technique',3],
  ['test','Tests, sécurité et fiabilité',4],['document','Documentation et argumentation',2]
];
const engineeringProofs = [
  ['theory','Validation théorique','Calcul vérifié, hypothèses et référence.'],
  ['simulation','Simulation réussie','Modèle et réglages, résultat attendu et observé.'],
  ['physical','Réalisation physique testée','Date, configuration, conditions, mesures et critère respecté.']
];
const engineeringFieldLimit=16000;

const engineeringProjectCatalog = Object.freeze([
  {id:'au-01',year:1,title:'Robot mobile explorateur',status:'prototype',goal:'Concevoir un robot différentiel et documenter sa réception.'},
  {id:'au-02',year:2,title:'Bras robotisé',status:'planned',goal:'Étudier cinématique, actionnement et commande.'},
  {id:'au-03',year:3,title:'Robot explorateur autonome',status:'planned',goal:'Intégrer perception, localisation et navigation.'},
  {id:'au-04',year:4,title:'Quadrupède ou manipulateur avancé',status:'planned',goal:'Étudier commande multiaxe et intégration avancée.'},
  {id:'au-05',year:5,title:'Robot personnel original',status:'planned',goal:'Conduire un projet original avec validation argumentée.'}
].map(Object.freeze));

function engineeringProjectDefinition(id) {
  const entry=engineeringProjectCatalog.find(project=>project.id===id);
  if(!entry||entry.status!=='prototype')return null;
  return {...entry,missions:engineeringMissions,fields:engineeringProjectFields,trials:engineeringTrials,requirements:engineeringRequirements,rubric:engineeringProjectRubric,proofs:engineeringProofs};
}

function engineeringProjectCatalogPanel() {
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML=`<h3>Projets du cursus mécatronique</h3><p>Les projets annoncés ne sont pas encore des dossiers de fabrication disponibles.</p>
    ${engineeringProjectCatalog.map(project=>`<details><summary>${e(project.id.toUpperCase())} · Année ${project.year} · ${e(project.title)}</summary><p>${e(project.goal)}</p><p>${project.status==='prototype'?'Dossier préliminaire accessible ci-dessous ; réception non effectuée.':'Projet prévu · missions et ressources à élaborer.'}</p></details>`).join('')}`;
  return panel;
}


function validEngineeringProjects(value) {
  const validMap=(map,test)=>map===undefined||Boolean(map&&typeof map==='object'&&!Array.isArray(map)
    &&Object.entries(map).every(([key,entry])=>test(key,entry)));
  const validText=text=>typeof text==='string'&&text.length<=engineeringFieldLimit;
  return validMap(value,(id,record)=>{
    const def=engineeringProjectDefinition(id);
    return Boolean(def&&record&&typeof record==='object'&&!Array.isArray(record)
    &&Object.keys(record).every(key=>['fields','missions','proofs','grades','trials','acceptance'].includes(key))
    &&validMap(record.fields,(key,text)=>def.fields.some(([known])=>known===key)&&validText(text))
    &&validMap(record.missions,(key,row)=>/^[1-9][0-9]*$/.test(key)&&Number(key)<=def.missions.length&&row&&validText(row.evidence)&&typeof row.completed==='boolean'&&(!row.completed||Boolean(row.evidence.trim())))
    &&validMap(record.proofs,(key,text)=>def.proofs.some(([known])=>known===key)&&validText(text))
    &&validMap(record.trials,(key,modes)=>def.trials.some(([known])=>known===key)
      &&validMap(modes,(mode,trial)=>['simulation','physical'].includes(mode)&&trial
        &&Object.hasOwn(engineeringTrialOutcomes,trial.outcome)
        &&validText(trial.criterion)&&validText(trial.evidence)
        &&(trial.outcome==='pending'||Boolean(trial.criterion.trim()&&trial.evidence.trim()))))
    &&validMap(record.acceptance,(key,modes)=>{
      const requirement=def.requirements.find(([id])=>id===key);
      return Boolean(requirement&&validMap(modes,(mode,entries)=>requirement[4].includes(mode)
        &&Array.isArray(entries)&&entries.length>0&&entries.length<=engineeringAcceptanceHistoryLimit
        &&entries.every(validEngineeringAcceptanceEntry)));
    })
    &&validMap(record.grades,(key,grade)=>['initial','revised'].includes(key)&&grade&&typeof grade==='object'&&!Array.isArray(grade)
      &&Object.keys(grade).length===def.rubric.length
      &&def.rubric.every(([criterion,,max])=>Number.isFinite(grade[criterion])&&grade[criterion]>=0&&grade[criterion]<=max)));
  });
}

function engineeringProject(id=engineeringProjectKey) {
  if(!engineeringProjectDefinition(id))return {};
  return S.engineeringProjects?.[id]||{};
}

function saveEngineeringProject(update,id=engineeringProjectKey) {
  if(!engineeringProjectDefinition(id)||!update||typeof update!=='object'||Array.isArray(update))return false;
  const engineeringProjects={...S.engineeringProjects,[id]:{...engineeringProject(id),...update}};
  return validEngineeringProjects(engineeringProjects)&&auditSave({engineeringProjects});
}

function engineeringGradeTotal(grade,projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  return grade&&def ? def.rubric.reduce((sum,[key])=>sum+grade[key],0) : undefined;
}

function engineeringProjectSummary() {
  const record=engineeringProject();
  const total=Object.values(record.missions||{}).filter(mission=>mission.completed).length;
  return `<section class="card engineering-project-summary"><h3>${curriculumBadge()}<button class="title-action" type="button" data-campus-click="showSpace|Hangar robotique">AU-01 · Robot mobile explorateur</button></h3>
    <p>${total} / ${engineeringMissions.length} missions documentées</p>
    <ul>${engineeringProofs.map(([key,label])=>`<li>${e(label)} · ${record.proofs?.[key]?.trim()?'preuve consignée':'à documenter'}</li>`).join('')}</ul>
    <p>Note initiale : ${record.grades?.initial?labNumber(engineeringGradeTotal(record.grades.initial),2)+' / 20':'à renseigner'} · Après révision : ${record.grades?.revised?labNumber(engineeringGradeTotal(record.grades.revised),2)+' / 20':'à renseigner'}</p></section>`;
}

function validEngineeringAcceptanceEntry(entry) {
  return Boolean(entry&&typeof entry==='object'&&!Array.isArray(entry)
    &&Object.keys(entry).length===4&&typeof entry.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(entry.date)
    &&typeof entry.outcome==='string'&&Object.hasOwn(engineeringTrialOutcomes,entry.outcome)
    &&typeof entry.configuration==='string'&&entry.configuration.length<=engineeringAcceptanceConfigurationLimit
    &&typeof entry.evidence==='string'&&entry.evidence.length<=engineeringAcceptanceEvidenceLimit
    &&(entry.outcome==='pending'||Boolean(entry.configuration.trim()&&entry.evidence.trim())));
}

function saveEngineeringAcceptance(projectId, requirementId, mode, entry) {
  const definition=engineeringProjectDefinition(projectId);
  const requirement=definition?.requirements.find(([id])=>id===requirementId);
  if(!requirement?.[4].includes(mode)||!validEngineeringAcceptanceEntry(entry))return false;
  const before=engineeringProject(projectId).acceptance||{};
  const row=before[requirementId]||{};
  const entries=[...(row[mode]||[]),entry].slice(-engineeringAcceptanceHistoryLimit);
  const acceptance={...before,[requirementId]:{...row,[mode]:entries}};
  return saveEngineeringProject({acceptance},projectId);
}

function engineeringAcceptanceSummary(modes, rows) {
  return modes.map(mode=>{
    const outcome=rows?.[mode]?.at(-1)?.outcome||'pending';
    return engineeringAcceptanceModes[mode]+' · '+engineeringTrialOutcomes[outcome];
  }).join(' / ');
}

function engineeringAcceptanceHistory(entries) {
  return [...entries].reverse().map(entry=>`<li><strong>${e(entry.date)} · ${e(engineeringTrialOutcomes[entry.outcome])}</strong>
    <p>${e(entry.configuration)}</p><p>${e(entry.evidence)}</p></li>`).join('');
}

function engineeringAcceptancePanel(projectId=engineeringProjectKey) {
  const definition=engineeringProjectDefinition(projectId);
  const panel=document.createElement('section');
  panel.className='card engineering-validation';
  panel.id='engineering-acceptance';
  panel.tabIndex=-1;
  const recorded=engineeringProject(projectId).acceptance||{};
  panel.innerHTML=`<h3>Exigences F01–F12</h3>
    <p>Consigne la version, les conditions, le résultat et la décision pour chaque type de preuve. Exemple : une trace simulée peut confirmer une décision dans le modèle ; elle ne décrit pas un mouvement observé. Si tu travailles uniquement sur le dossier ou la simulation, conserve la preuve physique « À faire ».</p>
    ${definition.requirements.map(([id,label,required,criterion,modes])=>`
      <details data-engineering-requirement="${id}" class="engineering-trial">
        <summary>${id} · ${e(label)} <small data-requirement-summary>${e(engineeringAcceptanceSummary(modes,recorded[id]))}</small></summary>
        <p><strong>${required?'Obligatoire':'Souhaitable'}</strong> · ${e(criterion)}</p>
        ${modes.map(mode=>{
          const entries=recorded[id]?.[mode]||[];
          const prior=entries.at(-1);
          return `<form data-acceptance-mode="${mode}">
            <fieldset><legend>${e(engineeringAcceptanceModes[mode])}</legend>
              <label class="engineering-field">Configuration et conditions<textarea name="configuration" maxlength="${engineeringAcceptanceConfigurationLimit}" rows="3">${e(prior?.configuration)}</textarea></label>
              <label class="engineering-field">Résultat et référence de la preuve<textarea name="evidence" maxlength="${engineeringAcceptanceEvidenceLimit}" rows="3">${e(prior?.evidence)}</textarea></label>
              <p><label>Décision <select name="outcome">${Object.entries(engineeringTrialOutcomes).map(([outcome,text])=>
                `<option value="${outcome}" ${prior?.outcome===outcome?'selected':''}>${e(text)}</option>`).join('')}</select></label></p>
              <button>Enregistrer la preuve</button><p role="status"></p>
              <details><summary data-acceptance-count>Historique (${entries.length})</summary><ol data-acceptance-history>${engineeringAcceptanceHistory(entries)}</ol></details>
            </fieldset>
          </form>`;
        }).join('')}
      </details>`).join('')}`;
  panel.querySelectorAll('form').forEach(form=>form.onsubmit=event=>{
    event.preventDefault();
    const details=form.closest('[data-engineering-requirement]');
    const id=details.dataset.engineeringRequirement;
    const mode=form.dataset.acceptanceMode;
    const fields=new FormData(form);
    const entry={
      configuration:fields.get('configuration').trim(),evidence:fields.get('evidence').trim(),
      outcome:fields.get('outcome'),date:localStudyDate()
    };
    if(!validEngineeringAcceptanceEntry(entry)){
      form.querySelector('[role=status]').textContent='Indique la configuration et le résultat avant de conclure.';
      return;
    }
    const saved=saveEngineeringAcceptance(projectId,id,mode,entry);
    if(saved){
      const row=engineeringProject(projectId).acceptance[id];
      const modes=definition.requirements.find(([key])=>key===id)[4];
      details.querySelector('[data-requirement-summary]').textContent=engineeringAcceptanceSummary(modes,row);
      form.querySelector('[data-acceptance-count]').textContent='Historique ('+row[mode].length+')';
      form.querySelector('[data-acceptance-history]').innerHTML=engineeringAcceptanceHistory(row[mode]);
    }
    engineeringProjectStatus(form,'Preuve enregistrée.',saved);
  });
  return panel;
}

function engineeringProjectStatus(form,text,successful) {
  form.querySelector('[role=status]').textContent=successful?text:'Enregistrement impossible sur cet appareil.';
}

function engineeringProjectFieldsPanel(workspace, projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  const fields=engineeringProject(projectId).fields||{};
  const selected=workspace==='Bureau d’études'?def.fields.slice(0,5):def.fields.slice(5);
  const panel=document.createElement('section');
  panel.className='card engineering-project-fields';
  panel.innerHTML=`<h3>${workspace==='Bureau d’études'?'Dossier de conception':'Journal et portfolio'}</h3>
    <form>${selected.map(([key,label])=>`<label class="engineering-field">${e(label)}<textarea name="${key}" maxlength="${engineeringFieldLimit}" rows="4">${e(fields[key])}</textarea></label>`).join('')}
    <button>Enregistrer le dossier</button><p role="status"></p></form>`;
  panel.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const updated={...engineeringProject(projectId).fields,...Object.fromEntries(new FormData(form))};
    engineeringProjectStatus(form,'Dossier enregistré.',saveEngineeringProject({fields:updated},projectId));
  };
  return panel;
}

function engineeringMissionsPanel(projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  const panel=document.createElement('section');
  const records=engineeringProject(projectId).missions||{};
  panel.className='card';
  panel.innerHTML=`<h3>Missions (${def.missions.length})</h3>${def.missions.map(([name,task,evidence],index)=>{
    const record=records[index+1];
    return `<details class="engineering-mission"><summary>${index+1}. ${e(name)}${record?.completed?' ✓':''}</summary>
      <p>${e(task)}</p><p><strong>Pièce attendue</strong> · ${e(evidence)}</p><button type="button" data-mission-lesson="${index}">Ouvrir la leçon associée</button>
      <form data-mission="${index+1}"><label class="engineering-field">Preuve ou observation<textarea name="evidence" maxlength="${engineeringFieldLimit}" rows="3">${e(record?.evidence)}</textarea></label>
        <label><input name="completed" type="checkbox" ${record?.completed?'checked':''}> Mission documentée</label>
        <p><button>Enregistrer la mission</button></p><p role="status"></p></form></details>`;
  }).join('')}`;
  panel.querySelectorAll('[data-mission-lesson]').forEach(button=>button.onclick=()=>{
    curriculumLesson(def.missions[Number(button.dataset.missionLesson)][3])?.open();
  });
  panel.querySelectorAll('form').forEach(form=>form.onsubmit=event=>{
    event.preventDefault();
    const fields=new FormData(form), evidence=fields.get('evidence').trim(), completed=fields.has('completed');
    if(completed&&!evidence){
      form.querySelector('[role=status]').textContent='Ajoute une preuve ou une observation pour marquer la mission documentée.';
      return;
    }
    const key=form.dataset.mission;
    const missions={...engineeringProject(projectId).missions,[key]:{evidence,completed}};
    const saved=saveEngineeringProject({missions},projectId);
    if(saved)form.closest('details').querySelector('summary').textContent=key+'. '+def.missions[Number(key)-1][0]+(completed?' ✓':'');
    engineeringProjectStatus(form,'Mission enregistrée.',saved);
  });
  return panel;
}

function engineeringValidationPanel(projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  const panel=document.createElement('section');
  panel.className='card engineering-validation';
  const recorded=engineeringProject(projectId).trials||{};
  panel.innerHTML=`<h3>Carnet des essais généraux ${e(projectId.toUpperCase())}</h3>
    <p>Fixe le seuil et les conditions avant l’essai. Consigne la configuration, les résultats et le lien vers les preuves. Les résultats d’un modèle et ceux du robot sont des traces distinctes.</p>
    ${def.trials.map(([id,label,description])=>`<details class="engineering-trial">
      <summary>${e(label)}</summary><p>${e(description)}</p>
      ${[['simulation','Simulation'],['physical','Robot ou pièce physique']].map(([mode,modeLabel])=>{
        const prior=recorded[id]?.[mode];
        return `<form data-engineering-trial="${id}" data-trial-mode="${mode}">
          <fieldset><legend>${modeLabel}</legend>
            <label class="engineering-field">Critère et conditions d’essai<textarea name="criterion" maxlength="${engineeringFieldLimit}" rows="3">${e(prior?.criterion)}</textarea></label>
            <label class="engineering-field">Mesures, date et configuration<textarea name="evidence" maxlength="${engineeringFieldLimit}" rows="3">${e(prior?.evidence)}</textarea></label>
            <p><label>Conclusion <select name="outcome">${Object.entries(engineeringTrialOutcomes).map(([outcome,text])=>
              `<option value="${outcome}" ${prior?.outcome===outcome?'selected':''}>${text}</option>`).join('')}</select></label></p>
            <button>Enregistrer l’essai</button><p role="status"></p></fieldset>
        </form>`;
      }).join('')}</details>`).join('')}`;
  panel.querySelectorAll('form').forEach(form=>form.onsubmit=event=>{
    event.preventDefault();
    const {engineeringTrial:id,trialMode:mode}=form.dataset;
    const trial=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]));
    const status=form.querySelector('[role=status]');
    if (trial.outcome!=='pending'&&(!trial.criterion||!trial.evidence)) {
      status.textContent='Renseigne le critère et un résultat observable avant de conclure.';
      return;
    }
    const before=engineeringProject(projectId).trials;
    const trials={...before,[id]:{...before?.[id],[mode]:trial}};
    engineeringProjectStatus(form,'Essai enregistré.',saveEngineeringProject({trials},projectId));
  });
  return panel;
}

function engineeringProjectEvaluation(projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  const panel=document.createElement('section'), record=engineeringProject(projectId);
  const maximum=def.rubric.reduce((sum,[,,max])=>sum+max,0);
  panel.className='card';
  panel.innerHTML=`<h3>Preuves et évaluation du projet</h3><form id="engineering-proofs">
      ${def.proofs.map(([key,label,help])=>`<label class="engineering-field">${e(label)}<small>${e(help)}</small>
        <textarea name="${key}" maxlength="${engineeringFieldLimit}" rows="3">${e(record.proofs?.[key])}</textarea></label>`).join('')}
      <button>Enregistrer les preuves</button><p role="status"></p></form>
    <div class="grid">${[['initial','Première évaluation'],['revised','Après correction et révision']].map(([stage,label])=>`<form class="engineering-grade" data-stage="${stage}">
      <fieldset><legend>${label}</legend>${def.rubric.map(([key,criterion,max])=>`<label class="engineering-criterion"><span>${e(criterion)} / ${max}</span>
        <input type="number" step="0.25" min="0" max="${max}" name="${key}" required value="${e(record.grades?.[stage]?.[key])}"></label>`).join('')}
      <p>Total sur ${maximum} · <output>${e(engineeringGradeTotal(record.grades?.[stage],projectId) ?? '—')}</output></p>
      <button>Enregistrer l’évaluation</button><p role="status"></p></fieldset></form>`).join('')}</div>
    <button type="button" id="engineering-export-project">Exporter le portfolio ${e(projectId.toUpperCase())}</button>`;
  panel.querySelector('#engineering-proofs').onsubmit=event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const proofs=Object.fromEntries([...new FormData(form)].map(([key,text])=>[key,text.trim()]));
    engineeringProjectStatus(form,'Preuves enregistrées.',saveEngineeringProject({proofs},projectId));
  };
  panel.querySelectorAll('.engineering-grade').forEach(form=>form.onsubmit=event=>{
    event.preventDefault();
    const stage=form.dataset.stage;
    const grade=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,Number(value)]));
    if(saveEngineeringProject({grades:{...engineeringProject(projectId).grades,[stage]:grade}},projectId)){
      form.querySelector('output').value=labNumber(engineeringGradeTotal(grade,projectId),2);
      engineeringProjectStatus(form,'Évaluation enregistrée.',true);
    }else engineeringProjectStatus(form,'',false);
  });
  panel.querySelector('#engineering-export-project').onclick=()=>downloadBackup({
    projet:projectId.toUpperCase(), titre:def.title, export:localStudyDate(),
    ...engineeringProject(projectId), grille:def.rubric, exigences:def.requirements
  },'academia-portfolio-'+projectId.toUpperCase()+'-'+localStudyDate()+'.json');
  return panel;
}

function engineeringTechnicalDossier(office) {
  const docs=office?[
    ['Dossier directeur et blocages','au-01-dossier-directeur.md'],
    ['Cahier des charges F01–F12','au-01-cahier-des-charges.md'],
    ['Architecture','au-01-architecture.md'],
    ['Composants et budget provisoire','au-01-composants.md'],
    ['Plateau CAO','au-01-chassis.md'],
    ['Macro FreeCAD du plateau','au-01-chassis.FCMacro'],
    ['Supports et coupon de montage','au-01-supports.md'],
    ['Télécharger la macro FreeCAD des supports','au-01-supports.FCMacro',true],
    ['Architecture électrique','au-01-electrique.md'],
    ['Alimentation, coupure et protections','au-01-puissance.md'],
    ['Télécharger le schéma KiCad de puissance','au-01-puissance.kicad_sch',true],
    ['Télécharger le schéma KiCad du diagnostic','au-01-interfaces-diagnostic.kicad_sch',true]
  ]:[
    ['Dossier directeur et blocages','au-01-dossier-directeur.md'],
    ['Guide de fabrication','au-01-fabrication.md'],
    ['Firmware de diagnostic','au01/README.md'],
    ['Automate C++','au01/Controller.h'],
    ['Contrôle de la mesure de distance','au01/RangeSampler.h'],
    ['Transport I²C du capteur','au01/Vl53l0xShot.h'],
    ['Sketch Arduino inactif','au01/au01.ino'],
    ['Tests hôte de l’automate','au01/test_controller.cpp'],
    ['Tests hôte du diagnostic de distance','au01/test_ranging.cpp'],
    ['Protocoles F01–F12 et dépannage','au-01-essais.md']
  ];
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML=`<h3>Dossier technique AU-01 · Révision D</h3>
    <p>Le plateau, les supports et leur dégagement nominal sont vérifiés dans FreeCAD. Le diagnostic du capteur a été compilé pour Arduino Uno avec des sorties moteur maintenues à LOW. La réception mécanique, électrique et logicielle du robot reste à effectuer.</p>
    <ul>${docs.map(([label,path,download])=>`<li><a href="docs/${path}" ${download?'download':'target="_blank" rel="noopener"'}>${e(label)}</a></li>`).join('')}</ul>
    <p>Après la mise en cache de l’application, les documents intégrés sont accessibles hors connexion. Tu peux étudier sur dossier, sans fabrication ni achat : justifie le calcul, identifie son domaine puis consigne la trace de simulation séparément. Les essais physiques ne sont renseignés dans le hangar que s’ils ont réellement été effectués ; sinon leur verdict reste ouvert.</p>
    <p><strong>Travail attendu :</strong> ${office?'justifier les hypothèses, comparer les composants, contrôler les interfaces et consigner les décisions dans le dossier de conception.':'suivre les portes de validation du guide, conserver les résultats négatifs et distinguer simulation et mesures physiques dans les missions et le journal.'}</p>`;
  return panel;
}

function showEngineeringWorkspace(name,projectId=engineeringProjectKey) {
  const def=engineeringProjectDefinition(projectId);
  if(!def)return;
  const office=name==='Bureau d’études';
  const other=office?'Hangar robotique':'Bureau d’études';
  v.innerHTML=`<button type="button" data-campus-click="go|11">Retour aux espaces</button><h2>${curriculumBadge()}${e(name)}</h2>
    <p>${e(def.id.toUpperCase())} · ${e(def.title)}</p>
    <details class="card"><summary>Consignes du banc et de l’atelier</summary>
      <p>Commence en simulation. Pour un essai physique, utilise une source basse tension protégée, une coupure accessible et une zone sans tiers. Coupe l’alimentation avant une modification et immobilise le châssis pour le premier essai avec les roues dégagées.</p>
      <p>Pour l’Ender-3 V3 Plus, imprime d’abord un coupon. Évite les pièces chaudes et mobiles, laisse refroidir les pièces avant manipulation et suis la notice de la machine.</p>
      <p><a href="${e(engineeringSources.drive[3])}" target="_blank" rel="noopener">Documentation d’un pilote de moteur</a> · <a href="${e(engineeringSources.printer[3])}" target="_blank" rel="noopener">Documentation Creality</a></p>
    </details><p><button type="button" id="engineering-other-space">${e(other)}</button> <button type="button" data-campus-click="showSpace|Banc d’essai">Banc d’essai</button></p>`;
  v.querySelector('#engineering-other-space').onclick=()=>showSpace(other,projectId);
  if(office&&projectId===engineeringProjectKey)v.insertAdjacentHTML('beforeend',`<section class="card"><h3>Coupon paramétrique AU-01</h3>
    <p>Trois ouvertures de 10,15 mm, 10,25 mm et 10,35 mm pour comparer les jeux avec une patte de 10 mm. Dans FreeCAD, crée ou ouvre la macro, exécute-la puis enregistre le document en FCStd. Les cellules de la feuille Dimensions pilotent le modèle.</p>
    <p><a href="models/au01-coupon.FCMacro" download>Télécharger la macro FreeCAD du coupon</a></p>
    <p>Vérifie le profil choisi dans le trancheur et mesure le coupon refroidi avant de reporter les jeux au châssis.</p></section>`);
  v.append(engineeringProjectCatalogPanel());
  if(projectId===engineeringProjectKey)v.append(engineeringTechnicalDossier(office));
  if(!office&&def.id===engineeringProjectKey)v.append(dobbyAu01Panel());
  v.append(engineeringProjectFieldsPanel(name,projectId));
  if(!office){
    v.append(engineeringMissionsPanel(projectId),engineeringAcceptancePanel(projectId),engineeringValidationPanel(projectId));
    v.append(engineeringProjectEvaluation(projectId));
    v.insertAdjacentHTML('beforeend',engineeringExamSummary());
  }
}
