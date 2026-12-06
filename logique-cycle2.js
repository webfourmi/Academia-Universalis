/* Logique II : modèles finis pédagogiques, pas de langage de code fourni par l’élève. */
const logicCycleOneIds=['premisses','validite','induction'];
const logicCycleTwoIds=['connecteurs-logiques','tables-equivalences','deduction-naturelle','quantificateurs','contre-modeles-predicats','russell-ensembles'];

const logicTextbook=['P. D. Magnus et al. · Open Logic Project','forall x: Calgary, introduction à la logique formelle','édition en ligne','https://forallx.openlogicproject.org/html/','Logique propositionnelle et du premier ordre ; parties sur les tables, la sémantique du premier ordre et la déduction naturelle.','anglais','03/12/2026'];
const logicRussellSource=['Andrew David Irvine et Harry Deutsch · Stanford Encyclopedia of Philosophy','Russell’s Paradox','version en ligne','https://plato.stanford.edu/entries/russell-paradox/','Compréhension naïve, paradoxe du barbier et restriction de la formation des ensembles.','anglais','03/12/2026'];
const logicSecondary=['Open Logic Project','Open Logic Text','version en ligne','https://builds.openlogicproject.org/open-logic-complete.pdf','Manuel universitaire ouvert : ensembles, sémantique du premier ordre et théories formelles.','anglais','03/12/2026'];

function logicTruth(op,p,q){
 switch(op){
  case 'not':return !p;
  case 'and':return p&&q;
  case 'or':return p||q;
  case 'xor':return p!==q;
  case 'imp':return !p||q;
  case 'iff':return p===q;
  default:throw new Error('Connecteur non pris en charge');
 }
}
const logicV=x=>x?'V':'F';
const logicValuations=[[true,true],[true,false],[false,true],[false,false]];
function logicProofRows(rule){
 return logicValuations.map(([p,q])=>{
  const first=logicTruth('imp',p,q);
  const second=rule==='modus'?p:rule==='tollens'?!q:q;
  const conclusion=rule==='modus'?q:rule==='tollens'?!p:p;
  return {key:logicV(p)+','+logicV(q),first,second,conclusion,counter:first&&second&&!conclusion};
 });
}
function logicFinite(links,marked){
 const people=['A','B'];
 const pair=(x,y)=>links.includes(x+y);
 return {
  universelExiste:people.every(x=>people.some(y=>pair(x,y))),
  existeUniversel:people.some(y=>people.every(x=>pair(x,y))),
  universelle:people.every(x=>!marked.includes(x)||pair(x,x)),
  existentielle:people.some(x=>marked.includes(x)&&pair(x,x)),
  entailsExistence:marked.length>0,
  counter:people.filter(x=>marked.includes(x)&&!pair(x,x))
 };
}
const logicPredicateCases={
  separes:logicFinite(['AA','BB'],['A','B']),
  commun:logicFinite(['AA','BA'],['A','B']),
  vide:logicFinite([],[]),
  exception:logicFinite(['AA'],['A','B'])
};
const logicRussellCases={
 global:[true,false].map(inR=>({inR,condition:!inR,consistent:inR===!inR})),
 restreint:[{a:'{∅, {∅}}',r:'{∅, {∅}}',inDomain:false},{a:'{∅}',r:'{∅}',inDomain:false}]
};
const logicShow=x=>x?'vrai':'faux';

function logicFormalModel(id){
 const model=(prompt,headers,options)=>({prompt,headers,models:options});
 if(id==='connecteurs-logiques')return model('Compare les trois connecteurs sur chaque valuation. Prédis la ligne avant de la révéler.',
   ['P','Q','P et Q','P ou Q','P ou Q, mais pas les deux'],
   logicValuations.map(([p,q])=>{
    const row=[p,q,logicTruth('and',p,q),logicTruth('or',p,q),logicTruth('xor',p,q)].map(logicV);
    return {name:'P = '+row[0]+', Q = '+row[1],rows:[row],feedback:p&&q?'Le « ou » inclusif reste vrai ; l’exclusif ne l’est plus.':!p&&!q?'Aucune des deux propositions n’est vraie ; les trois résultats sont faux.':'Une seule proposition est vraie : inclusif et exclusif concordent ici.'};
   }));
 if(id==='tables-equivalences')return model('Compare les lignes de P → Q et d’une formule candidate. Une équivalence demande un accord sur toutes les lignes.',
   ['P','Q','P → Q','Candidate','Même valeur ?'],
   [['¬P ∨ Q',(p,q)=>!p||q],['Q → P',(p,q)=>!q||p],['¬Q → ¬P',(p,q)=>q||!p]].map(([name,value])=>{
    const rows=logicValuations.map(([p,q])=>{const a=logicTruth('imp',p,q),b=value(p,q);return [logicV(p),logicV(q),logicV(a),logicV(b),a===b?'Oui':'Non'];});
    const differing=rows.find(r=>r[4]==='Non');
    return {name,rows,feedback:differing?'Les formules diffèrent, par exemple pour P = '+differing[0]+' et Q = '+differing[1]+'.':'Toutes les valeurs coïncident : équivalence dans la logique propositionnelle classique.'};
   }));
 if(id==='deduction-naturelle')return model('Choisis une règle. Cherche une ligne avec toutes les prémisses vraies et une conclusion fausse.',
   ['P,Q','P → Q','2e prémisse','Conclusion','Contre-modèle ?'],
   [['modus','P, donc Q'],['consequent','Q, donc P'],['tollens','¬Q, donc ¬P']].map(([key,name])=>{
    const rows=logicProofRows(key);
    return {name,rows:rows.map(r=>[r.key,logicV(r.first),logicV(r.second),logicV(r.conclusion),r.counter?'Oui':'Non']),
     feedback:rows.some(r=>r.counter)?'Pour P faux et Q vrai, les deux prémisses sont vraies et la conclusion P est fausse.':'Aucune des quatre valuations ne donne de contre-modèle ; la règle est valide.'};
   }));
 if(id==='quantificateurs')return model('Dans ces deux salles fictives, qui aide qui ? Compare « chacun a quelqu’un » et « quelqu’un aide tout le monde ». R(x,y) signifie : x reçoit l’aide de y.',
   ['Relation du modèle','∀x∃y R(x,y)','∃y∀x R(x,y)'],
   [['separes','A reçoit l’aide de A ; B reçoit l’aide de B.'],['commun','A et B reçoivent l’aide de A.']].map(([key,name])=>{
    const v=logicPredicateCases[key];
    return {name,rows:[[name,logicV(v.universelExiste),logicV(v.existeUniversel)]],
     feedback:v.existeUniversel?'A est ici un témoin commun, donc les deux énoncés sont vrais.':'Un témoin peut dépendre de x : A convient pour A et B pour B. Aucun témoin n’est commun.'};
   }));
 if(id==='contre-modeles-predicats')return model('A(x) : x est inscrit. B(x) : x a validé sa propre fiche. Le domaine contient toujours deux personnes. Compare universelle et existentielle.',
   ['Configuration','∀x(A(x) → B(x))','∃x(A(x) ∧ B(x))','Contre-exemple à l’universelle'],
   [['vide','Aucun inscrit'],['exception','Deux inscrits ; seule A a validé'],['separes','Deux inscrits ; les deux ont validé']].map(([key,name])=>{
    const m=logicPredicateCases[key];
    return {name,rows:[[name,logicV(m.universelle),logicV(m.existentielle),m.counter.join(', ')||'Aucun']],
     feedback:!m.entailsExistence?'Le domaine n’est pas vide. Personne n’est inscrit, donc aucun inscrit ne contredit la règle ; celle-ci ne crée pas d’inscrit.':m.counter.length?'B est inscrit et n’a pas validé : l’universelle est fausse. A suffit toutefois à rendre l’existentielle vraie.':'Chaque inscrit vérifie B et il existe au moins un inscrit qui vérifie B.'};
   }));
 if(id==='russell-ensembles')return model('Teste la définition globale, puis compare-la à un filtre sur un ensemble de départ.',
   ['Hypothèse','Lecture du critère','Résultat'],
   [...logicRussellCases.global.map(x=>({name:'Sans ensemble de départ : R '+(x.inR?'appartient':'n’appartient pas')+' à R',
     rows:[[x.inR?'R ∈ R':'R ∉ R',x.condition?'Le critère exige de l’inclure.':'Le critère exige de l’exclure.',x.consistent?'Compatible':'Contradiction']],
     feedback:'La définition globale imposerait R ∈ R si et seulement si R ∉ R. Ce n’est pas une appartenance inconnue : l’ensemble supposé n’existe pas.'})),
    ...logicRussellCases.restreint.map(x=>({name:'Filtrer dans A = '+x.a,rows:[[x.a,'Rₐ = '+x.r,'Rₐ n’appartient pas à A.']],
     feedback:'On a Rₐ ⊆ A, ce qui ne veut pas dire Rₐ ∈ A. Le filtre ne s’applique qu’aux membres de A ; Rₐ est ici égal à A, qui ne se compte pas parmi ses membres.'}))]);
 throw new Error('Atelier logique inconnu');
}

const logicCycleTwoAlignment={
 'connecteurs-logiques':{quiz:1,exercise:[1,2],seminar:[1,2,3],recap:'Pour relire une règle, identifie les propositions et vérifie chaque valuation qui distingue ET, OU et les conditions.'},
 'tables-equivalences':{quiz:2,exercise:[0,1,2],seminar:[1,2,3],recap:'Une équivalence exige l’accord sur toutes les valuations ; pour la réfuter, une seule divergence suffit.'},
 'deduction-naturelle':{quiz:2,exercise:[1,2,3],seminar:[0,2,3],recap:'Vérifie quelles hypothèses sont ouvertes à chaque ligne, puis ce qui reste après une décharge.'},
 'quantificateurs':{quiz:3,exercise:[1,2,3],seminar:[0,1,2],recap:'Annonce le domaine et l’ordre des quantificateurs ; le témoin peut dépendre de l’objet choisi.'},
 'contre-modeles-predicats':{quiz:2,exercise:[0,1,2],seminar:[0,2,3],recap:'Une classe sans élément peut rendre une règle universelle vraie sans établir la moindre existence.'},
 'russell-ensembles':{quiz:2,exercise:[0,2,3],seminar:[1,2,3],recap:'Distingue appartenance et inclusion, puis limite explicitement le domaine dans lequel on filtre.'}
};
function logicLessonFrom(d){
 const [id,title,goal,overview,sections,dossier,terms,activity,correction,quiz,transfer,seminar,answer,research]=d;
 const model=logicFormalModel(id);
 const {recap,...alignment}=logicCycleTwoAlignment[id];
 return {id,title,goal,overview,revision:1,logicCycle:2,logicLab:model,
  prerequisite:'Rappels facultatifs : reconnaître une prémisse et une conclusion. Les symboles sont expliqués dans le cours.',
  sections:[...sections,['Exercice guidé',activity],['Glossaire',terms.map(([n,x])=>n+' : '+x).join(' ')]],
  plan:[[0,'Définir et distinguer'],[2,'Vérifier sur un exemple'],[4,'S’exercer et réviser']],
  diagram:['Un cas du laboratoire (résultat calculé)',model.headers,model.models[0].rows],
  sources:id==='russell-ensembles'?[logicRussellSource,logicSecondary]:[logicTextbook,logicSecondary],
  dossier,glossary:terms,activity,correction,quiz,practiceQuiz:transfer,seminar,research,learningSummary:recap,
  assessmentGuide:{...alignment,rubric:[
    '4 points · Définir les propositions, symboles ou objets.',
    '6 points · Justifier la traduction ou chaque étape de l’inférence.',
    '6 points · Construire une vérification, un témoin ou un contre-modèle.',
    '4 points · Expliquer une erreur fréquente et la limite du résultat.'
  ],answer},
  review:'À J+2, refais le cas sans le corrigé. À J+7, construis une variante qui rende impossible le même raccourci.',
  flashcards:[...terms.map(([n,x])=>[n+' ?',x]),[quiz[0],quiz[3]],[transfer[0],transfer[3]],[activity,correction]],
  revisionQuestions:[
   {kind:'recall',prompt:activity,answer:correction,notionIds:[terms[0][0]],difficulty:'application',remediation:'Exercice guidé'},
   {kind:'quiz',prompt:transfer[0],choices:transfer[1],correctIndex:transfer[2],explanation:transfer[3],notionIds:[terms[1][0]],difficulty:'transfer',remediation:sections[2][0]}
  ]
 };
}

const logicCycleTwoContent=[
 [
 'connecteurs-logiques','Propositions et connecteurs : et, ou, non, si','Traduire une règle en connecteurs et vérifier les cas où deux lectures divergent.',
 'Quand « A ou B » permet-il les deux, et comment l’écrire pour que personne ne se trompe ?',
 [['Proposition et phrase','Dans ce cours, une proposition peut recevoir une valeur vrai ou faux. Une question ou un ordre n’a pas ce rôle. On note P : la salle est ouverte, et Q : le billet est valide. Leur vérité dépend de la situation, pas des lettres choisies. [1]'],
  ['Conjonction, disjonction et négation','P ∧ Q demande les deux. P ∨ Q est le « ou » inclusif : une seule ou les deux suffisent. Pour exclure les deux vraies, écrire (P ∨ Q) ∧ ¬(P ∧ Q). ¬P inverse la valeur de P ; bien repérer où s’arrêtent les parenthèses. [1]'],
  ['Relire une règle de prêt','Si une bibliothèque accepte la carte papier ou numérique, le règlement doit préciser ce qui se passe quand les deux sont présentées. Une table révèle exactement le cas (vrai, vrai) que l’exclusivité change par rapport à la permission inclusive. [1]'],
  ['Si n’est pas seulement si','« Entrer si la salle est libre » traduit libre → entrée permise. « Entrer seulement si la salle est libre » traduit entrée permise → libre. Le texte peut exiger les deux, mais une seule phrase ne les impose pas toutes les deux. [1]']],
 'Le règlement fictif accepte une carte papier P ou une carte numérique Q. Le dossier compare un ou inclusif, un ou exclusif et une obligation cumulative. Lire la définition des connecteurs dans [1] et repérer le rôle des parenthèses.',
 [['Connecteur','Opération combinant des propositions.'],['Disjonction inclusive','Vraie si au moins une des deux propositions est vraie.'],['Portée','Partie d’une expression gouvernée par un symbole.']],
 'Écris la règle « exactement une des deux cartes » et donne le cas qui la distingue d’un OU inclusif.',
 'Écrire (P ∨ Q) ∧ ¬(P ∧ Q). Quand P et Q sont vraies, le premier facteur est vrai mais le second est faux, donc l’ensemble est faux. Avec une seule carte, les deux facteurs sont vrais. L’erreur fréquente consiste à omettre la négation de la conjonction.',
 ['Pour P et Q vraies, quel connecteur est faux ?',['P ∧ Q','P ∨ Q','P ou Q, mais pas les deux'],2,'C’est le cas d’exclusion : les deux cartes présentes donnent V pour les deux premières formules et F pour le OU exclusif.'],
 ['« Q seulement si P » se traduit comment ?',['P → Q','Q → P','¬Q → P'],1,'P est présenté comme une condition nécessaire de Q. Chercher le cas interdit Q vrai et P faux pour vérifier le sens.'],
 'Rédige un petit règlement où et, ou inclusif et ou exclusif produisent trois permissions différentes. Teste les quatre lignes.',
 'Distinguer le cas où une seule carte est vraie (ET refuse) du cas où les deux sont vraies (OU exclusif refuse), et vérifier le cas où aucune n’est vraie. Isoler les lectures concurrentes avant de décider du texte à retenir.',
 'Compare une expression d’autorisation en langage courant à sa reformulation et indique ce que la formalisation laisse hors champ.'
 ],
 [
 'tables-equivalences','Tables de vérité, équivalences et lois de De Morgan','Construire une table de vérité et distinguer équivalence, implication et réciproque.',
 'Les expressions « si P alors Q » et « si Q alors P » ont-elles la même table ?',
 [['Une table exhaustive','Pour deux propositions, les quatre couples VV, VF, FV et FF suffisent. Ajoute une colonne par sous-formule, jusqu’à celle que tu veux comparer. Deux valeurs identiques sur quelques lignes ne suffisent pas à établir une équivalence. [1]'],
  ['L’implication matérielle','P → Q est fausse seulement si P est vraie et Q fausse : c’est le seul cas qui viole la condition. Avec P faux, le calcul ne dit pas que P cause Q ni que l’auteur aurait accepté le scénario en langage ordinaire. [1]'],
  ['Équivalence et contre-exemple','P → Q et ¬P ∨ Q sont toutes deux fausses exactement sur la ligne (V,F). La réciproque Q → P, elle, est fausse sur (F,V). Un seul désaccord suffit à réfuter l’équivalence ; le résultat n’est pas une preuve de causalité. [1]'],
  ['Nier une proposition composée','Pour réfuter « P et Q », il suffit qu’au moins l’une soit fausse : ¬(P ∧ Q) ≡ ¬P ∨ ¬Q. Pour réfuter « P ou Q », il faut que les deux soient fausses : ¬(P ∨ Q) ≡ ¬P ∧ ¬Q. Déplacer la négation change le connecteur. [1]']],
 'Complète hors ligne les colonnes pour P → Q, ¬P ∨ Q et Q → P, puis valide la comparaison dans l’atelier. La référence [1] formalise les notions de table et d’équivalence.',
 [['Valuation','Attribution de valeurs aux propositions atomiques.'],['Équivalence','Même valeur dans toute valuation considérée.'],['Tautologie','Formule vraie pour toute valuation classique.']],
 'Écris les seules lignes fausses de ¬(P ∨ Q) et de ¬P ∨ ¬Q, puis décide si elles sont équivalentes.',
 '¬(P ∨ Q) est fausse sur VV, VF et FV ; ¬P ∨ ¬Q est fausse seulement sur VV. Le désaccord VF suffit. Pour obtenir une équivalence, il faut ¬P ∧ ¬Q, vraie seulement sur FF. Ne pas conserver le même connecteur sous la négation.',
 ['Quelle ligne réfute l’équivalence de P → Q et Q → P ?',['V,V','F,V','F,F'],1,'P → Q est vraie et Q → P est fausse sur F,V. La ligne V,F fonctionne aussi, avec les rôles inversés.'],
 ['Quelle est la négation de « P et Q » ?',['¬P ∧ ¬Q','P ∨ Q','¬P ∨ ¬Q'],2,'Une conjonction est fausse dès qu’une de ses parties est fausse, pas seulement lorsque toutes le sont.'],
 'Compare deux simplifications, justifie toutes les lignes utiles et explique pourquoi une équivalence logique ne suffit pas à prouver une causalité.',
 'Décompose les expressions, affiche la colonne externe et indique un accord complet ou une ligne différente. P → Q décrit ici une valeur de vérité, pas un mécanisme causal entre événements.',
 'Refais l’exercice avec trois propositions et explique pourquoi il faut huit lignes ; compare coût des tables et transformation algébrique.'
 ],
 [
 'deduction-naturelle','Déduction naturelle : justifier chaque ligne','Construire une preuve courte, distinguer hypothèse temporaire et prémisse durable.',
 'Comment vérifier un raisonnement sans refaire toute une table de vérité ?',
 [['Deux façons de vérifier','Une table regarde toutes les valuations. Une preuve en déduction naturelle enchaîne des règles : chaque formule inscrite doit être une prémisse, une hypothèse autorisée ou une conséquence obtenue par une règle indiquée. [1]'],
  ['Éliminer l’implication','De P → Q et P, écrire Q (élimination de →, ou modus ponens). De P → Q et Q, conclure P n’est pas une règle : Q pourrait être vrai pour une autre raison. Dans l’atelier, le cas P faux et Q vrai le montre. [1]'],
  ['Introduire une implication','Pour prouver P → R, supposer temporairement P, dériver R, puis fermer la sous-preuve. L’hypothèse P n’est pas devenue un fait acquis hors de la sous-preuve. Elle a servi à établir ce que P entraînerait. [1]'],
  ['Une preuve et son contrôle','À partir de P → Q et Q → R, supposer P ; obtenir Q par la première implication, puis R par la seconde ; décharger P et conclure P → R. Écrire les dépendances évite de réutiliser une hypothèse fermée dans une autre preuve. [1]']],
 'Les deux conditions fictives sont « si un dossier est complet, il est relu » et « si un dossier est relu, sa date est notée ». En [1], chercher introduction et élimination de l’implication ; appliquer le raisonnement sans affirmer que le dossier est déjà complet.',
 [['Règle d’inférence','Façon autorisée de dériver une formule d’autres formules.'],['Sous-preuve','Bloc de raisonnement ouvert par une hypothèse temporaire.'],['Décharge','Fermeture d’une dépendance à une hypothèse selon une règle.']],
 'Dérive P → R à partir de P → Q et Q → R. Annote la portée de l’hypothèse P et indique si R seul est établi.',
 'Prémisses 1 : P → Q, 2 : Q → R. Sous-preuve 3 : P. Par 1 et 3, Q ; par 2 et Q, R ; fermer 3 et obtenir P → R. R hors sous-preuve ne suit pas : pour P=Q=R=faux, les prémisses sont vraies et R est faux.',
 ['Que reste-t-il après la fermeture d’une sous-preuve supposant P ?',['P est vrai sans condition.','R est vrai sans condition.','On peut conclure P → R si R a été dérivé sous P.'],2,'L’hypothèse est déchargée. La conclusion est conditionnelle, donc ni P ni R ne sont affirmés séparément.'],
 ['Quelle règle est valide à partir de P → Q et ¬Q ?',['Conclure ¬P.','Conclure Q.','Conclure P.'],0,'Si P était vraie, Q devrait l’être ; ¬Q exclut ce cas. C’est le modus tollens.'],
 'Donne une preuve écrite de P → R, puis une valuation où toutes les prémisses sont vraies mais où R seul est faux.',
 'La sous-preuve part de P, dérive Q puis R et ferme la portée de P. La valuation F,F,F vérifie les deux implications et réfute R isolée : elle ne réfute pas P → R.',
 'Compare les notations Fitch de deux manuels. Vérifie que le concept de dépendance est le même même si l’alignement diffère.'
 ],
 [
 'quantificateurs','Quantificateurs : tous, certains et ordre des témoins','Traduire un énoncé quantifié, nier un universel et distinguer deux ordres de quantification.',
 '« Chacun a quelqu’un qui l’aide » signifie-t-il que la même personne aide tout le monde ?',
 [['Domaine et prédicat','Le domaine dit quels objets x et y parcourent. Une propriété P(x) attribue une valeur à chaque individu ; une relation R(x,y) dépend d’un couple ordonné. Fixer l’ordre des places avant de traduire, par exemple R(x,y) : x reçoit l’aide de y. [1]'],
  ['Universel et existentiel','∀x P(x) demande que tout objet du domaine vérifie P. ∃x P(x) demande au moins un témoin positif. Pour nier ∀x P(x), chercher un individu où P échoue : ∃x ¬P(x). Ne pas remplacer « pas tous » par « aucun ». [1]'],
  ['Changer l’ordre change les témoins','Dans ∀x∃y R(x,y), choisir y après avoir fixé x : y peut dépendre de x. Dans ∃y∀x R(x,y), choisir d’abord un seul y qui convient à tous les x. Dans une salle où chaque personne s’aide elle-même sans aider l’autre, seul le premier énoncé est vrai. [1]'],
  ['Contrôle de la négation','Pour nier ∀x∃y R(x,y), chercher un x qui n’a aucune aide, soit ∃x∀y ¬R(x,y). Traite les quantificateurs de l’extérieur vers l’intérieur et conserve les rôles définis par R. Une négation d’existence change un témoin proposé en recherche de tous les échecs. [1]']],
 'Deux personnes A et B. Dans le modèle 1, R(A,A) et R(B,B) sont les seuls couples vrais. Dans le modèle 2, R(A,A) et R(B,A) sont vrais. Compare les témoins dans les deux modèles. [1, 2]',
 [['Domaine','Ensemble des objets dont parlent les quantificateurs.'],['Témoin','Objet qui vérifie la propriété requise par une existence.'],['Portée d’un quantificateur','Sous-formule à laquelle le quantificateur s’applique.']],
 'Domaine : A et B. R(x,y) signifie que y aide x ; seuls R(A,A) et R(B,B) sont vrais. Évalue ∀x∃y R(x,y) puis ∃y∀x R(x,y) dans ce modèle, et écris la négation exacte du premier énoncé.',
 'Pour x=A, y=A convient, et pour x=B, y=B convient : le premier énoncé est vrai. A ne convient pas à B et B ne convient pas à A : pas de témoin commun, second énoncé faux. La négation du premier est ∃x∀y ¬R(x,y) : une personne n’a aucune aide.',
 ['La négation de « tout le monde a validé » est…',['personne n’a validé.','au moins une personne n’a pas validé.','au moins une personne a validé.'],1,'Un seul contre-exemple contredit l’universelle. Il n’implique pas que toutes les personnes soient dans la même situation.'],
 ['Quel énoncé demande un témoin commun à tous les x ?',['∀x∃y R(x,y)','∃y∀x R(x,y)','∀x∃y ¬R(x,y)'],1,'Le témoin y est fixé avant le parcours de tous les x, alors qu’avec l’autre ordre y peut varier.'],
 'Construis un modèle fini qui départage les deux ordres et explique comment le traduire en français sans masquer le témoin.',
 'Les deux personnes ne s’aident que chacune elle-même. La première formule choisit un témoin par personne, la seconde échoue car aucun y ne convient aux deux. Un seul objet ne suffit pas pour produire cet écart dans cet exemple.',
 'Compare « chaque livre a un auteur » et « un même auteur a écrit tous ces livres ». Représente une relation où le premier seul est vrai et sa négation.'
 ],
 [
 'contre-modeles-predicats','Contre-modèles et vérité par vacuité','Construire une petite interprétation qui sépare une règle universelle d’une existence.',
 'Comment une règle sur tous les inscrits peut-elle être vraie quand personne n’est inscrit ?',
 [['Domaine et classe ne sont pas la même chose','Le domaine peut contenir deux personnes A et B tandis que le prédicat Inscrit ne vaut pour aucune. On ne suppose donc pas un domaine vide. C’est la classe désignée par une propriété qui est vide. [1, 2]'],
  ['Une règle sans cas contraire','∀x(Inscrit(x) → Valide(x)) est fausse s’il existe un inscrit qui n’a pas validé. Sans inscrit, pour A et B l’antécédent est faux : les implications sont vraies. Ce n’est pas une preuve qu’une validation a eu lieu. [1]'],
  ['Un témoin ou une exception','Pour ∃x(Inscrit(x) ∧ Valide(x)), une personne qui réunit les deux propriétés suffit. Pour réfuter l’universelle, il faut une personne qui réunit inscription et absence de validation. Ces deux rôles peuvent être tenus par des personnes différentes dans le même modèle. [1]'],
  ['Ce que permet une prémisse supplémentaire','Si l’on ajoute ∃x Inscrit(x) à la règle, un témoin inscrit existe ; la règle implique sa validation. Sans cette existence, conclure qu’un inscrit a validé confond l’absence de contre-exemple et la présence d’un témoin. [1]']],
 'Le domaine possède toujours deux personnes. Scénario A : personne n’est inscrit. Scénario B : les deux sont inscrites, seule A a validé. Scénario C : les deux ont validé et sont inscrites. Repère la situation qui invalide la déduction d’une existence à partir d’une universelle. [1]',
 [['Interprétation','Choix d’un domaine et du sens des symboles non logiques.'],['Vérité par vacuité','Vérité d’une règle universelle conditionnelle lorsque aucun objet ne satisfait l’antécédent.'],['Contre-modèle','Interprétation où les prémisses sont vraies et la conclusion fausse.']],
 'Construis un contre-modèle à « tous les inscrits ont validé, donc un inscrit a validé ». Refais le test en ajoutant « au moins un inscrit existe ».',
 'Garder A et B dans le domaine, mais aucune inscription. Chaque implication est vraie ; aucun individu ne satisfait inscription et validation, donc la conclusion est fausse. Avec la prémisse supplémentaire, choisir un inscrit puis appliquer la règle universelle : le contre-modèle ne satisfait plus les prémisses.',
 ['Lequel des énoncés suivants suffit à réfuter la règle universelle ?',['Une personne non inscrite n’a pas validé.','Un inscrit n’a pas validé.','Un inscrit a validé.'],1,'Seul un individu vérifiant l’antécédent et contredisant le conséquent constitue une exception.'],
 ['Sans aucun inscrit, quels énoncés sont vrais ?',['L’universelle seule.','L’existentielle seule.','Les deux.'],0,'Pas d’exception à la règle ; aucun témoin de l’existence. Le fait que le domaine ait deux objets n’y change rien.'],
 'Écris un modèle où la règle est fausse et où l’existence « un inscrit a validé » est vraie. Numérote les deux personnes qui jouent des rôles différents.',
 'Prendre A inscrit et validé, B inscrit et non validé. A est témoin de l’existence et B est un contre-exemple à l’universelle. Confondre ces rôles reviendrait à vouloir que le même individu vérifie B et ¬B.',
 'Compare la convention de la logique classique avec deux énoncés naturels qui suggèrent l’existence ; indique quand il faut l’ajouter explicitement.'
 ],
 [
 'russell-ensembles','Le paradoxe de Russell : le barbier, le catalogue et les ensembles','Expliquer ce qui se contredit dans la définition globale et ce que permet un filtre sur un ensemble donné.',
 'Pourquoi une règle que l’on peut énoncer ne garantit-elle pas que l’ensemble qu’elle décrit existe ?',
 [['Deux questions différentes','Écrire x ∈ A signifie que x est un élément de A. Écrire B ⊆ A signifie que chaque élément de B est dans A. Par exemple A = {∅, {∅}} contient ∅ et {∅}. Il est sous-ensemble de lui-même, mais n’est pas un de ses deux éléments. [2]'],
  ['Le barbier et le catalogue','Un barbier du village rase tous les habitants qui ne se rasent pas, et seulement eux. S’il se rase, il sort de son critère ; sinon, il remplit le critère. Un catalogue de tous les catalogues qui ne se citent pas eux-mêmes reproduit le même problème s’il est inclus dans la collection à classer. [1]'],
  ['Le vrai paradoxe : un ensemble global','Supposons un ensemble R qui contient exactement les ensembles x tels que x ∉ x. Comme R est lui-même supposé être un ensemble, la règle vaut aussi pour x = R. Elle impose donc R ∈ R ⇔ R ∉ R. Ce n’est pas une propriété inconnue de R : l’hypothèse qui rend possible sa formation est contradictoire. [1]'],
  ['Le filtre est permis, mais pas partout','Fixe un ensemble A et forme Rₐ = {x ∈ A : x ∉ x}. On a Rₐ ⊆ A. Si Rₐ appartenait à A, substituer x = Rₐ donnerait la même contradiction. On déduit donc Rₐ ∉ A, pas que Rₐ n’existe pas. Le schéma de séparation ne pose pas un ensemble universel dans lequel piocher. [1, 2]']],
 'Compare deux consignes : « classe les dix catalogues de cette étagère » et « classe tous les catalogues présents ou à venir qui ne se mentionnent pas eux-mêmes ». Un nouveau catalogue extérieur à l’étagère n’a pas à entrer dans le premier filtre. Dans la théorie des ensembles, le calcul avec Rₐ explique pourquoi il ne fait pas partie du domaine A. [1, 2]',
 [['Appartenance','Relation entre un élément et l’ensemble dont il fait partie.'],['Inclusion','Relation entre deux ensembles dont le premier n’a aucun élément hors du second.'],['Séparation','Formation, à partir d’un ensemble donné, du sous-ensemble qui vérifie une condition.']],
 'Soit A = {∅, {∅}} et Rₐ = {x ∈ A : x ∉ x}. Liste les éléments de Rₐ, puis décide si Rₐ ⊆ A et si Rₐ ∈ A. Compare avec la tentative de définir R = {x : x ∉ x} sans ensemble A de départ.',
 'Aucun des deux éléments de A ne s’appartient : Rₐ = A. L’inclusion est vraie ; l’appartenance est fausse, car les seuls éléments sont ∅ et {∅}. Dans le cas global, R devrait être admissible comme tout autre ensemble ; lui appliquer le critère donne l’équivalence contradictoire attendue.',
 ['Quelle hypothèse est mise en défaut par Russell ?',['Tout filtre sur un ensemble donné est impossible.','Un simple critère permet toujours de former l’ensemble de tous les objets qui le satisfont.','Deux ensembles peuvent être comparés par inclusion.'],1,'La compréhension sans restriction permet de traiter l’objet nouvellement défini comme un candidat parmi tous. La séparation sur un ensemble donné reste possible.'],
 ['Si Rₐ = {x ∈ A : x ∉ x}, que démontre le raisonnement ?', ['Rₐ est un sous-ensemble de A, mais n’est pas un élément de A.','Rₐ est nécessairement un élément de A.','Rₐ doit appartenir à lui-même.'],0,'La condition de sélection assure l’inclusion. Supposer Rₐ ∈ A réintroduirait la contradiction ; cela réfute l’appartenance, pas l’existence de Rₐ.'],
 'Explique le paradoxe à partir du catalogue, puis démontre Rₐ ∉ A sans utiliser l’exemple avec ∅. Distingue clairement appartenance et inclusion.',
 'Le catalogue global doit passer son propre test. Pour le filtre sur A, supposer Rₐ ∈ A puis appliquer la définition au candidat Rₐ donne Rₐ ∈ Rₐ ⇔ Rₐ ∉ Rₐ, contradiction. La conclusion est Rₐ ∉ A. L’inclusion Rₐ ⊆ A reste vraie par définition et ne rend pas Rₐ candidat.',
 'Explique la différence entre le schéma de séparation et un ensemble universel : si A contenait réellement tout ensemble, pourquoi son sous-ensemble Rₐ fournirait-il un contre-exemple ?'
 ]
];
for(const d of logicCycleTwoContent)logicLessons.push(logicLessonFrom(d));
if(typeof firstYearCourses!=='undefined'&&firstYearCourses[6]){
 firstYearCourses[6].title='Logique · Des arguments aux preuves';
 firstYearCourses[6].introduction='Deux cycles : évaluer un raisonnement, puis apprendre à le formaliser, le prouver ou le réfuter. Les compléments de mécatronique restent disponibles séparément.';
}

/* Leçons historiques : on garde l’identité, les réponses et le texte du cours
   installé, et on explicite la question de départ, le remède et le corrigé. */
const logicCycleOneConformity={
 premisses:{
  opening:'Comment distinguer ce qu’un texte cherche à faire admettre du fait qui sert de raison ?',
  recap:'Pour relire un argument, isole la raison et la conclusion. Formule l’hypothèse qui les relie. Demande enfin quel exemple laisserait la raison vraie sans justifier la conclusion.',
  quiz:0,exercise:[0,1,2],seminar:[1,2],
  rubric:['Restituer fidèlement les deux énoncés · 6 points','Expliciter une prémisse plausible et une trop forte · 8 points','Indiquer quelle preuve départagerait les deux · 6 points'],
  answer:'Pour restituer le texte, distinguer les dépenses qui dépassent les recettes prévues et la proposition de trouver un financement. L’argument peut supposer que les dépenses utiles ne peuvent être réduites et qu’aucune réserve n’est disponible. Ces hypothèses rendent l’inférence compréhensible. En revanche, affirmer que chaque poste a été imposé par contrat ajouterait un fait que le texte ne donne pas.\n\nUn budget détaillé et la liste des postes obligatoires permettent d’éprouver la première hypothèse ; la situation de trésorerie permet d’évaluer la seconde. Si 50 € de dépenses facultatives équivalent à l’écart, une révision du budget pourrait suffire. Cette lecture charitable rétablit le passage logique et garde visibles les deux points à vérifier.'
 },
 validite:{
  opening:'Un document satisfait la conséquence d’une règle. Est-ce suffisant pour connaître son origine ?',
  recap:'Teste la forme avec des prémisses vraies et une conclusion éventuellement fausse ; examine séparément la vérité des prémisses dans le cas réel.',
  quiz:0,exercise:[0,2],seminar:[0,1,2],
  rubric:['Définir forme valide et vérité · 6 points','Donner un cas où une prémisse reste douteuse · 8 points','Expliquer l’information manquante · 6 points'],
  answer:'La forme « P implique Q ; P ; donc Q » est valide. Supposer que tous les locaux autorisés sont inspectés et que ce local est autorisé suffit formellement à conclure qu’il est inspecté ; l’argument est mauvais en pratique si l’autorisation n’est pas établie ou si la première règle n’est pas fiable. Un document d’autorisation daté et le registre d’inspection sont des contrôles pertinents, pas des conditions de la validité formelle.'
 },
 induction:{
  opening:'Quelles observations hésiterais-tu à généraliser, même si leur proportion est élevée ?',
  recap:'Énonce le résultat pour le groupe observé, distingue la population visée et cherche ce que le recrutement laisse hors champ.',
  quiz:1,exercise:[0,1],seminar:[0,1,2],
  rubric:['Préciser population et question · 6 points','Identifier l’effet possible du volontariat · 8 points','Proposer un contrôle et limiter la conclusion · 6 points'],
  answer:'Les membres volontaires d’un groupe peuvent être exactement le public visé si la question porte explicitement sur eux ; ils ne représentent pas d’office l’ensemble des usagers. Indiquer qui ne répond pas, comparer des invités sélectionnés selon une règle indépendante et limiter, si nécessaire, la conclusion aux répondants. Une taille croissante ne corrige pas automatiquement l’exclusion.'
 }
};
for(const [id,d] of Object.entries(logicCycleOneConformity)){
 const l=logicLessons.find(x=>x.id===id);
 if(!l)continue;
 l.overview=d.opening;l.learningSummary=d.recap;
 l.plan=l.sections.map(([heading],i)=>[i,heading]);
 l.assessmentGuide={quiz:d.quiz,exercise:d.exercise,seminar:d.seminar,rubric:d.rubric,answer:d.answer};
}
