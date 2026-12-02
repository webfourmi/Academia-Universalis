const engineeringTutor = {
  Professeur:[
    'Calcul et unités',
    'Reconstitue le modèle avec ses grandeurs, signes et unités. Choisis un cas simple, calcule à la main et indique dans quelles conditions une mesure pourrait s’en écarter.',
    'Explique le modèle physique pas à pas. Donne un exemple numérique, vérifie les unités et demande un calcul de transfert.'
  ],
  Socrate:[
    'Remonter à l’hypothèse',
    'Quel système as-tu isolé ? Quelle grandeur l’instrument mesure-t-il directement ? Quelle donnée manque pour passer de cette observation à une décision ? Garde une seule question ouverte à la fois.',
    'Guide-moi avec des questions sur le système, le repère et les données manquantes. Attends chaque réponse avant de proposer la suite.'
  ],
  Examinateur:[
    'Oral de conception',
    'Prépare quatre minutes : besoin, hypothèses, estimation chiffrée, vérification. Pour la relance, annonce quel résultat invaliderait ton choix.',
    'Conduis un oral avec calcul, choix de conception et protocole. Demande-moi de justifier les limites avant la correction.'
  ],
  'Directeur de mémoire':[
    'Reproductibilité du protocole',
    'Formule une question mesurable et une comparaison. Fixe un résultat attendu, les variables à contrôler et la règle de décision. Consigne la version des outils et les données brutes.',
    'Aide-moi à définir la question, les variables, la méthode de mesure, les limites et le dépôt des preuves expérimentales.'
  ],
  Correcteur:[
    'Revue du raisonnement ou du code',
    'Vérifie les unités, les signes et la cohérence du résultat. Pour le code : relève entrées, sorties, bornes, cas invalides et tests observables. Compare ensuite avec le corrigé du cours.',
    'Demande mon calcul, mon code ou mon dossier et le barème. Examine chaque critère, propose des tests de frontière et motive toute correction.'
  ],
  Chercheur:[
    'Choisir la référence utile',
    'Cherche une équation dans le cours, puis une fiche fabricant pour les limites matérielles. Consigne version, table, condition, date et assertion étayée. Signale les références qui restent à consulter.',
    'Identifie des sources primaires ou universitaires par proposition. Indique les conditions réellement couvertes et marque toute source encore à vérifier.'
  ],
  Contradicteur:[
    'Essai qui peut invalider la conception',
    'Cherche le cas où une hypothèse cesse de tenir : glissement, lecture invalide, saturation, jeu mécanique ou unité incohérente. Isole une cause plausible, transforme-la en test et compare deux prédictions.',
    'Soumets mon modèle et mon protocole à un cas limite. Demande une expérience qui départage deux causes et explique le résultat qui me ferait changer d’avis.'
  ],
  Mentor:[
    'Plan de diagnostic',
    'Avance par sous-systèmes. Vérifie d’abord les entrées, puis la décision logique, la sortie à vide, et enfin le comportement du montage sous conditions maîtrisées. Archive les preuves dans AU-01.',
    'Aide-moi à choisir le prochain essai sûr et réalisable, à consigner une observation utile et à mettre à jour le portefeuille de preuves.'
  ]
};

function engineeringTutorEvidence(lesson,role) {
  if (role==='Correcteur' && lesson.practice?.length) {
    return lesson.practice.map(([title,prompt,answer])=>['Correction du TD · '+title,prompt+' '+answer]);
  }
  if (role==='Examinateur' && lesson.practice?.length) {
    return lesson.practice.map(([title,prompt])=>['Question de transfert · '+title,prompt]);
  }
  if (role==='Socrate' && lesson.revisionQuestions?.length) {
    return lesson.revisionQuestions.map(({prompt,remediation})=>[prompt,'Repars de la section « '+remediation+' ». Identifie la grandeur ou l’hypothèse qui permet de poursuivre.']);
  }
  return [];
}
