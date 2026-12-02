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
  ['Programmation','Écris une fonction ou un pseudocode d’autorisation de marche. Elle reçoit une distance en mm, son âge en ms, un seuil de 0,15 m et une limite de fraîcheur de 150 ms. Choisis quatre tests dont deux aux frontières.',
    'Vérifier que la distance est finie et positive et l’âge non négatif. Permettre l’avance si distance_mm/1000 > 0,15 et age_ms ≤ 150. Tester 150 mm à 100 ms (arrêt), 151 mm à 150 ms (autorisation), 151 mm à 151 ms (arrêt) et lecture absente (arrêt).',
    'Conversion 1, invalidité et fraîcheur 1, comparaison au seuil 1, tests avec sorties attendues 1.'],
  ['Validation expérimentale','À une référence de 200 mm, un capteur renvoie 203, 202 et 204 mm. Le cahier des charges exige une erreur absolue maximale de 4 mm. Interprète le résultat et donne deux étapes pour étendre l’essai.',
    'Les erreurs signées sont +3, +2 et +4 mm. La moyenne est 203 mm et le décalage moyen +3 mm. Les trois valeurs observées sont dans la tolérance brute, dont une à la limite. Sans marge d’incertitude définie, cette série ne suffit pas à valider le capteur. Répéter à plusieurs distances et avec des cibles et éclairages documentés.',
    'Erreurs et moyenne 1, résultat par rapport au seuil 1, limite 1, protocole d’extension 1.']
];

function showEngineeringExam() {
  rememberCampusRoute('engineering-exam');
  v.innerHTML=`<button type="button" onclick="showSpace('Hangar robotique')">Retour au hangar</button>
    <h2>${curriculumBadge()}Examen universitaire · Fondements du robot mobile</h2>
    <p>90 min conseillées · 20 points · Calculatrice et formulaire permis. Indique les hypothèses, les unités et au moins un contrôle par exercice.</p>
    <p>Ce sujet évalue les fondements abordés dans AU-01. L’essai réel et le portfolio sont évalués dans le hangar.</p>
    ${engineeringExamItems.map(([title,prompt,answer,rubric],index)=>`<section class="card"><h3>${e(title)} · 4 points</h3><p>${e(prompt)}</p>
      <label for="engineering-exam-${index}">Ma réponse</label><textarea id="engineering-exam-${index}" maxlength="16000">${e(S.notes[engineeringExamKey+':'+index])}</textarea>
      <details><summary>Corrigé et barème</summary><p>${e(answer)}</p><p>${e(rubric)}</p></details></section>`).join('')}
    <section class="card"><h3>Résultats de l’examen</h3><p>Reporte la note de la première tentative, puis la note après correction et révision.</p>
    ${seminarGradeForm(engineeringExamKey,20)}</section>`;
  engineeringExamItems.forEach((_,index)=>installSavedAnswer(v.querySelector('#engineering-exam-'+index),engineeringExamKey+':'+index));
  bindSeminarGrades(v);
}

function engineeringExamSummary() {
  const grades=S.seminarGrades?.[engineeringExamKey]||{};
  const score=value=>Number.isFinite(value)?labNumber(value,2)+' / 20':'à renseigner';
  return `<section class="card"><h3><button class="title-action" type="button" onclick="showEngineeringExam()">${curriculumBadge()}Examen · Fondements du robot mobile</button></h3>
    <p>Note initiale : ${score(grades.first)} · Après révision : ${score(grades.revised)}</p></section>`;
}
