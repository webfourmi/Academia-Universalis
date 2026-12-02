const historyCycleOneWork = {
  'evolution-humaine': {
    title: 'Une fouille archéologique hypothétique', minutes: 30,
    corpusLabel: 'Données entièrement fictives, distinctes de Jebel Irhoud.',
    documents: [
      ['A · Silex et dent', 'Dans une même couche, un silex chauffé donne 240 ± 20 ka par thermoluminescence. Une dent donne 215 ± 15 ka par U/ESR. Les valeurs sont conçues pour l’exercice.'],
      ['B · Anatomie et contexte', 'Un fragment facial porte des caractères proches de populations humaines récentes. Le neurocrâne manque. Une perturbation de la couche pourrait avoir rapproché des objets de niveaux différents.']
    ],
    task: 'Présentez les deux intervalles, l’événement daté par chaque méthode et le verdict sur la mosaïque anatomique. Proposez deux contrôles indépendants et une conclusion prudente en citant A et B.',
    rubric: [['Calcul des intervalles et de leur intersection',4],['Matériaux, méthodes et événements',5],['Diagnostic anatomique argumenté',4],['Contrôles et conclusion',5],['Traçabilité du scénario',2]],
    correction: [
      'A donne [220, 260] ka pour le silex et [200, 230] pour la dent. L’intervalle commun va du maximum des bornes basses (220) au minimum des bornes hautes (230), soit 10 ka. Le recouvrement décrit cette représentation des âges.',
      'La thermoluminescence vise la dernière chauffe qui a réinitialisé le signal du silex. L’âge U/ESR dépend du modèle dosimétrique appliqué à la dent. Une couche remaniée peut réunir des événements éloignés dans le temps.',
      'Le visage fournit un caractère à comparer. Sans neurocrâne, on ne peut pas tester la combinaison faciale et neurocrânienne étudiée ici. On peut rechercher une nouvelle coupe stratigraphique et répéter une datation sur un objet au contexte indépendant. Les valeurs sont compatibles avec une occupation ancienne dans ce scénario. La contemporanéité exacte et la filiation restent indéterminées.'
    ],
    errors: 'Interpréter le recouvrement comme un test d’accord, dater la naissance d’une espèce avec un silex, ou déduire une mosaïque d’un seul caractère.',
    revised: 'Reprenez la section Jebel Irhoud : datation. Remplacez l’âge de la dent par 195 ± 15 ka, recalculez puis précisez quelle hypothèse de contexte devient prioritaire.'
  },
  'migrations-humaines': {
    title: 'Une controverse scientifique : comment dater Misliya ?', minutes: 35,
    corpusLabel: 'Notices de lecture originales d’après les résumés scientifiques de 2018. Données documentaires, sans reproduction de figures.',
    documents: [
      ['A · Étude initiale', 'Hershkovitz et al. proposent 177–194 ka pour le maxillaire Misliya-1. Le dossier associe des méthodes de datation, dont des mesures sur des croûtes et sur des silex chauffés. Le fossile est attribué au groupe de Homo sapiens.'],
      ['B · Commentaire', 'Sharp et Paces contestent l’interprétation des mesures uranium-thorium sur les croûtes. Selon eux, cette composante du dossier soutient un minimum de l’ordre de 60–70 ka.'],
      ['C · Réponse', 'Hershkovitz et al. maintiennent une estimation proche de 185 ka en soulignant les autres éléments du dossier, notamment les datations de silex chauffés.']
    ],
    task: 'Construisez une grille avec matériau, méthode, événement ou borne et limite. Expliquez l’objection puis la réponse. Concluez sur ce que ce dossier permet d’affirmer à propos d’une présence au Levant.',
    rubric: [['Matériaux, méthodes et événements',6],['Interprétation du minimum',5],['Confrontation des arguments',5],['Conclusion et traçabilité',4]],
    correction: [
      'Une croûte se forme après l’objet qu’elle recouvre si l’association est sûre. Une mesure valide y donnerait donc une borne minimale pour l’ancienneté du fossile. La nouvelle borne défendue en B ne donne pas un nouvel âge du décès.',
      'Les silex chauffés visent une chauffe. Pour un âge de présence, leur relation stratigraphique au fossile est décisive. En C, les auteurs défendent la convergence d’autres éléments même si la preuve de croûte est écartée. Examiner la fiabilité et l’indépendance des éléments avant de combiner leurs résultats.',
      'On peut soutenir qu’une présence ancienne attribuée à Sapiens est proposée et que l’âge précis reste discuté. Le corpus de résumés ne tranche pas chaque hypothèse de laboratoire. L’hypothèse de filiation avec une population actuelle est extérieure au corpus.'
    ],
    errors: 'Écrire que Misliya date de 60–70 ka, ou traiter les différentes mesures comme des votes indépendants portant toutes sur le même événement.',
    revised: 'Reprenez la section Sapiens au Levant. Argumentez de nouveau en supposant que le lien stratigraphique d’un silex au fossile est fragilisé. Indiquez la mesure qui vous manquerait.'
  },
  mobilites: {
    title: 'Habiter ou revenir ?', minutes: 30,
    corpusLabel: 'Site et valeurs fictifs. L’analogie méthodologique avec Hayonim ne fournit aucune donnée réelle à cette coupe.',
    documents: [
      ['A · Dentition animale', 'Un dépôt mélangé livre 20 dents. La saison probable de mort se répartit ainsi : hiver 5, printemps 4, été 6, automne 5. Les assemblages ne sont pas séparés par microcouche.'],
      ['B · Architecture', 'La même maison montre deux réfections de mur. On ignore le temps qui sépare ces chantiers. Une surface peu visible pourrait correspondre à un hiatus.']
    ],
    task: 'Formulez deux scénarios, une résidence prolongée et des retours saisonniers. Pour chacun, expliquez A et B. Proposez un test stratigraphique et un indice saisonnier indépendant. Indiquez un résultat qui affaiblirait votre scénario préféré.',
    rubric: [['Description et attribution des traces',4],['Deux scénarios plausibles',6],['Tests discriminants',6],['Limites et conclusion',4]],
    correction: [
      'A indique des saisons diverses de prélèvement, avec 5 + 4 + 6 + 5 = 20 dents. Le mélange autorise une accumulation en plusieurs visites. B atteste des interventions sur la maison, sans mesurer la durée entre deux interventions.',
      'Une résidence prolongée rend possible l’apport de restes en plusieurs saisons au cours d’un même épisode. Des retours peuvent également produire un assemblage plurisaisonnier si des séjours de saisons différentes se superposent.',
      'Rechercher des surfaces scellées, une couche d’abandon ou des remontages entre unités. Comparer les signatures dentaires à un autre marqueur saisonnier dont le dépôt est bien situé. Un hiatus documenté fragilise une résidence continue dans cet intervalle. Son absence visible ne prouve pas une continuité.'
    ],
    errors: 'Assimiler saison de mort et saison de dépôt ou traiter deux réparations comme deux années d’occupation continue.',
    revised: 'Reprenez Étude originale : Hayonim et Comparer les preuves. Imaginez que deux saisons sont attestées dans une seule unité scellée. Réévaluez les deux scénarios.'
  },
  neolithiques: {
    title: 'Quand peut-on parler d’agriculture ?', minutes: 35,
    corpusLabel: 'Notices de lecture d’après Denham et al. (2003) et la discussion de Denham, Golson et Hughes (2004). Âges calendaires BP.',
    documents: [
      ['A · Kuk, trois contextes', '10 220–9 910 cal BP : exploitation végétale et pratiques culturales proposées en marge du marais. 6 950–6 440 : culture sur buttes. 4 350–3 980 : réseaux de fossés de culture.'],
      ['B · Deux seuils de lecture', 'Golson et Hughes reconnaissent une agriculture dès les traces anciennes. Denham retient comme preuve nette l’aménagement de la phase des buttes. Ces descriptions concernent des contextes archéologiques.']
    ],
    task: 'Construisez une frise. Pour chaque phase, distinguez observation ou contexte, interprétation et preuve qui manquerait pour dater un caractère héréditaire. Défendez un seuil d’agriculture et expliquez dans quelle définition l’autre seuil reste recevable.',
    rubric: [['Chronologie et unités',4],['Nature et provenance des traces',6],['Culture, domestication et agriculture',6],['Limites de la conclusion',4]],
    correction: [
      'En cal BP, les nombres les plus grands sont les plus anciens. Lire dans l’ordre marge du marais, buttes, fossés. Fossés et buttes indiquent une gestion du milieu. Le contexte des premières traces est l’objet de l’interprétation.',
      'Cultiver est intervenir sur la croissance ou la reproduction. Domestiquer implique des changements héréditaires dans la population. Parler d’agriculture demande une définition de l’organisation de la production. Le seuil dépend de la place accordée aux indices de gestion ancienne.',
      'Une interprétation large peut retenir les pratiques de la phase 1 comme début. Une interprétation exigeant un aménagement cultivé bien attesté retient la phase 2. Il faudrait une série diagnostique indépendante, datée et compatible avec la biologie des plantes pour discuter un caractère héréditaire.'
    ],
    errors: 'Lire les dates BP à l’envers, identifier tout fossé comme preuve directe de domestication ou appliquer aux tubercules un critère d’épillet de riz.',
    revised: 'Reprenez Quatre concepts. Ajoutez une phase hypothétique qui ne conserve que des restes de plantes et écrivez deux conclusions à niveaux de preuve différents.'
  },
  'villages-neolithiques': {
    title: 'La maison néolithique : famille biologique ou communauté sociale ?', minutes: 35,
    corpusLabel: 'Paires et conditions d’échantillonnage entièrement fictives. Ces valeurs ne proviennent pas de Çatalhöyük.',
    documents: [
      ['A · Deux séries de paires', 'Série ancienne : 6 paires sur 10 testées ont une parenté génétique proche. Série tardive : 2 sur 10. Les paires ont été formées à partir des inhumations d’un bâtiment par période.'],
      ['B · Provenance', 'Les maisons ont pu être reconstruites. Certains individus manquent à l’échantillon et une même personne peut figurer dans plusieurs paires. Aucun registre de résidence ou d’autorité domestique n’est disponible.']
    ],
    task: 'Calculez les proportions de paires et leur écart. Proposez deux explications possibles pour la différence et un contrôle pour chacune. Distinguez parenté, résidence et pouvoir dans une conclusion.',
    rubric: [['Proportions et écart',4],['Interprétation des paires et de leur contexte',6],['Limites et contrôles',6],['Argumentation et vocabulaire',4]],
    correction: [
      'Dans A, 6 ÷ 10 = 60 % et 2 ÷ 10 = 20 %. L’écart descriptif est de 40 points de pourcentage. Le dénominateur est un nombre de paires testées, pas un nombre d’habitants.',
      'Une évolution des pratiques funéraires peut modifier la probabilité d’inhumer ensemble des parents proches. Un échantillonnage différent ou une accumulation de phases peut produire un écart comparable. Contrôler la chronologie de chaque sépulture et la représentativité des séries.',
      'La dépendance éventuelle des paires et les petits effectifs empêchent une inférence statistique à partir de ce simple tableau. Parenté biologique entre inhumés, cohabitation des vivants et autorité sociale doivent être étayées par des preuves distinctes.'
    ],
    errors: 'Confondre 40 points de pourcentage et une diminution relative de 40 %, compter les paires comme des individus, ou conclure au pouvoir politique d’un groupe.',
    revised: 'Reprenez Maison et société. Imaginez que trois paires anciennes partagent une même personne. Précisez ce que l’écart descriptif conserve et quelle comparaison vous écarteriez.'
  },
  'methodes-archeologiques': {
    title: 'Reconstituer l’histoire d’un site archéologique', minutes: 40,
    corpusLabel: 'Coupe et échantillons fictifs. Les lettres désignent des unités stratigraphiques, pas des dates.',
    documents: [
      ['A · Relations de coupe', 'B repose sur A. Les deux fosses C et E recoupent B. D comble C et F comble E. Les fosses ne se touchent pas dans la partie observée.'],
      ['B · Échantillon', 'Un charbon contenu dans D est issu d’un bois ancien et pourrait être résiduel. Son association avec le dépôt de D doit être établie.']
    ],
    task: 'Dessinez ou transcrivez une matrice en plaçant les événements les plus récents en haut. Justifiez les relations directes, le rapport entre D et F et la portée d’une datation du charbon décrit dans le document B.',
    rubric: [['Relations stratigraphiques directes',8],['Absence de relation entre branches',4],['Datation et résidualité',4],['Justification et traçabilité',4]],
    correction: [
      'Du plus ancien au plus récent, A → B → C → D et A → B → E → F. Dans la matrice, A est en bas, B immédiatement au-dessus, puis les deux branches. Éviter les liens redondants A–D ou A–F.',
      'Les branches partagent un antécédent B. Ce partage ne permet pas de choisir l’ordre relatif de C et E ou celui de D et F. Plusieurs ordres globaux sont compatibles avec les observations.',
      'Un charbon résiduel peut être antérieur de longtemps au dépôt. Si l’association à D est fiable, la formation du carbone fournit une borne inférieure conditionnelle du comblement, avec son incertitude. Chercher un échantillon à vie courte en position primaire pour une meilleure contrainte.'
    ],
    errors: 'Déduire que D et F sont simultanés parce qu’ils sont dessinés à la même hauteur, ou dater exactement C par un charbon résiduel de D.',
    revised: 'Reprenez Stratigraphie et Taphonomie. Imaginez que E recoupe D. Redessinez les relations directes et expliquez ce que cette observation tranche.'
  }
};

function historyDirectedWork(course, lesson) {
  return course.key === 'histoire' ? historyCycleOneWork[lesson.id] : undefined;
}

function historyWorkMarkup(work, key) {
  return `<p><strong>Durée indicative</strong> · ${work.minutes} min.</p>
    <p>${e(work.corpusLabel)}</p>
    <dl>${work.documents.map(([title,text])=>`<dt><strong>${e(title)}</strong></dt><dd>${e(text)}</dd>`).join('')}</dl>
    <h4>Consigne</h4><p>${e(work.task)}</p>
    <h4>Barème sur 20</h4><ul>${work.rubric.map(([criterion,points])=>`<li>${e(criterion)} · ${points} points</li>`).join('')}</ul>
    <label>Première production <textarea rows="7" maxlength="12000" data-history-copy="${e(key)}">${e(S.notes[key])}</textarea></label>
    <details><summary>Corrigé détaillé et erreurs fréquentes</summary>
      <ol>${work.correction.map(paragraph=>`<li>${e(paragraph)}</li>`).join('')}</ol>
      <p><strong>Erreurs fréquentes</strong> · ${e(work.errors)}</p>
    </details>
    <details><summary>Remédiation et seconde production</summary>
      <p>${e(work.revised)}</p>
      <label>Production après correction <textarea rows="7" maxlength="12000" data-history-copy="${e(key+':revision')}">${e(S.notes[key+':revision'])}</textarea></label>
    </details>
    ${seminarGradeForm(key,20,'du travail écrit')}`;
}

function bindHistoryWork(view) {
  view.querySelectorAll('[data-history-copy]').forEach(field=>installSavedAnswer(field,field.dataset.historyCopy));
}
