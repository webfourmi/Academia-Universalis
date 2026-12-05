/* Cycle III : lectures externes, dossiers et exercices rédigés pour Academia. */
const literatureCycleThreeSources = {
  enj:['Poetry Foundation','Enjambment · Glossary of Poetic Terms','s. d.','https://www.poetryfoundation.org/education/glossary/enjambment','Repère le débordement de la syntaxe au-delà du vers.','anglais','03/12/2026'],
  baud:['Charles Baudelaire','Les Fleurs du mal, « Correspondances »','1857','https://fr.wikisource.org/wiki/Les_Fleurs_du_mal_%28%C3%A9d._1857%29/Correspondances','Texte français de l’édition de 1857, transcription liée au fac-similé.','français','03/12/2026'],
  sappho:['Sappho · trad. Renée Vivien','Sapho, « Ode à une Femme aimée », section II','1903','https://fr.wikisource.org/wiki/Sapho_%28Vivien%29/Texte_entier','Édition ancienne : scène d’écoute et dérèglement du corps (fragment 31 dans la numérotation usuelle).','grec / français','03/12/2026'],
  sor:['Sor Juana Inés de la Cruz','Soneto CXLV, « A su retrato »','s. d.','https://es.wikisource.org/wiki/Soneto_CXLV_-_A_su_retrato','Texte espagnol du sonnet sur le portrait et la dégradation.','espagnol','03/12/2026'],
  li:['Li Bai','靜夜思 (Pensée par une nuit calme)','s. d.','https://zh.wikisource.org/wiki/%E9%9D%9C%E5%A4%9C%E6%80%9D','Texte chinois et variantes ; observation de la version courante.','chinois classique','03/12/2026'],
  du:['Du Fu','春望 (Regard de printemps)','s. d.','https://zh.wikisource.org/wiki/%E6%98%A5%E6%9C%9B','Texte chinois : opposition initiale entre ruine du pays et persistance du paysage.','chinois classique','03/12/2026'],
  rumi:['Rūmī · Dar al-Masnavi','Le chant du roseau, Masnavī I, v. 1–34','s. d.','https://www.dar-al-masnavi.org/reedsong.html','Traductions et leurs différences ; choisir le texte de Nicholson et repérer le locuteur aux v. 1–4.','persan / anglais','03/12/2026'],
  hafez:['Hāfez · Ganjoor','Dīvān, ghazal 1','s. d.','https://ganjoor.net/hafez/ghazal/sh1','Texte persan : adresse à l’échanson et reprises de fin de distique.','persan','03/12/2026'],
  darwish:['Mahmoud Darwich · trad. Fady Joudah','In Jerusalem · The Butterfly’s Burden','2007','https://www.poetryfoundation.org/poems/52551/in-jerusalem','Traduction anglaise publiée avec autorisation. Observer les reprises de la marche et la rupture finale du dialogue.','anglais','03/12/2026'],
  basho:['Matsuo Bashō · trad. Andrew Fitzsimons','The Old Pond · extrait du catalogue University of California Press','2024 (catalogue)','https://content.ucpress.edu/catalogs/univ_california_press_f24.pdf#page=7','Original japonais, romanisation et traduction anglaise. Observer la coupure de la particule ya.','japonais / anglais','03/12/2026'],
  hwang:['Hwang Jini · trad. Richard Rutt et David McCann','Nuit du solstice, deux traductions réunies dans Korean Sijo, annexe B','2010 (dossier)','https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/2accda10-1f4d-465a-8fd9-fb3d4f88c4d8/content#page=10','Dossier Amy Stoltenberg, Indiana University : deux lectures du découpage de la nuit.','anglais','03/12/2026'],
  harjo:['Joy Harjo · Academy of American Poets','Remember','s. d.','https://poets.org/poem/remember-0','Poème en anglais à lire sur le site ; reprise de l’impératif et extension de l’adresse.','anglais','03/12/2026'],
  bacon:['Joséphine Bacon · Lyrikline','J’ai grandi avec l’espace · Un thé dans la toundra','2013 (livre) / 2018 (audio)','https://www.lyrikline.org/fr/poemes/jai-grandi-avec-lespace-14255','Texte, lecture audio et lien vers la version en innu-aimun ; crédit aux Éditions Mémoire d’encrier.','français / innu-aimun (version liée)','03/12/2026']
};

const literatureCycleThree = [
 // BEGIN GENERATED LITERATURE PILOT
 {
   "id": "langage-poetique",
   "title": "Comprendre le langage poétique",
   "refs": [
     "enj",
     "baud"
   ],
   "goal": "Distinguer rythme, syntaxe et image, puis tester une interprétation à la lecture à voix haute.",
   "overview": "Pourquoi déplacer un retour à la ligne peut-il faire entendre une autre relation entre les mêmes mots ?",
   "sections": [
     [
       "La ligne et la phrase",
       "Un vers est une unité de mise en forme ; la phrase est une unité syntaxique. En fin de vers, elles peuvent se terminer ensemble ou se dissocier. Enjambement ne veut pas dire qu’il est interdit de respirer : il nomme une relation entre séries de vers et syntaxe. [1]"
     ],
     [
       "Le rythme n’est pas le compte seul",
       "La répétition, la ponctuation, la disposition des accents et la variation des groupes de souffle se combinent. Pour argumenter, note l’endroit où l’attente se forme, puis ce que la suite fait entendre. Le nombre de syllabes ne permet pas, à lui seul, de prédire une émotion."
     ],
     [
       "Mettre une image à l’épreuve",
       "Dans « Correspondances », un paysage prend la forme d’un lieu où les signes semblent s’adresser à l’humain ; plusieurs expériences sensorielles y entrent en rapport. Pour distinguer image et thème général, repère à quel moment le texte passe d’un domaine de perception à un autre. [2]"
     ],
     [
       "Une méthode réutilisable",
       "Lis une fois en suivant la phrase, puis une fois en accentuant les fins de vers. Note un écart audible et confronte-le au texte. Une interprétation se justifie par des indices identifiables, non par la supposition que tout lecteur entend et ressent la même chose."
     ]
   ],
   "docs": "Document A, microtexte original : version 1 « La lampe attend / le retour du matin. » Version 2 « La lampe attend le retour / du matin. » Les mots sont identiques. Document B, Charles Baudelaire, « Correspondances », Les Fleurs du mal, 1857, v. 1 et 2 : « La Nature est un temple où de vivants piliers / Laissent parfois sortir de confuses paroles ; ». La barre oblique indique le changement de vers. Le lien donne les strophes complètes pour prolonger la lecture. [1, 2]",
   "table": [
     "Analyser une coupe",
     [
       "Test",
       "Ce qu’on relève"
     ],
     [
       [
         "Lecture par la syntaxe",
         "Les mots qui vont ensemble"
       ],
       [
         "Lecture par le vers",
         "La forme provisoire du sens avant la ligne suivante"
       ]
     ]
   ],
   "terms": [
     [
       "Enjambement",
       "Poursuite d’une construction syntaxique au-delà de la fin d’un vers."
     ],
     [
       "Rythme",
       "Organisation perceptible des accents, durées, reprises et pauses."
     ],
     [
       "Image",
       "Relation construite par le langage entre des éléments ou domaines de perception."
     ]
   ],
   "task": "Lis les deux versions du microtexte. Indique quel mot porte l’attente à la fin de la première ligne et propose un effet sans le présenter comme obligatoire.",
   "correction": "Dans la première version, « attend » laisse provisoirement le complément ouvert. Dans la seconde, « retour » peut d’abord évoquer une personne ; le complément « du matin » réoriente la lecture. Il n’est pas nécessaire de marquer une longue pause : comparer une liaison fluide avec une légère suspension, puis expliquer ce que l’on entend.",
   "question": "Quel indice permet d’identifier un enjambement ?",
   "opts": [
     "La syntaxe se poursuit après la fin du vers.",
     "Le vers doit faire exactement douze syllabes.",
     "La lecture est toujours à voix basse."
   ],
   "correct": 0,
   "why": "Il faut suivre la relation syntaxique de part et d’autre de la limite. Le mètre ou le volume de la voix ne suffit pas.",
   "transfer": [
     "Deux lecteurs ne marquent pas la même pause. Quel constat peut-on tout de même partager ?",
     [
       "Ils doivent ressentir la même chose.",
       "On peut décrire le lien syntaxique et comparer les rythmes produits.",
       "L’enjambement n’existe plus."
     ],
     1,
     "La structure écrite reste comparable, alors que la durée et les accents de la lecture peuvent varier."
   ],
   "lab": [
     "Après « La lampe attend », que peut faire une petite suspension ?",
     [
       [
         "Maintenir un instant le complément ouvert",
         "C’est un effet plausible de la coupe : la syntaxe sera complétée par la suite."
       ],
       [
         "Changer le nombre de mots écrits",
         "Non. Elle change la manière d’entendre des mots qui n’ont pas changé."
       ]
     ]
   ],
   "seminar": "Compare, sur 250 à 350 mots, les deux dispositions du microtexte (document A) puis deux manières de lire les vers 1 et 2 reproduits dans le document B : accentuer la fin de chaque vers ou suivre la phrase. Situe l’endroit où le groupe sujet attend son verbe. Propose un effet et distingue-le du constat de forme. Tu peux faire le travail en silence, en indiquant sur le texte les pauses et accents que tu envisages.",
   "seminarKey": "Montre d’abord où se termine le vers et où se termine la phrase. Relie ensuite une suspension à un mot précis. Chez Baudelaire, « de vivants piliers » est le sujet et « Laissent » le verbe au vers suivant. Une légère suspension fait attendre ce que font les piliers ; une liaison plus continue maintient l’élan syntaxique et peut faire ressortir « paroles ». Le temple fait attendre une architecture inerte ; l’image des piliers qui parlent associe le lieu au langage. Une autre mise en voix reste recevable si ses choix sont reliés aux mots du texte.",
   "research": "Choisis deux enregistrements légalement accessibles d’un même poème public. Note l’édition lue, puis compare une pause et un accent sur les mêmes mots."
 },
 {
   "id": "sappho-sor-juana",
   "title": "Sappho et Sor Juana : les voix lyriques",
   "refs": [
     "sappho",
     "sor"
   ],
   "goal": "Distinguer la voix du poème, la personne à qui elle parle et les gestes qui orientent le regard.",
   "overview": "Que se passe-t-il quand le poème fait d’abord regarder ou écouter, puis remet en cause cette première impression ?",
   "sections": [
     [
       "La voix n’est pas une biographie",
       "Dans la traduction de Vivien du fragment de Sappho étudié, une voix observe une personne qui écoute une femme ; la parole du poème se tourne ensuite vers ses propres symptômes. Cela ne suffit pas à identifier les personnes historiques ou à nommer une unique émotion. [1]"
     ],
     [
       "Les sensations font événement",
       "La gêne affecte successivement la voix et différentes perceptions du sujet. L’accumulation peut faire entendre la perte de maîtrise. Une autre lecture peut insister sur le contraste entre aisance du tiers et difficulté du sujet, à condition d’en relever la disposition. [1]"
     ],
     [
       "Un portrait qui trompe",
       "Dans le sonnet de Sor Juana, l’adresse invite d’abord à regarder un portrait. Le vocabulaire de l’artifice détourne ensuite la lecture de la ressemblance rassurante : le portrait ne fait pas échapper au temps. Observer l’articulation entre première description et dégradation finale, plutôt que de n’en retenir qu’une leçon morale. [2]"
     ],
     [
       "Comparer deux situations de parole",
       "Chez Sappho, le corps du sujet fait vaciller la scène ; chez Sor Juana, une voix met à l’épreuve un objet offert au regard. Les deux textes travaillent la perception sans la même forme : on lit un fragment transmis et édité d’un côté, un sonnet en espagnol de l’autre. [1, 2]"
     ]
   ],
   "docs": "Dans le fragment, une première scène d’écoute cède la place à des signes corporels chez la personne qui parle. Dans le sonnet, le portrait donné à voir est successivement décrit comme artifice, puis replacé sous l’horizon de la disparition. Reformulations en français, à vérifier dans les éditions indiquées. [1, 2]",
   "table": [
     "Décrire un changement",
     [
       "Texte",
       "Premier objet",
       "Déplacement"
     ],
     [
       [
         "Fragment de Sappho",
         "La personne qui écoute",
         "Le corps du sujet parlant"
       ],
       [
         "Sonnet de Sor Juana",
         "Le portrait",
         "Le regard critique sur son illusion"
       ]
     ]
   ],
   "terms": [
     [
       "Énonciation",
       "Organisation de la parole : source, destinataire et situation."
     ],
     [
       "Apostrophe",
       "Adresse directe à un être, un objet ou un destinataire."
     ],
     [
       "Fragment",
       "Texte conservé incomplètement, distinct d’une forme volontairement brève."
     ]
   ],
   "task": "Note le premier objet perçu puis le déplacement dans chaque poème. Formule un effet précis sans attribuer automatiquement ces sentiments à l’autrice.",
   "correction": "Les détails corporels déplacent la scène vers l’expérience de la voix qui énonce ; le portrait fait passer de l’apparence au travail de l’illusion. On peut comparer des mécanismes de déstabilisation, non conclure que les autrices ont éprouvé la même chose. Revenir aux passages « Les sensations font événement » et « Un portrait qui trompe ».",
   "question": "Quel énoncé reste vérifiable dans le fragment ?",
   "opts": [
     "La scène établit l’identité civile de tous les personnages.",
     "La succession des sensations modifie le centre de la scène.",
     "Le fragment était nécessairement un sonnet."
   ],
   "correct": 1,
   "why": "On observe cet ordre dans le texte transmis. Il ne révèle pas à lui seul une identité historique et ne permet pas de lui attribuer la forme du sonnet.",
   "transfer": [
     "Que fait la voix du sonnet face au portrait ?",
     [
       "Elle enregistre seulement ses dimensions.",
       "Elle prouve l’identité du peintre.",
       "Elle remet en cause la confiance spontanée dans l’apparence."
     ],
     2,
     "Le lexique de l’artifice et le mouvement final réorientent l’objet du regard. Il faut relier la lecture à ces repères, pas inventer une donnée d’atelier."
   ],
   "lab": [
     "Remplacer la succession des sensations par « je suis émue » conserve-t-il tout ?",
     [
       [
         "Non, les détails faisaient entendre une progression",
         "Exact : on peut nommer une émotion possible ensuite, sans effacer l’ordre des signes corporels."
       ],
       [
         "Oui, la forme n’ajoute rien",
         "Comparer rythme et degrés de précision : une étiquette générale supprime les étapes."
       ]
     ]
   ],
   "seminar": "Compare la manière dont chaque poème déplace le regard en 250 à 350 mots. Propose un rapprochement, une différence formelle et une limite liée à l’édition.",
   "seminarKey": "Une analyse peut partir du passage du tiers au corps de la voix chez Sappho et de l’image à son illusion chez Sor Juana. Elle précise la différence entre fragment et sonnet et ne transforme pas les effets en témoignages directs sur la vie des autrices. Une lecture centrée sur la distribution de la parole est également recevable.",
   "research": "Compare deux traductions autorisées du même fragment de Sappho. Choisis un verbe de perception ou deux fins de vers et indique ce que la différence change."
 },
 {
   "id": "li-bai-du-fu",
   "title": "Li Bai et Du Fu : la poésie chinoise des Tang",
   "refs": [
     "li",
     "du"
   ],
   "goal": "Analyser le mouvement d’une image et distinguer observation du texte et décision du traducteur.",
   "overview": "Que change le passage d’un paysage aperçu à un lieu aimé ou menacé ?",
   "sections": [
     [
       "Quatre vers et un double mouvement",
       "Dans la version courante de la pensée nocturne de Li Bai, une clarté est prise pour du givre ; le regard se lève vers la lune, puis s’abaisse, et la pensée revient au pays natal. Les gestes ordonnent la transition plutôt que de servir de simple décor. La page source signale des variantes : annoncer celle qu’on lit. [1]"
     ],
     [
       "Une ville et un monde qui ne changent pas ensemble",
       "Au début du poème de Du Fu, l’atteinte au pays est opposée à la persistance des reliefs et à une végétation vigoureuse dans la ville au printemps. Ce printemps ne signifie pas automatiquement soulagement. La proximité des images rend le contraste plus vif. [2]"
     ],
     [
       "Des formes que la traduction redistribue",
       "On peut compter les caractères dans les témoins proposés : quatre lignes de cinq caractères pour Li Bai dans la version retenue ; huit lignes de cinq pour Du Fu. Un retour à la ligne ou un pronom ajouté en français peut modifier des ambiguïtés sans invalider la traduction. [1, 2]"
     ],
     [
       "Éviter le raccourci biographique",
       "Chez Li Bai, l’orientation du regard constitue un indice de lecture. Chez Du Fu, l’opposition entre le paysage durable et le désordre politique en constitue un autre. Ce sont deux échelles possibles de l’attachement, pas un partage automatique entre le poète privé et le poète public. [1, 2]"
     ]
   ],
   "docs": "Li Bai : clarté, givre supposé, lune, souvenir du pays natal. Du Fu : pays atteint, reliefs qui demeurent, végétation printanière ; le poème poursuit avec les séparations liées à la guerre. Deux reformulations, non deux traductions versifiées. [1, 2]",
   "table": [
     "Décrire la charnière",
     [
       "Texte",
       "Indice",
       "Effet à vérifier"
     ],
     [
       [
         "Li Bai",
         "Regard levé puis baissé",
         "Passage de la perception au souvenir"
       ],
       [
         "Du Fu",
         "Ruine et printemps rapprochés",
         "Tension entre monde vivant et crise humaine"
       ]
     ]
   ],
   "terms": [
     [
       "Parallélisme",
       "Organisation rapprochant deux constructions comparables."
     ],
     [
       "Variante",
       "Différence de leçon entre deux témoins d’un texte."
     ],
     [
       "Explicitation",
       "Ajout de précision en traduction, quand l’original laisse un lien moins déterminé."
     ]
   ],
   "task": "Flèche le passage de la perception à l’attachement dans chaque document. Indique un lien qu’une traduction pourrait trop expliciter.",
   "correction": "La suite verticale puis intérieure de Li Bai mène à la pensée du pays natal. Du Fu part d’un contraste entre une ruine humaine et la continuité d’éléments naturels. Traduire la première scène par « parce qu’il est seul » ajoute une cause qui n’est pas énoncée ; rendre le printemps automatiquement joyeux gomme la tension de la seconde.",
   "question": "Quel repère soutient le passage de la perception à la mémoire chez Li Bai ?",
   "opts": [
     "Une preuve sur la date de composition.",
     "L’alternance du regard levé et baissé, suivie de la pensée du pays natal.",
     "L’absence complète de lumière."
   ],
   "correct": 1,
   "why": "L’ordre des gestes et des images marque un déplacement. Il ne permet pas à lui seul de dater le texte ni de fixer tous les détails de sa situation.",
   "transfer": [
     "Quel choix est à signaler si une traduction écrit « il pleure parce que les fleurs l’attristent » ?",
     [
       "Une possible explicitation causale.",
       "Une mesure exacte des caractères.",
       "Une date historique."
     ],
     0,
     "Une traduction peut expliciter sujet et cause. Il faut distinguer ces choix de la succession ou de la proximité effectivement observées dans le texte."
   ],
   "lab": [
     "Si l’on remplace la végétation de Du Fu par un espace entièrement mort, que perd-on ?",
     [
       [
         "Le contraste initial entre ruine humaine et persistance du paysage",
         "Oui, la substitution rendrait les deux plans uniformément sombres."
       ],
       [
         "La seule allusion au pays natal de Li Bai",
         "Non : la modification concerne la construction du poème de Du Fu."
       ]
     ]
   ],
   "seminar": "En 250 à 350 mots, compare la façon dont les deux paysages rendent un attachement perceptible. Justifie deux indices et signale une décision de traduction.",
   "seminarKey": "Les gestes et le souvenir chez Li Bai peuvent être opposés à la coexistence du printemps et d’une crise humaine chez Du Fu. On peut aussi comparer les échelles du visible. Une décision de traduction doit être nommée et examinée, pas dénoncée sans exemple.",
   "research": "Compare deux versions ou traductions d’un des poèmes. Note édition et langue, et teste ce que change un lien causal ou un pronom ajouté."
 },
 {
   "id": "rumi-hafez-darwich",
   "title": "Rūmī, Hāfez et Mahmoud Darwich : trois adresses",
   "refs": [
     "rumi",
     "hafez",
     "darwish"
   ],
   "goal": "Distinguer trois formes d’adresse et comparer leurs effets sans confondre langue, époque et genre.",
   "overview": "Comment reconnaître ce que fait une adresse poétique sans plaquer la même interprétation sur trois poèmes ?",
   "sections": [
     [
       "Séparer d’abord les situations",
       "Rūmī et Hāfez écrivent ici en persan et à des époques différentes ; Darwich écrit en arabe, dans un autre contexte historique. Comparer un geste de parole ne signifie pas que les textes appartiennent à une même tradition ou poursuivent un même but. [1, 2, 3]"
     ],
     [
       "Le roseau fait entendre une séparation",
       "Au début du Masnavī, l’invitation à écouter précède l’évocation de l’arrachement du roseau à son lieu d’origine. Les traductions peuvent ouvrir sur des liens différents entre plainte et récit. Identifier le locuteur et l’ordre des gestes avant de décider s’il faut entendre une parabole de l’exil ou de la séparation spirituelle. [1]"
     ],
     [
       "Le ghazal adresse et relance",
       "Le premier ghazal de Hāfez adresse son ouverture à l’échanson. Le passage du vin et du service à la difficulté de l’amour change le ton de l’adresse. Observer une reprise sonore ou une fin de distique. Fixer un sens unique aux images du vin à partir de cette seule ouverture fermerait trop vite la lecture. [2]"
     ],
     [
       "La reprise dans un autre présent",
       "Dans le poème de Darwich sur Jérusalem, la reprise de la marche fait traverser plusieurs époques à la voix. Des voix religieuses et des récits divergents traversent sa pensée. À la fin, une soldate l’interpelle : le dialogue fait brusquement passer de la traversée intérieure à une scène de confrontation. On décrit ces effets dans la traduction de Fady Joudah, sans les attribuer automatiquement aux mêmes mots en arabe. [3]"
     ]
   ],
   "docs": "Rūmī : le roseau séparé de son milieu fait entendre son histoire. Hāfez : l’invocation à l’échanson ouvre un ghazal qui introduit les difficultés de l’amour. Darwich : la marche revient tandis que le sujet traverse des époques ; une interpellation finale change la situation de parole. Paraphrases françaises. [1, 2, 3]",
   "table": [
     "Trois usages de la parole",
     [
       "Séquence",
       "Geste",
       "Point de vigilance"
     ],
     [
       [
         "Rūmī",
         "Inviter à écouter",
         "Ne pas réduire l’image à une seule clé"
       ],
       [
         "Hāfez",
         "S’adresser à l’échanson",
         "Ne pas uniformiser les distiques"
       ],
       [
         "Darwich",
         "Reprendre la marche puis basculer au dialogue",
         "Ne pas effacer l’histoire ni la forme"
       ]
     ]
   ],
   "terms": [
     [
       "Ghazal",
       "Genre lyrique composé de distiques, aux conventions variables selon la langue et l’époque."
     ],
     [
       "Distique",
       "Unité de deux vers dans une présentation en traduction ; pour le beyt persan, deux hémistiches composent l’unité."
     ],
     [
       "Reprise",
       "Retour reconnaissable d’un mot, d’un geste ou d’un segment dans l’organisation du poème."
     ]
   ],
   "task": "Relève un geste de parole par document : inviter à écouter, apostropher ou répéter. Pour deux d’entre eux, montre comment ce geste change le rapport au destinataire.",
   "correction": "Dans l’ouverture du Masnavī, écouter place le destinataire face à la plainte du roseau. Chez Hāfez, l’échanson est directement appelé, puis l’amour donne une autre portée au service. Chez Darwich, la marche organise différents temps, puis l’interpellation réoriente le poème. On compare un fonctionnement, pas trois intentions biographiques.",
   "question": "Quelle comparaison évite de confondre les textes ?",
   "opts": [
     "Traiter les trois auteurs comme contemporains.",
     "Attribuer les trois poèmes à la même langue.",
     "Comparer les gestes d’adresse en précisant leur situation et leur effet."
   ],
   "correct": 2,
   "why": "L’adresse donne un axe commun sans effacer les langues, les formes ou les époques. Il reste à établir l’effet dans chaque passage.",
   "transfer": [
     "Le vin apparaît dans un ghazal. Quelle démarche faut-il privilégier ?",
     [
       "Lire les distiques voisins avant de choisir une approche symbolique, matérielle ou plurielle.",
       "Décréter un sens spirituel obligatoire.",
       "Ignorer l’organisation des distiques."
     ],
     0,
     "Une image ne s’interprète pas hors de ses mises en relation. La lecture spirituelle est possible, mais doit être argumentée."
   ],
   "lab": [
     "Si on retire une répétition structurante dans le dossier sur Darwich, que peut-on examiner ?",
     [
       [
         "Les liens perdus entre des scènes dispersées",
         "Oui, la reprise peut produire de la continuité sans effacer les différences entre les images."
       ],
       [
         "La preuve que le texte était écrit en persan",
         "Non, retirer un procédé ne renseigne pas sur la langue du texte."
       ]
     ]
   ],
   "seminar": "Compare deux gestes d’adresse de ton choix sur 250 à 350 mots. Justifie-les avec le dossier et explique l’utilité d’identifier la langue et l’édition.",
   "seminarKey": "L’entrée par l’écoute et la reprise de la marche permettent de comparer deux manières de guider le destinataire dans une expérience. L’apostrophe peut constituer un autre axe, à condition de nommer le destinataire ou le déplacement d’adresse. Inclure une limite liée à la traduction ou au contexte sans ramener l’analyse à la biographie.",
   "research": "Choisis deux traductions autorisées du même début du Masnavī. Localise un déplacement entre plainte et récit et indique quelle observation reste commune."
 },
 {
   "id": "basho-hwang-jini",
   "title": "Bashō et Hwang Jini : haïku et sijo",
   "refs": [
     "basho",
     "hwang"
   ],
   "goal": "Comparer le rôle d’une coupe et celui d’un retournement, sans transposer mécaniquement les mètres.",
   "overview": "Comment un poème bref peut-il modifier notre perception du temps en quelques groupes de mots ?",
   "sections": [
     [
       "Situer les formes avant de compter",
       "Dans l’étude de Bashō, on dit souvent haïku par commodité ; son texte appartient historiquement à la pratique du hokku. Le rythme japonais se décrit en unités sonores qui ne correspondent pas automatiquement aux syllabes françaises. Le sijo relève d’une autre tradition : le découpage en trois lignes dans une présentation moderne ne suffit pas à définir son mètre. [1, 2]"
     ],
     [
       "Une coupe et un événement bref",
       "Dans le poème de l’étang, une ouverture installe un lieu ancien ; la particule ya marque une coupure, puis un saut et le bruit de l’eau arrivent. On peut en entendre le contraste sans ajouter un silence absolu ou une émotion que le texte n’énonce pas. [1]"
     ],
     [
       "L’hiver déplacé par un geste imaginaire",
       "Dans le sijo de Hwang Jini, le long temps d’une nuit d’hiver est traité comme une matière que l’on peut découper, plier puis déployer quand l’être aimé viendra. Le changement de direction compte plus qu’une simple plainte de longueur : il transforme une durée subie en réserve à employer. [2]"
     ],
     [
       "Comparer sans réduire",
       "L’instant acoustique de Bashō et la durée manipulée de Hwang Jini ne remplissent pas la même fonction. En traduction, le nombre de lignes ou de syllabes ne décide pas si la coupe japonaise ou le retournement du sijo demeure perceptible. Tester sur une lecture à voix haute. [1, 2]"
     ]
   ],
   "docs": "Bashō : un étang d’abord, puis un mouvement et un bruit. Hwang Jini : la nuit d’hiver devient une matière gardée puis dépliée au moment souhaité. Les descriptions ne sont pas des vers des autrices ou auteurs. [1, 2]",
   "table": [
     "La brièveté et ses pivots",
     [
       "Texte",
       "Pivot formel",
       "Effet possible"
     ],
     [
       [
         "Bashō",
         "Coupure après l’installation du lieu",
         "Rendre le bruit soudain"
       ],
       [
         "Hwang Jini",
         "Retour du temps gardé",
         "Changer la valeur de l’attente"
       ]
     ]
   ],
   "terms": [
     [
       "Hokku",
       "Verset d’ouverture dans la tradition liée au haikai ; le terme haïku s’est imposé plus tard."
     ],
     [
       "Sijo",
       "Forme versifiée coréenne liée au chant, organisée traditionnellement en trois grandes unités."
     ],
     [
       "Mora",
       "Unité rythmique japonaise ; elle ne se superpose pas toujours à la syllabe française."
     ]
   ],
   "task": "Pratique deux lectures du dossier : marque le basculement de Bashō par une pause et celui de Hwang Jini par un accent. Explique à quoi chaque choix fait attention.",
   "correction": "La coupe chez Bashō oppose ou rapproche l’installation du lieu et l’irruption du bruit. Chez Hwang Jini, un accent sur le déploiement fait entendre le changement d’usage de la nuit. On peut préférer une lecture plus liée, à condition de montrer quel contraste reste perceptible. Un compte français en cinq-sept-cinq ne suffit pas.",
   "question": "Quel est l’effet à examiner dans le sijo du dossier ?",
   "opts": [
     "Le seul nombre de lignes en français.",
     "Le retournement qui donne un autre usage à la durée.",
     "L’obligation d’imiter le cri d’une grenouille."
   ],
   "correct": 1,
   "why": "Le poème convertit la longueur de la nuit en matière gardée puis retrouvée. Le découpage typographique informe, mais n’explique pas le retournement.",
   "transfer": [
     "Une version française n’a pas le même compte sonore que le japonais. Que conclure ?",
     [
       "La traduction est automatiquement fautive.",
       "Le poème perd nécessairement tout contraste.",
       "Il faut vérifier comment elle fait entendre la coupe et l’événement."
     ],
     2,
     "Les langues n’offrent pas les mêmes unités ni les mêmes particules. Ponctuation, retour à la ligne ou ordre des mots peuvent jouer un rôle analogue."
   ],
   "lab": [
     "Si les deux moments de Bashō sont lus avec le même débit, quel essai faire ?",
     [
       [
         "Comparer avec une légère suspension avant le mouvement",
         "Oui, compare la netteté de l’apparition du bruit avec et sans cette suspension."
       ],
       [
         "Ajouter une obligation de compter des syllabes françaises",
         "Cela ne mesure pas, à lui seul, l’écart d’effet à l’oreille."
       ]
     ]
   ],
   "seminar": "Fais deux lectures à voix haute, puis explique en 250 à 350 mots une différence entre le temps de l’instant et celui de l’attente. Distingue coupe, choix de mise en voix et mètre.",
   "seminarKey": "Une courte rupture peut isoler le lieu du bruit dans le dossier Bashō. Dans le sijo, l’opération imaginaire change le rapport du sujet à une durée qui paraissait excessive. Une analyse sur les reprises plutôt que sur la pause est recevable si elle décrit un pivot dans chacun des supports.",
   "research": "Localise la particule ya et compare deux choix de ponctuation ou de disposition dans des traductions publiées. Explique le résultat sans compter les syllabes françaises à la place du texte japonais."
 },
 {
   "id": "baudelaire-harjo-bacon",
   "title": "Baudelaire, Joy Harjo et Joséphine Bacon : mémoire et voix",
   "refs": [
     "baud",
     "harjo",
     "bacon"
   ],
   "goal": "Comparer comment une voix construit un rapport au monde sensible, à la mémoire et à la transmission.",
   "overview": "Un paysage fait-il le même travail dans un sonnet, dans un poème d’adresse et dans une parole de transmission ?",
   "sections": [
     [
       "Un espace de correspondances",
       "Dans le sonnet de Baudelaire, le rapprochement des perceptions construit une manière d’écouter et de lire le monde. On peut décrire le passage d’un espace traversé par l’humain aux rapprochements sensoriels. Il n’est pas nécessaire de transformer le poème en doctrine stable sur la nature. [1]"
     ],
     [
       "Une adresse qui élargit la mémoire",
       "Dans « Remember » de Joy Harjo, la reprise d’un impératif relie plusieurs échelles : des phénomènes du ciel à la naissance, à la famille, à la terre et aux vivants. Le retour de l’injonction ne sert pas uniquement à se souvenir du passé ; il organise une manière de prendre place parmi les autres. [2]"
     ],
     [
       "Transmission et contexte innu",
       "Dans la version française du poème de Joséphine Bacon, la voix évoque le fait de grandir avec l’espace, puis met côte à côte une deuxième et une première personne. La fin fait de l’écoute une relation à la Terre qui se noue chez le destinataire. Lyrikline propose une version en innu-aimun distincte : ne pas confondre proximité des versions et identité de leurs choix sonores. [3]"
     ],
     [
       "Distinguer les types de preuve",
       "Le sonnet et le poème anglais peuvent être suivis dans leur étendue sur les sites sources. Pour Bacon, on peut comparer sur le site le texte et la lecture proposés, puis vérifier la version et la langue entendue. Distinguer une proximité visible des pronoms d’un accent ou d’une pause qui dépend d’une lecture précise. [1, 2, 3]"
     ]
   ],
   "docs": "Baudelaire : le sonnet rapproche des expériences sensorielles. Harjo : l’adresse répétée fait passer l’attention du ciel et des astres à la famille et aux vivants. Bacon : la parole passe d’une évocation de l’espace à un face-à-face de deux personnes, puis à une écoute située. Reformulations, pas citations. [1, 2, 3]",
   "table": [
     "Le monde sensible et le support",
     [
       "Support",
       "Indice",
       "Ce que l’on peut avancer"
     ],
     [
       [
         "Sonnet de Baudelaire",
         "Rapprochements sensoriels",
         "Analyser leur place dans le sonnet"
       ],
       [
         "Poème de Harjo",
         "Départs de phrases répétés",
         "Analyser la progression de l’adresse"
       ],
       [
         "Poème de Bacon",
         "Proximité de tu et je",
         "Analyser leur place et identifier la version entendue"
       ]
     ]
   ],
   "terms": [
     [
       "Anaphore",
       "Reprise d’un même élément au début d’unités successives."
     ],
     [
       "Synesthésie",
       "Rapprochement de domaines sensoriels dans un même énoncé."
     ],
     [
       "Médiation éditoriale",
       "Présentation du texte par une édition, une traduction, une notice ou un enregistrement."
     ]
   ],
   "task": "Compare un détail de forme chez Baudelaire et chez Harjo. Chez Bacon, relève la proximité des deux pronoms puis compare l’effet d’une pause entre eux et d’une lecture liée.",
   "correction": "Chez Baudelaire, rapprocher une perception sonore et une perception olfactive est une piste de lecture ; chez Harjo, les reprises lient des destinataires ou objets successifs de l’attention. Chez Bacon, deux lignes rapprochent les personnes ; on peut éprouver ce voisinage à l’écoute de la lecture française. Cette observation ne permet pas de déduire le débit d’une autre version.",
   "question": "Quelle affirmation peut-on appuyer par le poème de Bacon retenu ?",
   "opts": [
     "Tous les poèmes suivent exactement le même mètre.",
     "Le rapprochement de deux pronoms prépare une écoute située.",
     "Chaque répétition du recueil apparaît au même endroit."
   ],
   "correct": 1,
   "why": "Le voisinage des pronoms est observable dans cette version française et peut être associé au geste d’écoute final. Ce passage ne fixe pas le mètre de l’ensemble du recueil.",
   "transfer": [
     "Une lecture de Harjo repère un même verbe d’adresse avant plusieurs images. Quel effet est plausible ?",
     [
       "Elle impose un sentiment identique à tout public.",
       "Elle prouve que le texte a été traduit du français.",
       "Elle relie des échelles différentes d’attention sans les confondre."
     ],
     2,
     "La reprise permet de traverser les images en gardant un geste commun. Vérifier la succession précise au lieu de supposer un effet universel."
   ],
   "lab": [
     "Que perdrait-on en remplaçant les reprises de Harjo par une liste neutre ?",
     [
       [
         "Une partie du rapport d’adresse au lecteur",
         "Oui : l’effet ne tient pas qu’à ce qu’on nomme, mais aussi au geste répété qui relie ces éléments."
       ],
       [
         "La possibilité de relever les objets de la liste",
         "Les objets pourraient rester identiques ; c’est leur relation à une parole qui change."
       ]
     ]
   ],
   "seminar": "Compare deux des trois poèmes sur 250 à 350 mots. Explique ce qui rapproche et distingue leur rapport à l’écoute, à l’espace ou à l’adresse, puis identifie les versions consultées.",
   "seminarKey": "Deux approches possibles : comparer l’organisation de la perception ou la place donnée au destinataire. Citer les repères sans reproduire une traduction protégée. Ne pas assimiler la proximité de deux pronoms et la répétition d’un impératif : expliquer les deux gestes avant de les rapprocher.",
   "research": "Écoute sur Lyrikline la lecture française et la version en innu-aimun. Compare une impression de pause en distinguant l’observation auditive d’une affirmation sur la traduction."
 },
 // END GENERATED LITERATURE PILOT
];

installLiteratureCycle(literatureCycleThree,literatureCycleThreeSources,3,
  'Aucun achat nécessaire. Facultatif : revoir l’énonciation et le commentaire dans le cycle I. Le dossier et les exercices restent utilisables hors connexion.');
