/* Compléments A1 : à installer après installEngineeringCurriculum et avant l’affichage. */
const engineeringA1Date='04/12/2026';
const engineeringA1Source=(author,title,year,url,evidence)=>[author,title,year,url,evidence+' Ressource publique citée par lien ; pas de reproduction.', 'anglais',engineeringA1Date];

function installEngineeringA1Complement(){
  Object.assign(engineeringSources,{
    a1Sequences:engineeringA1Source('OpenStax · Rice University','Calculus Volume 2 · 5.1 Sequences','2016','https://openstax.org/books/calculus-volume-2/pages/5-1-sequences','Limite et convergence géométrique.'),
    a1Projection:engineeringA1Source('Gilbert Strang · MIT OpenCourseWare','18.06 Linear Algebra · Projections onto Subspaces','2010','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/','Équations normales, résidu orthogonal et projection.'),
    a1Drawing:engineeringA1Source('ISO','ISO 129-1:2018 · Presentation of dimensions and tolerances · General principles','2018','https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/06/40/64007.html','Notice et périmètre publics ; le texte de la norme n’est ni reproduit ni nécessaire.'),
    a1Networks:engineeringA1Source('OpenStax · Rice University','University Physics Volume 2 · 10.3 Kirchhoff’s Rules','2016','https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules','Règles de nœud et de maille dans le modèle à éléments localisés.'),
    a1Emf:engineeringA1Source('OpenStax · Rice University','University Physics Volume 2 · 10.1 Electromotive Force','2016','https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force','Force électromotrice, résistance interne et tension aux bornes sous charge.'),
    a1Polymer:engineeringA1Source('David Roylance · MIT OpenCourseWare','3.11 Mechanics of Materials · Laboratory and lecture resources','1999','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/','Viscoélasticité et fatigue comme réponses distinctes, à documenter dans les conditions d’emploi.'),
    a1Flexure:engineeringA1Source('David Roylance · MIT OpenCourseWare','3.11 Mechanics of Materials · Stresses in Beams','1999','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/','Diagrammes d’effort et moment, flexion et inertie de section.'),
    a1Static:engineeringA1Source('OpenStax · Rice University','University Physics Volume 1 · 12.2 Examples of Static Equilibrium','2016','https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium','Diagramme des actions, équilibre des forces et des moments.'),
    a1English:engineeringA1Source('University of Manchester','Academic Phrasebank · Reporting Results','s. d.','https://www.phrasebank.manchester.ac.uk/reporting-results/','Organisation des résultats, citation des tableaux, comparaison et commentaire ; phrases pédagogiques originales.')
  });
  const units=curricula.mecatronique.years[0].semesters;
  const refs=curriculumReferences.get('mecatronique');
  const disciplines=new Map(engineeringDisciplines.map(course=>[course.key,course]));
  disciplines.set(appliedMathCourse.key,appliedMathCourse);
  const add=(sem,unit,key,id,title,fields)=>{
    const lesson=engineeringLesson(id,title,fields);
    lesson.plan=fields.sections.map(([heading],i)=>[i,heading]);
    lesson.overview='<h3>Question de départ</h3><p>'+fields.question+'</p>';
    lesson.assessmentGuide.exercise=[0,1,2,3];
    disciplines.get(key).lessons.push(lesson);
    const ref=key+':'+id;
    units[sem][unit][2].push(ref);
    refs.add(ref);
  };

  add(0,0,'mathematiques-appliquees','suites-erreur','Suites, continuité et seuil d’arrêt',{
    goal:'Prouver une limite à partir d’une erreur géométrique et justifier un seuil d’arrêt.',
    prerequisite:'Fonctions affines, puissances, valeur absolue.',
    question:'Un procédé d’approximation semble se stabiliser : quelle preuve permet de s’arrêter ?',
    sections:[
      ['Distinguer suite et courbe','Une suite associe une valeur à chaque entier n ≥ 0 ; seuls ces indices font partie du domaine. Une fonction de temps continu est un autre objet. Si une application continue g en L engendre xₙ₊₁=g(xₙ) et si xₙ converge vers L, alors g(L)=L ; l’équation de point fixe est nécessaire et non suffisante. [1]'],
      ['Calculer une erreur','Pour x₀=10 et xₙ₊₁=(xₙ+4)/2, le point fixe est 4. En posant eₙ=xₙ−4, on a eₙ₊₁=eₙ/2, donc eₙ=6·2⁻ⁿ par récurrence. L’erreur positive tend vers zéro : on a démontré la convergence, et non seulement observé trois termes. [1]'],
      ['Décider avant de calculer','Pour |eₙ|≤0,1 il faut 2ⁿ≥60. À n=5 l’erreur vaut 0,1875 ; à n=6, 0,09375. Le premier indice satisfaisant est 6. Choisir la tolérance avant l’essai évite une validation a posteriori.'],
      ['Identifier ce qui peut échouer','Le modèle yₙ₊₁=4+2(yₙ−4) a le même point fixe, mais toute erreur initiale non nulle double. En machine, arrondir les itérations peut créer un plateau : une différence nulle entre valeurs enregistrées ne remplace pas une preuve d’erreur.']
    ],
    dossier:'Dans [1], comparer la convergence de (1/2)ⁿ et la divergence de 2ⁿ ; reconstruire le passage à l’erreur relative au point fixe.',
    activity:'Pour x₀=20 et xₙ₊₁=(3xₙ+8)/4, démontre l’existence de la limite L, calcule-la, puis trouve le premier entier n≥0 tel que |xₙ−L|≤1.',
    correction:'Le point fixe satisfait 4L=3L+8 donc L=8. L’écart suit eₙ=12(3/4)ⁿ. Les indices 8 et 9 donnent respectivement environ 1,201 et 0,901 : n=9. La décroissance de l’erreur justifie que c’est le premier indice ; refaire la récurrence si l’écart a été calculé sur xₙ seul.',
    quiz:['Quelle implication est valide ?',['Un point fixe suffit à prouver la convergence.','Si une suite itérée converge et g est continue à sa limite, sa limite est un point fixe.','Un plateau numérique prouve l’erreur nulle.'],1,'La continuité permet le passage à la limite ; existence et stabilité du point fixe sont distinctes.'],
    seminar:'Pour xₙ₊₁=(xₙ+4)/2 de limite L=4, quelle borne sur |xₙ₊₁−xₙ| garantit |xₙ−4|≤0,1 ?',
    seminarAnswer:'La différence absolue entre deux termes vaut la moitié de l’erreur en xₙ. Pour garantir une erreur de 0,1 sur xₙ avec les hypothèses du modèle, il faut une différence ≤0,05. Ce facteur n’est pas universel.',
    glossary:[['Point fixe','Valeur L telle que g(L)=L.'],['Erreur','Écart entre une approximation et une valeur de référence.']],
    practice:[['TD · Seuil','Pour une erreur initiale de 8 divisée par 2 à chaque étape, quand passe-t-elle strictement sous 1 ?', 'À n=3 elle vaut exactement 1 ; à n=4 elle vaut 0,5. Le mot strictement change la réponse.']],
    recall:['Pourquoi le point fixe seul ne suffit-il pas ?','Il ne contraint pas la croissance d’une petite perturbation ; le modèle de l’erreur démontre la convergence ou son échec.'],
    sources:['a1Sequences']
  });

  add(1,0,'mathematiques-appliquees','rang-projection','Rang, projection et résidu',{
    goal:'Reconnaître un modèle identifiable et projeter une observation sur un sous-espace.',
    prerequisite:'Produit scalaire, systèmes linéaires et matrices.',
    question:'Quand une mesure détermine-t-elle vraiment tous les paramètres d’un modèle ?',
    sections:[
      ['Modèles admissibles','Pour une matrice A, les résultats Aθ forment l’espace engendré par ses colonnes. Son rang est la dimension de cet espace. Si deux colonnes sont proportionnelles, elles représentent la même direction ; leurs effets ne sont pas séparables avec ces données. [1]'],
      ['Projeter sur une droite','On veut approximer y=(2,0) par au avec u=(1,1). Le résidu y−au doit être orthogonal à u pour minimiser sa norme : u·y−a(u·u)=0, donc a=1. Le résultat (1,1) et le résidu (1,−1) ont un produit scalaire nul. [1]'],
      ['Passer aux colonnes','En général, le résidu orthogonal à chaque colonne vérifie AᵀAθ=Aᵀy. Si les colonnes sont indépendantes, θ est unique. Si elles sont dépendantes, la projection reste unique, mais plusieurs vecteurs de paramètres peuvent donner la même projection. En calcul numérique, ne pas inverser à la main une matrice presque singulière. [1]'],
      ['Valider hors de l’ajustement','Un petit résidu sur les données ajustées ne valide ni une prédiction hors domaine ni l’unité des mesures. Déclarer le modèle, préciser la pondération s’il y en a une et vérifier une lecture indépendante. Une corrélation des erreurs ne disparaît pas quand on répète la même observation.']
    ],
    dossier:'Dans la leçon MIT [1], repérer la différence entre le vecteur projeté, les paramètres et le résidu.',
    activity:'Dans le plan muni du produit scalaire euclidien usuel, projette orthogonalement y=(5,1) sur la droite engendrée par u=(1,2). Donne le résidu et vérifie son orthogonalité.',
    correction:'u·y=7 et u·u=5, donc a=7/5. La projection est (7/5,14/5), et le résidu (18/5,−9/5). Son produit scalaire avec u vaut (18−18)/5=0. Si tu as utilisé la norme sans la mettre au carré, reprends la condition d’orthogonalité.',
    quiz:['Deux colonnes colinéaires d’une matrice à deux colonnes et non nulles donnent quel rang ?',['0','1','2'],1,'Une seule direction indépendante est engendrée ; deux colonnes ne garantissent pas deux dimensions.'],
    seminar:'Un réglage A et un réglage B produisent les mêmes lectures dans tous les cas testés. Comment revoir l’expérience ?',
    seminarAnswer:'Définir une condition indépendante sensible différemment à A et B et vérifier le rang de la matrice enrichie. Si ce rang reste insuffisant, signaler que seule une combinaison des réglages est identifiable.',
    glossary:[['Rang','Dimension de l’espace colonne.'],['Résidu','Différence observation moins valeur projetée.']],
    practice:[['TD · Deux paramètres','Pour les colonnes (1,2) et (2,4), quels couples (a,b) prédisent (3,6) ?', 'Tous ceux vérifiant a+2b=3, par exemple (3,0) et (1,1). Le rang 1 empêche l’identification séparée.']],
    recall:['Quel contrôle simple valide une projection euclidienne ?','Le résultat appartient au sous-espace et le résidu est orthogonal à chacune de ses directions.'],
    sources:['a1Projection']
  });

  add(0,4,'conception-numerique','reception-coupons','Dessin fonctionnel et réception de coupons',{
    goal:'Comparer trois coupons à une spécification fonctionnelle et décider avec une marge de mesure.',
    prerequisite:'Cotation, tolérancement et conversion des unités.',
    question:'Trois coupons imprimés d’un même fichier peuvent-ils autoriser une réception de série ?',
    sections:[
      ['Décrire la fonction avant les cotes','Un coulisseau de maquette glisse dans un guide si le jeu latéral est ni trop petit ni trop grand. Définir les faces fonctionnelles, le repère et les unités du plan. La norme ISO 129-1 traite la présentation des dimensions et tolérances ; le cas ci-dessous est original et n’est pas un cours de conformité à la norme. [1]'],
      ['Construire le jeu','Guide mesuré 20,08 mm, patin 19,92 mm : jeu global J=0,16 mm. Le seuil pédagogique admissible est 0,10 à 0,25 mm inclus. Pour un patin centré, le jeu par côté serait J/2 ; il ne l’est pas nécessairement en usage.'],
      ['Qualifier trois observations','Avec patin mesuré à 19,92 mm, les ouvertures synthétiques 20,08 ; 20,00 ; 20,14 mm donnent 0,16 ; 0,08 ; 0,22 mm. Si la marge conservatrice sur le jeu vaut ±0,03 mm, les intervalles sont 0,13–0,19 ; 0,05–0,11 ; 0,19–0,25. Le deuxième chevauche la limite : conformité non démontrée.'],
      ['Ne pas conclure sur toute une série','Indiquer fichier et version, orientation, procédé, positions des prises, instrument et répétitions. Une variante usinée et une variante imprimée peuvent partager les cotes nominales mais pas les déformations ni l’état de surface. Ici il n’y a pas de mesure réelle ; trois coupons ne prouvent pas la capabilité. [2]']
    ],
    dossier:'Lire le périmètre ISO [1], puis distinguer sur un plan original exigence de jeu, cote d’une pièce et tolérance du procédé. [2] sert de contexte de conception, pas de règle de réception.',
    activity:'Ouverture : 20,20 mm ; patin : 19,92 mm. Le jeu est ouverture moins patin, avec une marge de ±0,03 mm appliquée au jeu. La plage admissible est de 0,10 à 0,25 mm inclus. Calcule l’intervalle du jeu et dis si son inclusion dans la plage est démontrée.',
    correction:'J=20,20−19,92=0,28 mm et l’intervalle est 0,25–0,31 mm. L’intervalle touche la limite admissible à 0,25 mais ne reste pas dans la plage : non démontré, pas une preuve que le jeu est strictement hors spécification. Signaler le chevauchement au lieu de déclarer un échec certain.',
    quiz:['Quelle donnée permet de distinguer deux fabrications issues du même modèle ?',['Le titre du fichier seul','Le procédé, l’orientation et la version tracés dans le journal','L’aspect à l’écran'],1,'La traçabilité du procédé permet de relier la différence observée à une hypothèse sans prouver à elle seule une causalité.'],
    seminar:'Proposer une comparaison équitable entre essai imprimé et essai usiné, sans fabriquer de valeurs.',
    seminarAnswer:'Fixer même fonction et exigence, points de mesure et instrument. Pour chaque lot, conserver réglages, observations et répétitions. Rapporter séparément dispersion et marge, défauts de surface et décision. Ne pas attribuer une différence au procédé sans contrôler la matière ou l’outil.',
    glossary:[['Cote fonctionnelle','Dimension dont dépend une exigence de l’assemblage.'],['Règle de décision','Convention liant mesure, marge et conformité.']],
    practice:[['TD · Frontière','Un jeu de 0,06 mm est accompagné d’une marge ±0,03 mm. La plage admissible est de 0,10 à 0,25 mm inclus. Que conclure si tout l’intervalle doit être admissible pour prouver la conformité ?', 'Son intervalle 0,03–0,09 mm reste sous 0,10 mm, donc hors de la plage dans le cadre de la règle annoncée. Vérifier la marge et la face mesurée avant toute décision réelle.']],
    recall:['Quand une mesure démontre-t-elle la conformité selon cette règle ?','Lorsque tout l’intervalle élargi est inclus dans la plage admissible, frontières incluses ici.'],
    sources:['a1Drawing','machineDesign']
  });

  add(0,6,'anglais-technique','revue-bilingue','Rendre compte d’un essai et répondre à une relecture',{
    goal:'Présenter des résultats en anglais, produire un résumé français et répondre à une objection sur la portée.',
    prerequisite:'Lire une fiche constructeur et distinguer valeur, unité et condition d’essai.',
    question:'Comment décrire un échec partiel sans exagérer ni masquer le résultat ?',
    sections:[
      ['Légende et récit','Donner la méthode avant d’interpréter. Formulation originale : “We measured the width at three marked positions. Table 1 lists the readings in millimetres.” Puis isoler le constat et sa limite : “Only two readings met the stated interval. These observations do not establish repeatability across batches.” [1]'],
      ['Traduire sans déplacer le sens','“Accuracy” désigne l’exactitude ou le degré d’accord au sens courant ; “resolution” est la résolution de l’indication ; “repeatability” se rapporte à la répétabilité sous conditions fixées. Ne pas traduire “repeatable” par “exact”. Dans ce dossier un lot n’est pas une population d’essais indépendants.'],
      ['Garder les données réutilisables','Rapport anglais : 20.08 mm ; rapport français : 20,08 mm. Pour échanger un fichier, écrire la convention choisie : UTF-8 ; séparateur virgule ; point décimal ; en-tête explicite width_mm. Cet exemple est un format convenu, pas une règle universelle du français ou de l’anglais.'],
      ['Faire une courte restitution','Ordre conseillé : question, méthode, résultat, limite, prochaine preuve. À une demande “Does this establish conformity?”, répondre “No, this comparison alone does not include the measurement margin.” Réviser la phrase et l’annexe plutôt que supprimer l’objection. [1]']
    ],
    dossier:'Dans [1], repérer la différence entre annoncer un tableau et commenter un écart. Rédiger tes propres phrases sans recopier la liste.',
    activity:'Rapport fictif : seuil 0,10–0,25 mm ; lectures de jeu 0,16, 0,08, 0,22 mm ; marge non fournie. Rédiger deux phrases anglaises et une synthèse française.',
    correction:'“Two of the three readings were within the stated interval. The measurement margin was not provided, so this is not a conformity decision.” En français : deux lectures sur trois sont dans la plage sur la seule valeur affichée, sans décision de conformité. Une phrase comme “The process is reliable” va au-delà des preuves.',
    quiz:['Quelle formule convient pour signaler le résultat sans exagération ?',['The process always works.','The data prove perfect accuracy.','The readings are consistent with the model under the stated conditions.'],2,'Elle relie le résultat aux conditions et ne prétend pas démontrer une propriété générale.'],
    seminar:'En deux minutes, présenter un essai à un pair puis répondre à “What would you test next?”',
    seminarAnswer:'Nommer grandeur et unité, annoncer effectif et résultat, reconnaître une limite, proposer une répétition indépendante sous une autre condition explicitée. Conserver un script ou une note de restitution ; aucun enregistrement à partager n’est requis.',
    glossary:[['Reading','Valeur indiquée lors d’une lecture.'],['Measurement margin','Marge de mesure fixée dans la règle de décision ; en préciser la construction.']],
    practice:[['TD · Retour de pair','Corriger “We proved the measurements accurate because they were close together.”', '“The readings were close together under the same conditions. Agreement with a reference was not assessed.” La proximité mutuelle ne mesure pas l’écart à une référence.']],
    recall:['Quelle différence entre reporting et interpretation ?', 'Le premier rapporte ce qui est observé et ses conditions ; la seconde explique ce que cela soutient, avec ses limites.'],
    sources:['a1English']
  });

  add(1,2,'materiaux','fluage-fatigue','Fluage, fatigue et choix de matériaux',{
    goal:'Distinguer mécanismes, interpréter deux séries synthétiques et définir une comparaison avec incertitude.',
    prerequisite:'Contrainte, déformation et lecture de graphique.',
    question:'Une éprouvette rigide lors d’un essai court restera-t-elle stable sous charge ou sous cycles ?',
    sections:[
      ['Trois grandeurs différentes','Une pente initiale de traction mesure un module dans un régime donné. La raideur d’une éprouvette dépend aussi de sa géométrie. Le fluage est l’évolution de la déformation sous contrainte maintenue ; la relaxation est l’évolution de la contrainte sous déformation maintenue. Température et durée changent la comparaison. [1]'],
      ['Série de fluage','Deux butées de maquette présentent après mise en charge un déplacement immédiat de 0,20 mm. Après 10 min, A atteint 0,28 mm contre 0,43 mm pour B. Les incréments 0,08 et 0,23 mm montrent des dérives différentes dans ce jeu synthétique. Ils ne donnent pas une loi à long terme.'],
      ['Série de fatigue','Une sollicitation répétée peut faire évoluer fissures et dégradations sous une charge inférieure à celle rompant l’éprouvette en un seul essai. À deux niveaux d’amplitude, noter les cycles jusqu’au critère de rupture ou le fait que l’essai a été arrêté sans rupture. Un essai interrompu n’est pas un nombre de cycles à rupture. [1]'],
      ['Choisir sur des preuves comparables','Même géométrie, orientation, durée, environnement, préconditionnement et méthode de mesure. Documenter composition et phases lorsque connues ; liaisons et structure éclairent le comportement mais ne fixent pas à elles seules la durée de vie d’un produit. Pour comparer l’impact, définir d’abord le service rendu, durée et fin de vie : moins de masse n’implique pas moins d’impact.']
    ],
    dossier:'Dans [1], sélectionner les ressources de viscoélasticité et fatigue. Relever les variables contrôlées avant d’interpréter une courbe.',
    activity:'Si le déplacement maximal fixé est 0,35 mm à 10 min et si la marge est ±0,03 mm, décide quelles valeurs synthétiques soutiennent cette exigence.',
    correction:'A : 0,25–0,31 mm, tout sous 0,35 ; B : 0,40–0,46 mm, tout au-dessus. A satisfait le seuil dans ce jeu d’essai à 10 min seulement, B non. Le test ne mesure ni fatigue ni comportement au-delà de dix minutes ; reprendre la distinction des mécanismes avant de recommander l’usage.',
    quiz:['Quel protocole distingue le fluage de la relaxation ?',['Contrainte maintenue pour le fluage ; déformation maintenue pour la relaxation.','Courant maintenu dans les deux cas.','Déformation maintenue pour le fluage ; contrainte maintenue pour la relaxation.'],0,'Observer l’autre grandeur pendant l’essai : déplacement ou contrainte selon le protocole.'],
    seminar:'Comparer deux matériaux pour une même durée de service avec remplacement éventuel, sans base environnementale chiffrée.',
    seminarAnswer:'Définir l’unité fonctionnelle (même service et durée), dresser le périmètre matière/fabrication/remplacement/fin de vie, réunir des données comparables et expliciter les lacunes. Ne pas déclarer un classement d’impact si les données manquent.',
    glossary:[['Fluage','Évolution de la déformation sous contrainte maintenue.'],['Fatigue','Endommagement sous sollicitation répétée.']],
    practice:[['TD · Donnée censurée','Un essai s’arrête à 1000 cycles sans rupture. Est-ce une rupture à 1000 ?', 'Non. La rupture n’a pas été observée jusqu’à l’arrêt dans ces conditions. Documenter l’arrêt ; ne pas calculer une moyenne de ruptures en remplaçant cette observation par 1000.']],
    recall:['Que faut-il comparer au lieu d’un matériau nominal seul ?', 'Le matériau fabriqué dans une géométrie, une orientation, un environnement et une durée de service donnés.'],
    sources:['a1Polymer']
  });

  add(1,3,'electronique','source-charge-reseau','Source réelle, réseau et charge de mesure',{
    goal:'Prédire la tension d’un modèle basse tension et séparer erreur de montage, effet de charge et résolution.',
    prerequisite:'Loi d’Ohm, résistance en série/parallèle et sens du courant.',
    question:'Pourquoi une tension mesurée à vide peut-elle baisser quand la charge est branchée ?',
    sections:[
      ['Schéma idéal et non idéal','On assimile la source à une f.é.m. E en série avec une résistance r. En décharge, V=E−rI. Une mesure à vide, I proche de 0, ne renseigne pas à elle seule sur r. Le modèle est local : une pile peut évoluer en température et selon l’état de charge. [1]'],
      ['Nœud et maille','Pour une charge R, la maille donne E−rI−RI=0. Avec E=5 V, r=10 Ω, R=90 Ω, I=50 mA et V=4,50 V. Si on ajoute deux branches R₁ et R₂, les tensions de branche sont égales mais leurs courants s’ajoutent au nœud. [2]'],
      ['Voltmètre dans le modèle','Un voltmètre se met en parallèle. Dans un cas pédagogique où sa résistance vaut seulement 90 Ω, la charge effective est 45 Ω et V=5×45/(10+45)≈4,09 V : le circuit a changé avant même de lire la résolution. Un voltmètre réel doit être caractérisé dans la gamme choisie. [1, 2]'],
      ['Interpréter et limiter','Comparer à une prédiction annotée, préciser le point de mesure et les grandeurs lues. Une simulation sans résistance interne ou sans appareil de mesure ne répond pas à la même question. Dans ce cours, aucun essai sur secteur : simulation, ou uniquement un banc isolé et supervisé dont les limites sont documentées.']
    ],
    dossier:'Dans [1] retrouver la tension terminale en décharge ; dans [2] justifier les signes de la maille et la somme au nœud.',
    activity:'Avec la même source et deux charges de 180 Ω montées en parallèle, calcule le courant total, la tension et chaque courant de branche, sans voltmètre dans le modèle.',
    correction:'R_eq=90 Ω, I=5/(10+90)=0,050 A. La tension vaut 4,50 V, et chaque branche prend 4,50/180=0,025 A. Les deux courants s’additionnent à 50 mA. Si le total s’avère 25 mA, reprendre le nœud plutôt que comparer les branches comme si elles étaient en série.',
    quiz:['Que lit un voltmètre idéal placé aux bornes d’une source réelle en décharge ?', ['Toujours E','E−rI','E+rI'],1,'La résistance interne provoque une chute de tension en décharge ; rI est nulle à vide seulement si I=0.'],
    seminar:'Préparer un tableau de vérification distinguant modèle, simulation et essai réel.',
    seminarAnswer:'Indiquer source, charge, point de mesure, courant et tension pour chaque cas. Produire deux prédictions (r nulle et r non nulle), comparer sous charge et à vide, puis préciser résistance d’entrée, résolution et répétabilité de l’instrument. Aucune valeur réelle n’est fournie.',
    glossary:[['F.é.m.','Énergie fournie par unité de charge par la source idéale du modèle.'],['Effet de charge','Modification d’un état par la charge ajoutée, y compris par l’appareil de mesure.']],
    practice:[['TD · Identifier un paramètre','Une source modèle de 5 V à vide donne 4,8 V avec 0,04 A. Trouver r.', 'r=(5−4,8)/0,04=5 Ω. C’est une estimation à ce point, pas une caractérisation sur toute la gamme.']],
    recall:['Pourquoi comparer simulation et mesure à points de raccordement identiques ?', 'Pour qu’une différence ne provienne pas du seul changement de grandeur ou de l’oubli de la charge créée par l’instrument.'],
    sources:['a1Emf','a1Networks'], lab:'source-charge-reseau'
  });

  add(1,5,'genie-mecanique','statique-flexion','Liaisons, équilibre et flexion en première approche',{
    goal:'Construire le diagramme des actions, déterminer les réactions et repérer le risque d’extrapolation.',
    prerequisite:'Somme des forces, moments de forces, unités SI.',
    question:'Comment la position d’une charge modifie-t-elle l’effort que reprend chaque appui ?',
    sections:[
      ['Isoler la pièce','On modélise une tablette plane de portée L avec deux appuis idéaux ; le premier peut transmettre une réaction horizontale, le second laisse glisser horizontalement. Pour une charge verticale ponctuelle P et aucun effort horizontal, la réaction horizontale est nulle. Le poids propre est négligé ici. [1]'],
      ['Calculer depuis un moment','Pour P=12 N à 0,20 m de l’appui gauche et L=0,50 m, le moment autour de gauche donne R_D·0,50−12·0,20=0, soit R_D=4,8 N. L’équilibre vertical donne R_G=7,2 N. Vérifier les signes et N·m dans le calcul du moment. [1]'],
      ['Repérer la section sollicitée','Dans ce modèle, de gauche à la charge, le moment fléchissant vaut R_G x. Après la charge, il vaut R_G x−P(x−0,20). La valeur au point de charge est 1,44 N·m ; elle retourne à zéro à l’appui droit. Une poutre plus épaisse à section rectangulaire a une inertie de section bh³/12 dans l’orientation indiquée par h. [2]'],
      ['Expliquer les limites','Un encastrement reprend un moment, contrairement aux appuis idéaux de ce cas. Jeu, déformation, défauts de montage, chocs et cycles peuvent changer la tenue. On ne déduit pas la résistance réelle d’une seule équation de statique ; distinguer flexion, contraintes locales et fatigue. [2]']
    ],
    dossier:'Dans [1], repérer le point autour duquel la somme des moments élimine une inconnue. Dans [2], reconnaître pourquoi l’orientation d’une section change sa rigidité.',
    activity:'Déplacer la même charge à 0,35 m à partir de la gauche. Avant calcul, quel appui devrait reprendre davantage ? Vérifier.',
    correction:'L’appui droit est plus proche, on s’attend à une force plus grande. R_D=12×0,35/0,50=8,4 N et R_G=3,6 N. Les réactions totalisent 12 N et le moment maximal du modèle vaut 3,6×0,35=1,26 N·m. La réaction droite augmente sans que le moment maximal augmente nécessairement.',
    quiz:['Qu’est-ce qui doit s’annuler pour une pièce en équilibre statique ?', ['Seulement la somme des forces verticales','Seulement la somme des moments','La somme des forces et la somme des moments'],2,'Une force nette et un couple net correspondent à des tendances distinctes à la translation et à la rotation.'],
    seminar:'Proposer une façon de vérifier une prédiction de répartition d’effort dans une maquette, sans extrapoler à un ouvrage.',
    seminarAnswer:'Tracer positions et hypothèses, placer des instruments tarés sous les appuis autorisés, relever sans charge puis sous charge supervisée, comparer sommes et moments. Noter poids propre, répétitions et incertitude. L’essai ne fixe ni charge de rupture ni résistance en fatigue.',
    glossary:[['Réaction','Action de l’appui sur la pièce isolée.'],['Moment fléchissant','Moment interne associé à la flexion d’une section.']],
    practice:[['TD · Milieu','Charge de 12 N au milieu d’une portée de 0,50 m : trouver les réactions et le moment au centre.', 'Par symétrie 6 N par appui ; le moment maximal est 6×0,25=1,50 N·m. Vérifier l’équilibre avant d’utiliser la symétrie.']],
    recall:['Comment contrôler le résultat d’un calcul de réactions ?', 'Comparer la somme des forces à la charge et vérifier la somme des moments autour d’un second point.'],
    sources:['a1Static','a1Flexure'], lab:'statique-flexion'
  });

  const refute=(lesson,[heading,body])=>{
    lesson.sections.push([heading,body]);
    lesson.plan=lesson.sections.map(([title],i)=>[i,title]);
    lesson.revision=(lesson.revision??1)+1;
  };
  refute(appliedMathCourse.lessons.find(l=>l.id==='statistiques-essais'),[
    'Contre-exemples : résolution et erreurs partagées',
    'Trois affichages identiques ne donnent pas une mesure parfaite : si l’affichage arrondit au pas 1 mm, le modèle uniforme sur ±0,5 mm donne 1/√12 mm pour une lecture. Une erreur de zéro commune n’est pas indépendante : répéter cent fois sans recalibrer ne la divise pas par dix. Déclarer les corrélations et séparer biais, résolution et dispersion.']);
  refute(engineeringRobotics.find(l=>l.id==='portfolio-reception'),[
    'Distinguer vérification documentaire, banc et réception',
    'Exemple fictif d’un signal de contact sur une maquette légère : l’exigence est qu’un événement unique soit consigné et porte l’identifiant du protocole. Une analyse décrit le filtrage, une simulation exécute la trace A–B–B, un banc supervisé consigne version, conditions et résultats bruts. Un double événement observé sur banc est un écart même si la simulation est verte. Ouvrir une anomalie, revoir le modèle et refaire l’essai ; aucune réception physique ne peut être marquée acquise ici.']);
  // Annexe pédagogique : ajouter à la fin, sans renuméroter les anciens passages annotables.
  const clarify=(key,id,heading,body)=>{
    const course=key==='robotique'?engineeringRobotics:disciplines.get(key).lessons;
    const lesson=course.find(l=>l.id===id);
    refute(lesson,[heading,body]);
  };
  clarify('mathematiques-appliquees','rang-projection','Exemple guidé : séparer deux réglages',
    'Dans un modèle fictif, deux réglages a et b contribuent à des lectures sans unité. Un premier essai mesure a+b=8. Un deuxième essai identique en sensibilité, avec une sortie deux fois plus grande, donne 2a+2b=16 : il répète la même information. Dessine les droites a+b=8 et 2a+2b=16 sur un repère (a, b) : elles coïncident. Un essai différent mesure a−b=2. Additionne les relations : 2a=10, a=5 et b=3. Le croisement des deux droites isole un seul couple ; 5+3=8 et 5−3=2 vérifient le calcul. Cela ne démontre ni l’absence d’erreur de mesure ni la validité du modèle au-delà de ces conditions.');
  clarify('conception-numerique','reception-coupons','Exemple guidé : lire un intervalle à l’échelle',
    'Données fictives, règle du cours : l’intervalle entier du jeu doit entrer dans [0,10 ; 0,25] mm, limites incluses. Trace ces bornes sur un axe de jeu en mm. Pour 0,13 ± 0,03 mm, les bornes 0,10 et 0,16 mm entrent toutes deux, donc la conformité est établie selon cette règle. Pour 0,24 ± 0,03 mm, les bornes 0,21 et 0,27 mm traversent la limite haute : la preuve manque. Pour 0,29 ± 0,03 mm, les deux bornes (0,26 et 0,32 mm) sont hors plage du même côté : la règle conclut à l’écart. Une valeur centrale seule confondrait les deux premiers cas. Il s’agit du verdict pour les coupons observés, pas pour tout un lot.');
  clarify('materiaux','energie-stockee','Exemple guidé : pondérer des durées différentes',
    'Budget de table fictif, sans montage : cycle répétitif de 60 s ; charge de 2 W durant 45 s puis 6 W durant 15 s, puissances données du côté de la charge. L’énergie par cycle vaut 2×45 + 6×15 = 180 W·s, soit 180 J. Diviser par 60 s donne 3 W en moyenne, pas (2+6)/2 = 4 W, car les durées diffèrent. Si le budget utile donné à la même charge est de 9 Wh, l’estimation est 9 Wh / 3 W = 3 h sous ce cycle. Les 3 W ne se substituent pas aux 6 W de pointe ; le modèle ne garantit aucune autonomie réelle.');
  clarify('electronique','source-charge-reseau','Exemple guidé : choisir entre deux modèles de source',
    'Relevés fictifs sur papier : tension à vide 5,0 V, puis tension aux mêmes points 4,0 V lorsque la charge absorbe 0,10 A. Le modèle de source idéale prédit 5,0 V dans les deux cas. Un modèle à résistance série prédit U = E − rI ; 5,0−4,0 = 1,0 V pour 0,10 A donne r = 10 Ω. Vérification du sens : la tension baisse quand le courant sortant augmente. À 0,05 A, ce modèle prédirait 4,5 V : c’est une prédiction à vérifier avec un relevé distinct, pas un résultat déjà observé. Les deux valeurs seules ne montrent pas que r reste constante dans toute la plage.');
  clarify('genie-mecanique','axes-roulements','Exemple guidé : charger près d’un appui',
    'Sur papier, un axe de poids négligeable repose sur A et B, espacés de 100 mm ; une force verticale de 10 N vers le bas est appliquée à 80 mm de A, entre les appuis. Sur le schéma place A à gauche, B à droite, la force plus près de B, puis flèche les réactions supposées vers le haut. Autour de A, sa propre réaction n’a pas de bras de levier : R_B×0,100 = 10×0,080, donc R_B=8 N. L’équilibre vertical donne R_A=10−8=2 N. Vérifie autour de B : 2×0,100 = 10×0,020 = 0,20 N·m. La répartition répond aux hypothèses d’appuis idéaux ; ce calcul ne mesure pas leur résistance.');
  clarify('anglais-technique','revue-bilingue','Exemple guidé : dire ce qu’un relevé permet de conclure',
    'Situation fictive de revue : à 20 °C, un poste de lecture a affiché 9,8 mm et 10,2 mm. La spécification exige que chaque lecture soit entre 9,9 et 10,1 mm inclus ; aucune marge de mesure n’est fournie. « At 20 °C, the display showed 9.8 mm and 10.2 mm. Neither displayed reading was within the stated range. The measurement margin was not provided. » En français : à 20 °C, aucun des deux affichages n’est dans la plage, et la marge n’est pas donnée. Une moyenne de 10,0 mm ne répond pas à un critère portant sur chaque lecture ; « the instrument is inaccurate » dépasserait la preuve disponible.');
  clarify('robotique','cycle-validation','Exemple guidé : la conclusion qui correspond à la preuve',
    'Maquette de classe fictive, distincte du dossier AU-01. Une pièce doit avoir une largeur maximale de 80,0 mm et la règle demande largeur affichée + marge ≤ limite. Le dessin nominal indique 79,5 mm ; une observation fictive d’échantillon donne 79,9 mm avec une marge de 0,2 mm. Le dessin soutient la cote nominale ; l’observation majorée donne 80,1 mm et n’établit pas la conformité de l’échantillon. Elle ne démontre pas non plus un dépassement physique certain. Si une simulation reproduit le calcul 79,9 + 0,2, on a contrôlé la méthode du calcul, pas effectué une nouvelle mesure.');
  const calibration=engineeringRobotics.find(l=>l.id==='etalonnage-transformations');
  calibration.activity='Données fictives : l’indication y et la distance x, en millimètres, suivent y = 6 + 1,02x pour les références de 100 à 300 mm utilisées en classe. Corrige l’indication valide y=159 mm, puis donne les coordonnées du point. Position du capteur dans le repère du châssis : p=(30 ; −20) mm, axe du capteur dans le sens positif de x (angle α=0°).';
  calibration.revision=(calibration.revision??1)+1;
  const bench=engineeringRobotics.find(l=>l.id==='essais-banc-sol');
  bench.correction='Neuf distances sur dix atteignent la borne. La dixième vaut 47 mm : la série échoue au critère de distance parce qu’une répétition sur dix est sous la limite. Dire « 9 sur 10 » ne rend pas les dix essais conformes. Cela concerne les distances fictives fournies et ne valide pas les autres conditions ni un essai physique.';
  bench.revision=(bench.revision??1)+1;
  const metal=disciplines.get('materiaux').lessons.find(l=>l.id==='metaux-rigidite');
  const [mq,mopt,mi,mwhy]=metal.quiz;
  metal.quiz=[mq,mopt.map(x=>x==='Rigidité élastique du matériau en traction'?'Module élastique en traction du matériau':x),mi,mwhy];
}
