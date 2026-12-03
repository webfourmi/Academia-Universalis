const historyCycleThreeExamKey = 'synthese:histoire-cycle3-royaumes-asie';

const historyCycleThreeExam = {
  title:'Évaluation du cycle III · Du texte officiel à la décision locale',minutes:90,
  corpusLabel:'A à C sont des pièces pédagogiques fictives. Les lieux et les pratiques d’écriture s’inspirent du cycle. Toutes les données nécessaires sont fournies ici.',
  documents:[
    ['A · Inscription royale, région X','Deux inscriptions de même règne annoncent des relais pour les agents porteurs d’une autorisation. L’inscription X1 nomme cinq districts. La seconde, dans une autre langue, ne les énumère pas. Les deux inscriptions proviennent de sites distincts.'],
    ['B · Dossier du relais R, district cité dans X1','Une demande de farine mentionne quatre messagers munis d’une autorisation. Une pièce du même dossier enregistre 8 unités de farine distribuées en parts égales. Une troisième note donne leur destination future.'],
    ['C · Dossier du relais S, district non nommé dans X1','Un relevé enregistre 6 unités de farine au total pour quatre voyageurs. Le relevé date de la même année. Le statut des voyageurs et le type d’autorisation ne sont pas conservés. Une note range les quatre voyageurs dans une opération collective.']
  ],
  task:'10 min : situez les pièces et donnez deux différences de genre ou d’échelle. 20 min : calculez les montants comparables, en séparant données explicites et moyennes. 30 min : discutez l’affirmation « X1 fixe une ration individuelle uniforme pour tous les relais ». 20 min : proposez un échantillon de vérification et un contrôle sur la différence de langue entre les inscriptions. 10 min : relisez les références et la conclusion. 350 à 500 mots, calculs compris.',
  rubric:[['Contextualisation et calculs',8],['Analyse comparée et limites',6],['Hypothèse et stratégie de vérification',4],['Traçabilité et clarté',2]],
  correction:[
    'A est une annonce royale, B et C des documents de relais. R donne une ration individuelle de 8 ÷ 4 = 2 unités ; S donne une moyenne de 6 ÷ 4 = 1,5 unité, sans établir le détail des parts.',
    'A ne contient pas de barème chiffré. B appuie une distribution liée à une autorisation ; la destination annoncée ne prouve pas l’arrivée. C ne permet ni d’identifier la catégorie des voyageurs ni de comparer deux distributions régies par la même règle. L’absence de nom dans X1 ne suffit pas à exclure S du système.',
    'Comparer des dossiers contemporains de même denrée et unité, à effectif et statut comparables. Relever les marques d’autorisation et les variations entre relais. Pour A, comparer des éditions identifiées et étudier si la liste a pu être adaptée, tronquée ou omise dans une version locale.',
    'Citer A, B et C pour chaque conclusion, conserver les unités du dossier et distinguer l’hypothèse des faits fournis.'
  ],
  errors:'Lire une liste comme une carte complète, traiter la moyenne de S comme quatre rations observées, ou attribuer un écart à la langue du document.',
  revised:'Une quatrième pièce atteste que les quatre voyageurs de S étaient des messagers autorisés. Elle ne donne pas les parts individuelles. Révisez le parallèle entre R et S en conservant la distinction entre la somme, la moyenne et la règle cherchée.'
};

function openHistoryCycleThreeExam() {
  showWrittenProjects();
  jumpToStudySection('history-cycle-three-assessment');
}
