registerA1CharterInstaller(()=>{
 const worked=id=>methodologieA1WorkedCases[id][1];
 installEditorialChapters(studyMethods.lessons,{
  verification:{
   sections:{
    'Énoncer une proposition précise':`Un musée écrit que « deux fois plus de jeunes ont fréquenté l’exposition ». Avant de chercher un chiffre, demande-toi ce que cette phrase oblige à observer. Il faut distinguer les visiteurs des réservations, préciser qui compte comme jeune et fixer les périodes comparées. Si une même personne peut entrer plusieurs fois, décide si l’affirmation porte sur les entrées ou sur des personnes distinctes.

Cette opération transforme une phrase générale en question vérifiable. Par exemple, « le site était habité à l’année » demande des indices d’occupation pour les différentes saisons au cours du même épisode. Le lieu, la durée et les traces attendues déterminent ce qui pourrait soutenir ou fragiliser la proposition.`,
    'Lire latéralement':`La lecture latérale consiste à quitter momentanément une page pour enquêter sur sa provenance. Identifie l’auteur et le rôle de l’organisme, repère une éventuelle enquête indépendante, puis remonte au document initial. Tu peux ainsi réserver la lecture détaillée aux pièces qui permettent de vérifier la proposition. [1, 2]

Dans le dossier fictif du musée, la pièce A est le registre R1 du service éducatif. Ses lignes 2 et 3 indiquent 40 réservations de séances scolaires en octobre et 80 en novembre. Il manque le nombre de jeunes présents et les annulations. La pièce B est le communiqué qui affirme que deux fois plus de jeunes ont fréquenté le musée. La pièce C est un bulletin local qui reprend B sans nouvelle collecte. L’ordre de publication est A, puis B, puis C. Remonter C ← B ← A ramène donc à un seul relevé.

La pièce D vient d’un autre instrument, le compteur R2. Elle donne 130 entrées en octobre et 140 en novembre, tous âges et retours inclus. Le registre et le compteur couvrent les mêmes mois, mais le registre compte des réservations et le compteur des passages. On peut établir que les réservations ont doublé. Pour suivre le nombre de jeunes effectivement présents, il faut une mesure qui identifie ce public et précise comment les visites répétées sont traitées.

Essaie le même raisonnement dans une bibliothèque. Deux médias reprennent la note R3, qui dénombre 18 puis 24 prêts à des scolaires sur deux semaines. Le portique R4 enregistre 36 puis 30 passages, tous publics et retours inclus. Les prêts aux scolaires progressent de six et les passages tous publics diminuent de six. Pour vérifier si les jeunes viennent moins, il faut une mesure des passages de ce groupe ou de ses visites uniques, selon la question posée.

${worked('verification')}`,
    'Noter les limites':`Dans ta fiche, écris la phrase examinée, les références des pièces et une conclusion limitée à ce qu’elles mesurent. Pour le musée, on peut écrire « Le registre R1 dénombre 40 puis 80 réservations de séances scolaires en octobre et novembre ». Ce libellé conserve le résultat chiffré et rend la vérification possible. Une confirmation indépendante devrait porter sur la même proposition et procéder d’une collecte distincte.

Wineburg et McGrew ont comparé les démarches de 45 personnes issues de trois groupes. Si deux synthèses citent leurs observations, elles travaillent sur le même échantillon. L’étude de ces démarches aide à comprendre comment les participants vérifiaient des sites. Pour estimer l’effet d’une formation, il faudrait un dispositif permettant d’isoler ce changement. [2]`,
    'Lire la fiche du composant exact':`Quand une fiche donne un courant, relève d’abord la référence et la révision du composant, puis le tableau, la tension, la température et les conditions de charge. Vérifie que le module effectivement monté correspond à ce document. Une valeur obtenue dans les conditions du fabricant ne permet d’expliquer une mesure sur le châssis que si la comparaison tient compte des conditions de mesure. [3]`
   },
   questions:[
    ['Le registre compte 40 puis 80 réservations scolaires. Quelle formulation restitue exactement sa mesure ?', ['Le nombre de jeunes présents a doublé.','Les réservations ont doublé.','Les visites uniques ont augmenté de 80.'],1,'80 est le double de 40. Le registre compte des réservations, sans données sur la présence ni les visites uniques.','Lire latéralement'],
    ['Un bulletin reprend un communiqué qui cite le registre. Quel document consulter en priorité pour vérifier le calcul ?', ['La page d’accueil du bulletin.','Une seconde copie du communiqué.','Les lignes du registre citées par le communiqué.'],2,'Le registre contient les données utilisées pour calculer le rapport. Les deux autres documents relaient l’affirmation.','Lire latéralement'],
    ['Un compteur donne toutes les entrées, sans âge et avec répétitions. De quelle mesure aurais-tu besoin pour vérifier le nombre de jeunes différents venus le mois dernier ?', ['D’un comptage du public jeune qui traite les visites répétées.','Du nombre de communiqués publiés.','D’un autre compteur d’entrées tous âges.'],0,'Il faut une collecte correspondant à la population et à l’unité de l’affirmation.','Énoncer une proposition précise'],
    ['Deux chercheurs réanalysent le même tableau et trouvent la même tendance. Quelle indépendance leur travail apporte-t-il ?', ['Deux collectes indépendantes.','Un essai avec attribution aléatoire.','Deux analyses d’une seule collecte.'],2,'Les analyses peuvent être réalisées séparément. Elles partagent les mêmes observations et les limites de leur collecte.','Noter les limites']
   ]
  },
  lecture:{
   sections:{
    'Se donner une question':`Un rapport annonce que 60 % des volontaires ont réussi une activité, contre 50 % dans un autre groupe. Commence par lire pour répondre à une question concrète. Qu’a-t-on compté comme une réussite, et peut-on comparer ces deux groupes ? Le titre et le résumé orientent la lecture. Les méthodes indiquent le recrutement, les critères et les exclusions. Le tableau des résultats donne ensuite les nombres observés.

Repère la fonction de chaque passage. Dans un travail archéologique, le lien entre un objet, sa couche et la méthode de datation appartient aux preuves de contexte. Une proposition sur la mobilité ancienne constitue une interprétation qui demande d’autres indices. Quand tu lis une synthèse, retrouve le niveau de preuve de chaque proposition avant de la reprendre. [1]`,
    'Examiner le chemin entre preuve et résultat':`Dans le rapport fictif, on peut calculer un écart de 10 points de pourcentage. Pour évaluer ce qu’il signifie, relève les nombres de personnes qui entrent dans les calculs, les données manquantes et l’origine des groupes. Si les volontaires avaient déjà plus d’expérience, l’écart peut tenir à cette différence initiale. Vérifie ensuite si la publication donne de quoi apprécier l’incertitude autour de l’écart. [2]

${worked('lecture')}`,
    'Rédiger une fiche exploitable':`Rédige trois phrases que tu pourrais relire sans le rapport sous les yeux. La première décrit la question et la comparaison. La deuxième rapporte le résultat avec la bonne unité, ici une différence de 10 points. La troisième nomme une explication concurrente et la donnée nécessaire pour la départager. Ajoute la référence de la page, du tableau ou du paragraphe après chaque élément provenant du rapport.

Une formulation possible est « Dans cet exercice, 60 % des volontaires et 50 % des membres de l’autre groupe ont atteint le critère annoncé. Les modalités de recrutement laissent ouverte la possibilité d’un écart d’expérience préalable. Je chercherais la description des groupes avant l’activité. » Donne à tes propres propositions une place identifiable dans la fiche pour pouvoir revenir à l’article sans attribuer tes hypothèses aux auteurs. [2]`
   },
   questions:[
    ['Un groupe atteint 60 % et l’autre 50 %. Quel est l’écart absolu entre ces taux ?', ['20 points de pourcentage.','110 points de pourcentage.','10 points de pourcentage.'],2,'Soustraire les deux taux exprimés en pourcentage donne 60 − 50 = 10 points.','Examiner le chemin entre preuve et résultat'],
    ['A rapporte 20 réussites sur 25 et B en rapporte 12 sur 15. Quelle interprétation est justifiée ?', ['Les taux observés valent tous les deux 80 %.','A a le meilleur taux parce que 20 est supérieur à 12.','Les deux méthodes ont une efficacité égale dans toutes les populations.'],0,'20 ÷ 25 et 12 ÷ 15 valent 0,80. L’égalité observée ne permet pas de trancher une question d’équivalence des méthodes.','Examiner le chemin entre preuve et résultat'],
    ['Le groupe volontaire réussit davantage. Quel renseignement aide à évaluer une autre explication que l’activité proposée ?', ['La longueur du titre.','L’expérience des groupes avant l’activité.','La place de la figure dans la mise en page.'],1,'Une différence initiale pourrait contribuer à l’écart. La description du recrutement et des mesures initiales aide à l’évaluer.','Rédiger une fiche exploitable'],
    ['Quelle note permet de vérifier ensuite une affirmation chiffrée ?', ['« L’expérience a marché. »','« Tableau 2, ligne Réussite, 60 % des volontaires selon le critère du § Méthodes. »','« Bon article à reprendre. »'],1,'Le numéro de tableau, la ligne, le groupe et le critère permettent de retrouver le résultat et sa définition.','Se donner une question']
   ]
  },
  'a1-citation-licence':{
   sections:{
    'Donner une adresse intellectuelle':`Suppose que tu écrives « les réservations scolaires ont doublé ». Un lien vers l’accueil du musée laisse le lecteur chercher la preuve. Inscris plutôt le service auteur, le titre et la date du registre, son lien stable s’il existe et les lignes où figurent les deux mois. Pour un tableau, précise l’intitulé de la colonne et l’unité. Le lecteur peut alors refaire le calcul et détecter une confusion entre réservations et visites.

Procède de la même façon avec un texte. Si tu reprends une phrase exacte, indique où elle se trouve et distingue-la de ta reformulation. Si tu résumes une idée, attribue-la et situe le passage concerné. Dans les deux cas, choisis une source qui apporte quelque chose à la proposition examinée. [1]`,
    'Évaluer accès et droit séparément':`Une notice peut être accessible et présenter une photographie accompagnée de ses propres conditions. Avant d’intégrer l’image à ton dossier, cherche le crédit et la licence attachés à cette photographie. Sous CC BY 4.0, l’attribution et la mention de modifications font partie des conditions. Un lien vers l’original reste utile au lecteur qui souhaite le consulter. [2]

Par exemple, pour une figure fictive que tu as recadrée, une légende utilisable serait « Flux de mesures, A. Lenoir, dossier Atelier 2, CC BY 4.0, figure recadrée ». Ajoute les liens vers l’original et la licence et conserve les mentions demandées par le crédit d’origine. La légende situe la figure, identifie son autrice et indique ce que tu as modifié.

${worked('a1-citation-licence')}`,
    'Décrire le cas plutôt que présumer':`Le dossier présente trois pièces fictives. Pour A, la notice du musée ne donne aucune licence pour l’image. Une référence à la notice permet de documenter ton propos. Pour B, le graphique de l’autrice porte une licence CC BY 4.0 qui couvre cette figure. Prépare une attribution complète avant de l’utiliser. Pour C, la mention d’un tiers dans le crédit du schéma demande un contrôle supplémentaire de ses conditions.

Garde une trace avec quatre champs. Identifie la pièce, note la provenance et le crédit, recopie la référence de la licence applicable, puis inscris ta décision. Si tu dois décrire un graphique dont la réutilisation n’est pas établie, tu peux rédiger une description originale du point qui t’intéresse et renvoyer le lecteur à la source. [2]`
   },
   questions:[
    ['Où renvoyer pour qu’un lecteur puisse contrôler un chiffre tiré d’un tableau ?', ['Au tableau, à la ligne ou colonne utile et à la version du document.','À la page d’accueil de l’organisme uniquement.','Au nom du moteur de recherche.'],0,'Le lecteur doit retrouver le chiffre avec l’indicateur, l’unité et la version qui définissent sa portée.','Donner une adresse intellectuelle'],
    ['Tu recadres une figure couverte par CC BY 4.0. Quelle mention faut-il ajouter à une attribution appropriée ?', ['« Image originale », sans autre détail.','Le nom de ton ordinateur.','L’indication que la figure a été recadrée.'],2,'La licence demande de signaler la modification. Le crédit et la référence de la licence accompagnent également la figure.','Évaluer accès et droit séparément'],
    ['Un article en CC BY 4.0 inclut un schéma crédité séparément à un tiers. Que vérifier avant de republier le schéma ?', ['Seulement la date de l’article.','Les crédits et conditions couvrant ce schéma précisément.','Seulement la licence générale de l’article.'],1,'La licence affichée pour l’article peut exclure des éléments de tiers. Le crédit de la figure est le point de départ.','Décrire le cas plutôt que présumer'],
    ['Tu veux citer la notice d’une photo mais la permission de la reproduire reste indéterminée. Quelle action documente le propos sans intégrer la photo ?', ['Copier la photo en supprimant le crédit.','Déclarer toi-même la photo sous CC BY 4.0.','Citer la notice et renvoyer à l’original.'],2,'La référence permet de localiser la photo sans insérer une reproduction dans le dossier.','Décrire le cas plutôt que présumer']
   ]
  }
 });
});
