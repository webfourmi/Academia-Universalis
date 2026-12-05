/* Mandarin et civilisations : corpus de dialogues et dossiers originaux, année 1. */
const a1ChinoisSupplement=(()=>{
 const sources={
  pdf:['Université de Fudan','Elementary Chinese, syllabus ICES170001','2024','https://iss.fudan.edu.cn/24FISSICES170001ElementaryChinese.pdf','Document de programme : progression des emplois communicatifs, dont présentations, achats, horaires et itinéraires.','anglais','04/12/2026'],
  mit:['J. K. Wheatley · MIT OpenCourseWare','Learning Chinese: A Foundation Course in Mandarin','2011','https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/','Unités de langue, caractères et conventions de prononciation. Les dialogues de ce cours Academia sont originaux.','anglais','04/12/2026'],
  traits:['Ministère de l’Éducation de Taïwan','Basic Rules of Stroke Order','2025','https://stroke-order.learningweb.moe.edu.tw/page.jsp?ID=46&la=1','Règles générales et exemples de caractères dans la tradition graphique enseignée à Taïwan.','anglais','04/12/2026'],
  chinois:['National Palace Museum','Reflections of the Emperor: the Collection and Culture of Mirrors at the Qing Court','s. d.','https://www.npm.gov.tw/Exhibition-Content.aspx?l=2&sno=04006182','Notice d’exposition sur la collecte, la conservation et le reclassement des miroirs aux cours impériales.','anglais','04/12/2026'],
  chinoisZh:['National Palace Museum','皇帝的鏡子—清宮鏡鑑文化與典藏','s. d.','https://www.npm.gov.tw/Exhibition-Content.aspx?l=1&sno=04006182','Version chinoise de la notice du musée ; texte institutionnel, pas témoignage direct sur les usages originels.','chinois','04/12/2026'],
  han:['Hans Bielenstein · Cambridge University Press','The Bureaucracy of Han Times · Preface','1980','https://www.cambridge.org/core/books/abs/bureaucracy-of-han-times/preface/C85EE6FB5D6DEDB59AC3006FBD3ABDF4','Préface consultable. Distingue la datation traditionnelle en 206 et le début de l’Empire Han en 202.','anglais','04/12/2026']
 };
 const quizSection={'a1-questions': 0, 'a1-nombres': 0, 'a1-temps': 1, 'a1-famille': 0, 'a1-commerce': 0, 'a1-itineraire': 0, 'a1-traits': 1, 'a1-ecrit-fonctionnel': 0, 'a1-ecoute-reparation': 2, 'a1-aspect-le': 1, 'a1-civilisation-objets': 1, 'a1-civilisation-continuite': 0};
 const make=(id,title,goal,pre,sections,dialogue,exercise,quiz,td,summary,refs=['mit','pdf'])=>{
  const glossary=dialogue.map(([zh,py,fr])=>[zh+' · '+py,fr]);
  const dossier='Travaille d’abord à livre fermé : repère la situation, puis compare les colonnes du document intégré. Les ressources en ligne [1]'+(refs.length>1?' et [2]':'')+' sont des prolongements, pas des prérequis aux exercices.';
  return {id,title,goal,prerequisite:pre,overview:'<h3>Question de départ</h3><p>'+goal+'</p>',sections,plan:sections.map(([h],i)=>[i,h]),
   diagram:['Dossier intégré',['Texte ou terme','Lecture ou contexte','Sens ou interprétation'],dialogue],dossier,
   sources:refs.map(k=>sources[k]),activity:exercise[0],correction:exercise[1],quiz,
   seminar:td[0],assessmentGuide:{exercise:[0,1,2],quiz:quizSection[id],seminar:[0,1,2],rubric:['Sens et précision · 7 points','Justification ou réalisation en contexte · 8 points','Clarté et limites · 5 points'],answer:td[1]},
   practice:[['TD · Transfert',td[0],td[1]]],glossary,flashcards:glossary,learningSummary:summary,
   revisionQuestions:[{kind:'recall',prompt:exercise[0],answer:exercise[1],notionIds:[glossary[0][0]],difficulty:'application',remediation:sections[1][0]}],
   review:'À J+2, refais un échange ou la comparaison sans le tableau. À J+7, change un élément et note ce qui doit rester stable.'};
 };
 const lessons=[
 make('a1-questions','Mandarin · Questions, négation et réponse courte','Demander si une personne est étudiante, puis distinguer une réponse négative d’une question ouverte.','Saluer et se présenter.',[
  ['Trois énoncés, trois intentions','你是学生。Nǐ shì xuésheng. Tu es étudiant. En ajoutant 吗 ma à la fin, on demande de confirmer ou d’infirmer. L’ordre ne change pas. Avec 什么 shénme, la question est ouverte : le mot interrogatif reste à la place de l’information attendue. Ces deux schémas ne se combinent pas mécaniquement. [1, 2]'],
  ['Répondre par le prédicat','Dans cet échange, 是 shì peut servir de confirmation, 不是 bú shì de refus. 不 porte un ton lexical descendant bù ; avant un autre quatrième ton, il se réalise généralement au deuxième ton. Dans les modèles de parole de cette leçon, bú shì indique cette réalisation. Ne remplace pas par cette règle les marques des autres syllabes.'],
  ['Un rôle et une personne','学生 xuésheng indique le rôle d’étudiant ; 老师 lǎoshī celui d’enseignant. Compare 你是学生吗？ (es-tu étudiant ?) et 你叫什么名字？ (quel est ton nom ?). Répète les deux sans traduire mot à mot à partir du français.']
 ],[['你是学生吗？','Nǐ shì xuésheng ma?','Es-tu étudiant·e ?'],['不是。我是老师。','Bú shì. Wǒ shì lǎoshī.','Non. Je suis enseignant·e.'],['你叫什么名字？','Nǐ jiào shénme míngzi?','Comment t’appelles-tu ?']],
 ['Transforme 我是学生 en question adressée à une autre personne ; donne une réponse négative.','Remplacer 我 par 你 et ajouter 吗 : 你是学生吗？ Répondre par exemple 我不是学生。 Ne pas placer le verbe avant le sujet pour imiter le français.'],
 ['Quelle particule crée ici une question fermée ?',['什么','吗','是'],1,'吗 donne à l’énoncé la valeur de question oui/non ; 什么 demande de préciser un élément.'],
 ['Joue le dialogue A/B puis remplace étudiants par enseignants. Identifie la déclinaison éventuelle du verbe.','你是老师吗？不是，我是学生。 是 ne change pas avec A ou B ; le sujet et le nom de rôle donnent le sens.'],
 'Une question fermée conserve le prédicat et peut prendre 吗 ; une question ouverte place l’interrogatif là où la réponse donnera un élément.'),
 make('a1-nombres','Mandarin · Nombres, quantités et classificateurs','Lire 0 à 99 et commander une quantité en distinguant 二 de 两 dans les exemples enseignés.','Reconnaître les marques de ton et répondre à une question simple.',[
  ['Composer les dizaines','零 líng vaut 0. De 1 à 9 : 一 yī, 二 èr, 三 sān, 四 sì, 五 wǔ, 六 liù, 七 qī, 八 bā, 九 jiǔ. 十 shí vaut dix : 十五 shíwǔ = 10+5 et 五十 wǔshí = 5×10. Vingt et un s’écrit 二十一 èrshíyī. Au téléphone, les usages de lecture peuvent changer : nous comptons ici en valeur. [1, 2]'],
  ['Du nombre au groupe nominal','Dans les demandes d’eau du dossier, on intercale 杯 bēi entre quantité et nom. 两杯水 liǎng bēi shuǐ, deux verres d’eau ; 三杯水 sān bēi shuǐ, trois. 两 est le choix courant ici avant le classificateur ; on conserve 二 dans 二十.'],
  ['Poser la question utile','几 jǐ occupe la place de la petite quantité attendue dans 几杯水？ On ne demande pas le volume précis. Pour compter des objets d’un autre type, la langue peut employer un autre classificateur : 两本书 liǎng běn shū pour deux livres.']
 ],[['你要几杯水？','Nǐ yào jǐ bēi shuǐ?','Combien de verres d’eau veux-tu ?'],['我要两杯水。','Wǒ yào liǎng bēi shuǐ.','Je voudrais deux verres d’eau.'],['两本书','liǎng běn shū','Deux livres.']],
 ['Écris 31, puis « trois verres d’eau » en caractères et pinyin.','三十一 sānshíyī = trois dizaines et un. 三杯水 sān bēi shuǐ = nombre, classificateur puis nom ; 十 n’est pas un classificateur ici.'],
 ['Comment écrit-on 20 ?',['两十','二十','十二'],1,'二十 place deux avant dix, 十二 place deux après dix et signifie 12.'],
 ['Trois personnes veulent chacune deux verres. Fais la demande totale, puis la demande si une personne se retire.','Six verres : 六杯水 liù bēi shuǐ ; quatre verres ensuite : 四杯水 sì bēi shuǐ. Le classificateur ne change pas.'],
 'Lire les dizaines par composition, puis construire une quantité avec le classificateur pertinent.'),
 make('a1-temps','Mandarin · Jours, heures et rendez-vous','Proposer un jour et une heure, puis vérifier un changement.','Nombres ; questions simples.',[
  ['Période avant événement','今天 jīntiān = aujourd’hui ; 明天 míngtiān = demain. Dans 我明天去学校 (Wǒ míngtiān qù xuéxiào), demain se situe avant le verbe. On peut aussi le mettre en tête pour cadrer le propos. Il n’est pas nécessaire de conjuguer 去 pour exprimer le futur dans ce modèle. Sur un calendrier, 五月四日 wǔ yuè sì rì note le 4 mai, mois avant jour ; à l’oral courant on peut dire 五月四号 wǔ yuè sì hào. [1, 2]'],
  ['Lire les heures','三点 sān diǎn est 3 h ; 三点半 sān diǎn bàn, 3 h 30. 下午 xiàwǔ précise l’après-midi : 下午三点半 correspond à 15 h 30 dans ce contexte. 上午 shàngwǔ désigne la matinée ; ne pas conclure 15 h si la période n’est pas donnée.'],
  ['Proposer et confirmer','明天下午三点见，可以吗？ Demain à 15 h, ça va ? 可以 kěyǐ accepte ; 不行 bù xíng signale que ce créneau ne convient pas. On peut répondre en proposant une autre heure sans changer le jour.']
 ],[['明天下午三点见，可以吗？','Míngtiān xiàwǔ sān diǎn jiàn, kěyǐ ma?','On se retrouve demain à 15 h, ça te va ?'],['三点不行。三点半可以。','Sān diǎn bù xíng. Sān diǎn bàn kěyǐ.','15 h, non. 15 h 30, oui.'],['好，明天见。','Hǎo, míngtiān jiàn.','D’accord, à demain.']],
 ['Donne une traduction précise du nouveau créneau et relève ce qui est repris implicitement.','Demain à 15 h 30. 三点半 précise les minutes ; « demain » et « l’après-midi » restent sous-entendus dans la réponse.'],
 ['Que précise 半 après 三点 ?',['Une demi-heure','Une demi-journée','Une date'],0,'Dans cette position, la moitié d’une heure donne 30 minutes.'],
 ['Propose aujourd’hui à 10 h 30, puis réponds en décalant à 11 h.','今天上午十点半见，可以吗？十点半不行。十一点可以。 Toute formulation équivalente et intelligible convient.'],
 'Exprimer la date et la période avant l’heure et énoncer clairement le créneau finalement retenu.'),
 make('a1-famille','Mandarin · Famille, possession et description','Présenter une famille simple et distinguer le rôle de 有, 的 et 很.','Saluer, donner son nom et lire les nombres.',[
  ['Exister ou posséder','我有一个姐姐。Wǒ yǒu yí ge jiějie. J’ai une sœur aînée. Pour une absence, le modèle est 没有 méiyǒu, et non 不有. 姐姐 désigne une sœur plus âgée, 妹妹 mèimei une sœur plus jeune ; le choix fait partie de l’information transmise. [1, 2]'],
  ['Désigner un lien','这是我的照片。Zhè shì wǒ de zhàopiàn. C’est ma photo. 的 de associe mon/ma au nom dans cet exemple. La particule est souvent omise avec les termes de parenté proches, comme 我妈妈 ; ne pas généraliser cette omission à tous les noms.'],
  ['Décrire sans forcer une copule','Dans 她很高 Tā hěn gāo, elle est grande. 很 sert de modificateur devant l’adjectif et n’a pas toujours la force de « très » dans la description neutre. Pas de 是 dans ce modèle descriptif.']
 ],[['你有姐姐吗？','Nǐ yǒu jiějie ma?','As-tu une sœur aînée ?'],['我没有姐姐。我有一个弟弟。','Wǒ méiyǒu jiějie. Wǒ yǒu yí ge dìdi.','Non. J’ai un petit frère.'],['这是我的照片。','Zhè shì wǒ de zhàopiàn.','C’est ma photo.']],
 ['Dis que ce n’est pas ta photo et que tu n’as pas de sœur aînée.','这不是我的照片。 我没有姐姐。 Utiliser 不 avec 是 mais employer 没有 avec 有.'],
 ['Dans 我有一个姐姐, quel terme désigne la sœur aînée ?',['妈妈','妹妹','姐姐'],2,'妹妹 désigne une sœur cadette ; 妈妈 est maman.'],
 ['Crée une famille fictive de trois personnes et présente-la sans divulguer tes propres données.','Exemple : 这是我妈妈，这是我弟弟。 ; puis 一句 我有一个弟弟。 Vérifier les liens corrects et la cohérence du nombre de personnes.'],
 'Choisir 有 ou 没有 pour la possession et 的 pour relier explicitement un possesseur au nom.'),
 make('a1-commerce','Mandarin · Commander, demander le prix et préciser','Demander un prix, reformuler une commande et comprendre un chiffre simple.','Nombres et classificateurs.',[
  ['Introduire poliment une demande','请 qǐng introduit une demande polie ; 请问 qǐngwèn sert à prendre la parole pour demander une information. 多少钱 duōshao qián interroge le prix. Dire 这个多少钱？ permet de poser une question pour un objet indiqué. [1, 2]'],
  ['Préciser ce qui est compté','我要两杯茶。Wǒ yào liǎng bēi chá. Deux verres ou tasses de thé selon le service. 元 yuán est l’unité utilisée dans notre annonce ; dans un échange familier, 块 kuài peut exprimer la même unité de base de prix. Ne déduis pas le prix unitaire quand le vendeur donne explicitement le total.'],
  ['Vérifier autrement que par oui/non','Si le chiffre n’est pas compris, demander 请再说一遍 qǐng zài shuō yí biàn (« répétez une fois ») ou reformuler le nombre pour confirmation. Ici les prix sont fictifs et ne décrivent aucun marché.']
 ],[['请问，这个多少钱？','Qǐngwèn, zhège duōshao qián?','Excusez-moi, combien coûte celui-ci ?'],['一杯八元。','Yì bēi bā yuán.','Huit yuans la tasse.'],['我要两杯茶。','Wǒ yào liǎng bēi chá.','Je voudrais deux tasses de thé.']],
 ['Deux tasses à 8 yuans. Donne le total, puis exprime une demande de répétition.','16 yuans : 十六元 shíliù yuán. Pour la répétition : 请再说一遍。 Le total est calculé à partir du prix unitaire du document.'],
 ['Quel segment interroge le prix ?',['几点','多少钱','在哪儿'],1,'几点 demande l’heure ; 在哪儿 demande où se trouve un lieu.'],
 ['Un échange annonce « 两杯十六元 ». Explique comment confirmer s’il s’agit du total ou d’un prix par tasse.','Reformuler 两杯一共十六元吗？ « 16 en tout pour les deux ? ». 一共 yígòng précise le total ; ne pas inventer une monnaie différente.'],
 'Fixer objet, quantité et unité de prix avant d’interpréter un total.'),
 make('a1-itineraire','Mandarin · Se repérer et suivre un itinéraire','Distinguer une question de localisation d’une demande de trajet, puis transmettre deux étapes.','Saluer, prendre la parole, lire des consignes simples.',[
  ['Localisation et trajet','图书馆在哪儿？Túshūguǎn zài nǎr? Demande où se trouve la bibliothèque. 去图书馆怎么走？Qù túshūguǎn zěnme zǒu? Demande comment y aller. Localiser une destination ne suffit pas à préciser depuis quel point elle est accessible. [1, 2]'],
  ['Ordonner les consignes','先 xiān annonce la première étape, 然后 ránhòu la suivante. 一直走 yìzhí zǒu, avancer tout droit ; 往左拐 wǎng zuǒ guǎi, tourner à gauche. Gauche et droite sont celles de la personne qui avance. On peut dire que l’entrée est 在右边 zài yòubian après avoir fixé cette orientation.'],
  ['Fermer la boucle','Fais répéter le deuxième segment ou reformule-le. Un plan prévoit départ, premier carrefour et destination. Explorer deux parcours depuis des points différents montre pourquoi on ne mémorise pas une orientation comme une propriété permanente du bâtiment.']
 ],[['请问，去图书馆怎么走？','Qǐngwèn, qù túshūguǎn zěnme zǒu?','Comment aller à la bibliothèque ?'],['先一直走，然后往左拐。','Xiān yìzhí zǒu, ránhòu wǎng zuǒ guǎi.','Tout droit d’abord, puis à gauche.'],['图书馆在右边。','Túshūguǎn zài yòubian.','La bibliothèque est sur la droite.']],
 ['Mets en ordre les trois informations : à droite, tourner à gauche, tout droit.','Avancer tout droit ; tourner à gauche ; après le virage, chercher la destination à droite. Le dernier « à droite » décrit la position, ce n’est pas un second ordre de tourner.'],
 ['Que signifie 怎么走 dans ce contexte ?',['Quel prix ?','Comment y aller ?','À quelle heure ?'],1,'Le groupe demande une manière de se déplacer, non le prix ou l’heure.'],
 ['Remplace la bibliothèque par l’école et inverse le premier virage. Fais confirmer le trajet par un partenaire.','去学校怎么走？先一直走，然后往右拐。 Le partenaire peut répéter 先一直走，然后往右拐，对吗？.'],
 'Nommer le départ, séquencer les gestes et distinguer virage demandé et position de la destination.'),
 make('a1-traits','Mandarin · Ordre des traits et lecture graphique','Décrire et reproduire l’ordre simplifié de quelques formes, sans déduire automatiquement la prononciation.','Leçon sur les composants des caractères.',[
  ['Le trait est une opération','Un trait commence quand on pose le crayon et finit quand on le relève. Un angle peut appartenir à un seul trait continu. Les principes généraux, comme gauche avant droite ou fermeture d’un cadre à la fin, aident à mémoriser. Il existe des exceptions et des variantes de norme. [1]'],
  ['Une progression contrôlable','十 : horizontal puis vertical. 口 : vertical gauche, trait continu haut puis côté droit, horizontal de fermeture en bas. 人 : oblique descendante vers la gauche, puis oblique descendante vers la droite. Ces trois caractères utilisent des formes communes aux standards comparés.'],
  ['Lire, copier, rappeler','Associe 十 shí à un emploi comme 十元, 口 kǒu au sens de bouche, 人 rén à 中国人 Zhōngguórén. Après copie, masque le modèle, trace et compare. Si une graphie plus complexe diffère selon les standards, note le standard et consulte la référence plutôt que corriger au hasard. [2]']
 ],[['十','shí · deux traits','Dix.'],['口','kǒu · trois traits','Bouche ; dans certains emplois sert à compter.'],['人','rén · deux traits','Personne.']],
 ['Décris les trois traits de 口 et explique pourquoi il ne s’agit pas de quatre traits.','Vertical gauche ; haut et côté droit sans relever ; bas. Le changement de direction en haut à droite est interne au deuxième trait.'],
 ['Quel trait ferme 口 ?',['Le vertical gauche','Le trait horizontal du bas','Le haut puis la droite'],1,'On ferme le cadre en dernier, par le bas.'],
 ['Écris 十元 et relis en distinguant tracé, son et signification.','Écrire 十 puis 元, lire shí yuán et traduire « dix yuans ». La capacité à dessiner une forme n’est pas seule une preuve de lecture.'],
 'Vérifier un ordre normalisé, copier par gestes continus et relier le caractère à un mot.', ['traits','mit']),
 make('a1-ecrit-fonctionnel','Mandarin · Lire et écrire un message bref','Extraire jour, horaire et lieu d’un message, puis répondre sans modifier une information à tort.','Horaires, directions et lecture de groupes de caractères.',[
  ['Chercher l’action et les repères','Commence par le verbe et les repères explicites. Le message du dossier donne un rendez-vous devant l’entrée de la bibliothèque, pas dans la salle de lecture. 门口 ménkǒu désigne ici l’entrée ; ne pas le réduire à 门 mén « porte ». [1, 2]'],
  ['Relire ce qui change','Le premier message indique demain à 15 h ; la réponse demande 15 h 30. Si elle ne conteste pas le lieu, répète-le au moment de confirmer. Une proposition de changement n’est pas encore un accord : attendre 可以 ou une reformulation cohérente.'],
  ['Rédiger selon le destinataire','Faire court, mais identifier la personne visée et le repère partagé. On peut demander confirmation avec 可以吗. Dans une note personnelle, version pinyin et caractères permettent de vérifier où la lecture a été incertaine ; le message destiné au partenaire garde la graphie choisie. Pour réviser ton texte, surligne les trois repères et demande à un partenaire de les relever. Garde la première et la seconde copie ; explique si la correction porte sur la graphie, le sens ou le contexte.']
 ],[['明天下午三点在图书馆门口见。','Míngtiān xiàwǔ sān diǎn zài túshūguǎn ménkǒu jiàn.','Demain à 15 h devant l’entrée de la bibliothèque.'],['三点半可以吗？','Sān diǎn bàn kěyǐ ma?','15 h 30, est-ce possible ?'],['可以。明天下午三点半见。','Kěyǐ. Míngtiān xiàwǔ sān diǎn bàn jiàn.','Oui. À demain 15 h 30.']],
 ['Recopie les informations opérationnelles finales et sépare accord et demande.','Accord : demain à 15 h 30 ; point de rendez-vous : entrée de la bibliothèque, non remplacé. 三点半可以吗 est encore une question ; 可以 donne la confirmation.'],
 ['Dans 图书馆门口, quel élément précise que le point de rendez-vous est à l’entrée ?',['下午','图书馆','门口'],2,'图书馆 nomme le bâtiment ; 门口 en précise l’entrée.'],
 ['Écris un échange où l’heure reste la même mais le lieu devient l’entrée de l’école.','学校门口可以吗？可以。明天下午三点半在学校门口见。 Vérifier jour, heure et lieu dans la confirmation.'],
 'Comparer message initial, demande de changement et accord ; conserver les repères non modifiés.'),
 make('a1-ecoute-reparation','Mandarin · Écouter en deux passes et demander une répétition','Extraire deux détails d’un dialogue inédit et signaler un doute sans inventer la réponse.','Questions, temps, nombres et premiers itinéraires.',[
  ['Première écoute : situation','Ne cherche pas à transcrire tout. Décide si la conversation fixe un lieu, un prix ou une heure. Note un indice provisoire. Selon le matériel, l’activité intégrée utilise une voix de synthèse ; elle ne représente pas la diversité des locuteurs. [1, 2]'],
  ['Seconde écoute : information discriminante','Oppose 三点 à 三点半 et 左 à 右. Attrape les éléments qui obligent à agir autrement. Si un détail n’est pas entendu, écrire « incertain » est préférable à une inférence à partir du seul contexte.'],
  ['Vérifier après écoute','Ouvre la transcription ensuite, compare pinyin et caractères, et vérifie le détail confondu. En interaction réelle, demande 请再说一遍 puis propose une confirmation. Une voix synthétique ou une autoévaluation ne prouve pas l’intelligibilité auprès d’une personne.']
 ],[['请再说一遍。','Qǐng zài shuō yí biàn.','Répétez, s’il vous plaît.'],['三点半，对吗？','Sān diǎn bàn, duì ma?','3 h 30, c’est bien ça ?'],['对，在学校门口。','Duì, zài xuéxiào ménkǒu.','Oui, devant l’entrée de l’école.']],
 ['Lors d’une écoute, tu comprends le lieu mais hésites entre 15 h et 15 h 30. Que notes-tu et que demandes-tu ?','Note le lieu comme entendu, l’heure comme incertaine, puis demande une répétition ou vérifie 三点半，对吗？ N’attribue pas la certitude du lieu à l’heure.'],
 ['Tu as entendu le jour, mais pas le lieu. Quelle réponse vérifie seulement ce qui manque ?',['Demander de redire le jour déjà compris.','Confirmer le jour et demander de répéter le lieu.','Annoncer le lieu que tu imagines sans le vérifier.'],1,'Garde le détail entendu et note le lieu comme incertain. 请再说一遍 demande de répéter (« Répétez, s’il vous plaît ») ; tu peux ensuite proposer le lieu supposé sous forme de question. Ouvre la transcription après ta tentative.'],
 ['Fais lire ou écouter un horaire à un partenaire et demande une reformulation. Évalue deux détails distincts.','Noter l’heure avec minutes et le point de rendez-vous séparément. Si une voix de synthèse est indisponible, le travail reste une alternative de lecture, pas une preuve d’écoute.'],
 'Séparer situation, détails perçus, hypothèses et validation ; la transcription est un instrument de correction.'),
 make('a1-aspect-le','Mandarin · Raconter une action terminée et une intention','Situer une action accomplie et distinguer repère de temps, aspect et intention.','Horaires, phrases affirmatives et négatives.',[
  ['Un repère n’est pas un temps du verbe','昨天 zuótiān signifie hier, 今天 aujourd’hui et 明天 demain. Dans le modèle du cours, ces repères suffisent à situer l’action. Le verbe chinois ne prend pas ici une terminaison de passé ou futur. Pour une action en cours dans le modèle présent, compare 我在看书 Wǒ zài kàn shū (« je suis en train de lire »), où 在 précède le groupe verbal. Dans 我在学校, 在 introduit le lieu : regarde ce qui le suit. [1]'],
  ['Former un contraste','我昨天买了一本书。Wǒ zuótiān mǎi le yì běn shū. J’ai acheté un livre hier. Après 买, 了 présente ici le procès comme accompli dans ce contexte. Pour nier l’accomplissement : 我昨天没买书。 On retire 了 de cette construction négative. Pas de règle universelle « 了 = passé ».'],
  ['Comparer projet et fait','明天我想去书店。Míngtiān wǒ xiǎng qù shūdiàn. Demain, j’aimerais aller à la librairie. 想 donne l’intention, 明天 la date. Rien ne garantit sa réalisation ; une personne peut ensuite confirmer si elle y est allée ou non. [2]']
 ],[['我昨天买了一本书。','Wǒ zuótiān mǎi le yì běn shū.','J’ai acheté un livre hier.'],['我昨天没买书。','Wǒ zuótiān méi mǎi shū.','Je n’ai pas acheté de livre hier.'],['明天我想去书店。','Míngtiān wǒ xiǎng qù shūdiàn.','Demain, j’aimerais aller à la librairie.']],
 ['Écris l’énoncé négatif correspondant au premier exemple, puis son repère temporel.','我昨天没买书。 Hier est 昨天, et la négation de l’accomplissement est 没 avant 买, sans 了 dans cette phrase.'],
 ['Tu lis 她昨天没看书。 (她 : elle ; 看书 : lire). Que dit 没 dans cette phrase ?',['Elle lisait hier.','Elle n’a pas lu hier.','Elle ne veut pas lire demain.'],1,'昨天 situe la phrase hier ; 没 avant 看书 nie l’accomplissement de la lecture dans ce contexte. La négation est distincte du repère temporel ; ce n’est ni une action en cours (在看书) ni un projet (想).'],
 ['Raconte une course faite hier, puis propose une action différente demain.','Par exemple 昨天我买了一本书。明天我想去学校。 Vérifier l’opposition projet et fait sans calquer des terminaisons françaises.'],
 'Distinguer quand, accomplissement et intention, et employer 没 pour nier l’exemple accompli.'),
 make('a1-civilisation-objets','Civilisation chinoise · Biographie d’un miroir impérial','Comparer deux versions d’une notice, situer la collecte et distinguer la date d’un objet de celle de son classement.','Lire une notice de musée ; repères Qin et Han.',[
  ['Une exposition ne vaut pas un inventaire de fouille','Le Musée national du Palais présente une exposition sur des miroirs de bronze conservés ou collectés à la cour des Qing. La notice rappelle aussi une activité de catalogue à la cour des Song. Un miroir ancien, sa fiche dans un catalogue et son coffret plus tardif sont trois choses distinctes. [1]'],
  ['Comparer chinois et traduction','铜镜 ou 銅鏡 tóngjìng : miroir de bronze ; 收藏 shōucáng : collecte ou collection suivant le contexte ; 清宫 ou 清宮 Qīnggōng : palais/cour des Qing. Les deux notices du même musée ne sont pas deux témoins indépendants. Elles peuvent choisir des ensembles d’exemples différents. [1, 2]'],
  ['Construire une biographie minimale','Date proposée de fabrication, circulation éventuelle, reclassification et conservation moderne. Quand l’itinéraire est incomplet, laisse une case ouverte. Une inscription ou un décor attribué à une époque n’établit pas à lui seul tous les usages sociaux du miroir.']
 ],[['A · Miroir','Chronologie de fabrication','Exigence : méthode ou contexte de datation.'],['B · Coffret','Intervention plus tardive','Peut témoigner d’un rangement ou d’une mise en valeur.'],['C · Notice','Publication de musée','Document secondaire sur des états de collection.']],
 ['Un miroir Han est présenté dans un coffret Qing. Donne une conclusion défendable et une conclusion indéfendable.','Défendable, sous réserve de la provenance du montage : le rangement Qing est postérieur au miroir. Indéfendable : les Han possédaient déjà ce coffret, ou toute la population Han possédait ce miroir.'],
 ['De combien de sources institutionnelles indépendantes dispose-t-on en lisant deux traductions d’une même notice ?',['Une','Deux','Aucune par principe'],0,'Ce sont deux versions d’une publication institutionnelle, pas deux provenances indépendantes.'],
 ['Prépare une mini-fiche bilingue incluant les trois dates ou époques qui peuvent différer et une lacune.','Miroir : datation d’objet ; coffret : date de fabrication, distincte ; catalogue : rédaction ou publication. Lacune possible : chaîne de possession. On n’invente pas de date précise que la notice ne donne pas.'],
 'Séparer objet, intervention matérielle et notice, puis traiter deux langues d’une même institution comme deux versions.', ['chinois','chinoisZh']),
 make('a1-civilisation-continuite','Civilisation chinoise · Continuités et ruptures entre Qin et Han','Comparer une hypothèse de continuité administrative et une hypothèse de changement en distinguant les échelles.','Chronologie des Qin et des Han et lecture de notice.',[
  ['Installer des bornes sans gommer la transition','La dynastie Qin est ici située entre 221 et 206 avant notre ère. La transition est conflictuelle ; 202 avant notre ère marque la consolidation impériale de Liu Bang, tandis que certaines chronologies dynastiques commencent en 206. Préciser l’événement daté plutôt que corriger mécaniquement une autre frise. Les Han occidentaux et orientaux ne forment pas une période continue sans interruption. [1]'],
  ['Deux niveaux de continuité','Le maintien de certaines pratiques administratives n’implique ni identité des élites ni absence de réforme. Pour vérifier une continuité de mesures, il faut une série datée et localisée, et contrôler le type d’instrument. Un changement de nom n’est pas la seule preuve d’un changement de pratique.'],
  ['Travailler avec les absences','Comparer des objets de collection dont les contextes diffèrent crée un biais de sélection. Notre dossier synthétique donne des scénarios qui ne sont pas des découvertes historiques. Indiquer quelles données nouvelles changeraient l’interprétation : séries régionales, datations indépendantes et documents d’administration. [1, 2]']
 ],[['Pièce A · poids étalonné','Scénario : atelier bien contextualisé','Compatible avec une norme locale.'],['Pièce B · poids similaire','Scénario : collection sans provenance','Similarité, mais diffusion géographique non démontrée.'],['Pièce C · archive datée','Scénario : région et institution identifiées','Permet de discuter une pratique administrative dans un contexte borné.']],
 ['Quelles pièces permettent de défendre une pratique dans un lieu et une époque, sans l’étendre à tout l’empire ?','A et C, si contextes, fonctions et dates sont compatibles. B peut orienter une recherche mais n’a pas de provenance. Aucun lot donné ici ne prouve une application générale.'],
 ['Pourquoi 206 et 202 peuvent-ils tous deux apparaître pour le début des Han ?',['Ils datent nécessairement la même bataille','Les sources peuvent borner des événements différents de la transition','Une date est après notre ère'],1,'Une chronologie de dynastie et une consolidation impériale ne datent pas forcément le même événement.'],
 ['Écris deux hypothèses concurrentes et dis quelle donnée les départagerait pour une région.','Continuité des mesures ou réorganisation locale. Comparer des séries datées avant/après, sous méthodes, matériaux, lieux et usages comparables. Une rupture d’archives peut aussi refléter la conservation.'],
 'Dater l’événement précis, vérifier l’échelle de l’interprétation et demander des preuves indépendantes.', ['han','chinois'])
 ];
 for(const item of lessons)item.campusSpaces=item.id.includes('civilisation')?['Musée']:['Amphithéâtre'];
 // Écoutes : propres à la leçon, phrases et transcriptions originales.
 const audio={
  'tons':['妈。马。麻。骂。','mā · mǎ · má · mà','Dans quel ordre entends-tu les quatre tons de citation ? Utilise les numéros 1 à 4.','1, 3, 2, 4. Repère les hauteurs relatives. Une synthèse ne remplace pas des enregistrements authentiques ni un retour sur ta propre prononciation.'],
  'a1-questions':['你是学生吗？不是。我是老师。','Nǐ shì xuésheng ma? Bú shì. Wǒ shì lǎoshī.','Oui ou non : la personne interrogée est-elle étudiante ? Quel est son rôle ?','Non, elle enseigne.'],
  'a1-nombres':['我要两杯茶，一杯水。','Wǒ yào liǎng bēi chá, yì bēi shuǐ.','Quantités de thé et d’eau ?','Deux tasses de thé et un verre d’eau.'],
  'a1-temps':['明天上午十点半，在学校门口见。','Míngtiān shàngwǔ shí diǎn bàn, zài xuéxiào ménkǒu jiàn.','Quel jour, quelle heure et quel point de rendez-vous ?','Demain, 10 h 30, entrée de l’école.'],
  'a1-itineraire':['先一直走，然后往右拐。图书馆在左边。','Xiān yìzhí zǒu, ránhòu wǎng yòu guǎi. Túshūguǎn zài zuǒbian.','Sens du virage puis côté de la bibliothèque ?','Tourner à droite, puis bibliothèque à gauche.'],
  'a1-ecoute-reparation':['明天上午十一点，在图书馆门口见。','Míngtiān shàngwǔ shíyī diǎn, zài túshūguǎn ménkǒu jiàn.','Note le jour, l’heure et le lieu. Que demandes-tu si un détail reste incertain ?','Demain à 11 h, à l’entrée de la bibliothèque. Tu peux demander 请再说一遍 ou reformuler pour vérifier.']
 };
 const semesterExams=[
  {id:'chinois-s1-examen',title:'Chinois · Semestre I · Présenter, comprendre et acheter (90 min)',
   question:'A · Écoute : dans l’atelier « Nombres, quantités et classificateurs », lance le dialogue avant la transcription et identifie les deux quantités. B · Oral : salue, dis ton nom et demande si ton partenaire est étudiant ; il refuse et propose son rôle. C · Lecture : interprète 一杯八元 et 两杯十六元. D · Écrit : demande deux tasses de thé et le prix, puis écris les nombres 20 et 21 en caractères.',
   rubric:['Quantités identifiées à l’écoute · 5 points','Interaction intelligible et adaptée · 5 points','Prix et unités lus sans ambiguïté · 5 points','Écrit avec classificateur et nombres · 5 points'],
   correction:'A : deux tasses de thé, un verre d’eau. Remplacement par lecture si aucune voix n’est disponible, en marquant « écoute non évaluée ». B : 你好！我叫李明。你是学生吗？不是，我是老师。 L’intelligibilité requiert un partenaire ou un retour compétent. C : huit yuans la tasse, seize yuans pour deux. D : 我要两杯茶。多少钱？二十、二十一。 Ne pas tirer de niveau officiel du total.'},
  {id:'chinois-s2-examen',title:'Chinois · Semestre II · Rendez-vous, écoute et notice (90 min)',
   question:'A · Écoute à l’aveugle : l’activité « Écouter en deux passes » donne un rendez-vous. Donne jour, heure et lieu avant d’ouvrir la transcription. B · Dialogue : propose un autre lieu et demande une répétition ; note l’incertitude si l’oral ne peut être vérifié. C · Rédige une confirmation et révise-la après relecture. D · Un miroir attribué aux Han figure dans un catalogue postérieur. Distingue la fabrication, son classement et ce qu’aucune de ces pièces ne permet de déduire.',
   rubric:['Écoute, repères et réparation · 5 points','Dialogue et intelligibilité en interaction · 5 points','Message écrit et révision motivée · 5 points','Notice critique, chronologie et réserve · 5 points'],
   correction:'A : demain, 11 h, entrée de la bibliothèque. B : 学校门口可以吗？请再说一遍。 C : 可以。明天上午十一点在学校门口见。 si le nouveau lieu est accepté ; noter la modification de 图书馆 à 学校. D : dater l’objet et le catalogue séparément ; le classement témoigne de pratiques de collection, pas d’un usage quotidien ancien à lui seul. Si l’écoute ou l’interaction n’a pas été réalisée, marquer ce critère comme non évalué.'}
 ];
 const archivedAnnual={id:'chinois-annee1-examen',title:'Chinois · Dossier linguistique et civilisation (copies antérieures à la V0.64.0)',
  question:'A · Écoute (4 points) : ouvre l’activité audio de « Jours, heures et rendez-vous ». Sans lire la transcription, relève le jour, l’heure et le point précis de rendez-vous, puis note un indice linguistique qui exclut 22 h 30. En l’absence d’une voix mandarine, marque l’écoute non évaluée et fais le défi de lecture signalé. <br><br>B · Interaction (4 points) : joue un changement de rendez-vous avec un partenaire, ou note « oral non vérifié » et prépare la scène seul. Propose demain matin, puis décale l’heure de trente minutes. <br><br>C · Lecture et D · Production écrite (4 + 4 points) : interprète 明天下午三点在图书馆门口见。 ; confirme le lieu mais propose 三点半 dans une réponse complète. <br><br>E · Civilisation (4 points, séparés) : un miroir attribué aux Han a un coffret Qing et une notice moderne en deux langues. Que prouvent ces trois pièces, et que ne prouvent-elles pas ? Relie le dossier à la transition Qin–Han en indiquant quelle série datée il faudrait pour tester la continuité d’une pratique, plutôt que de tirer une continuité d’un seul objet.',
  rubric:['A Écoute : repères et contrôle d’une incertitude · 4 points','B Interaction : échange intelligible et confirmation · 4 points','C Lecture : repères exacts · 4 points','D Écriture : message cohérent et compréhensible · 4 points','E Civilisation : chronologie, provenance et limites · 4 points'],
  correction:'A : demain, 10 h 30, à l’entrée de l’école. 上午 (matin) exclut 22 h 30 ; 半 indique la demi-heure et 门口 le point précis. Demander une répétition en cas de doute. B : 明天上午十点见，可以吗？十点不行，十点半可以。好，明天见。 Évaluer l’intelligibilité avec un partenaire, pas à partir du texte seul. C : demain à 15 h, entrée de la bibliothèque. D : 明天在图书馆门口见。下午三点半可以吗？, ou une formulation équivalente qui maintient demain et le lieu. E : distinguer fabrication du miroir, intervention de rangement et documentation muséale ; deux langues d’une notice ne donnent pas deux confirmations indépendantes, ni un usage quotidien attesté. Pour la transition Qin–Han, demander des pièces de fonction, région et dates comparables de part et d’autre et des archives associées. En l’absence de preuves d’oral ou d’écoute, indiquer les critères non évalués au lieu d’attribuer un total présenté comme complet. Ce dossier ne certifie aucun niveau officiel.'};
 const exam={id:'chinois-annee1-examen-v0640',title:'Chinois · Dossier linguistique et civilisation (3 h indicatives)',
  question:'A · Écoute (4 points) : écoute le nouvel enregistrement ci-dessous. Relève le jour, l’heure et le point précis de rendez-vous, puis explique l’indice qui exclut 4 h 30 du matin. Sans ouvrir le plan indicatif, note aussi ce que tu demanderais de répéter si un détail reste incertain. Si la piste ne fonctionne pas, indique « écoute non évaluée » ; après ta tentative, la transcription peut servir de lecture, pas de note d’écoute.<!-- A1-EXAM-LISTENING --> <br><br>B · Interaction (4 points) : joue un changement de rendez-vous avec un partenaire, ou note « oral non vérifié » et prépare la scène seul. Propose demain matin, puis décale l’heure de trente minutes. <br><br>C · Lecture et D · Production écrite (4 + 4 points) : interprète 明天下午三点在图书馆门口见。 ; confirme le lieu mais propose 三点半 dans une réponse complète. <br><br>E · Civilisation (4 points, séparés) : un miroir attribué aux Han a un coffret Qing et une notice moderne en deux langues. Que prouvent ces trois pièces, et que ne prouvent-elles pas ? Relie le dossier à la transition Qin–Han en indiquant quelle série datée il faudrait pour tester la continuité d’une pratique, plutôt que de tirer une continuité d’un seul objet.',
  rubric:['A Écoute : repères et contrôle d’une incertitude · 4 points','B Interaction : échange intelligible et confirmation · 4 points','C Lecture : repères exacts · 4 points','D Écriture : message cohérent et compréhensible · 4 points','E Civilisation : chronologie, provenance et limites · 4 points'],
  correction:'A : 今天下午四点半，在学校门口见。 Jīntiān xiàwǔ sì diǎn bàn, zài xuéxiào ménkǒu jiàn. Aujourd’hui à 16 h 30, devant l’entrée de l’école. 下午 indique l’après-midi (donc pas 4 h 30 du matin), 半 la demi-heure et 门口 l’entrée. Demander une répétition du détail incertain sans inventer la réponse. B : 明天上午十点见，可以吗？十点不行，十点半可以。好，明天见。 Évaluer l’intelligibilité avec un partenaire, pas à partir du texte seul. C : demain à 15 h, entrée de la bibliothèque. D : 明天在图书馆门口见。下午三点半可以吗？, ou une formulation équivalente qui maintient demain et le lieu. E : distinguer fabrication du miroir, intervention de rangement et documentation muséale ; deux langues d’une notice ne donnent pas deux confirmations indépendantes, ni un usage quotidien attesté. Pour la transition Qin–Han, demander des pièces de fonction, région et dates comparables de part et d’autre et des archives associées. En l’absence de preuves d’oral ou d’écoute, indiquer les critères non évalués au lieu d’attribuer un total présenté comme complet. Ce dossier ne certifie aucun niveau officiel.'};
 const blocks=[
  ['mandarin-bases','Mandarin I · Prononciation et premiers échanges',['tons','saluer','a1-questions','a1-nombres','a1-temps']],
  ['mandarin-situations','Mandarin II · Écriture et échanges quotidiens',['caracteres','a1-traits','a1-famille','a1-itineraire','a1-commerce']],
  ['mandarin-production','Mandarin III · Compréhension et production',['a1-aspect-le','a1-ecoute-reparation','a1-ecrit-fonctionnel']],
  ['civilisation','Civilisation chinoise · Dossiers critiques',['qin','han','a1-civilisation-objets','a1-civilisation-continuite']]
 ];
 return {lessons,blocks,exam,semesterExams:[...semesterExams,archivedAnnual],audio,sources};
})();

function mountA1MandarinListening(root,lesson){
 const exercise=a1ChinoisSupplement.audio[lesson.id]; if(!exercise)return;
 const [phrase,pinyin,task,answer]=exercise;
 const section=document.createElement('section');
 section.className='card a1-mandarin-audio';section.id='a1-mandarin-audio';section.tabIndex=-1;
 const mk=(type,txt)=>{const el=document.createElement(type);el.textContent=txt;return el;};
 section.append(mk('h3','Écouter et vérifier'),mk('p',task));
 const btn=mk('button','Écouter le dialogue');btn.type='button';
 const status=mk('p','Synthèse du navigateur. La qualité et la disponibilité dépendent de la voix locale.');status.setAttribute('role','status');
 const transcript=mk('details',''); transcript.append(mk('summary','Transcription et corrigé (après la tentative)'));
 const han=mk('p',phrase);han.lang='zh-Hans';transcript.append(han,mk('p',pinyin),mk('p',answer));
 btn.onclick=()=>{
  const synth=globalThis.speechSynthesis;
  const local=(synth?.getVoices?.()||[]).filter(v=>v.localService&&/^(zh|cmn)(-|_|$)/i.test(v.lang)&&!/yue|(?:-|_)HK(?:$|-|_)/i.test(v.lang));
  const voice=local.find(v=>/^(zh|cmn)[-_](CN|Hans)(?:$|-|_)/i.test(v.lang))||local[0];
  if(!voice||typeof globalThis.SpeechSynthesisUtterance!=='function'){
   status.textContent='Aucune voix locale mandarine disponible. Fais la même tâche sur la transcription : cela compte comme lecture, pas comme écoute.';
   return;
  }
  try{
   synth.cancel();
   const utterance=new SpeechSynthesisUtterance(phrase);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.85;
   utterance.onerror=()=>{status.textContent='La voix locale n’a pas pu lire le dialogue. Utilise la transcription comme exercice de lecture.';};
   utterance.onend=()=>{status.textContent='Écoute terminée. Note ce que tu as compris avant d’ouvrir la transcription.';};
   synth.speak(utterance);status.textContent='Écoute en cours.';
  }catch{status.textContent='Lecture audio indisponible. Utilise la transcription comme exercice de lecture.';}
 };
 section.append(btn,status,transcript);
 const opening=root.querySelector('#a1-inquiry-opening');
 const form=opening?.querySelector('form');
 if(form){
  const linkTo=(id,label)=>{
   const link=mk('a',label);link.href='#'+id;
   link.onclick=event=>{event.preventDefault();jumpToStudySection(id);};
   return link;
  };
  const entry=mk('p','');
  entry.append(linkTo(section.id,'Aller à l’écoute de l’atelier'));
  if(lesson.id!=='a1-ecoute-reparation')entry.append(' : entraînement distinct du dossier écrit.');
  form.before(entry);
  const back=mk('p','');back.append(linkTo(opening.id,'Revenir à ma première réponse'));section.append(back);
 }
 (root.querySelector('#lesson-labs')??root).append(section);
}
