/* Modèles logiques construits pour A1 ; situations fictives, aucune décision automatisée réelle. */
registerA1Inquiry({logique:{
 'premisses':[
 'Une bibliothèque ferme son étage, donc il faudrait prolonger les horaires au rez-de-chaussée. Qu’est-ce que la phrase suppose ?',
 'Distingue ce qu’on te demande d’accepter et le lien qu’il faudrait encore défendre.',
 'Rejoue le même argument dans une bibliothèque vide puis dans une bibliothèque dont toutes les places restantes sont prises.',
 'La fermeture est la prémisse explicite et le prolongement la conclusion proposée. L’argument peut supposer que le rez-de-chaussée sera saturé aux horaires actuels et qu’ouvrir plus longtemps répondra au besoin. Le second scénario rend la première hypothèse plausible mais ne garantit pas la seconde ; il faut documenter le lien.',
 'Un conseil propose de numériser des dossiers parce que beaucoup de personnes résident loin. Présente deux prémisses implicites plausibles et une observation qui changerait la force du raisonnement.',
 'Il suppose que la distance freine l’accès et que le format numérique est réellement utilisable par ce public. Une enquête montrant que le frein principal est l’absence de connexion fragiliserait la seconde sans nier la distance. Distinguer reconstruction et jugement.',
 'Dans « Il faut reporter le vernissage, puisque le local sera fermé », que joue « le local sera fermé » ?',
 'C’est une raison explicite ; reporter est la conclusion. Reste notamment la supposition qu’aucun autre local n’est disponible.'
 ],
 'validite':[
 'Un colis arrive avec un tampon de contrôle. Est-on certain qu’il provient de l’agence A dont tous les colis sont tamponnés ?',
 'Prévois le genre d’observation qui ferait échouer la conclusion malgré des prémisses vraies.',
 'Compare un modèle où seule A tamponne et un autre où B tamponne aussi ; considère un colis de B.',
 'Dans le deuxième modèle, tous les colis de A sont tamponnés et le colis de B l’est également, mais il ne vient pas de A. Ce contre-modèle réfute l’inférence. Le premier modèle pourrait valider une règle plus forte, qui n’est pas donnée par la phrase.',
 'Un festival garantit que tout billet accepté donne accès à un vestiaire. Un reçu indique que quelqu’un a utilisé ce vestiaire. Établis deux interprétations de ces observations et ce qui permettrait de conclure à l’acceptation du billet.',
 'Le vestiaire a pu servir à une personne avec billet accepté ou à un bénévole admis autrement. Pour déduire l’acceptation il faudrait établir une condition du type « seuls les détenteurs d’un billet accepté utilisent le vestiaire », ou observer la validation du billet.',
 'Pour distinguer vérité des prémisses et validité, peut-on réfuter une inférence en trouvant seulement un cas où une prémisse est fausse ?',
 'Non. Un contre-modèle rend toutes les prémisses vraies et la conclusion fausse. Un cas aux prémisses fausses n’éprouve pas l’implication déductive.'
 ],
 'induction':[
 'Un sondage interroge un public nombreux à la sortie d’une séance. Que donne ce résultat sur le public absent ?',
 'Indique la population visée et la manière réelle dont les personnes ont été sélectionnées.',
 'Imagine 80 réponses favorables sur 100 parmi les participants ; compare un recrutement dans les seuls participants à un tirage dans toute la commune.',
 'La fréquence décrit les répondants à la séance ; ni l’effectif ni le pourcentage ne prouvent ce que pensent les absents. Une sélection plus large et documentée et l’étude de la non-réponse peuvent améliorer la généralisation sans garantir qu’elle est parfaite.',
 'Une association veut choisir entre « le site est apprécié » et « seuls ceux qui le connaissaient déjà ont trouvé le sondage ». Quelle observation chercherais-tu pour départager les deux ?',
 'Inviter aussi des personnes sélectionnées indépendamment de leur visite, noter qui répond et comparer les avis selon exposition préalable. La comparaison affaiblirait ou renforcerait l’explication de sélection ; elle ne suffit pas à prouver une causalité.',
 'Peut-on transformer dix observations favorables en certitude sur toutes les observations futures par le seul calcul d’un pourcentage ?',
 'Non. Le pourcentage résume les observations choisies ; une généralisation réclame des hypothèses et reste révisable.'
 ],
 'connecteurs-logiques':[
 'Une réduction est offerte aux étudiants ou aux bénévoles. Une personne appartenant aux deux publics est-elle exclue ?',
 'Nomme les deux propositions et propose deux lectures du mot « ou ».',
 'Compare les quatre cas d’appartenance. Pose explicitement si la règle exige exactement une appartenance ou au moins une.',
 'Si le « ou » est inclusif, une personne dans les deux publics est admissible ; dans le « ou exclusif », elle est exclue. Les deux règles coïncident quand une seule proposition est vraie et divergent quand les deux le sont. Le texte réel doit lever l’ambiguïté s’il a des effets concrets.',
 'Un formulaire doit refuser à la fois les dossiers sans aucune pièce et ceux qui ont fourni deux justificatifs contradictoires. Chaque dossier peut fournir A ou B. Propose une règle sans ambiguïté et deux tests dont au moins un qui la distingue d’une règle « au moins un ». ',
 'Si A et B sont toujours contradictoires lorsqu’ils sont fournis ensemble, exiger exactement un des deux : (A∨B)∧¬(A∧B). Si certains dossiers ont des pièces compatibles, cette règle est trop stricte : noter C pour « les deux pièces sont incompatibles », et accepter (A∨B)∧¬(A∧B∧C). Tester un dossier vide (refus dans les deux règles) puis un dossier avec A et B incompatibles (refus ici, acceptation avec le simple « au moins un »). Quand les deux sont compatibles, la seconde règle accepte.',
 'Pour que P∧Q soit vraie, la vérité d’une seule proposition suffit-elle ?',
 'Non, la conjonction exige les deux. « Une seule » est une condition d’une alternative exclusive, pas de ET.'
 ],
 'tables-equivalences':[
 'Deux consignes de sécurité semblent se contredire mais donnent les mêmes décisions sur les premiers cas. Comment savoir si elles sont équivalentes ?',
 'Prédis si trois cas favorables suffisent et repère une valuation qui pourrait trancher.',
 'Compare P→Q à Q→P pour les quatre couples P,Q, en isolant P vrai et Q faux.',
 'Si P est vrai et Q faux, P→Q est fausse alors que Q→P est vraie. Les règles ne sont donc pas équivalentes. En revanche P→Q et ¬Q→¬P échouent exactement sur le même couple : elles sont équivalentes.',
 'Deux procédures rejettent un dossier si l’une des pièces P,Q manque ; la seconde l’accepte seulement si les deux sont présentes et le rejette autrement. Les rejets sont-ils identiques même pour deux pièces manquantes ?',
 'Le premier rejet vaut ¬P∨¬Q ; le second ¬(P∧Q). De Morgan ou quatre valuations montrent leur équivalence. Si P et Q sont tous deux faux, les deux règles rejettent.',
 'Une seule valuation de divergence suffit-elle à réfuter l’équivalence de deux formules ?',
 'Oui. L’équivalence exige l’égalité sur toutes les valuations ; un contre-exemple valide suffit.'
 ],
 'deduction-naturelle':[
 'Si être invité autorise l’entrée et entrer ouvre le vestiaire, que peut-on démontrer sans savoir qui est invité ?',
 'Sépare ce qui se démontre sous hypothèse et ce qu’on peut garder après la fermeture de cette hypothèse.',
 'Nommer I,E,V. Sous I, utilise I→E puis E→V ; examine la conclusion quand I est retirée.',
 'On obtient E puis V par deux modus ponens sous I. En fermant la sous-preuve, on garde I→V mais pas V seul. Un modèle où I,E,V sont tous faux satisfait les deux prémisses sans confirmer V.',
 'Tout document validé est signé. Ce document n’est pas signé. Un collègue affirme qu’on ne peut rien conclure tant qu’on n’a pas vu tous les documents validés. Que répondrais-tu ?',
 'Si ce document était validé, il serait signé ; contradiction avec la prémisse. On déduit qu’il n’est pas validé. La conclusion porte sur le document choisi, non sur la qualité des données ni sur la signature d’autres documents.',
 'Après avoir supposé P et obtenu Q, que peut-on écrire quand P a été déchargée ?',
 'Si Q a été obtenu sous P avec les autres hypothèses encore disponibles, on peut introduire P→Q. Q ne devient pas automatiquement une conclusion sans P.'
 ],
 'quantificateurs':[
 'Chaque journée du festival a une personne disponible. Peut-on promettre la présence d’une même personne tous les jours ?',
 'Traduis deux lectures en précisant quel objet peut varier avec l’autre.',
 'Deux jours, lundi et mardi : A est disponible seulement le lundi et B seulement le mardi.',
 'Un témoin existe pour chaque jour, mais aucun témoin commun n’est disponible. ∀jour ∃personne est vrai dans ce modèle, ∃personne ∀jour est faux. Intervertir les quantificateurs change l’hypothèse ; le petit modèle ne prétend pas décrire un planning réel.',
 'Un contrôle exige que chaque appareil possède un câble compatible, mais le magasin souhaite ne commander qu’un modèle de câble pour tous. Donne un cas minimal où le contrôle est réussi mais la commande impossible.',
 'Deux appareils, deux câbles. A n’accepte que le câble a ; B que le câble b. Chacun a au moins un compatible, mais aucun modèle unique ne marche pour les deux. Il faudrait vérifier l’intersection des compatibilités.',
 'Quelle est la négation de « chaque objet a au moins un voisin » ?',
 'Il existe un objet qui n’a aucun voisin : les quantificateurs s’inversent en gardant leur ordre, et la relation est niée.'
 ],
 'contre-modeles-predicats':[
 'Le règlement affirme que toutes les personnes inscrites ont reçu un message. Si personne n’est inscrit, le service est-il défaillant d’après ce seul énoncé ?',
 'Dis quelle observation serait un contre-exemple à la règle, puis cherche si elle peut exister ici.',
 'Domaine de deux personnes, aucune inscrite. Pour chaque objet, teste « si inscrit alors message reçu ». ',
 'Les deux implications sont vraies avec antécédent faux. L’universelle n’impose aucune inscription et reste vraie ; « un inscrit a reçu » est faux. La satisfaction logique ne dit pas si le service a atteint un objectif administratif.',
 'Un règlement annonce « tous les colis fragiles ont une étiquette » et un collègue déduit qu’une étiquette existe quelque part. Décris une configuration où le règlement est vrai mais la déduction fausse, puis une observation complémentaire qui la rendrait valide.',
 'Un entrepôt non vide ne contient que des colis non fragiles et aucune étiquette : les implications sont vraies mais rien n’a d’étiquette. Ajouter qu’un colis fragile existe oblige une étiquette sur celui-ci.',
 'Que doit vérifier un objet qui contredit ∀x(A(x)→B(x)) ?',
 'Il doit satisfaire A et ne pas satisfaire B. Un objet pour lequel A est fausse ne suffit pas.'
 ],
 'russell-ensembles':[
 'Un index se veut la liste de toutes les listes qui ne se citent pas. Qu’arrive-t-il si on demande à l’index de se classer lui-même ?',
 'Teste les deux réponses avant d’écrire une règle qui limite où l’on cherche.',
 'Suppose l’index R dans la collection globale considérée ; examine si sa propriété d’admission s’applique à lui.',
 'S’il se cite, le critère lui interdit l’admission ; sinon il l’exige, donc on aboutit à R∈R si et seulement si R∉R. C’est une contradiction du principe sans restriction, pas un doute sur une fiche. En filtrant seulement parmi les éléments d’un ensemble A fixé, on obtient un sous-ensemble de A, pas forcément un élément de A.',
 'Un tri ne porte que sur six fiches. Le résultat est une septième fiche qui énumère certaines des six. Doit-on intégrer cette septième fiche à la vérification ? Explique en distinguant deux rapports aux six fiches.',
 'Si les six fiches sont le domaine de filtrage, la septième est extérieure au domaine ; aucune autoclassification n’est imposée. L’ensemble des fiches retenues est contenu dans l’ensemble des six, mais ce sous-ensemble n’est pas pour cela une fiche de départ.',
 'Pourquoi la phrase « B est un sous-ensemble de A » ne donne-t-elle pas automatiquement B∈A ?',
 'B⊆A exige que les éléments de B soient des éléments de A. B∈A demande que B lui-même soit l’un des objets membres de A ; ce sont deux relations distinctes.'
 ],
 'logique-portee-substitution':[
 'Deux lecteurs ne placent pas les mêmes parenthèses autour d’un quantificateur. Leur lecture change-t-elle qui est concerné ?',
 'Marque les occurrences libres avant d’effectuer une moindre substitution.',
 'Compare (∃x F(x))∧G(x) avec ∃x(F(x)∧G(x)). Domaine a,b ; F vaut seulement pour a et G seulement pour b.',
 'Dans la première formule, G(x) conserve un x libre ; avec x=b, la formule est vraie. Dans la seconde, un même objet doit vérifier F et G, impossible dans ce modèle. Déplacer une parenthèse modifie la portée, pas seulement la présentation.',
 'Un dossier écrit F(u) ∧ ∃v ∀w R(u,v,w) ; u, v, w représentent des variables. Remplace chaque occurrence libre de u par la même variable libre v, sans changer le rôle du témoin choisi par le quantificateur. Un lecteur propose F(v) ∧ ∃v ∀w R(v,v,w). Diagnostique ce qui ne va pas et corrige l’expression. Pour éprouver les deux lectures, prends deux objets a et b, F vrai pour a seulement et R vrai seulement pour les triplets (a,b,a) et (a,b,b), avec v libre attribué à a.',
 'Le v substitué à u doit rester libre dans F et dans R. Renomme d’abord le v lié en z (une variable fraîche), puis écris F(v) ∧ ∃z ∀w R(v,z,w). Pour v=a, F(a) est vraie et z=b rend R(a,b,w) vraie pour a et b. La version proposée exige un triplet R(v,v,w) pour tout w ; aucune des seules lignes vraies ne possède ses deux premières places égales. Elle est fausse alors que la formule corrigée est vraie.',
 'Dans ∀x (H(x) ∨ R(x,y)), quelle variable reste libre ?',
 'y reste libre ; chaque occurrence de x se trouve dans la portée de ∀x, et aucun quantificateur ne lie y.'
 ],
 'logique-identite':[
 'Deux documents nomment « le bénévole du matin » et « la personne au comptoir ». Faut-il conclure que deux personnes sont présentes ?',
 'Cherche un modèle où les deux désignations sont vraies sans imposer leur distinction.',
 'Considère une personne p qui occupe les deux rôles et deux noms qui la désignent.',
 'L’identité compare les objets, pas les mots. Deux descriptions peuvent viser la même personne. Pour garantir au moins deux personnes satisfaisant P, il faut exiger P(x), P(y) et x≠y. Une phrase d’unicité impose existence et absence d’un second objet.',
 'Une commission affiche « au plus un dossier est incomplet ». Deux membres en déduisent des annonces différentes, « aucun n’est incomplet » et « exactement un est incomplet ». Lequel a raison au vu du seul texte ?',
 'Aucun ne peut trancher. Un modèle à zéro dossier incomplet et un modèle à un dossier incomplet satisfont la règle. Pour « exactement un », ajouter l’existence ; pour « aucun », une condition excluant tout incomplet.',
 'Écris avec quantificateurs qu’il existe au moins deux objets satisfaisant K.',
 '∃x∃y(K(x)∧K(y)∧x≠y). Omettre la dernière condition autorise un même témoin dans les deux rôles.'
 ],
 'logique-preuves-quantifiees':[
 'Une association sait qu’un bénévole a une formation ; est-elle autorisée à écrire que sa personne favorite l’a suivie ?',
 'Distingue un nom servant de témoin provisoire et un individu identifié.',
 'Modèle a,b où seul b est formé et a est la personne favorite. Évalue les deux affirmations.',
 '« Il existe une personne formée » est vraie, « a est formée » est fausse. En déduction naturelle on peut introduire un témoin frais, l’utiliser dans une sous-preuve et abandonner son nom pour conclure une phrase qui n’en dépend pas.',
 'Tous les objets scellés portent un numéro. On sait qu’un objet non numéroté existe. Que peut-on établir sans savoir lequel ? Rédige une preuve locale et explicite ce qu’elle ne donne pas.',
 'Prends un témoin frais c non numéroté. Si c était scellé, l’universelle donnerait un numéro, contradiction. Donc c n’est pas scellé et il existe un objet non scellé. Cette conclusion ne mentionne pas c et permet de fermer la sous-preuve ; elle ne désigne aucun objet nommé d’avance.',
 'Pourquoi le nom déjà mentionné dans une hypothèse non déchargée n’est-il pas toujours admissible pour généraliser une propriété ?',
 'La preuve peut dépendre de la propriété spéciale que cette hypothèse attribue au nom. Pour conclure pour tous, le cas utilisé doit être arbitraire au regard des hypothèses encore ouvertes.'
 ],
 'logique-normalisation':[
 'Une consigne écrite comme une implication et une liste de clauses peuvent-elles prendre exactement les mêmes décisions ?',
 'Donne une valuation de contrôle où l’antécédent est vrai et une autre où il est faux.',
 'Transforme R→(S∨T) et compare la formule obtenue sur R vrai ou faux.',
 'La formule devient ¬R∨S∨T, une clause. Quand R est faux elle vaut vrai, quand R est vrai elle exige S ou T. Remplacer le ou final par deux clauses unitaires exigerait les deux, ce qui change la règle.',
 'Un dossier est admissible si et seulement si sa pièce P est fournie. Le registre ne sait appliquer que des clauses. Quelles clauses lui donner pour éviter à la fois un faux accord sans pièce et un faux refus avec pièce ?',
 'Prends A pour admissible. A↔P équivaut à (¬A∨P)∧(¬P∨A). La première clause évite A vraie sans P ; la seconde évite P vraie sans A. Tester ces deux lignes vérifie pourquoi il faut deux implications.',
 'Pour transformer ¬(A∨B), quelle formule conserve sa valeur pour chaque valuation ?',
 '¬A∧¬B. La négation de « au moins un vrai » exige les deux faux.'
 ],
 'logique-satisfaisabilite':[
 'Trois règles semblent raisonnables séparément. Comment savoir si au moins une situation peut toutes les satisfaire ?',
 'Choisis d’abord une situation candidate, puis cherche une contradiction si elle échoue.',
 'Teste les clauses A∨B, ¬A∨B, ¬B.',
 'Les deux premières se résolvent sur A en B ; ajoutée à ¬B, cette conséquence donne la clause vide. Aucun modèle n’existe. En retirant ¬B, B vrai suffit pour satisfaire les autres, quelle que soit la valeur de A.',
 'Un modèle n’admet que des situations où Q vrai impose P vrai et où P vrai impose Q vrai. Une troisième contrainte impose P faux. Le système est-il incohérent ? Que peut-on déduire sur Q ?',
 'Interpréter les deux conditions comme Q→P et P→Q. Avec ¬P, la première implique ¬Q. Le modèle P faux, Q faux satisfait le tout : le système est donc cohérent. Il ne faut pas lire une implication comme si elle obligeait son antécédent.',
 'Pour vérifier si des prémisses donnent nécessairement A, que cherche-t-on exactement ?',
 'Un modèle des prémisses avec A fausse. S’il en existe un, la conséquence échoue ; si leur réunion avec ¬A est insatisfaisable, la conséquence est valide.'
 ],
 'logique-induction-donnees':[
 'Six livraisons du même créneau sont tardives. Est-ce une preuve à propos de toute la semaine ?',
 'Énonce deux hypothèses compatibles avec le relevé et une comparaison utile.',
 'Le jeu fictif ne couvre que le soir. Imagine des relevés aux mêmes jours le midi, sans modifier la règle définissant un retard.',
 'On peut décrire ces six retards, pas conclure à une règle sur tous les créneaux. Un effet propre au soir et un problème général restent compatibles. Comparer les créneaux avec critères fixés permet de les départager, sans conclure automatiquement à une cause par simple association.',
 'Une équipe n’a testé son système que les jours ensoleillés. Elle affirme que le délai est toujours inférieur à 3 min. Un jour de pluie dépasse la limite. Que réfute ce fait et que ne mesure-t-il pas ?',
 'Il réfute l’universelle « toujours » si le jour pluvieux appartient au domaine annoncé. Il ne donne ni la proportion de retards ni la cause sous-jacente. Il faut une collecte adaptée aux conditions visées.',
 'Pourquoi un contre-exemple valide traite différemment « tous réussissent » et « la plupart réussissent » ?',
 'Il contredit immédiatement la première. Pour juger la seconde, il faut savoir quelle fraction du domaine échoue, pas seulement qu’une exception existe.'
 ],
 'logique-raisonner-par-cas':[
 'Un dossier arrive par courriel ou au guichet. Montrer qu’on peut le lire par courriel suffit-il à promettre que tout dossier est lisible ?',
 'Liste les branches réellement permises et la conclusion à retrouver dans chacune.',
 'Suppose C∨G, C→L, et aucune information assurant G→L. Cherche une valuation qui vérifie les hypothèses et non L.',
 'C faux, G vrai, L faux est un contre-modèle. La preuve sous C ne couvre pas G. Si G→L est établie, deux sous-preuves donnent la même conclusion L et permettent l’élimination de la disjonction.',
 'Un règlement laisse deux options : présenter une carte ou s’enregistrer. Dans la première, un contrôle C est réalisé ; dans la seconde, un contrôle N. Un organisateur doit garantir « au moins un contrôle ». Écris ce qu’il peut garantir et la limite du résultat.',
 'Sous carte on a C, donc C∨N ; sous enregistrement on a N, donc C∨N. Les deux branches donnent la même conclusion et permettent de fermer. Rien n’impose un contrôle particulier ni ne prouve que les deux ont lieu.',
 'Pour prouver ¬P par contradiction, quelle hypothèse ouvre-t-on et que faut-il en déduire ?',
 'Ouvrir P et établir une contradiction en utilisant les hypothèses disponibles. Fermer cette branche pour conclure ¬P.'
 ],
 'logique-invariants-synthese':[
 'Un tableau compte les entrées et sorties d’une salle. Quand une égalité de comptage reste-t-elle vraie à tout instant ?',
 'Nomme une relation entre stock présent et flux, puis indique les genres d’événement à vérifier.',
 'Stock initial 4. Une entrée augmente stock et entrées d’une unité ; une sortie autorisée diminue le stock et augmente le compteur de sorties.',
 'La relation stock=4+entrées−sorties tient d’abord, puis à chaque transition : une entrée ajoute 1 aux deux membres, une sortie retire 1 aux deux. Cela ne prouve pas qu’un événement en dehors des transitions est impossible ni que chaque relevé est vrai.',
 'Un contrôleur observe un total exact à la clôture, mais une entrée et une sortie ont été toutes deux oubliées durant la journée. Quelle garantie a réellement donnée le total et quel contrôle supplémentaire faut-il ?',
 'Deux erreurs opposées peuvent s’annuler : l’égalité finale n’assure pas le suivi individuel. Réconcilier aussi le journal des événements, par exemple contrôler l’exhaustivité des enregistrements à chaque étape ou avec une mesure indépendante. La preuve porte seulement sur les transitions modélisées.',
 'Un invariant est vrai après chaque transition depuis un état qui le vérifie. Quel autre contrôle reste indispensable ?',
 'Vérifier l’état initial (ou les états initiaux admissibles). Sans base vraie, la propriété de maintien ne démontre pas qu’il tient sur le trajet.'
 ],
 'boole':[
 'Deux conditions suffisent à autoriser l’ouverture d’un dossier, mais un veto doit toujours bloquer. Où la règle peut-elle se tromper ?',
 'Choisis un cas cumulant toutes les autorisations et le veto ; annonce ce qui devrait arriver.',
 'Dans un kiosque fictif, P et Q sont deux contrôles positifs, V un retour bloquant. Compare (P∧Q)∧¬V et P∧(Q∨¬V).',
 'La première formule refuse si V est vrai, quelles que soient P et Q. La seconde accepte si P et Q sont vrais malgré V. Une ligne avec tous les drapeaux vrais suffit à démontrer l’écart. Le modèle teste une règle, pas la fiabilité des signaux.',
 'Un service veut soit un dossier validé par deux personnes, soit un dossier archivé et approuvé par le responsable ; la présence d’un retrait doit toujours empêcher l’admission. Présente un test de contrôle qui révèle une erreur de regroupement.',
 'Si A,B sont les deux visas et C,D l’archive et l’approbation, la règle vaut ((A∧B)∨(C∧D))∧¬retrait. Tester A=B=vrai et retrait vrai : refus. Une expression mettant ¬retrait uniquement dans la branche C∧D échouerait sur cette ligne.',
 'Que doit vérifier une paire de formules pour être équivalente comme règle binaire de décision ?',
 'La même sortie pour toute combinaison d’entrées admissibles. Tester seulement la combinaison la plus fréquente ne suffit pas.'
 ],
 'algorithmes-etats':[
 'Un lecteur conserve une sélection même quand le formulaire revient à l’accueil. Peut-on déduire son état du dernier clic seul ?',
 'Précise quelles informations sont mémorisées et quels événements les modifient.',
 'Modèle de prêt virtuel : états vide, sélectionné et confirmé. Depuis vide, sélectionner mène à sélectionné ; confirmer n’agit que depuis sélectionné ; effacer ramène à vide.',
 'Une confirmation n’est atteinte qu’après sélection si on part de vide et que les transitions sont respectées. Le même événement confirmer donne donc un résultat différent selon l’état source. Une suite de tests aide à repérer une faute, mais vérifier la table est nécessaire pour garantir la règle dans le modèle.',
 'Une version ancienne permet de confirmer directement depuis vide. Donne une trace minimale qui la distingue d’une version correcte sans examiner son code, puis une observation qui ne distinguerait rien.',
 'Depuis vide, appliquer directement confirmer et observer si l’état confirmé apparaît : c’est la contre-trace minimale. La séquence sélectionner puis confirmer peut réussir dans les deux versions et n’éprouve pas l’interdiction.',
 'Pourquoi préciser la transition pour un événement inattendu, au lieu de choisir un état de sortie après coup ?',
 'Un modèle testable doit indiquer la réaction dans chaque état pertinent : ignorer, rejeter, signaler ou changer d’état. Sinon la garantie dépend d’un choix implicite.'
 ]
}});

registerA1CharterCases({logique:{
 'induction':[
  'Texte sanskrit en transcription savante · Nyāyasūtra 1.1.5, attribué à Gautama, et commentaire de Vātsyāyana. Tradition philosophique ancienne de l’Asie du Sud, datation discutée ; dépôt GRETIL, Université de Göttingen. Consulté le 4 décembre 2026.',
  'Le signe observé et ce qui n’est pas vu : deux inférences dans le Nyāya',
  'https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/nyaya/nysvbh1u.htm',
  'Repère NyS 1.1.5 puis son commentaire : l’élévation des nuages sert d’indice d’une pluie à venir, tandis qu’un cours d’eau gonflé et rapide sert d’indice de pluie passée en amont. Dans chaque cas, sépare le signe perceptible, l’événement inféré et le lien supposé. Un rejet d’eau en amont peut imiter le second signe : c’est un contre-scénario moderne pour discuter le lien, non un exemple du texte.',
  'Ces exemples éclairent une tradition d’analyse des moyens de connaissance ; ce ne sont ni un sondage statistique moderne ni toute la théorie du Nyāya. Texte et commentaire distincts, paraphrase pédagogique originale, lien sans reproduction.'
 ],
 'russell-ensembles':[
  'Texte d’auteur · Bertrand Russell, Introduction to Mathematical Philosophy (1919), chapitre XIII, autour de la p. 136. Édition numérique de Kevin C. Klement (University of Massachusetts Amherst). Consultée le 4 décembre 2026.',
  'La classe supposée de toutes les classes qui ne se contiennent pas',
  'https://courses.umass.edu/klement/imp/imp.html#page136',
  'Russell raconte comment l’argument sur une collection supposée de tous les objets mène à la classe des classes qui ne se contiennent pas. Teste les deux cas : si elle est membre d’elle-même, elle échoue à son critère ; si elle ne l’est pas, elle y satisfait. Compare avec le filtre de la leçon qui ne porte que sur un ensemble de départ fixé.',
  'Le récit historique de découverte et le cadre des types ne se confondent pas avec l’axiome moderne de séparation. Pas de traduction présentée comme originale ni de reproduction de la mise en page.'
 ]
}});

registerA1CharterInstaller(()=>{
 const russell=logicLessons.find(l=>l.id==='russell-ensembles');
 if(russell){
  const example=russell.sections.find(([title])=>title==='Exercice guidé');
  if(example)example[1]+=' Pour avancer : première candidate, ∅. L’ensemble vide n’a aucun membre, donc ∅ ∉ ∅. Deuxième candidate, {∅}. Son seul membre est ∅ : {∅}, qui contient un élément, n’est pas ∅ et ne figure pas parmi ses propres membres. Les deux passent le filtre, donc Rₐ = {∅, {∅}} = A dans ce cas. Relis maintenant la liste des deux candidats : elle ne contient pas A lui-même. Écrire « toutes les fiches retenues faisaient partie du dossier » (Rₐ ⊆ A) n’affirme pas « le dossier des fiches retenues était l’une des fiches de départ » (Rₐ ∈ A). L’exemple n’est pas la preuve générale : celle-ci suppose Rₐ ∈ A et en tire une contradiction.';
 }

 const applied=[
  ['boole',1,[0,1,2],[1,2,3],'Rappel facultatif : savoir construire la table de vérité de ET et distinguer un booléen d’une mesure physique.','Une condition de permission s’évalue avec tous ses drapeaux et son éventuel veto ; elle n’est pas à elle seule une preuve sur l’état physique.'],
  ['algorithmes-etats',5,[1,4,5,6],[1,2,6,7],'Rappel facultatif : lire une condition booléenne et distinguer l’état présent de l’événement qui survient.','Déclare les priorités avant d’exécuter une transition ; vérifie séparément état initial, maintien et portée de l’invariant.']
 ];
 for(const [id,quiz,exercise,seminar,entry,summary] of applied){
  const lesson=logicLessons.find(l=>l.id===id);
  if(!lesson)continue;
  Object.assign(lesson.assessmentGuide,{quiz,exercise,seminar});
  lesson.prerequisite=entry;
  lesson.learningSummary=summary;
 }
});

// Cas résolus distincts des transferts enregistrés.
registerA1WorkedExamples({
  "logique": {
    "validite": [
      "Un seul cas peut réfuter la forme",
      "Règle fictive : tous les membres de la chorale entrent par la porte bleue. Lila est entrée par la porte bleue. Peut-on déduire qu’elle est membre ?",
      "Imagine que Lila soit la régisseuse, que les membres empruntent bien la porte bleue et que la régie l’emprunte aussi. Les deux prémisses sont vraies, mais la conclusion est fausse. Ce cas suffit à réfuter l’inférence. La règle « seules les personnes membres passent par cette porte » irait dans l’autre sens ; elle n’est pas donnée ici.",
      "forall x: Calgary, logique propositionnelle · conditionnels et validité",
      "https://forallx.openlogicproject.org/"
    ],
    "connecteurs-logiques": [
      "Tester les quatre cas, surtout celui où les deux options sont vraies",
      "Règlement fictif d’un concert : la réservation en ligne A ou le billet papier B donnent accès. Les personnes qui ont les deux entrent aussi. Variante : un tirage au sort exige exactement une inscription, par A ou par B.",
      "Avec ni A ni B, aucune règle n’accepte. Avec A seul ou B seul, elles acceptent toutes deux. Avec A et B, le règlement du concert accepte, le tirage refuse. Cette dernière ligne distingue A ∨ B de (A ∨ B) ∧ ¬(A ∧ B). Ne décide pas que « ou » signifie toujours « exactement un » : il faut une règle écrite ou le cas des deux.",
      "forall x: Calgary, logique propositionnelle · disjonction et tables de vérité",
      "https://forallx.openlogicproject.org/"
    ],
    "contre-modeles-predicats": [
      "Une règle de réservation ne crée pas une réservation",
      "Au départ, un jardin a deux parcelles libres et aucune réservation. Le règlement dit : « Toute parcelle réservée est signalée par un panneau bleu. » Aucun panneau bleu n’est installé.",
      "Examine les deux parcelles une par une : aucune n’est à la fois réservée et sans panneau. La règle n’a donc pas de contre-exemple et est vraie dans ce modèle. Pourtant, il n’existe aucun panneau bleu. Le domaine n’est pas vide : il contient deux parcelles. C’est la propriété « être réservée » que personne ne vérifie. Il faudrait la prémisse supplémentaire « au moins une parcelle est réservée » pour déduire qu’un panneau existe.",
      "forall x: Calgary, logique du premier ordre · interprétations et contre-modèles",
      "https://forallx.openlogicproject.org/"
    ],
    "logique-portee-substitution": [
      "Renommer avant de remplacer",
      "Domaine fictif : Ana et Bilal. M(x,y) signifie « x peut accompagner y ». Seule M(Ana,Bilal) est vraie. Dans ∃y M(x,y), x est libre et y lié. On veut remplacer x par le y libre qui désignera Ana.",
      "Écrire directement ∃y M(y,y) demande si quelqu’un s’accompagne lui-même : c’est faux dans ce modèle. Le y inséré a été capturé par ∃y. Renomme d’abord le y lié avec une variable fraîche z : ∃z M(x,z). Remplace ensuite x : ∃z M(y,z). Quand y libre désigne Ana, Bilal est un témoin et la formule est vraie. Un changement de nom cohérent du lié ne change pas la règle ; une capture change ce qu’elle affirme.",
      "Open Logic Project, logique du premier ordre · variables libres et substitution",
      "https://builds.openlogicproject.org/open-logic-complete.pdf#page=224"
    ]
  }
});
