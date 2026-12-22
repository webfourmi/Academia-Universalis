const curricula = {
  'biologie-marine': {
    title: 'Cursus Biologie marine',
    faculty: 'Sciences du vivant et de l’océan',
    years: [{
      title: 'Fondements et diversité de la vie marine',
      hours: 64,
      project: 'Carnet naturaliste méditerranéen',
      semesters: [
        [['Les fondements de la biologie marine','Milieu, cellules, évolution, plancton, algues, invertébrés, poissons et réseaux trophiques.', ['biologie-marine:ocean-monde-vivant','biologie-marine:cellule-marine','biologie-marine:origine-evolution','biologie-marine:plancton','biologie-marine:algues-plantes','biologie-marine:invertebres','biologie-marine:poissons-vertebres','biologie-marine:reseaux-trophiques']]],
        [['Les écosystèmes marins','Méditerranée, récifs, mangroves, littoral, kelp, régions polaires, haute mer et abysses.',typeof marineCycleTwoIds==='undefined'?[]:marineCycleTwoIds.map(id=>'biologie-marine:'+id)]],
        [['Les stratégies du vivant','Reproduction, camouflage, bioluminescence, cognition, migrations, symbioses, adaptations et communication.',typeof marineCycleThreeIds==='undefined'?[]:marineCycleThreeIds.map(id=>'biologie-marine:'+id)]],
        [['L’avenir de l’océan','Climat, acidification, pollution, pêche, conservation, biotechnologies, exploration et recherche.',typeof marineCycleFourIds==='undefined'?[]:marineCycleFourIds.map(id=>'biologie-marine:'+id)]]
      ]
    }]
  },
  mecatronique: {
    title: 'Parcours ingénieur mécatronique et robotique',
    faculty: 'Faculté des sciences de l’ingénieur',
    years: [
      {
        title: 'Fondements scientifiques et techniques', hours: 615,
        coverage: 'Deux semestres et douze séquences de robotique disponibles',
        workload: [
          {units:[60,55,30,50,45,30,30],project:15},
          {units:[55,40,30,42,38,33,42],project:20}
        ],
        project: 'AU-01 · Robot mobile explorateur',
        projectLessons:[[
          'robotique:architecture-interfaces','robotique:reperes-odometrie','robotique:cycle-validation',
          'robotique:mobile-differentiel','robotique:capteurs-obstacles','robotique:etalonnage-transformations'
        ],[]],
        semesters: [
          [
            ['Mathématiques', 'Nombres, fonctions, trigonométrie, vecteurs, dérivation et équations.', ['math:fondements-2', 'math:fondements-3', 'mathematiques-appliquees:fonctions-vecteurs', 'mathematiques-appliquees:equations-calibrage', 'mathematiques-appliquees:derivees-optimisation']],
            ['Physique', 'Mesures, cinématique, lois de Newton, frottements, énergie et moments.', ['physique:mesures', 'physique:referentiels', 'physique:vitesse-acceleration', 'physique:prevoir-mouvement', 'physique:forces', 'physique:energie', 'physique:moments']],
            ['Logique', 'Propositions, tables de vérité, algèbre de Boole et algorithmique.', ['logique:premisses', 'logique:validite', 'logique:boole', 'logique:algorithmes-etats']],
            ['Informatique', 'Python, analyse de fichiers, structures de données, complexité et tests.', ['informatique:python', 'informatique:modules-purs', 'informatique:exceptions-contrats', 'informatique:structures-index', 'informatique:python-journal', 'informatique:fichiers-csv', 'informatique:cout-algorithmes', 'informatique:tests', 'informatique:tests-contrat', 'informatique:recherche-dichotomique', 'informatique:tris-invariants', 'informatique:piles-files']],
            ['Conception et fabrication numérique', 'Dessin technique, cotation, FreeCAD, tolérances et impression 3D.', ['conception-numerique:chassis', 'conception-numerique:cao-cotation', 'conception-numerique:fabrication-coupon']],
            ['Méthodologie', 'Recherche documentaire, cahier des charges, expérimentation et incertitudes.', ['methode:verification', 'methode:synthese-documentee', 'methode:protocole-robotique', 'methode:validation-experimentale']],
            ['Anglais scientifique et technique', 'Lire une fiche technique et rédiger un résultat d’essai.', ['anglais-technique:datasheet', 'anglais-technique:rapport-laboratoire']]
          ],
          [
            ['Mathématiques', 'Intégration, matrices, complexes, équations différentielles et statistiques.', ['mathematiques-appliquees:integration-matrices', 'mathematiques-appliquees:integration-numerique', 'mathematiques-appliquees:complexes-rotation', 'mathematiques-appliquees:equations-differentielles', 'mathematiques-appliquees:statistiques-essais']],
            ['Physique', 'Électricité, magnétisme, induction, rotation et puissance.', ['physique:puissance', 'physique:induction-rotation', 'physique:champs-et-courant']],
            ['Chimie et sciences des matériaux', 'Métaux, polymères, PLA, PETG, propriétés mécaniques et batteries.', ['materiaux:polymeres-structure', 'materiaux:energie-stockee', 'materiaux:metaux-rigidite']],
            ['Génie électrique et électronique', 'Composants, circuits, transistors, instrumentation et protections.', ['electronique:circuits', 'electronique:commande-et-protection', 'electronique:composants-rc', 'electronique:instrumentation-basse-tension']],
            ['Informatique embarquée', 'Graphes, données, C/C++, automates, horloges et télémétrie.', ['informatique:graphes-bfs', 'informatique:sql-integrite', 'informatique:projet-reproductible', 'informatique:octets-formats', 'informatique:embarque', 'informatique:c-types-echantillons', 'informatique:c-memoire', 'informatique:automates-evenements', 'informatique:temps-sans-blocage', 'informatique:cpp-boucle-embarquee', 'informatique:trames-telemetrie', 'informatique:integration-relecture']],
            ['Génie mécanique', 'Liaisons, axes, roulements, engrenages, moteurs et châssis.', ['genie-mecanique:transmissions', 'genie-mecanique:axes-roulements', 'genie-mecanique:moteurs-et-point-de-service']],
            ['Mécatronique et robotique', 'Intégration, automate, diagnostic, essais et portfolio AU-01.', [
              'robotique:actionneurs-integration','robotique:automate-latence','robotique:modeles-essais',
              'robotique:essais-banc-sol','robotique:diagnostic-iteration','robotique:portfolio-reception'
            ]]
          ]
        ]
      },
      {
        title: 'Sciences de l’ingénieur', hours: 650, project: 'AU-02 · Bras robotisé',
        semesters: [
          [
            ['Mathématiques et mécanique', 'Équations différentielles, mécanique et résistance des matériaux.'],
            ['Informatique et instrumentation', 'C++, électronique et métrologie.']
          ],
          [
            ['Mathématiques et génie mécanique', 'Probabilités, transmissions, moteurs et CAO avancée.'],
            ['Électronique et automatique', 'Électronique de puissance, capteurs et régulation PID.', ['automatique:pid']]
          ]
        ]
      },
      {
        title: 'Intégration mécatronique', hours: 700, project: 'AU-03 · Robot explorateur autonome',
        semesters: [
          [
            ['Mathématiques et robotique', 'Calcul numérique, cinématique et dynamique.', ['robotique:ouverture', 'robotique:reperes']],
            ['Électronique et informatique embarquée', 'Traitement du signal, circuits imprimés et temps réel.']
          ],
          [
            ['Informatique et robotique mobile', 'Linux, ROS 2, simulation, fusion des capteurs, SLAM et navigation.'],
            ['Vision artificielle', 'Acquisition, représentation et estimation à partir d’images.']
          ]
        ]
      },
      {
        title: 'Robotique intelligente', hours: 750, project: 'AU-04 · Quadrupède ou manipulateur avancé',
        semesters: [
          [
            ['Intelligence artificielle', 'Apprentissage automatique et réseaux neuronaux.', ['ia:ouverture', 'ia:fuite']],
            ['Automatique et sûreté', 'Optimisation, commande optimale et sûreté.'],
            ['Psychologie et interaction humain-robot', 'Observer, tester et évaluer les interactions.', ['psychologie:methodes', 'psychologie:attention']]
          ],
          [
            ['Génie mécanique et automatique', 'Biomécanique, locomotion, dynamique non linéaire et commande prédictive.'],
            ['Informatique embarquée', 'IA embarquée et cybersécurité défensive.']
          ]
        ]
      },
      {
        title: 'Ingénierie avancée et recherche', hours: 785, project: 'AU-05 · Robot personnel original',
        semesters: [
          [
            ['Ingénierie des systèmes', 'Architecture, fiabilité, maintenance, énergie, robotique collaborative et spécialisation.'],
            ['Économie et philosophie', 'Arbitrages, responsabilité technique et éthique.', ['economie:arbitrages', 'philosophie:conditions', 'ethique:ouverture']]
          ],
          [
            ['Conception et validation', 'État de l’art, conception, fabrication, programmation et validation expérimentale.'],
            ['Mémoire et soutenance', 'Problématique, reproductibilité, rédaction et défense des résultats.', ['memoire-recherche:ouverture']]
          ]
        ]
      }
    ]
  }
};

function curriculumSemesterReferences(year, semesterIndex) {
  return [
    ...year.semesters[semesterIndex].flatMap(([, , references = []])=>references),
    ...(year.projectLessons?.[semesterIndex]||[])
  ];
}

function curriculumYearReferences(year) {
  return year.semesters.flatMap((_,index)=>curriculumSemesterReferences(year,index));
}

// Les références désignent uniquement les leçons du catalogue commun.
const curriculumReferences = new Map(Object.entries(curricula).map(([id,{years}])=>[
  id, new Set(years.flatMap(curriculumYearReferences))
]));

const engineeringRobotPrerequisites = {
  'architecture-interfaces':[],
  'reperes-odometrie':['mathematiques-appliquees:fonctions-vecteurs','physique:referentiels'],
  'cycle-validation':['robotique:architecture-interfaces','methode:protocole-robotique'],
  'mobile-differentiel':['robotique:reperes-odometrie','physique:vitesse-acceleration'],
  'capteurs-obstacles':['robotique:mobile-differentiel','physique:prevoir-mouvement','logique:boole'],
  'etalonnage-transformations':['mathematiques-appliquees:equations-calibrage','robotique:reperes-odometrie'],
  'actionneurs-integration':['robotique:capteurs-obstacles','electronique:commande-et-protection','informatique:embarque'],
  'automate-latence':['robotique:actionneurs-integration','informatique:cpp-boucle-embarquee'],
  'modeles-essais':['robotique:etalonnage-transformations','mathematiques-appliquees:statistiques-essais'],
  'essais-banc-sol':['robotique:cycle-validation','robotique:automate-latence','robotique:modeles-essais'],
  'diagnostic-iteration':['robotique:essais-banc-sol','methode:validation-experimentale'],
  'portfolio-reception':['robotique:diagnostic-iteration','anglais-technique:rapport-laboratoire']
};

function curriculumMode() {
  return Object.hasOwn(curricula, S.curriculum) ? S.curriculum : 'libre';
}

function validCurriculum(value) {
  return value === undefined || value === 'libre' || Object.hasOwn(curricula, value);
}

function curriculumContains(courseKey, lessonId) {
  const prefix = courseKey + ':';
  return [...curriculumReferences.values()].some(references =>
    lessonId === undefined
      ? [...references].some(reference=>reference.startsWith(prefix))
      : references.has(prefix + lessonId)
  );
}

function curriculumAllows(courseKey, lessonId) {
  const references = curriculumReferences.get(curriculumMode());
  return !references || references.has(courseKey + ':' + lessonId);
}

function curriculumBadge(courseKey, lessonId) {
  if (courseKey && !curriculumContains(courseKey, lessonId)) return '';
  const marine = courseKey ? courseKey==='biologie-marine' : curriculumMode()==='biologie-marine';
  if(marine) return '<span class="curriculum-badge" title="Cursus Biologie marine" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c4-5 10-5 14 0-4 5-10 5-14 0zm14 0 4-4v8z"/><circle cx="7" cy="11.5" r=".7"/><path d="M3 20q3-2 6 0t6 0t6 0"/></svg></span>';

  return '<span class="curriculum-badge" title="Parcours mécatronique et robotique" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 7V3M10 3h4M1.5 12v4M22.5 12v4M10 16h4"/><circle cx="8.5" cy="12" r="0.7"/><circle cx="15.5" cy="12" r="0.7"/></svg></span>';
}
