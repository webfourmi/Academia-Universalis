registerA1CharterInstaller(()=>{
 const worked=id=>logiqueA1WorkedCases[id][1];
 installEditorialChapters(logicLessons,{
  'logique-portee-substitution':{
   sections:{
    'Lire par sous-formules':`Suppose que l’on écrive (∀x A(x)) ∧ B(x). Le quantificateur ∀x gouverne A(x), la sous-formule entre parenthèses. Il faut donc vérifier A pour tout objet du domaine. Le x de B(x) se trouve après la fermeture de cette partie. Il garde le sens que lui donne l’attribution courante. Deux occurrences de la même lettre jouent ainsi des rôles différents dans une même formule. [1, 2]

Dans ∀x(A(x) → ∃y R(x,y)), le bloc gouverné par ∀x contient toute l’implication. Il contient donc aussi le premier argument de R. Le quantificateur ∃y gouverne R(x,y) et détermine le second argument. Pour annoter la formule, pars des parenthèses et dessine la portée avant de classer les occurrences.`,
    'Interpréter les variables libres':`Dans un domaine {a,b}, suppose que A soit vraie de a seulement. A(x) devient vraie si l’attribution envoie x vers a et fausse si elle l’envoie vers b. Le domaine et l’interprétation du prédicat restent identiques. Une phrase fermée telle que ∃x A(x) reçoit sa valeur en cherchant un témoin dans le domaine. Elle ne dépend plus de l’attribution initiale à x. [1]`,
    'Renommer pour éviter la capture':`Dans ∃y R(x,y), on veut remplacer x libre par y libre. Une substitution directe produirait ∃y R(y,y), où la nouvelle occurrence tombe sous le quantificateur. Pour préserver son rôle, renomme d’abord le y lié en z, une variable absente du passage. On obtient ∃z R(x,z). On peut alors écrire ∃z R(y,z), avec la première position libre et la seconde liée. [2]

${worked('logique-portee-substitution')}`,
    'Vérifier sur un modèle':`Prenons seulement la paire R(a,b) vraie. Si la variable libre y désigne a, ∃z R(y,z) est vraie avec z=b. La formule ∃y R(y,y) cherche au contraire une paire où les deux positions désignent le même objet. Aucune paire de ce type n’est vraie dans ce modèle. En donnant deux valeurs différentes aux formules, le modèle montre ce que la capture a changé.`
   },
   questions:[
    ['Dans ∀x(A(x) → ∃y R(x,y)), qu’est-ce qui lie le premier argument de R ?', ['∀x','∃y','Aucun quantificateur'],0,'Toute l’implication se trouve sous ∀x, qui lie les occurrences de x de ce bloc.','Lire par sous-formules'],
    ['A est vraie de a seulement. Que vaut A(x) quand x désigne b ?', ['Vrai.','Faux.','Impossible à évaluer avec une attribution.'],1,'L’attribution sélectionne b, qui ne vérifie pas A dans ce modèle.','Interpréter les variables libres'],
    ['Quelle formule remplace x par y libre dans ∃y R(x,y) ?', ['∃y R(y,y)','∃z R(x,z)','∃z R(y,z)'],2,'Renommer la variable liée libère la première position pour conserver le y introduit.','Renommer pour éviter la capture'],
    ['Quel modèle rend ∃z R(y,z) vraie avec y=a et ∃y R(y,y) fausse ?', ['Domaine {a,b}, seule R(a,b) est vraie.','Domaine {a,b}, seule R(a,a) est vraie.','Domaine {a,b}, aucune paire n’est vraie.'],0,'b témoigne de la première formule et aucune paire diagonale ne peut témoigner de la seconde.','Vérifier sur un modèle']
   ]
  },
  'logique-identite':{
   sections:{
    'Sens de l’identité':`Deux fiches d’une bibliothèque portent les noms « Ana » et « A. Martin ». Une enquête pourrait montrer qu’elles désignent la même personne. En logique du premier ordre, l’égalité affirme l’identité des objets désignés. Une différence d’écriture entre deux noms laisse donc ouverte la valeur de a=b. Si les noms désignent des personnes distinctes, on écrit a≠b. [1, 2]`,
    'Existence et distinction':`Pour établir qu’au moins deux personnes satisfont A, il faut trouver deux témoins et vérifier qu’ils diffèrent. On l’écrit ∃x∃y(A(x) ∧ A(y) ∧ x≠y). Si tu enlèves x≠y, un seul objet peut satisfaire les deux places. Dans un domaine où Ana seule vérifie A, choisir Ana pour x puis Ana pour y suffit à rendre vraie cette formule raccourcie. La clause d’identité change donc le nombre minimal d’objets requis. [1]`,
    'Unicité':`« Exactement un » contient deux demandes. La première fournit un témoin. La seconde oblige tout autre candidat satisfaisant la propriété à être identique au témoin. Ainsi, ∃x(A(x) ∧ ∀y(A(y)→y=x)) exige une personne qui vérifie A et empêche qu’il y en ait deux distinctes. Si tu écris seulement ∀x∀y((A(x)∧A(y))→x=y), tu obtiens « au plus un ». Un registre vide satisfait cette dernière règle parce qu’aucune paire de témoins distincts ne la contredit. [1]

${worked('logique-identite')}`,
    'Lire une description':`Pour formaliser « exactement un inscrit a rendu une copie », définis I(x) pour l’inscription et R(x) pour la remise. Le prédicat à compter est I(x) ∧ R(x). Avec deux inscrits dont un seul a rendu, cette propriété a bien un témoin unique. Compter les inscrits avant de regarder la remise ferait conclure à deux et répondrait à une autre question.`
   },
   questions:[
    ['Les termes a et b ont des graphies distinctes. Que faut-il savoir pour décider a=b ?', ['Leur ordre dans l’alphabet.','Quels objets ils désignent dans le modèle.','Le nombre de variables de la phrase.'],1,'L’identité compare les référents des termes. Deux noms peuvent désigner le même objet.','Sens de l’identité'],
    ['Quel terme de ∃x∃y(A(x) ∧ A(y) ∧ x≠y) interdit de réutiliser le premier témoin ?', ['A(x)','A(y)','x≠y'],2,'La différence garantit que les deux places sont remplies par des objets distincts.','Existence et distinction'],
    ['Ana et Sam sont inscrits, mais seule Ana a rendu. Combien d’objets vérifient « inscrit et a rendu » ?', ['Un.','Deux.','Aucun.'],0,'Ana satisfait les deux prédicats. Sam ne satisfait que l’inscription.','Lire une description'],
    ['Il existe au moins un A et il y a au plus un A. Que suit-il ?', ['Il y a exactement deux A.','Il y a exactement un A.','On ignore si un A existe.'],1,'La première phrase donne l’existence et la seconde interdit tout second témoin distinct.','Unicité']
   ]
  },
  'logique-preuves-quantifiees':{
   sections:{
    'Instancier puis généraliser':`De « tout objet du domaine vérifie P », tu peux déduire P(a) pour un terme admissible a. C’est l’élimination de l’universel. En sens inverse, prouver P(a) pour un objet choisi parce qu’il vérifie une hypothèse spéciale ne permet pas de dire que tous la vérifient. Une généralisation demande un représentant arbitraire, sans hypothèse non déchargée qui le distingue. [1, 2]`,
    'Introduire une existence':`Une preuve de P(t) fournit déjà un témoin. On peut en conclure ∃x P(x), en vérifiant que le remplacement de t par x ne mélange pas les liaisons de variables. La conclusion ne dit plus quel objet joue ce rôle. Par exemple, à partir de « Lina a signé », l’existence d’une personne qui a signé est établie sans avoir à conserver son nom dans la conclusion. [1]`,
    'Éliminer une existence':`Une prémisse ∃x P(x) garantit un témoin, mais son nom reste indéterminé. Ouvre une sous-preuve dans laquelle P(c) représente ce témoin, avec c frais. La conclusion que tu souhaites faire sortir doit être indépendante de c. Le nom ne peut figurer ni dans cette conclusion, ni dans une autre prémisse ou hypothèse ouverte. Fermer le bloc revient à dire que l’identité du témoin n’a pas été utilisée. [1]

${worked('logique-preuves-quantifiees')}`,
    'Exemple démontré':`Prémisses. Tout objet qui vérifie P vérifie aussi Q, et un objet vérifie P. Sous l’hypothèse temporaire P(c), instancie la première prémisse en P(c) → Q(c). Les deux lignes donnent Q(c). Introduis ensuite ∃x Q(x). Cette phrase ne contient pas c, donc elle peut être sortie du bloc par élimination de l’existence. On a ainsi établi qu’au moins un objet vérifie Q, quelle que soit l’identité du témoin de P.`
   },
   questions:[
    ['Quelle règle permet de tirer P(a) de ∀x P(x) pour un terme admissible a ?', ['Élimination de l’universel.','Introduction de l’universel.','Élimination d’une conjonction.'],0,'Une propriété de tout objet s’applique à l’objet que le terme désigne.','Instancier puis généraliser'],
    ['Que peut-on conclure directement de P(t) par introduction d’une existence ?', ['∀x P(x)','∃x P(x)','¬∃x P(x)'],1,'Le terme t fournit un témoin de P.','Introduire une existence'],
    ['Sous P(c) pour un témoin frais de ∃xP(x), pourquoi introduire ∃xQ(x) avant de fermer si on a Q(c) ?', ['Pour supposer que tous les objets vérifient Q.','Pour identifier c à un nom déjà connu.','Pour obtenir une conclusion qui ne mentionne pas c.'],2,'La décharge du témoin est permise si la conclusion sortie est indépendante de son nom.','Exemple démontré'],
    ['Tu as établi P(a) en supposant une propriété particulière de a encore ouverte. Que vaut la généralisation à tous les objets ?', ['Elle est injustifiée avec cette dépendance.','Elle est automatique dès qu’un objet a un nom.','Elle est vraie dans tout modèle parce que la preuve contient P(a).'],0,'Le terme utilisé n’est pas arbitraire tant que la prémisse spéciale reste active.','Instancier puis généraliser']
   ]
  },
  'logique-normalisation':{
   sections:{
    'Vocabulaire':`Une forme normale conjonctive, ou FNC, se reconnaît de l’extérieur vers l’intérieur. Au niveau extérieur, un ET relie des clauses. À l’intérieur d’une clause, un OU relie des littéraux. Un littéral est une proposition atomique, ou sa négation. Par exemple (A ∨ ¬B) ∧ C a deux clauses, dont la seconde ne comporte que C. [2]`,
    'Éliminer les connecteurs dérivés':`La condition P → Q échoue seulement quand P est vraie et Q fausse. L’expression ¬P ∨ Q échoue sur la même ligne. On peut donc substituer l’une à l’autre dans la formule. Pour P ↔ Q, exige les deux implications et remplace chacune. On obtient (¬P ∨ Q) ∧ (¬Q ∨ P), qui est déjà sous forme de deux clauses. [1, 2]`,
    'Pousser les négations puis distribuer':`Commence par faire porter chaque négation sur un atome. Ainsi ¬(P∧Q) donne ¬P∨¬Q. Puis distribue le OU sur un ET encore présent dans un terme. Dans X ∨ (Y ∧ Z), la formule obtenue (X∨Y) ∧ (X∨Z) est vraie d’office si X est vraie. Si X est fausse, elle exige Y et Z, comme la formule de départ. Ce contrôle par les deux valeurs de X justifie l’équivalence. [2]

${worked('logique-normalisation')}`,
    'Exemple calculé':`Reprends ¬(P→Q)∨R. La condition devient ¬P∨Q. Sous la négation, on obtient P∧¬Q. En distribuant R, il reste (P∨R)∧(¬Q∨R). Si R est vraie, toute la formule est vraie. Si R est fausse, on doit avoir P vraie et Q fausse. Les cas correspondent exactement à ceux de départ.`
   },
   questions:[
    ['Combien de clauses contient la FNC (A ∨ ¬B) ∧ C ?', ['Deux.','Trois.','Une.'],0,'Le ET extérieur relie la clause A ∨ ¬B et la clause à un seul littéral C.','Vocabulaire'],
    ['Quelle substitution conserve le sens de P → Q ?', ['P ∧ Q','¬P ∨ Q','Q → P'],1,'La forme substituée et l’implication sont fausses exactement sur P vraie et Q fausse.','Éliminer les connecteurs dérivés'],
    ['Quel résultat obtient-on en distribuant X ∨ (Y ∧ Z) ?', ['(X∨Y)∨Z','(X∧Y)∨(X∧Z)','(X∨Y)∧(X∨Z)'],2,'Le même terme X participe à chacune des deux clauses, puis le ET les rend toutes deux nécessaires.','Pousser les négations puis distribuer'],
    ['Si R est fausse, que demande (P∨R)∧(¬Q∨R) ?', ['P vraie et Q fausse.','P fausse et Q vraie.','P ou Q vraie.'],0,'Remplacer R par faux laisse P dans la première clause et ¬Q dans la seconde.','Exemple calculé']
   ]
  },
  'logique-satisfaisabilite':{
   quizContext:'Γ désigne les prémisses et A la conclusion. On cherche s’il existe une valuation qui vérifie les prémisses et réfute la conclusion.',
   sections:{
    'Les questions sémantiques':`Donner une valuation, c’est choisir une valeur pour chaque proposition atomique. Un lot de formules est satisfaisable si au moins une même valuation les rend toutes vraies. Écrire Γ ⊨ A signifie qu’aucune valuation n’accepte tout Γ et ne rend A fausse. Pour chercher un contre-modèle, ajoute donc ¬A aux prémisses. Un modèle de ce lot serait précisément le cas qui réfute l’inférence. [2]`,
    'Règle de résolution':`Prends P∨Q et ¬P∨R. Si Q est fausse, la première clause exige P vraie. Si R est aussi fausse, la seconde exige P fausse. Les deux exigences se contredisent, donc au moins une de Q et R doit être vraie dès que les deux clauses le sont. On appelle résolution cette déduction de Q∨R à partir des deux clauses, sur le littéral P et sa négation. [2]`,
    'Dériver la clause vide':`Avec P, ¬P∨Q et ¬Q, combine d’abord P et ¬P∨Q. Il reste Q. La résolution entre Q et ¬Q ne laisse aucun littéral. Le résultat est la clause vide, qui est fausse puisque sa disjonction ne contient aucun terme vrai possible. Comme les étapes conservent les conséquences des clauses de départ, aucune valuation ne peut satisfaire ces trois clauses ensemble. [2]

${worked('logique-satisfaisabilite')}`,
    'Une vérification complémentaire':`Retire ¬Q. La valuation P vraie et Q vraie satisfait les deux clauses restantes et suffit à démontrer leur compatibilité. Si une recherche de contradiction s’arrête sans clause vide, il reste à établir ce que la recherche a effectivement couvert. Une tentative inachevée peut simplement avoir omis les combinaisons utiles.`
   },
   questions:[
    ['Quelle valuation satisfait à la fois P et ¬P∨Q ?', ['P fausse et Q vraie.','P vraie et Q vraie.','P vraie et Q fausse.'],1,'P vraie satisfait la première clause. Comme ¬P est alors fausse, Q vraie satisfait la seconde.','Une vérification complémentaire'],
    ['Quel résultat suit de P∨Q et ¬P∨R par résolution sur P ?', ['P∧¬P','Q∧R','Q∨R'],2,'Q et R ne peuvent pas être simultanément fausses, car les clauses imposeraient alors deux valeurs opposées à P.','Règle de résolution'],
    ['Que montre une dérivation de la clause vide à partir des clauses de départ ?', ['Leur insatisfaisabilité conjointe.','Que chacune est fausse dans toute valuation.','Que la conclusion a été choisie au hasard.'],0,'Une valuation commune qui satisfait les prémisses devrait rendre vraie leur conséquence, alors que la clause vide est toujours fausse.','Dériver la clause vide'],
    ['Une recherche s’arrête tôt sans clause vide. Quel élément démontrerait positivement la satisfaisabilité ?', ['Le nombre de pistes essayées.','Une valuation qui rend vraies toutes les clauses.','La dernière étape qui n’a rien produit.'],1,'Un seul modèle complet suffit à montrer que le lot est satisfaisable.','Une vérification complémentaire']
   ]
  },
  'logique-induction-donnees':{
   quizContext:'Considère chaque affirmation comme une phrase sur tous les bus de la ligne ou sur certains d’entre eux, selon les mots employés.',
   sections:{
    'Ne pas confondre deux inductions':`Après dix observations, on peut proposer une règle générale. De nouvelles observations pourront la réviser. C’est une induction empirique. Dans une preuve par récurrence, on établit un premier rang puis une règle qui fait passer la propriété de chaque rang au suivant. Cette preuve déduit tous les cas prévus par les hypothèses. Observer les dix premiers rangs remplirait une autre fonction, celle de construire ou de mettre à l’épreuve une conjecture.`,
    'Comparer règle et sélection':`Dix bus passent en retard lors du même créneau. Le constat porte sur ces dix passages. Si tu veux parler de toute la journée, examine la manière dont ils ont été choisis. Le créneau peut concentrer les retards. Un relevé réparti entre plusieurs créneaux, avec une définition constante du retard, renseignerait mieux la question posée. [1]`,
    'Contre-hypothèse et prédiction':`Compare deux explications possibles. Si le phénomène concerne toutes les heures, des retards devraient aussi apparaître hors pointe. S’il dépend surtout de la pointe, l’écart devrait diminuer dans d’autres créneaux comparables. Note les prédictions avant de relever les données, puis compare les créneaux sur des jours similaires. Une différence observée peut encore être associée à d’autres changements que l’heure. [1]

${worked('logique-induction-donnees')}`,
    'Une conclusion proportionnée':`« Nos dix passages sont en retard » est un énoncé descriptif. « Tous les bus de la ligne sont en retard » va plus loin et tombe dès qu’un passage ponctuel est établi. « Une grande part des bus est en retard » demande une définition de cette part et des observations adaptées à sa population. Le même passage ponctuel peut contredire une règle universelle sans suffire à estimer une fréquence.`
   },
   questions:[
    ['Que faut-il établir pour une démonstration par récurrence ?', ['Le départ et le passage de chaque rang au suivant.','Un grand nombre de rangs sans règle de passage.','Une observation moyenne sur les premiers rangs.'],0,'L’initialisation et le maintien propagent la propriété à tous les rangs visés.','Ne pas confondre deux inductions'],
    ['Dix bus en retard ont tous été observés à 8 h. Quel énoncé reprend directement les données ?', ['Tous les bus sont en retard à toute heure.','Les dix passages observés à 8 h étaient en retard.','L’heure a causé le retard pour toute la ligne.'],1,'Le mode de collecte borne ce qui peut être affirmé sans généralisation.','Comparer règle et sélection'],
    ['Pour examiner si les retards se concentrent en pointe, quel relevé est le plus pertinent ?', ['Dix nouvelles mesures uniquement au même instant de pointe.','Le numéro de la ligne uniquement.','Des passages comparables en pointe et hors pointe.'],2,'Les deux conditions donnent un moyen de confronter les prédictions des explications.','Contre-hypothèse et prédiction'],
    ['Une enquête veut estimer la part de bus en retard sur toute la journée. Quelle information manque à la phrase « Beaucoup sont en retard » ?', ['Une fréquence définie pour une population et un échantillonnage adaptés.','Uniquement le nom du premier conducteur.','L’assurance que tous sont en retard.'],0,'Un taux suppose une unité de comptage, un dénominateur et une manière de représenter les passages visés.','Une conclusion proportionnée']
   ]
  },
  'logique-raisonner-par-cas':{
   sections:{
    'Deux stratégies distinctes':`Pour établir ¬P, ouvre un bloc sous P et cherche une contradiction avec les prémisses. Si le bloc se ferme, P a été écartée. Pour établir P par l’absurde en logique classique, ouvre plutôt sous ¬P. L’échec de cette hypothèse conduit à ¬¬P, puis à P avec la règle classique. Note toujours quelle hypothèse a été ouverte et à quelle conclusion sa fermeture autorise. [1]`,
    'Couvrir tous les cas':`Suppose P∨Q disponible. Pour déduire S, construis une preuve de S sous P, puis une preuve de S sous Q. La disjonction affirme qu’au moins l’une des hypothèses correspond à la situation. Puisque les deux blocs aboutissent à S, la conclusion suit. Les cas peuvent se recouvrir, comme lorsqu’une demande arrive par le portail et aussi par la poste. [1]`,
    'Exemple par contradiction':`On sait que P entraîne Q et que Q est fausse. Suppose P. La première prémisse donne Q, alors que la seconde donne ¬Q. Ferme le bloc et écris ¬P. Vérifie maintenant le raisonnement inverse proposé par un autre lecteur. Avec P fausse et Q vraie, l’implication et ¬P sont vraies, mais ¬Q est fausse. Le même schéma ne permet donc pas de déduire l’absence de Q à partir de l’absence de P.`,
    'Exemple par cas':`Avec P∨Q, P→R et Q→R, applique une implication dans chaque bloc. Le cas P donne R à partir de la première. Le cas Q donne R à partir de la seconde. Si on retire Q→R, prends P fausse, Q vraie et R fausse. Cette valuation respecte la disjonction et la règle restante, mais met en défaut la conclusion. Elle montre exactement où manque une preuve.

${worked('logique-raisonner-par-cas')}`
   },
   questions:[
    ['Pour prouver ¬P par introduction de la négation, quelle hypothèse ouvre-t-on ?', ['P','¬P','P ∨ ¬P'],0,'On suppose P pour montrer que cette hypothèse conduit à une contradiction.','Deux stratégies distinctes'],
    ['À partir de P∨Q, que doivent donner les deux branches pour déduire S ?', ['Deux conclusions différentes.','La même conclusion S.','L’affirmation simultanée de P et Q.'],1,'Quel que soit le cas satisfait, il doit rendre la conclusion accessible.','Couvrir tous les cas'],
    ['Quelle valuation réfute l’inférence de P∨Q et P→R vers R seule ?', ['P vraie, Q fausse, R vraie.','P fausse, Q fausse, R fausse.','P fausse, Q vraie, R fausse.'],2,'La disjonction et l’implication sont vraies dans ce troisième cas, mais R est fausse.','Exemple par cas'],
    ['Quelles prémisses donnent ¬P dans l’exemple par contradiction ?', ['P→Q et ¬Q.','P→Q et Q.','P→Q et ¬P.'],0,'Supposer P permettrait de tirer Q, en conflit avec ¬Q.','Exemple par contradiction']
   ]
  },
  'logique-invariants-synthese':{
   sections:{
    'État et règle':`Le journal mémorise trois compteurs. a dénombre les lectures acceptées, r les lectures rejetées et n toutes les lectures traitées. Un état est un triplet (a,r,n) avant ou après une décision. Une transition « accepter » ajoute un à a et n. « Rejeter » ajoute un à r et n. « Attendre » ne modifie aucun compteur. On veut établir que a+r=n à chaque état atteint par ces transitions.`,
    'Initialisation et maintien':`Au départ, les trois compteurs valent zéro et l’égalité est vraie. Suppose-la vraie à un état quelconque. Si une lecture est acceptée, les deux membres de a+r=n augmentent d’une unité. Si elle est rejetée, r et n augmentent d’une unité et le même raisonnement s’applique. L’attente laisse les deux membres inchangés. Chaque transition préserve donc l’égalité. Par récurrence sur le nombre de transitions, tous les états atteints vérifient l’invariant. [1, 2]

${worked('logique-invariants-synthese')}`,
    'Faute et contre-trace':`Imagine une variante qui, après un rejet, augmente r mais oublie n. À partir du triplet (0,0,0), un seul rejet produit (0,1,0). Le côté gauche vaut alors 1 et le côté droit 0. Cette contre-trace montre quelle mise à jour rompt l’invariant. Elle ne permet pas de trancher si l’erreur vient du calcul, de la collecte ou du classement dans une application réelle.`,
    'Ce que prouvent les cas':`Une preuve symbolique examine chaque règle pour tout état satisfaisant l’hypothèse. Un test concret rejoue une trace et apporte une information sur l’implémentation dans ce cas. Le maintien de a+r=n renseigne la cohérence du décompte. Même avec cette égalité, une lecture valide pourrait avoir été classée dans les rejets. Il faut une vérification distincte pour juger ce classement.`
   },
   questions:[
    ['La transition accepte une lecture. Quels compteurs augmentent dans le modèle ?', ['a et n.','a et r.','r seul.'],0,'Une acceptation compte à la fois dans les acceptées et dans le total traité.','État et règle'],
    ['Pourquoi la transition « attendre » préserve-t-elle a+r=n ?', ['Parce qu’elle remet n à zéro.','Parce qu’elle ne modifie aucun des trois compteurs.','Parce qu’elle ajoute un à a et à r.'],1,'Les deux membres gardent leurs anciennes valeurs.','Initialisation et maintien'],
    ['À partir de (0,0,0), l’implémentation augmente r seul lors d’un rejet. Quel état contredit l’invariant ?', ['(0,0,0)','(0,1,1)','(0,1,0)'],2,'Dans le dernier triplet, le côté gauche vaut 1 et le total vaut 0.','Faute et contre-trace'],
    ['Le décompte a+r=n reste juste. Que faut-il tester pour contrôler le classement ?', ['Que chaque lecture choisie reçoit la décision prévue par la règle.','Seulement que le total vaut toujours zéro.','Seulement que les étiquettes ont la même longueur.'],0,'L’invariant de somme ne dit pas si une lecture donnée devait être acceptée.','Ce que prouvent les cas']
   ]
  }
 });
});
