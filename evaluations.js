const synthesisQuestions = [
  ['histoire','mobilites','Deux couches d’un abri contiennent des traces de chasse, l’une d’automne et l’autre de printemps. Quelle conclusion est la plus solide ?', ['Le site a été occupé toute l’année sans interruption.','Le site a été utilisé à différentes saisons, possiblement au cours d’épisodes distincts.','Un même groupe est resté sur place entre les deux saisons.'],1,'Les indices renseignent sur les saisons d’utilisation. La continuité de résidence exige de relier les épisodes dans la stratigraphie.'],
  ['antiquite','auguste','Une inscription proclame le maintien des institutions. Quel contrôle aide à évaluer cette affirmation ?', ['Compter les titres cités.','Étudier uniquement le matériau de l’inscription.','Comparer les compétences officielles et le contrôle effectif du commandement.'],2,'Le vocabulaire de continuité doit être confronté au fonctionnement des institutions et aux ressources des acteurs.'],
  ['philosophie','socrate','Une personne accepte la valeur de l’examen de soi, mais estime qu’on peut le pratiquer par écrit. Quelle étape critique-t-elle ?', ['Le lien entre l’examen et la nécessité de parler.','La valeur de l’examen elle-même.','La présence de juges au procès.'],0,'Elle accepte provisoirement la finalité, puis discute le moyen jugé nécessaire.'],
  ['litterature','achebe','Deux récits décrivent le même événement. Le second tait les motifs des personnages. Quelle comparaison aide à interpréter ce changement ?', ['La longueur de tous les mots.','La date de lecture des deux textes.','Ce que chaque cadre permet au lecteur de connaître des acteurs.'],2,'Un cadre de récit sélectionne des informations. Comparer leurs conséquences sur la lecture rend cette sélection observable.'],
  ['physique','energie','Un objet se déplace en ligne droite à vitesse constante. Que peut-on dire du travail total des forces sur le trajet ?', ['Il vaut zéro.','Il est nécessairement positif.','Il est égal à la masse.'],0,'La norme de la vitesse ne change pas. L’énergie cinétique reste constante, donc le travail total est nul dans le modèle étudié.'],
  ['psychologie','methodes','Les étudiants qui relisent plus longtemps obtiennent de meilleures notes. Quel résultat permettrait de mieux isoler l’effet d’une méthode ?', ['Constater que les volontaires préfèrent la relecture.','Comparer deux groupes affectés au hasard, avec le même temps d’étude et le même test final.','Recruter uniquement des volontaires qui réussissent déjà.'],1,'L’affectation au hasard et la standardisation des conditions réduisent plusieurs explications concurrentes.'],
  ['economie','equilibre','À chaque prix, la quantité demandée augmente tandis que l’offre est inchangée. Quel changement décrit ce scénario ?', ['Une hausse qui suit la courbe de demande existante.','Une modification de la courbe d’offre.','Un déplacement de la courbe de demande.'],2,'La quantité demandée augmente à prix donné. Il faut donc modifier la demande du modèle, puis recalculer l’équilibre.'],
  ['logique','validite','Si un train est supprimé, le tableau indique une alerte. Le tableau indique une alerte. Comment tester « donc le train est supprimé » ?', ['Chercher un cas où l’alerte annonce seulement un retard.','Affirmer la conclusion plus clairement.','Vérifier que les deux phrases sont à la même voix.'],0,'Une alerte de retard fournit un cas où les deux prémisses sont vraies alors que la conclusion est fausse.'],
  ['chinois','tons','Quelle marque graphique indique le ton descendant sur cette syllabe ?', ['má','mà','mā'],1,'L’accent grave de mà correspond au quatrième ton en notation pinyin.']
];

function assessmentOptions() {
  const catalog = campusCatalog();
  const assessments = catalog.map(course => ({
    key: course.key,
    title: course.title,
    items: course.lessons.map((lesson, index) => ({course, lesson, index, quiz: historyQuiz(lesson), readingTarget: historyAssessmentGuidance[lesson.id] ? quizReadingTarget(lesson) : null}))
  }));
  const items = synthesisQuestions.map(([key, id, ...quiz]) => {
    const course = catalog.find(entry => entry.key === key);
    const index = course.lessons.findIndex(lesson => lesson.id === id);
    const readingTarget = key === 'histoire' ? 'lesson-section-5' : key === 'antiquite' ? 'lesson-section-1' : null;
    return {course, lesson: course.lessons[index], index, quiz, readingTarget};
  });
  const cycleCourse=catalog.find(c=>c.key==='histoire');
  const cycleItems=[["evolution-humaine","Deux lignées sont attestées à la même époque. Que démontre ce recouvrement ?",["Une filiation directe","Une coexistence chronologique","Un métissage certain"],1,"Le recouvrement temporel ne suffit pas à établir une rencontre ou un échange génétique."],["migrations-humaines","Convertir 0,065 Ma en ka.",["6,5 ka","65 ka","650 ka"],1,"1 Ma = 1000 ka ; 0,065 × 1000 = 65 ka."],["mobilites","Données fictives : 9 dents sur 15 indiquent une chasse automnale. Quelle proportion ?",["60 %","40 %","9 %"],0,"9 ÷ 15 × 100 = 60 %. Le dénominateur est le nombre de dents, non celui des animaux."],["neolithiques","Une proportion passe de 20 à 30 %. Quelle hausse relative ?",["10 %","50 %","150 %"],1,"30 − 20 = 10 points ; 10 ÷ 20 × 100 = 50 %."],["villages-neolithiques","Un monument collectif suffit-il à prouver un État ?",["Oui","Non","Seulement s’il est ancien"],1,"La coordination du travail ne démontre pas à elle seule une autorité centralisée."],["methodes-archeologiques","Une fosse recoupe un sol intact. Quel événement est plus récent ?",["La formation du sol","Le creusement de la fosse","Impossible à ordonner"],1,"Le creusement est postérieur au dépôt qu’il recoupe."]].map(([id,...quiz])=>{const index=cycleCourse.lessons.findIndex(l=>l.id===id);return {course:cycleCourse,lesson:cycleCourse.lessons[index],index,quiz};});
  const philosophyCourse=catalog.find(c=>c.key==='philosophie');
  const philosophyItems=[["introduction-philosophie","Une pratique majoritaire est-elle nécessairement juste ?",["Oui","Non, une justification normative est nécessaire","Oui si elle est ancienne"],1,"Un constat descriptif ne suffit pas à justifier une norme."],["socrate","Que montre une contradiction entre deux engagements ?",["Il faut examiner leur compatibilité","Les deux sont forcément faux","Toute discussion est inutile"],0,"La réfutation invite à examiner et éventuellement réviser les engagements."],["confucius","Quel rapport entre étude et réflexion illustre Entretiens 2.15 ?",["Elles s’excluent","Elles se complètent","La mémorisation suffit"],1,"Le passage met en garde contre chacune lorsqu’elle est séparée de l’autre."],["conditions","Dans un modèle où A et B sont conjointement nécessaires et suffisantes, A seule suffit-elle ?",["Oui","Non","Toujours si B est inconnue"],1,"La conjonction est suffisante, pas chaque condition isolée."],["aristote-raisonnement","Une conclusion vraie prouve-t-elle la validité de l’inférence ?",["Oui","Non","Seulement si une prémisse est vraie"],1,"La validité exclut tout contre-modèle avec prémisses vraies et conclusion fausse."],["doute-argumentation","Une observation compatible avec deux hypothèses permet-elle de trancher seule ?",["Oui","Non, il faut des éléments discriminants","Oui si une hypothèse plaît davantage"],1,"Une observation commune ne départage pas les explications concurrentes."]].map(([id,...quiz])=>{const index=philosophyCourse.lessons.findIndex(l=>l.id===id);return {course:philosophyCourse,lesson:philosophyCourse.lessons[index],index,quiz};});
  return [...assessments,...engineeringAssessments(), {key:'philosophie-cycle1-diagnostic',title:'Philosophie · Cycle I · Diagnostic de connaissances',items:philosophyItems}, {key:'histoire-cycle1-diagnostic',title:'Histoire · Cycle I · Diagnostic de connaissances',items:cycleItems}, {key:'synthese',title:'Bilan transversal de l’Année 1',items}];
}

function assessmentSection(options) {
  return `<section id="assessment-section" aria-labelledby="assessment-title">
    <h3 id="assessment-title" tabindex="-1">Évaluations</h3>
    <p>Les corrigés s’affichent à la fin du bilan.</p>
    <button data-campus-click="showWrittenProjects">Travaux de synthèse · Année 1</button>
    <div class="grid">${options.map(({key,title,items}) => {
      const saved = S.assessments?.[key];
      return `<article class="card"><h4><button class="title-action" data-assessment="${key}">${title}</button></h4><p>${items.length} questions</p>
      ${saved ? `<p>Dernier score : ${saved.last}/${saved.total} · Meilleur : ${saved.best}/${saved.total}</p>` : ''}
      </article>`;
    }).join('')}</div></section>`;
}

function showAssessments() {
  go(13);
  const heading = v.querySelector('#assessment-title');
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'center'});
}

function showAssessment(assessment, retry=false) {
  const {key,title,items,description}=assessment;
  const quizKey='bilan:'+key;
  const rows=items.map(({quiz})=>quiz);
  const last=currentQuizAttempts(quizKey,rows).at(-1);
  if(last&&!retry){showAssessmentResult(assessment,last.choices);return;}
  rememberCampusRoute('assessment',{key});
  v.innerHTML = `<button data-campus-click="showAssessments">Retour aux évaluations</button><h2 tabindex="-1">${title}</h2>
    <p>${e(description||'Choisis une réponse par question. Tu peux refaire ce bilan à tout moment.')}</p>
    <form id="assessment-form" class="card lesson">${items.map(({quiz:[question, choices]}, index) => `
      <fieldset><legend>${index+1}. ${question}</legend>
        ${choices.map((choice, value) => `<label class="quiz-option"><input type="radio" name="question-${index}" value="${value}" required> ${choice}</label>`).join('')}
      </fieldset>`).join('')}
      <button type="submit">Corriger mon bilan</button><p role="status" data-assessment-feedback></p>
    </form>`;
  v.querySelector('h2').focus();
  bindChoiceQuiz(v.querySelector('#assessment-form'),{
    key:quizKey,items:rows,names:items.map((_,i)=>'question-'+i),feedback:v.querySelector('[data-assessment-feedback]'),
    fields:(choices,score)=>{
      const total=items.length;
      const best=currentQuizAttempts(quizKey,rows).reduce((max,a)=>Math.max(max,quizResult(rows,a.choices)),score);
      const reviews={...S.reviews};
      const today=localStudyDate();
      items.forEach(({course,lesson,quiz},i)=>{
        if(choices[i]!==quiz[2])reviews[lessonProgressKey(course.key,lesson.id)]={date:today,step:0,last:today,correct:false};
      });
      return {assessments:{...S.assessments,[key]:{last:score,best,total}},reviews};
    },
    onSaved:choices=>showAssessmentResult(assessment,choices),
    startFresh:retry
  });
}

function showAssessmentResult(assessment, selections) {
  const {key,title,items}=assessment;
  const rows=items.map(({quiz})=>quiz);
  const version=quizVersion(rows);
  rememberCampusRoute('assessment-result',{key,selections,version});
  const score=quizResult(rows,selections);
  const total=items.length;
  const best=currentQuizAttempts('bilan:'+key,rows).reduce((max,a)=>Math.max(max,quizResult(rows,a.choices)),score);
  v.innerHTML = `<button data-campus-click="showAssessments">Retour aux évaluations</button><h2 tabindex="-1">Résultat · ${title}</h2>
    <p role="status"><strong>${score} sur ${total}</strong> · Meilleur résultat : ${best}/${total}</p>
    ${score < total ? '<p>Les leçons liées aux réponses à reprendre sont inscrites au planning de révision à partir de J+2.</p>' : ''}
    <ol>${items.map(({lesson, quiz}, position) => `
      <li class="card"><h3>${quiz[0]}</h3><p>${selections[position]===quiz[2]?'Réponse correcte.':'À revoir.'} <strong>${quiz[1][quiz[2]]}</strong></p>
      <p>${quiz[3]}</p><h4><button class="title-action" data-assessment-item="${position}">${e(lesson.title)}</button></h4></li>`).join('')}</ol>
    <button id="retry-assessment">Refaire le bilan</button>`;
  v.querySelector('h2').focus();
  v.querySelector('#retry-assessment').onclick=()=>showAssessment(assessment,true);
  const history=quizAttemptHistory('bilan:'+key,rows);
  v.querySelector('#retry-assessment').after(history.panel);
  history.draw();
  v.querySelectorAll('[data-assessment-item]').forEach(button => {
    button.onclick = () => {
      const {course,index,readingTarget}=items[Number(button.dataset.assessmentItem)];
      showLesson(course,index);
      if (readingTarget) jumpToStudySection(readingTarget);
    };
  });
}

function validAssessments(records) {
  return records === undefined || Boolean(records && typeof records==='object' && !Array.isArray(records) &&
    Object.values(records).every(record => record && Number.isInteger(record.total) && record.total>0 &&
      Number.isInteger(record.last) && record.last>=0 && Number.isInteger(record.best) &&
      record.best>=record.last && record.best<=record.total));
}
