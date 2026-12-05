const engineeringExamKey='engineering:au-01:exam';
const engineeringExamItems=[
  ['Statique','Un châssis de poids 16 N repose sur deux lignes d’appui espacées de 0,24 m. Son centre de masse est à 0,09 m de l’appui arrière. Calcule les deux réactions et indique la limite du modèle en mouvement.',
    'Choisir le pivot arrière. L’équilibre des moments impose 0,24 R_av − 16 × 0,09 = 0, donc R_av = 6 N. La somme verticale donne R_ar = 10 N. Ces réactions supposent un châssis immobile, rigide et un sol plan. Une accélération peut changer la répartition.',
    'Schéma et pivot 1, moment 1, réactions 1, hypothèse ou limite 1.'],
  ['Circuit','Deux résistances de 120 Ω et 240 Ω sont en parallèle sous 6 V. Calcule le courant et la puissance dissipée par la première, puis le courant total.',
    'La tension est 6 V dans chaque branche. I₁ = 6/120 = 0,050 A et I₂ = 6/240 = 0,025 A. Le nœud impose I_total = 0,075 A. P₁ = 6 × 0,050 = 0,30 W. En réalisation, vérifier la dissipation admissible.',
    'Tension commune 1, courants de branche 1, courant total 1, puissance et unité 1.'],
  ['Cinématique','La voie vaut 0,24 m. La roue gauche roule à 0,06 m/s et la droite à 0,18 m/s pendant 2 s. Calcule la vitesse du châssis, le cap relatif final et le rayon du virage.',
    'v = (0,06+0,18)/2 = 0,12 m/s. ω = (0,18−0,06)/0,24 = 0,50 rad/s. Le cap augmente de 1 rad. R = v/ω = 0,24 m. Les calculs supposent des vitesses constantes au sol et un roulement sans glissement latéral.',
    'Vitesse 1, vitesse de rotation 1, cap 1, rayon et sens du virage 1.'],
  ['Programmation','Écris une fonction ou un pseudocode d’autorisation de marche. Elle reçoit une distance en mm, son âge en ms, un seuil de 0,15 m et une limite de fraîcheur de 150 ms. Pour ce scénario virtuel, autoriser seulement une distance disponible, finie et strictement au-dessus du seuil, et un âge disponible et fini compris entre 0 et 150 ms inclus. Choisis quatre tests dont deux aux frontières.',
    'Vérifier que les deux entrées sont disponibles et finies, et que l’âge est non négatif. Permettre l’avance si distance_mm/1000 > 0,15 et age_ms ≤ 150. Cette logique pédagogique ne constitue pas une fonction de sécurité certifiée : prévoir une coupure indépendante et des essais en zone dégagée. Tester 150 mm à 100 ms (arrêt), 151 mm à 150 ms (autorisation), 151 mm à 151 ms (arrêt) et lecture absente (arrêt).',
    'Conversion 1, invalidité et fraîcheur 1, comparaison au seuil 1, tests avec sorties attendues 1.'],
  ['Validation expérimentale','À une référence de 200 mm, un capteur renvoie 203, 202 et 204 mm. Le cahier des charges exige une erreur absolue maximale de 4 mm. Interprète le résultat et donne deux étapes pour étendre l’essai.',
    'Les erreurs signées sont +3, +2 et +4 mm. La moyenne est 203 mm et le décalage moyen +3 mm. Les trois valeurs observées sont dans la tolérance brute, dont une à la limite. Sans marge d’incertitude définie, cette série ne suffit pas à valider le capteur. Répéter à plusieurs distances et avec des cibles et éclairages documentés.',
    'Erreurs et moyenne 1, résultat par rapport au seuil 1, limite 1, protocole d’extension 1.']
];

const engineeringSemesterExams = {
  semestre1:{
    title:'Semestre 1 · Fondements et conception',
    summary:'Examen · Semestre 1',
    minutes:100,
    items:[
      ['Calibration et mouvement','Une indication y vaut 55 mm pour une référence x de 50 mm, puis 259 mm à 250 mm. Détermine le modèle y=ax+b, la référence x correspondant à une indication y=157 mm et la vitesse moyenne si la position x passe de 50 à 150 mm en 0,40 s. Indique si l’inversion est une interpolation ou une extrapolation.',
        'Les différences donnent a=204/200=1,02 et b=55−1,02×50=4 mm. On inverse x=(157−4)/1,02=150 mm. Le déplacement vaut 0,100 m et v_moy=0,100/0,40=0,25 m/s. La calibration s’applique ici à l’intérieur des deux références. Exprimée en mètres, la constante b devient 0,004 m.',
        'Gain et offset 1, inversion 1, vitesse et unité 1, domaine 1.','mathematiques-appliquees:equations-calibrage'],
      ['Traction et moment','Une roue motrice porte une réaction de 9 N et le frottement statique est borné par μN avec μ=0,25. Le bras de levier vaut 40 mm. Calcule l’effort maximal, le moment associé, puis décide si un couple de 0,10 N·m peut être intégralement transmis.',
        'F_max=0,25×9=2,25 N. À bras perpendiculaire r=0,040 m, τ_max=2,25×0,040=0,090 N·m. La demande 0,10 N·m dépasse ce seuil. Le modèle prévoit un risque de patinage, à vérifier sur le sol et avec la charge réelle. Ne confonds pas le couple moteur avec la traction au contact.',
        'Borne d’adhérence 1, conversion 1, moment 1, conclusion et limite 1.','physique:moments'],
      ['Logique et Python','Une autorisation exige une demande de marche, une mesure valide datant d’au plus 100 ms et une distance strictement supérieure à 180 mm. Écris une fonction ou du pseudocode et quatre tests distinguant invalidité et valeurs aux limites.',
        'Évaluer demande ET validité ET 0≤âge_ms≤100 ET distance_mm>180. Une lecture manquante produit une invalidité sans comparaison numérique. Tester 181 mm à 100 ms (autorisé), 180 mm à 100 ms (arrêt), 181 mm à 101 ms (arrêt) et lecture invalide (arrêt). L’ordre du test protège la lecture d’une mesure absente.',
        'Logique 1, fraîcheur et unité 1, seuil et invalidité 1, quatre sorties attendues 1.','logique:algorithmes-etats'],
      ['Plan coté et fabrication','Une patte mesure de 9,95 à 10,04 mm et son logement de 10,18 à 10,28 mm. Une marge de 0,015 mm s’applique à chaque cote. Le jeu doit rester entre 0,10 et 0,40 mm. Donne les bornes, la décision et deux vérifications dans le fichier de fabrication.',
        'Sans marge, jeu minimal=0,14 mm et maximal=0,33 mm. Étendre chaque borne de 0,030 mm donne 0,11 à 0,36 mm, conforme au modèle. Vérifier l’unité et l’échelle dans le trancheur et repérer l’orientation du coupon identique à la pièce. Reprendre les mesures après refroidissement.',
        'Deux extrêmes 1, marges 1, décision 1, deux vérifications 1.','conception-numerique:fabrication-coupon'],
      ['Méthodologie et anglais','Le seuil d’arrêt est 120 mm. Trois essais à charge identique donnent 107, 111 et 117 mm avec une marge de 5 mm. Applique une règle max+marge et écris une conclusion en anglais, avec un nouvel essai.',
        '117+5=122 mm dépasse 120 mm selon la règle convenue. “The longest measured stopping distance was 117 mm under the stated load. With a 5 mm margin the result exceeds the 120 mm limit. We will repeat the test at a lower initial speed and record the battery condition.” Cette décision porte sur le lot décrit.',
        'Règle et résultat 1, décision 1, anglais et unités 1, nouvel essai reproductible 1.','methode:validation-experimentale']
    ]
  },
  semestre2:{
    title:'Semestre 2 · Dynamique et robot mobile',
    summary:'Examen · Semestre 2',
    minutes:110,
    items:[
      ['Mathématiques et dynamique','La vitesse longitudinale suit le modèle v(t)=(0,4 m/s)[1−exp(−t/(0,5 s))]. Évalue v à 0,5 s. Les vitesses réellement relevées sont 0, 0,25 et 0,34 m/s aux temps 0, 0,5 et 1 s : estime le déplacement local par trapèzes à partir des relevés. Le mouvement est rectiligne et son axe avant fait +90° en sens antihoraire avec l’axe global x. Donne les composantes du déplacement dans le repère global.',
        'À τ=0,5 s, le modèle donne v≈0,253 m/s. Les trapèzes valent 0,5×(0+0,25)/2=0,0625 m et 0,5×(0,25+0,34)/2=0,1475 m, soit 0,210 m. Multiplier (0,210 ; 0) m par la rotation de +90° ou par j dans le plan complexe donne (0 ; 0,210) m. La rotation suppose un cap constant.',
        'Valeur exponentielle 1, deux trapèzes 1, rotation 1, hypothèse et unités 1.','mathematiques-appliquees:equations-differentielles'],
      ['Montage et instrumentation','Sous 5 V, R=10 kΩ et C=22 µF. Calcule le temps à 63,2 % et la tension à cet instant. Explique comment brancher un voltmètre et comment son impédance peut perturber le montage.',
        'τ=RC=10000×22×10⁻⁶=0,220 s. La valeur est de 0,632×5≈3,16 V. Brancher en parallèle de C. Un voltmètre d’impédance finie offre un chemin de courant, modifiant l’équilibre et la dynamique si cette impédance est comparable à R.',
        'Conversions 1, τ 1, tension 1, branchement et effet de charge 1.','electronique:composants-rc'],
      ['Matériaux, transmission et énergie','Deux roues de rayon 0,04 m partagent également un effort de 4 N à une vitesse de 0,24 m/s. Pour une réduction 15:1 et η=0,80, donne couple et vitesse du moteur. Une fixation de 8 mm² subit 16 N en traction. Calcule la contrainte et rappelle une limite de ce modèle pour une pièce FDM.',
        'Par roue, F=2 N, τ_r=0,08 N·m et ω_r=6 rad/s. Le moteur tourne à 90 rad/s et τ_m≈0,08/(15×0,80)=0,00667 N·m. Pour la fixation, σ=16/(8×10⁻⁶)=2 MPa. Le modèle ignore la concentration d’effort et l’orientation des couches. Comparer le point de service au domaine électrique et thermique du moteur.',
        'Couple/vitesse à la roue 1, transmission 1, contrainte 1, limite FDM 1.','genie-mecanique:moteurs-et-point-de-service'],
      ['C/C++ en régime périodique','La dernière lecture est horodatée à 0xfffffff0 ms sur un compteur 32 bits. Le compteur affiche 24 ms ; supposons qu’il se soit écoulé moins d’un tour complet. Une demande de marche est active et la distance dépasse le seuil. Dans ce modèle, une donnée est utilisable seulement si le capteur la déclare valide et si son âge est inférieur ou égal à 40 ms. Calcule l’âge, puis écris les tests à fraîcheur exacte, à +1 ms et à capteur invalide. Explique ce qui peut limiter un journal série.',
        'De 0xfffffff0 à zéro il s’écoule 16 ms, puis 24 ms, soit 40 ms. Avec âge≤40 exactement, la fraîcheur tient. À maintenant=25, l’âge est 41 ms : arrêt. Une lecture invalide impose aussi l’arrêt. Tester avec une distance admissible et une demande de marche active. Un tampon série saturé peut allonger le cycle, d’où une cadence de journal distincte.',
        'Calcul modulo 1, limite exacte 1, deux cas d’arrêt 1, journal 1.','informatique:cpp-boucle-embarquee'],
      ['Validation robotique et statistiques','La référence est à 150 mm. On mesure 148, 151 et 154 mm. Trouve la moyenne, le biais estimé (moyenne moins référence) et les trois erreurs signées par rapport à la référence. Dans un scénario simulé séparé, une lecture invalide apparaît dans une série de trois arrêts. Le contrat impose de refuser une lecture invalide et de signaler l’anomalie. Décris la décision et une étape supplémentaire.',
        'La moyenne vaut (148+151+154)/3=151 mm et le biais estimé +1 mm. Les erreurs signées par rapport à la référence valent −2, +1 et +4 mm ; les écarts à la moyenne valent −3, 0 et +3 mm. Traiter la mesure invalide comme un cas d’arrêt et conserver l’anomalie. Répéter à plusieurs distances et éclairages, puis vérifier un seuil et une marge prédéfinis. Une moyenne ne couvre ni les valeurs extrêmes ni les lectures absentes.',
        'Moyenne et biais 1, erreurs par rapport à la référence 1, décision de sécurité 1, protocole complémentaire 1.','mathematiques-appliquees:statistiques-essais']
    ]
  }
};

const engineeringAnnualPortfolio = {
  title:'Dossier annuel · Défendre les preuves du projet AU-01',
  summary:'Dossier annuel · Portfolio et soutenance',
  minutes:240,
  items:[
    ['Architecture et exigences',
      '25 min. Pour un chariot pédagogique virtuel qui doit avancer puis s’arrêter près d’une cible, annote trois flux : information, énergie et mouvement. Choisis deux exigences de ton dossier, ou utilise ces deux critères : F04 impose une sortie d’arrêt si la mesure est invalide ou a plus de 100 ms et interdit la reprise automatique ; F06 exige, pour dix scénarios définis, une vitesse réelle d’au plus 0,20 m/s, aucun contact et une distance finale d’au moins 50 mm. Indique les observations permettant de juger chaque critère.',
      'Un schéma recevable sépare alimentation et action, données et commandes, et transmission mécanique. Par exemple F04 demande une trace décision–arrêt, tandis que F06 demande vitesse, distance finale et contact dans les conditions fixées. Attribue à chaque preuve son identifiant et l’étape observée.',
      'Besoin 1, flux et interfaces 1, critères 1, moyens de preuve 1.','robotique:architecture-interfaces'],
    ['Calcul et limites',
      '35 min. Reproduis un calcul du projet et soumets-le à une variation d’hypothèse. Si tu n’as pas de calcul propre, compare le cap d’un robot pour Δs_G=0,06 m, Δs_D=0,12 m, puis b=0,18 et 0,20 m.',
      'Dans le dossier fourni, Δs=(0,12+0,06)/2=0,09 m. Δθ=(0,12−0,06)/b donne 0,333 rad puis 0,300 rad. La variation de la voie peut changer le cap estimé sans changer le déplacement moyen. Comparer à une orientation indépendante, indiquer roulement sans glissement et conventions utilisées. Pour un autre calcul, présenter formule, unités, cas témoin et sensibilité.',
      'Formule et hypothèses 1, valeurs et unités 1, sensibilité 1, mesure de contrôle 1.','robotique:reperes-odometrie'],
    ['Simulation et diagnostic',
      '45 min. Joins une trace horodatée ou utilise ce cas fictif : dernière lecture valide à t=0 ms ; à t=110 ms sans mise à jour, la sortie est arrêtée ; à t=140 ms, une nouvelle lecture valide réactive la sortie sans action humaine. Pour cette simulation, F04 impose l’arrêt sur donnée invalide ou âgée de plus de 100 ms et interdit le redémarrage automatique. Analyse la décision, formule une correction du modèle et deux tests de régression.',
      'À 110 ms, la dernière lecture a 110 ms : elle est périmée (plus de 100 ms). Observer la sortie à l’arrêt à cet instant est cohérent avec F04 ; ce seul relevé ne dit pas quand la sortie s’est arrêtée. Le redémarrage à 140 ms contrevient à l’exigence d’action distincte. Modéliser un arrêt mémorisé puis un réarmement et un départ distinct. Test 1 : dans deux traces identiques au départ, à âge 100 ms la fraîcheur seule n’impose pas l’arrêt, mais à 101 ms elle impose l’arrêt. Test 2 : après un arrêt dû à une donnée périmée, une lecture valide seule ne doit pas réactiver la sortie. La trace décrit un comportement simulé ou enregistré dans la configuration identifiée.',
      'Trace attribuée 1, écart F04 1, correction argumentée 1, deux contrôles 1.','robotique:automate-latence'],
    ['Décision et revue des preuves',
      '75 min. Annote un calcul, une simulation et une preuve matérielle si disponible. Si un essai est absent, donne le statut à faire et le résultat attendu. Relie chaque trace à une exigence et rédige un verdict qui distingue les conditions réellement couvertes.',
      'Chaque preuve cite le critère, la version, les résultats et la limite. Une cote nominale de CAO relève du modèle ; un journal synthétique décrit une simulation ; une mesure identifiée porte sur la configuration effectivement essayée. Une absence de données matérielles donne un état à faire, même avec une simulation conforme. Décrire le prochain test qui pourrait changer la décision.',
      'Trois types de preuves ou absence documentée 1, traçabilité 1, décision limitée 1, prochain essai discriminant 1.','robotique:portfolio-reception'],
    ['Soutenance et seconde copie',
      '60 min. Prépare une défense de 5 à 7 minutes et présente-la à voix haute. Garde ici le plan, une objection et ta réponse. Après lecture des critères, inscris dans la seconde copie un changement proposé et l’essai ou l’observation qui le justifie.',
      'Articuler besoin, choix, résultat et limite. Une objection recevable met en cause le domaine du modèle, la comparabilité des observations ou l’absence de preuve indépendante. Répondre par un test ou une limite explicite. La version révisée indique la modification et le critère de décision. La réponse écrite conserve la trace de l’oral.',
      'Plan et temps maîtrisé 1, preuve citée 1, objection et réponse 1, révision justifiée 1.','robotique:diagnostic-iteration']
  ]
};

const engineeringExams = {
  synthese:{title:'Fondements du robot mobile',summary:'Examen · Fondements du robot mobile',minutes:90,items:engineeringExamItems},
  ...engineeringSemesterExams,
  'dossier-annuel':engineeringAnnualPortfolio
};

function engineeringExamStorage(id) {
  return id==='synthese'?engineeringExamKey:engineeringExamKey+':'+id;
}

function engineeringExamAnswer(key) {
  if(!key.startsWith(engineeringExamKey+':'))return;
  const parts=key.slice(engineeringExamKey.length+1).split(':');
  const id=Object.hasOwn(engineeringExams,parts[0])?parts.shift():'synthese';
  const [number,stage]=parts;
  const item=/^[0-9]+$/.test(number)&&engineeringExams[id].items[Number(number)];
  if(item&&(parts.length===1||(parts.length===2&&stage==='revision'))){
    return {id,index:Number(number),title:engineeringExams[id].summary+' · '+item[0],revised:stage==='revision'};
  }
}

function hasEngineeringExamGrades() {
  return Object.keys(engineeringExams).some(id=>S.seminarGrades?.[engineeringExamStorage(id)]);
}

function showEngineeringExam(id='synthese') {
  if (!Object.hasOwn(engineeringExams,id)) return;
  const {title,minutes,items}=engineeringExams[id];
  const storage=engineeringExamStorage(id);
  const diagnostic=engineeringAssessments().find(entry=>entry.key==='mecatronique-bilan-'+id);
  rememberCampusRoute('engineering-exam',{id});
  v.innerHTML=`<button type="button" data-campus-click="showSpace|Hangar robotique">Retour au hangar</button>
    <h2>${curriculumBadge()}Examen universitaire · ${e(title)}</h2>
    <p>${minutes} min conseillées · 20 points · Calculatrice et formulaire permis. Indique les hypothèses, les unités et au moins un contrôle par exercice.</p>
    <p>Rédige tes réponses avant de consulter les corrigés. Les preuves pratiques du robot sont consignées dans le hangar.</p>
    ${diagnostic?`<p><button type="button" id="engineering-diagnostic">${e(diagnostic.title)}</button></p>`:''}
    ${items.map(([name,prompt,answer,rubric,reference],index)=>`<section class="card"><h3>${e(name)} · 4 points</h3><p>${e(prompt)}</p>
      <label for="engineering-exam-${index}">Ma réponse</label><textarea id="engineering-exam-${index}" maxlength="16000">${e(S.notes[storage+':'+index])}</textarea>
      <details><summary>Corrigé et barème</summary><p>${e(answer)}</p><p>${e(rubric)}</p>
      ${reference?`<p><button type="button" data-exam-reference="${e(reference)}">Revoir la leçon associée</button></p>`:''}</details>
      <details><summary>Seconde copie</summary><label for="engineering-exam-revision-${index}">Ma réponse après correction</label>
        <textarea id="engineering-exam-revision-${index}" maxlength="16000">${e(S.notes[storage+':'+index+':revision'])}</textarea></details></section>`).join('')}
    <section class="card"><h3>Résultats de l’examen</h3><p>Reporte la note de la première tentative, puis la note après correction et révision.</p>
    ${seminarGradeForm(storage,20)}</section>`;
  items.forEach((_,index)=>{
    installSavedAnswer(v.querySelector('#engineering-exam-'+index),storage+':'+index);
    installSavedAnswer(v.querySelector('#engineering-exam-revision-'+index),storage+':'+index+':revision');
  });
  v.querySelectorAll('[data-exam-reference]').forEach(button=>button.onclick=()=>curriculumLesson(button.dataset.examReference)?.open());
  bindSeminarGrades(v);
  if(diagnostic)v.querySelector('#engineering-diagnostic').onclick=()=>showAssessment(diagnostic);
}

function engineeringExamSummary() {
  const score=value=>Number.isFinite(value)?labNumber(value,2)+' / 20':'à renseigner';
  return Object.entries(engineeringExams).map(([id,{summary}])=>{
    const grades=S.seminarGrades?.[engineeringExamStorage(id)]||{};
    return `<section class="card"><h3><button class="title-action" type="button" data-campus-click="showEngineeringExam|${id}">${curriculumBadge()}${e(summary)}</button></h3>
      <p>Note initiale : ${score(grades.first)} · Après révision : ${score(grades.revised)}</p></section>`;
  }).join('');
}
