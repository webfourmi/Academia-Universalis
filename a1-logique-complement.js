/* Logique A1 : troisième cycle, sémantique du premier ordre et justification. */
const logicCycleThreeIds=[
 'logique-portee-substitution','logique-identite','logique-preuves-quantifiees',
 'logique-normalisation','logique-satisfaisabilite','logique-induction-donnees',
 'logique-raisonner-par-cas','logique-invariants-synthese'
];
const logicCycleThreeData=[
[
 'Portée, variables libres et substitution','Identifier quelles occurrences d’une variable sont liées et éviter la capture.',
 'Comment remplacer une variable sans changer ce que la formule affirme ?',
 [
 ['Lire par sous-formules','Dans ∀x (A(x) → ∃y R(x,y)), ∀x lie les deux occurrences de x et ∃y lie y. Dans (∀x A(x)) ∧ B(x), le dernier x est libre : les parenthèses ferment la portée du quantificateur.'],
 ['Interpréter les variables libres','Une formule avec une variable libre s’évalue avec une attribution d’objets aux variables libres. Une phrase fermée n’a pas cette dépendance. Par exemple A(x) peut être vraie pour a et fausse pour b dans le même modèle.'],
 ['Renommer pour éviter la capture','Dans ∃y R(x,y), remplacer le x libre par y directement donnerait ∃y R(y,y), où le y introduit serait lié. Renommer d’abord le y lié en z, frais, donne ∃z R(x,z) ; la substitution donne ∃z R(y,z).'],
 ['Vérifier sur un modèle','Prenons deux objets a et b et comme seule paire vraie R(a,b). Avec y attribué à a, ∃z R(y,z) est vraie avec z=b. ∃y R(y,y) est fausse. Le renommage conserve le sens initial ; la capture le modifie.']
 ],
 ['Variable libre','Occurrence qui n’est dans la portée d’aucun quantificateur de même variable.'],
 'Dans ∀x R(x,y), remplace le y libre par x sans capture.',
 'Renomme ∀x en ∀z et l’occurrence liée en z. Tu obtiens ∀z R(z,y) puis ∀z R(z,x). Le x introduit reste libre.',
 ['Quelle occurrence est libre dans (∃x A(x)) ∧ B(x) ?',['Celle de A seulement','Celle de B seulement','Aucune'],1,'La portée de ∃x est A(x), pas B(x).'],
 'Choisis un modèle où B(x) change de vérité selon l’attribution de x alors que ∃x A(x) reste vraie.',
 'Domaine {a,b}, A vraie pour a, B vraie pour b seulement. ∃x A(x) est vraie dans les deux attributions, mais B(x) est fausse à a et vraie à b.',
 'Distingue selon deux parenthésages une occurrence libre et une occurrence liée ; construis un modèle qui sépare leurs effets.'
],
[
 'Identité, unicité et descriptions','Formaliser « exactement un » et « au moins deux » avec le symbole =.',
 'Pourquoi deux témoins nommés ne correspondent-ils pas forcément à deux personnes ?',
 [
 ['Sens de l’identité','Dans la logique du premier ordre avec identité, x=y affirme que les deux termes désignent le même objet. Deux noms distincts ne garantissent pas deux objets distincts ; un nom et un surnom peuvent désigner la même personne.'],
 ['Existence et distinction','∃x A(x) dit qu’un témoin existe. Pour en obtenir deux, il faut ∃x∃y(A(x) ∧ A(y) ∧ x≠y). Sans la dernière condition, le même témoin remplit les deux rôles.'],
 ['Unicité','∃x(A(x) ∧ ∀y(A(y)→y=x)) affirme que x existe et que tout A est cet objet. ∀x∀y((A(x)∧A(y))→x=y) exprime « au plus un », ce qui est vrai s’il n’y en a aucun.'],
 ['Lire une description','« Exactement un inscrit a rendu une copie » utilise un prédicat composé I(x)∧R(x). Ne pas mettre R hors de la portée de l’unicité : cela donnerait une règle portant sur les inscrits en général.']
 ],
 ['Unicité','Existence d’un témoin avec identité de tous les témoins satisfaisant la même propriété.'],
 'Écris « au moins deux personnes inscrites n’ont pas rendu ».',
 'Poser P(x)=I(x)∧¬R(x), puis ∃x∃y(P(x)∧P(y)∧x≠y). Les deux objets sont distincts et vérifient chacun les deux conditions.',
 ['Dans un domaine où aucun objet n’est A, quelle phrase est vraie ?',['Au moins un A','Exactement un A','Au plus un A'],2,'Il ne peut pas exister deux A différents ; on ne déduit pas l’existence.'],
 'Donne les valeurs de « au plus un A » lorsque zéro, un, puis deux objets sont A.',
 'Vrai, vrai, faux. Dans le dernier modèle les deux A distincts rendent fausse la conséquence x=y.',
 'Traduis deux variantes de « l’unique candidat est inscrit » et explique la différence entre unicité parmi les candidats et unicité parmi les inscrits.'
],
[
 'Preuves quantifiées : témoin et arbitraire','Construire une inférence quantifiée en respectant les conditions sur les noms frais.',
 'Quand une preuve sur un objet autorise-t-elle à parler de tous les objets ?',
 [
 ['Instancier puis généraliser','De ∀x P(x), on peut tirer P(a) pour un terme a admissible. En revanche conclure ∀x P(x) à partir de P(a) demande que a soit arbitraire : il ne doit pas recevoir un privilège dans une hypothèse non déchargée.'],
 ['Introduire une existence','Si on établit P(t), alors ∃x P(x). L’introduction existentielle oublie le nom du témoin, pas la propriété établie.'],
 ['Éliminer une existence','Ouvre une sous-preuve avec P(c), où c est frais. Déduis une conclusion qui ne dépend pas de ce nom ni d’une autre hypothèse portant sur lui. Ferme la sous-preuve : la conclusion suit de ∃x P(x) sans présumer qui est le témoin.'],
 ['Exemple démontré','De ∀x(P(x)→Q(x)) et ∃xP(x), choisis un témoin frais c dans la sous-preuve. Instancie la première prémisse, applique modus ponens pour Q(c), puis introduis ∃xQ(x). Cette dernière phrase ne mentionne pas c : on peut fermer.']
 ],
 ['Nom frais','Nom introduit sans hypothèse préalable sur l’objet correspondant.'],
 'Dérive ∃x R(x) de ∀x(Q(x)→R(x)) et ∃xQ(x), en indiquant la sous-preuve.',
 'Sous Q(c) avec c frais, obtient Q(c)→R(c), puis R(c) et ∃xR(x). Ferme la sous-preuve pour conclure à partir de ∃xQ(x).',
 ['De ∃x P(x), peut-on conclure P(a) pour un nom déjà fixé ?',['Oui, tout témoin peut être nommé a','Non, a peut ne pas vérifier P','Oui si a figure au vocabulaire'],1,'Le témoin existentiel peut être un autre objet.'],
 'Réfute P(a) ⊨ ∀xP(x) dans un domaine à deux objets.',
 'Interprète le nom a comme le premier objet et P comme vraie pour lui seul. La prémisse est vraie ; la conclusion universelle est fausse.',
 'Écris deux dérivations rejetées parce qu’un nom n’est pas arbitraire ; donne une réfutation sémantique pour chacune.'
],
[
 'Formes normales et simplifications','Ramener une formule propositionnelle à une conjonction de clauses et expliquer la transformation.',
 'Pourquoi des formules qui se ressemblent peu peuvent-elles imposer exactement les mêmes conditions ?',
 [
 ['Vocabulaire','Un littéral est un atome ou la négation d’un atome. Une clause est une disjonction de littéraux. Une forme normale conjonctive (FNC) est une conjonction de clauses. Un littéral seul peut former une clause.'],
 ['Éliminer les connecteurs dérivés','Remplace P→Q par ¬P∨Q. Remplace P↔Q par (¬P∨Q)∧(¬Q∨P). Ces équivalences conservent la valeur pour toute valuation des atomes.'],
 ['Pousser les négations puis distribuer','De Morgan donne ¬(P∧Q) ≡ ¬P∨¬Q. Pour distribuer, X∨(Y∧Z) ≡ (X∨Y)∧(X∨Z). Ne distribue pas en mélangeant une règle d’équivalence et une règle simplement valide dans un sens.'],
 ['Exemple calculé','¬(P→Q)∨R devient (P∧¬Q)∨R puis (P∨R)∧(¬Q∨R). Avec R faux il faut P vrai et Q faux ; avec R vrai les deux clauses sont vraies. Ce contrôle retrouve exactement la formule initiale.']
 ],
 ['Littéral','Atome propositionnel ou sa négation.'],
 'Mets P→(Q∧R) sous forme normale conjonctive.',
 'Remplace → par ¬P∨(Q∧R). Distribue : (¬P∨Q)∧(¬P∨R). Si P est vrai, les deux Q et R sont requis ; sinon aucune des deux clauses n’impose un choix.',
 ['Laquelle est une FNC ?',['P∨(Q∧R)','(P∨Q)∧(¬P∨R)','¬(P∧Q)'],1,'Chaque facteur de la conjonction est une disjonction de littéraux.'],
 'Compare P→(Q∨R) et (P→Q)∧(P→R) avec P vrai, Q vrai, R faux.',
 'La première est vraie, la seconde fausse. En distribuant, le connecteur intérieur Q∨R ne devient pas Q∧R.',
 'Transforme deux expressions avec le même vocabulaire en FNC, puis compare les clauses et deux valuations explicites.'
],
[
 'Satisfaisabilité, conséquence et résolution','Chercher un modèle ou montrer l’incompatibilité de clauses par résolution.',
 'Comment décider si des contraintes peuvent toutes être vraies au même moment ?',
 [
 ['Les questions sémantiques','Un ensemble de formules est satisfaisable si une valuation les rend toutes vraies. Γ ⊨ A signifie qu’aucune valuation ne rend toutes les prémisses vraies et A fausse. Il revient à tester l’insatisfaisabilité de Γ ∪ {¬A}.'],
 ['Règle de résolution','À partir de P∨Q et ¬P∨R, déduis Q∨R. Si Q et R étaient faux, il faudrait P vrai et faux : impossible. La règle préserve la vérité des conséquences quand les prémisses sont vraies.'],
 ['Dériver la clause vide','Pour les clauses P, ¬P∨Q, ¬Q, résous les deux premières sur P : Q. Résous Q avec ¬Q : clause vide, qui est toujours fausse. Aucune valuation ne satisfait le lot. Une clause vide n’est pas un ensemble sans contraintes.'],
 ['Une vérification complémentaire','Si on retire la clause ¬Q, P vrai et Q vrai est un modèle. L’échec d’une tentative de résolution courte ne démontre pas à lui seul la satisfaisabilité ; donne un modèle positif ou une procédure complète.']
 ],
 ['Clause vide','Disjonction sans littéraux, fausse sous toute valuation.'],
 'Les clauses P∨Q, ¬P et ¬Q sont-elles compatibles ?',
 'Résous P∨Q avec ¬P : Q. Résous Q avec ¬Q : clause vide. Il n’existe donc aucune valuation compatible.',
 ['Pour tester Γ ⊨ A, quelle formule ajoute-t-on aux prémisses ?',['A','¬A','P∨¬P'],1,'Un modèle des prémisses et de ¬A serait exactement un contre-modèle.'],
 'Pars des trois clauses P∨Q, ¬P et ¬Q. Retire ¬P et donne une valuation de P et Q qui rende vraies les deux clauses restantes.',
 'P vrai, Q faux satisfait P∨Q et ¬Q. La règle de résolution ne produit plus de contradiction dans cet exemple satisfaisable.',
 'Établis une conséquence d’un petit règlement par résolution et donne une valuation qui réfute sa réciproque.'
],
[
 'Induction, échantillons et limites d’une inférence','Évaluer une généralisation, sa sélection d’observations et le contraste entre prédiction et preuve.',
 'Une observation peut-elle rendre une hypothèse plausible sans la rendre nécessaire ?',
 [
 ['Ne pas confondre deux inductions','Une induction empirique généralise à partir de données et peut être révisée. Une démonstration par récurrence déduit un résultat pour tous les rangs entiers si ses hypothèses et sa règle de passage sont établies.'],
 ['Comparer règle et sélection','Observer dix bus en retard à la même heure ne renseigne pas directement toutes les heures. Le mode de sélection peut privilégier le phénomène mesuré. Une statistique observée dans l’échantillon ne fixe pas à elle seule la statistique de la population.'],
 ['Contre-hypothèse et prédiction','Le retard peut dépendre de l’heure de pointe plutôt que de toute la ligne. Compare les mêmes jours à plusieurs heures et annonce avant collecte les résultats que chaque hypothèse rend attendus. Distingue la prédiction de la causalité.'],
 ['Une conclusion proportionnée','Formule d’abord l’énoncé descriptif : « ces dix bus étaient en retard ». Puis énonce l’hypothèse à vérifier et ce que ces données ne permettent pas d’inférer. Un bus ponctuel réfute une universelle stricte mais pas une fréquence élevée.']
 ],
 ['Biais de sélection','Écart systématique créé par les conditions d’inclusion des observations.'],
 'Sur 12 bus du matin, 9 arrivent en retard. Que peut-on affirmer directement ?',
 'Dans cet échantillon, 9/12 = 75 % des bus (du matin) sont arrivés en retard. Il faut un plan d’échantillonnage et des observations plus diverses pour généraliser.',
 ['Un bus à l’heure réfute quoi ?',['« Tous les bus sont en retard »','« Au moins un bus est en retard »','« Beaucoup de bus sont en retard »'],0,'Un seul contre-exemple contredit l’universelle ; il ne suffit pas à estimer une fréquence.'],
 'Pourquoi une récurrence ne peut-elle pas être remplacée par cent cas favorables ?',
 'La liste de vérifications s’arrête au centième cas ; elle n’établit pas le passage de tout rang au suivant. Une exception après ces cas demeure compatible avec les observations.',
 'Conçois une comparaison de deux hypothèses sur les retards, avec population, critère de retard, règle d’échantillonnage et conclusion limitée.'
],
[
 'Contradiction, absurde et preuve par cas','Construire une preuve complète et localiser les hypothèses actives.',
 'Quand les branches d’un raisonnement suffisent-elles à établir une conclusion ?',
 [
 ['Deux stratégies distinctes','Pour obtenir ¬P, suppose P et dérive une contradiction. En logique classique, pour prouver P par l’absurde on peut supposer ¬P, dériver une contradiction et éliminer la double négation. Ne confonds pas le rôle de l’hypothèse ouverte avec celui d’une prémisse admise.'],
 ['Couvrir tous les cas','Pour obtenir R de P∨Q, construis une sous-preuve de R sous P, et une autre de R sous Q. Les deux branches doivent établir la même conclusion. On peut supposer P ou ¬P dans un raisonnement classique par cas, sans supposer que P et ¬P sont simultanément vraies.'],
 ['Exemple par contradiction','Les prémisses P→Q et ¬Q donnent ¬P : sous P, modus ponens donne Q, qui contredit ¬Q. Ferme la sous-preuve ; seule ¬P est déduite, pas la conclusion inverse ¬Q à partir de ¬P.'],
 ['Exemple par cas','De P∨Q, P→R et Q→R, on tire R dans les deux branches. Si l’on retire Q→R, la valuation P faux, Q vrai, R faux réfute la conclusion. Une branche bien démontrée ne répare pas une branche absente.']
 ],
 ['Décharge','Fermeture d’une sous-preuve ; son hypothèse locale n’est plus réutilisable.'],
 'Déduis S de P∨Q, P→S et Q→S en notant les hypothèses ouvertes.',
 'Sous P, applique P→S et obtiens S ; ferme cette branche. Sous Q, applique Q→S et obtiens S ; ferme la seconde. Par élimination de ∨, S vaut quelle que soit la branche.',
 ['Suffit-il de prouver S sous P à partir de P∨Q ?',['Oui','Non, il reste le cas Q','Oui si P est une lettre'],1,'La prémisse n’exclut pas le cas P faux, Q vrai.'],
 'Montre par un contre-modèle que P→Q et ¬P ne donnent pas ¬Q.',
 'Prends P faux et Q vrai. P→Q est vraie et ¬P aussi, mais ¬Q est fausse. Ce raisonnement n’est pas le modus tollens.',
 'Rédige une preuve qui utilise deux sous-preuves, puis indique quand chacune de leurs hypothèses cesse d’être disponible.'
],
[
 'Invariants et synthèse : preuve, modèle, décision','Vérifier un invariant de transition puis distinguer essai fini et preuve générale.',
 'Pourquoi la réussite de quelques séquences ne suffit-elle pas à contrôler tous les états ?',
 [
 ['État et règle','Un journal simulé conserve le nombre de lectures acceptées a et rejetées r, ainsi que n, le total des lectures traitées. Le modèle a trois transitions : accepter (a et n augmentent), rejeter (r et n augmentent), attendre (rien ne change).'],
 ['Initialisation et maintien','L’invariant a+r=n est vrai au départ : 0+0=0. Si a et n augmentent ensemble de 1, l’égalité est préservée. Même chose pour r et n. Attendre préserve chaque variable. Par induction sur la longueur de la séquence, l’égalité reste vraie.'],
 ['Faute et contre-trace','Une variante compte un rejet en augmentant r sans n. Après un seul rejet à partir de zéro, on obtient (0,1,0) et l’égalité est fausse. Ce contre-exemple identifie une propriété rompue, pas les causes d’un système physique.'],
 ['Ce que prouvent les cas','Vérifier toute la table des transitions avec un état symbolique prouve la préservation dans ce modèle. Quelques tests sur des traces concrètes ne prouvent pas qu’un logiciel réel suit la table, ni que la règle de classement de chaque lecture est correcte.']
 ],
 ['Invariant','Propriété vraie à l’initialisation et maintenue par chaque transition considérée.'],
 'Les compteurs (a,r,n) partent de (0,0,0) : a = acceptés, r = rejetés, n = traités. « Accepter » incrémente a et n, « rejeter » incrémente r et n, et « attendre » ne change rien. Trace accepter, attendre, rejeter, accepter. Vérifie a+r=n à chaque étape.',
 'États (1,0,1), (1,0,1), (1,1,2), (2,1,3). L’égalité a+r=n tient à chaque étape. Pour la preuve générale, montrer qu’elle est préservée depuis tout état qui la satisfait.',
 ['Quel élément manque si l’invariant est préservé mais faux dans l’état initial ?',['L’initialisation','La terminaison','Le choix du nom a'],0,'Une preuve de préservation ne donne pas une vérité initiale.'],
 'Trouve une erreur qui préserve a+r=n mais viole le contrat d’un comptage par catégorie.',
 'Compte toutes les lectures comme acceptées, même les rejets : a et n augmentent toujours de 1, donc l’égalité est préservée. L’invariant ne suffit pas pour prouver la qualité du classement.',
 'Propose un invariant supplémentaire et explique quelles garanties il apporte et lesquelles sont encore absentes.'
]

];

// Sections à base zéro : retenir la règle réellement mobilisée, non un numéro de gabarit.
const logicCycleThreeAlignment=[
 [0,[0,1,2,3],[0,1,3],'Reconnaître une occurrence liée et une occurrence libre dans une formule simple.','Repère la portée avant de remplacer ; un nom frais évite qu’une occurrence libre devienne liée.'],
 [2,[0,1,2],[0,2,3],'Reconnaître les symboles ∃ et ∀ et dire quand deux noms peuvent désigner le même objet.','Déclare si tu veux l’existence, la distinction entre témoins ou l’unicité : les trois ne se confondent pas.'],
 [2,[0,1,2,3],[0,2,3],'Appliquer modus ponens et identifier une hypothèse non déchargée.','Précise ce que la preuve peut faire sous un nom provisoire et la forme qu’elle peut conclure en le déchargeant.'],
 [0,[0,1,2,3],[1,2,3],'Établir la table de vérité de P→Q et rappeler une équivalence de De Morgan.','Vérifie qu’une transformation conserve la vérité pour tous les choix, pas seulement sur une ligne favorable.'],
 [0,[0,1,2],[0,1,3],'Lire un littéral, une clause et une valuation qui satisfait une disjonction.','Un modèle établit une compatibilité ; une dérivation de contradiction peut établir qu’il n’en existe aucun.'],
 [3,[0,1,3],[1,2,3],'Distinguer une proposition universelle d’une observation dans un échantillon.','Énonce séparément ce qui a été observé, la population et les limites de la généralisation.'],
 [1,[0,1,3],[0,2,3],'Distinguer une hypothèse locale d’une prémisse admise pendant toute la preuve.','Pour conclure par cas, vérifie que les branches couvrent les possibilités et conduisent à la même conclusion.'],
 [1,[0,1,2],[1,2,3],'Lire une table de transitions et distinguer un cas testé d’une propriété préservée.','Contrôle l’état initial, puis chaque transition. Une égalité préservée n’exprime que la propriété annoncée.']
];
for(const [i,d] of logicCycleThreeData.entries()){
 const [title,goal,overview,sections,term,activity,correction,quiz,seminar,answer,research]=d;
 const id=logicCycleThreeIds[i];
 const [quizSection,exerciseSections,seminarSections,entry,summary]=logicCycleThreeAlignment[i];
 logicLessons.push({id,title,goal,overview,logicCycle:3,revision:1,prerequisite:'Rappel facultatif : '+entry,
  sections,plan:sections.map(([heading],j)=>[j,heading]),sources:i===5?[[ 'Barbara Illowsky et Susan Dean · OpenStax','Introductory Statistics 2e · Data, Sampling, and Variation in Data and Sampling','2023','https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling','Échantillonnage, variations entre échantillons et biais de sélection.','anglais','04/12/2026' ]]:[logicTextbook,logicSecondary],
  dossier:sections[3][1]+' Les lectures externes [1] approfondissent le cadre. Le cas est pédagogique et inventé.',
  glossary:[term],activity,correction,quiz,seminar,research,learningSummary:summary,
  assessmentGuide:{quiz:quizSection,exercise:exerciseSections,seminar:seminarSections,rubric:['Traduction ou définition · 5 points','Étapes ou modèle justifiés · 10 points','Vérification et limites · 5 points'],answer},
  flashcards:[term,[activity,correction]],review:'À J+2, refais l’exercice ; à J+7, change une hypothèse et donne un modèle de contrôle ; à J+30, applique la méthode à un nouvel exemple.',
  revisionQuestions:[{kind:'recall',prompt:activity,answer:correction,notionIds:[term[0]],difficulty:'application',remediation:sections[2][0]}]});
}
firstYearCourses[6].introduction='Trois cycles d’initiation : examiner des arguments, les formaliser puis vérifier des modèles et prouver des conséquences. Les compléments de mécatronique restent séparés.';

const logicAnnualProjects=[{
 id:'logique-annee1-examen',courseKey:'logique',title:'Logique · Épreuve de synthèse annuelle (copies antérieures à la V0.64.0)',
 question:'A (20 min) : traduis « exactement une personne inscrite a rendu » avec deux prédicats et l’identité. Donne un modèle qui vérifie « au plus une » mais pas « exactement une ». <br><br>B (30 min) : de ∀x(P(x)→Q(x)) et ∃xP(x), déduis ∃xQ(x) en indiquant la portée du nom frais. Donne un contre-modèle à la conclusion plus forte ∀xQ(x). <br><br>C (25 min) : transforme P→Q en clause et vérifie par résolution si P, P→Q et ¬Q sont compatibles. <br><br>D (15 min) : huit personnes interrogées le même matin ont toutes rendu. Énonce la conclusion minimale et la limite d’une généralisation. <br><br>E (30 min) : prouve par maintien que n=a+r est invariant pour un compteur de lectures acceptées et rejetées. Donne un exemple de bug préservant cette égalité.',
 rubric:['Traduction et modèle · 4 points','Dérivation et contre-modèle · 5 points','Résolution et interprétation · 4 points','Induction et sélection · 3 points','Invariant et portée · 4 points'],
 correction:'A : pose T(x)=I(x)∧R(x). Écris ∃x(T(x)∧∀y(T(y)→y=x)). Un domaine non vide où personne n’a rendu vérifie seulement « au plus une ». B : sous P(c), c frais, instancie ∀x(P(x)→Q(x)), applique modus ponens puis introduis ∃xQ(x) et ferme. Pour réfuter l’universelle, prends {a,b} avec P et Q vraies pour a seulement. C : ¬P∨Q, résolue avec P donne Q, puis la résolution avec ¬Q donne la clause vide. L’ensemble est incompatible. D : huit personnes de cet échantillon ont rendu ; aucune fréquence générale n’en découle sans méthode d’échantillonnage. Ces exemples ne démontrent pas une universelle. E : a+r=n=0 au départ. Accepter ajoute 1 à a et n, rejeter à r et n, attendre ne change rien. Chaque transition conserve l’égalité, qui tient par induction sur le nombre de transitions. Si on classe à tort toute lecture comme acceptée, a et n grandissent ensemble : invariant vrai malgré un classement faux.'
},{
 id:'logique-annee1-examen-v0640',courseKey:'logique',title:'Logique · Épreuve de synthèse annuelle (120 min)',
 question:'A (20 min) : traduis « exactement une personne inscrite a rendu » avec deux prédicats et l’identité. Donne un modèle qui vérifie « au plus une » mais pas « exactement une ». <br><br>B (30 min) : de ∀x(P(x)→Q(x)) et ∃xP(x), déduis ∃xQ(x) en indiquant la portée du nom frais. Donne un contre-modèle à la conclusion plus forte ∀xQ(x). <br><br>C (25 min) : une séance remplit au moins l’une de deux conditions E (« éclairage allumé ») ou L (« lampe de secours active »). On sait aussi que E impose S (« salle surveillée »), que L impose S et que S est faux. Formalise les trois premières contraintes en clauses, puis ajoute ¬S. Montre qu’une contradiction est inévitable par résolution. Si on retire LA SEULE contrainte « L impose S », donne une valuation admissible et explique pourquoi une recherche de preuve sans résultat n’aurait pas suffi. <br><br>D (15 min) : huit personnes interrogées le même matin ont toutes rendu. Énonce la conclusion minimale et la limite d’une généralisation. <br><br>E (30 min) : on compte au départ n=a=r=0 (n lectures au total, a acceptées, r rejetées). Accepter ajoute 1 à n et à a ; rejeter ajoute 1 à n et à r ; attendre ne change rien. Aucun autre événement. Prouve par initialisation et maintien que n=a+r reste vrai et donne un exemple de bug de classement qui préserve cette égalité.',
 rubric:['Traduction et modèle · 4 points','Dérivation et contre-modèle · 5 points','Résolution et interprétation · 4 points','Induction et sélection · 3 points','Invariant et portée · 4 points'],
 correction:'A : pose T(x)=I(x)∧R(x). Écris ∃x(T(x)∧∀y(T(y)→y=x)). Un domaine non vide où personne n’a rendu vérifie seulement « au plus une ». B : sous P(c), c frais, instancie ∀x(P(x)→Q(x)), applique modus ponens puis introduis ∃xQ(x) et ferme. Pour réfuter l’universelle, prends {a,b} avec P et Q vraies pour a seulement. C : E∨L, ¬E∨S, ¬L∨S, ¬S. En résolvant les deux conditionnelles avec ¬S, on obtient ¬E et ¬L. E∨L résolue avec ¬E donne L ; L résolue avec ¬L donne la clause vide. En retirant ¬L∨S, E=faux, L=vrai, S=faux satisfait précisément les contraintes restantes. La valuation est un témoin positif, pas l’absence provisoire d’une preuve. D : huit personnes de cet échantillon ont rendu ; aucune fréquence générale n’en découle sans méthode d’échantillonnage. Ces exemples ne démontrent pas une universelle. E : a+r=n=0 au départ. Accepter ajoute 1 à a et n, rejeter à r et n, attendre ne change rien. Chaque transition conserve l’égalité, qui tient par induction sur le nombre de transitions. Si on classe à tort toute lecture comme acceptée, a et n grandissent ensemble : invariant vrai malgré un classement faux.'
}];
