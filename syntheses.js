const writtenProjects = [
  {"id":"litterature-cycle1-examen","title":"Littérature · Cycle I · Examen écrit (2 heures)","question":"Corpus original pour cette épreuve : « Au seuil, la voyageuse posa sa lettre. Chaque soir, la maison attendait. Un enfant demanda : Reviendra-t-elle ? Nul ne répondit. » A (20 min) : distinguer récit, oralité et fiction ; relever deux conventions formelles. B (30 min) : réécrire la scène du point de vue de l’enfant, puis en liste fragmentaire ; comparer les effets. C (20 min) : proposer deux interprétations de l’attente et préciser les indices et limites. D (50 min) : rédiger un commentaire autonome de 400 à 600 mots, avec problématique, citations, analyse et conclusion nuancée. Mobiliser au moins deux notions du cycle.","rubric":["A : distinctions conceptuelles 2 ; indices formels 2 · 4 points","B : deux transformations 3 ; comparaison justifiée 2 · 5 points","C : hypothèses 2 ; indices et limites 2 · 4 points","D : problématique 1 ; citations 2 ; analyse 2 ; organisation 1 ; nuance 1 · 7 points"],"correction":"A : la succession des actions et la voix narrative soutiennent une lecture de récit ; le dialogue représente une parole sans prouver une transmission orale. La fiction ne se déduit pas de la seule forme. B : une version limitée à l’enfant ne peut affirmer les intentions de la voyageuse ; une liste peut juxtaposer lettre, seuil, silence et attente. Comparer temporalité et distribution du savoir. C : attente d’un retour ou incertitude liée à une séparation ; la question de l’enfant et le silence soutiennent ces hypothèses sans établir la cause. D : problématique possible : comment le texte construit-il une attente sans résoudre l’incertitude ? Analyser la personnification, la répétition temporelle et le dialogue sans réponse ; organiser les arguments du cadre narratif vers les effets du silence. Une autre lecture étayée est recevable. Réviser chaque critère avant la seconde copie."},
  {"id":"philosophie-cycle1-examen","title":"Philosophie · Cycle I · Examen écrit (2 heures)","question":"Examiner une conviction personnelle à l’aide de plusieurs méthodes. A (20 min) : formuler une conviction, distinguer faits et normes, construire une problématique. B (30 min) : poser deux questions socratiques et un contre-exemple ; reformuler la conviction. C (30 min) : mobiliser l’articulation étude-réflexion des Entretiens 2.15 et distinguer conditions nécessaires et suffisantes dans un modèle explicite. D (40 min) : rédiger une synthèse argumentée de 400 à 600 mots, distinguer validité et vérité, considérer une objection et préciser les limites de la conclusion.","rubric":["A : problématisation et distinction fait/norme · 4 points","B : questions pertinentes, contre-exemple et révision · 5 points","C : contextualisation des deux méthodes et application justifiée · 5 points","D : cohérence logique 2 ; objection 2 ; conclusion nuancée 2 · 6 points"],"correction":"Exemple non exclusif : « Une règle identique pour tous est toujours juste. » A : distinguer égalité de traitement observable et jugement de justice ; demander si une règle uniforme peut produire une inégalité d’accès. B : préciser juste et toujours ; envisager une personne qui nécessite un aménagement ; reformuler sans abandonner arbitrairement l’égalité. C : comparer règle apprise et application réfléchie (Entretiens 2.15) ; dans un modèle d’accès défini, distinguer présence d’une rampe nécessaire pour un parcours donné et ensemble de conditions suffisantes ; ne pas assimiler ce modèle moderne à la doctrine bouddhique. D : expliciter prémisses et conclusion, vérifier la validité indépendamment de la vérité des prémisses ; examiner le risque de favoritisme et proposer des critères publics d’aménagement. Une conclusion différente est recevable si elle est argumentée et contextualisée. Reprendre chaque critère du barème avant de rédiger la seconde copie."},
  {"id":"histoire-cycle1-examen","title":"Histoire · Cycle I · Examen écrit (2 heures)","question":"A (4 points, 20 min) : définir divergence, mobilité logistique, domestication et stratigraphie. B (6 points, 30 min) : données fictives : deux âges de 120 ± 10 ka et 135 ± 8 ka ; calculer les intervalles et leur intersection. Une proportion passe de 30 à 45 % : calculer la variation en points et relative, puis expliquer une limite. C (4 points, 30 min) : deux couches distinctes contiennent des dents indiquant des chasses de printemps et d’automne. Distinguer observation et hypothèse, proposer deux scénarios et un contrôle indépendant. D (6 points, 40 min) : en 400 à 600 mots, discuter dans quelle mesure sédentarisation et domestication transforment les sociétés humaines. Mobiliser trois dossiers du cycle.","rubric":["A : quatre définitions exactes et distinctes · 4 points","B : intervalles et intersection 3 ; variations 2 ; limite 1 · 6 points","C : observation 1 ; deux scénarios 2 ; contrôle 1 · 4 points","D : connaissances 2 ; preuves 2 ; nuance 1 ; argumentation 1 · 6 points"],"correction":"A : divergence = séparation de lignées ; mobilité logistique = sorties spécialisées depuis une base ; domestication = transformation héréditaire de populations sous influence humaine ; stratigraphie = étude des dépôts et de leurs relations. B : 120−10=110, 120+10=130 ; 135−8=127, 135+8=143 ka. Intersection : max(110,127)=127 à min(130,143)=130 ka, largeur 3 ka. Ce recouvrement ne prouve pas une identité d’âge. Variation : 45−30=15 points ; 15÷30×100=50 %. Une proportion de restes ne mesure pas directement une proportion alimentaire. C : indices de chasse à deux saisons ; résidence prolongée ou retours distincts ; tester par stratigraphie fine et autres indicateurs saisonniers. D : distinguer résidence durable, culture et domestication ; mobiliser Hayonim, Tianluoshan et Çatalhöyük, par exemple. Discuter stockage, travail, coopération et santé sans supposer une trajectoire universelle ni une centralisation nécessaire. Conclure en répondant à la question et en explicitant les limites des preuves."},
  {
    id:'histoire', title:'Histoire · Un document peut-il expliquer un changement ?',
    question:'Compare une tablette administrative d’Uruk et une inscription d’Auguste. En 700 à 1 000 mots, explique ce que chaque document montre du pouvoir et ce qu’il laisse hors champ. Choisis une affirmation politique et précise une source indépendante qui permettrait de la tester.',
    rubric:['Description contextualisée et référencement des deux documents · 6 points','Comparaison des usages et de leurs publics · 6 points','Limite et contrôle indépendant · 6 points','Organisation de l’argument · 2 points'],
    correction:'La tablette renseigne sur une pratique de comptabilité et ses catégories. Les Res Gestae organisent un récit public de l’autorité augustéenne. Ces documents n’ont ni les mêmes destinataires ni le même but. Une comparaison convaincante précise ce que chacun autorise à dire, puis ajoute par exemple des inscriptions non autobiographiques et des données sur l’administration des provinces.'
  },
  {
    id:'humanites', title:'Humanités · Un argument et sa mise en récit',
    question:'Compare l’Apologie et Le Loup et l’Agneau. Distingue les raisons fournies par les personnages et les moyens dont ils disposent pour imposer l’issue de la discussion. En 600 à 900 mots, reconstitue un argument, formule une objection et analyse deux choix d’écriture.',
    rubric:['Reconstruction logique · 5 points','Deux détails textuels analysés · 6 points','Comparaison et objection · 7 points','Clarté et références · 2 points'],
    correction:'Une réponse peut comparer la justification du refus de se taire et la succession des griefs du Loup. Montre ce que changent le cadre judiciaire et la morale placée en tête. L’objection doit viser une prémisse précise. Par exemple, reconnaître la valeur de l’examen ne démontre pas que le silence exclut tout examen écrit ou privé.'
  },
  {
    id:'sciences', title:'Sciences · Concevoir un test et interpréter la mesure',
    question:'Une équipe teste si un mouvement périodique affiché à l’écran change la précision d’une tâche visuelle. Propose un protocole comparant deux fréquences, une méthode pour vérifier la période et une mesure de performance. Indique une explication concurrente et le contrôle correspondant.',
    rubric:['Hypothèse et contrôle des conditions · 6 points','Mesure de la période et unités · 4 points','Mesure et analyse de la performance · 6 points','Biais, limites et reproductibilité · 4 points'],
    correction:'On peut comparer des groupes affectés au hasard, avec un affichage dont seule la fréquence change. Mesurer le temps de dix cycles et diviser par dix limite une partie de l’imprécision du chronométrage. Un même test de cibles et une durée commune rendent les scores comparables. La luminosité, l’ordre de passage et la fatigue sont des explications concurrentes à contrôler.'
  },
  {
    id:'economie-langue', title:'Économie et chinois · Échanger et normaliser',
    question:'Rédige une note de 500 à 800 mots sur une norme commune qui facilite les échanges. Appuie-toi sur une fonction de la monnaie et sur un exemple tiré du cours Qin ou Han. Propose une trace qui aiderait à vérifier l’application locale de la norme. Ajoute en annexe un échange bref de présentation en mandarin avec traduction et pinyin.',
    rubric:['Fonction de la monnaie et mécanisme de coordination · 6 points','Contexte Qin ou Han et vérification documentaire · 7 points','Échange, pinyin et traduction · 5 points','Structure et références · 2 points'],
    correction:'Une unité de compte commune améliore la comparabilité des prix. Une mesure normalisée peut faciliter l’administration sans impliquer une adoption uniforme. Compare des objets ou documents datés provenant de plusieurs lieux et distingue norme annoncée et pratique observée. Annexe possible : Nǐ hǎo! Nǐ jiào shénme míngzi? — Wǒ jiào Ānnà.'
  }
];

function showWrittenProjects() {
  rememberCampusRoute('projects');
  v.innerHTML = '<button onclick="showAssessments()">Retour aux évaluations</button><h2>Travaux de synthèse · Année 1</h2><p>Prépare les travaux à ton rythme, relis les leçons et compare ton brouillon avec le barème et le plan indicatif. Le Carnet conserve tes brouillons.</p>'+
    writtenProjects.map(project => `<article class="card"><details><summary>${project.title}</summary>
      <p>${project.question}</p><h3>Barème sur 20</h3><ul>${project.rubric.map(item=>`<li>${item}</li>`).join('')}</ul>
      <label for="project-${project.id}">Mon brouillon</label>
      <textarea id="project-${project.id}" data-project="${project.id}" rows="7">${e(S.notes['synthese:'+project.id])}</textarea>
      ${['histoire-cycle1-examen','philosophie-cycle1-examen','litterature-cycle1-examen'].includes(project.id)?'<label for="exam-first-'+project.id+'">Note initiale sur 20 (autoévaluation ou correcteur)</label><textarea id="exam-first-'+project.id+'" data-project="'+project.id+'-note-initiale" rows="1">'+e(S.notes['synthese:'+project.id+'-note-initiale'])+'</textarea>':''}
      <details><summary>Lire le plan indicatif</summary><p>${project.correction}</p></details>
      ${['histoire-cycle1-examen','philosophie-cycle1-examen','litterature-cycle1-examen'].includes(project.id)?'<label for="exam-revised-'+project.id+'">Réponse après révision</label><textarea id="exam-revised-'+project.id+'" data-project="'+project.id+'-revision" rows="7">'+e(S.notes['synthese:'+project.id+'-revision'])+'</textarea><label for="exam-second-'+project.id+'">Note après révision sur 20</label><textarea id="exam-second-'+project.id+'" data-project="'+project.id+'-note-revisee" rows="1">'+e(S.notes['synthese:'+project.id+'-note-revisee'])+'</textarea>':''}
    </details></article>`).join('');
  v.querySelectorAll('[data-project]').forEach(input => {
    installSavedAnswer(input,'synthese:'+input.dataset.project);
  });
}

function noteTitle(key) {
  const examLabels={'synthese:litterature-cycle1-examen-note-initiale':'Examen littérature I · Note initiale','synthese:litterature-cycle1-examen-note-revisee':'Examen littérature I · Note révisée','synthese:litterature-cycle1-examen-revision':'Examen littérature I · Copie révisée','synthese:philosophie-cycle1-examen-note-initiale':'Examen philosophie I · Note initiale','synthese:philosophie-cycle1-examen-note-revisee':'Examen philosophie I · Note révisée','synthese:philosophie-cycle1-examen-revision':'Examen philosophie I · Copie révisée','synthese:histoire-cycle1-examen-note-initiale':'Examen histoire I · Note initiale','synthese:histoire-cycle1-examen-note-revisee':'Examen histoire I · Note révisée','synthese:histoire-cycle1-examen-revision':'Examen histoire I · Copie révisée'};
  if(examLabels[key])return examLabels[key];
  const project = writtenProjects.find(item => key==='synthese:'+item.id);
  if (project) return project.title;
  const target = lessonForNote(key);
  if (target) {
    if (key.endsWith(':seminaire-approfondi')) return 'Séminaire approfondi · '+target.lesson.title;
    if (key.endsWith(':seminaire')) return 'Séminaire · '+target.lesson.title;
    return target.lesson.title;
  }
  return key;
}

function examGrade(value){
 const raw=String(value??'').trim().replace(',','.');
 if(!/^\d+(?:\.\d+)?$/.test(raw))return undefined;
 const n=Number(raw);return Number.isFinite(n)&&n>=0&&n<=20?n:undefined;
}
function installSavedAnswer(input,key){
 const preview=document.createElement('div');preview.style.whiteSpace='pre-wrap';
 const button=document.createElement('button');button.type='button';
 const status=document.createElement('p');status.setAttribute('role','status');
 input.after(preview,button,status);
 let editing=!input.value.trim();
 function render(){input.hidden=!editing;preview.hidden=editing;preview.textContent=S.notes[key]||'';button.textContent=editing?'Enregistrer':'Modifier';}
 button.onclick=()=>{if(!editing){editing=true;render();input.focus();return;}
 const isExamGrade=/^synthese:(?:histoire|philosophie|litterature)-cycle1-examen-note-(initiale|revisee)$/.test(key);
 if(isExamGrade&&input.value.trim()&&examGrade(input.value)===undefined){status.textContent='Saisir une note comprise entre 0 et 20.';return;}
 const next={...S,notes:{...S.notes,[key]:input.value},noteDates:updatedNoteDates(key)};
 try{localStorage.au=JSON.stringify(next);S=next;editing=false;render();status.textContent='Réponse enregistrée.';}catch{status.textContent='Enregistrement impossible. Le texte reste dans le champ.';}
 };
 render();
}
