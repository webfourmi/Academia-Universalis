const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>{
   const courses=glossaryCourses().filter(c=>['philosophie','litterature'].includes(c.key));
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length)).length])),
    rows:Object.entries(a1HumanitiesWorkedReadings).flatMap(([key,byId])=>
     Object.entries(byId).map(([id,[anchor,title,reference,url,passage,analysis]])=>[key,id,anchor,title,url,analysis]))};
  });
  assert.deepEqual(scope.counts,{philosophie:37,litterature:39});
  assert.equal(scope.rows.length,8);
  for(const [key,id,anchor,title,url,analysis] of scope.rows){
   const expected=await p.evaluate(([key,id,anchor])=>{
    const {lesson}=locateLesson(key,id);
    return {index:lesson.sections.findIndex(([title])=>title===anchor),count:lesson.sections.length};
   },[key,id,anchor]);
   assert.ok(expected.index>=0,[key,id,anchor].join(':'));
   await p.evaluate(([key,id])=>spaceLesson(key,id),[key,id]);
   const card=p.locator('.a1-textual-example').and(p.getByLabel(title,{exact:true}));
   await card.waitFor();
   assert.ok((await card.textContent()).includes(analysis));
   assert.equal(await card.getByRole('link').getAttribute('href'),url);
   assert.equal(await p.locator('.lesson-plan a[href^="#lesson-section-"]').count(),expected.count);
   assert.equal(await card.evaluate(node=>{
    let prev=node.previousElementSibling;
    while(prev&&!prev.matches('[id^="lesson-section-"]'))prev=prev.previousElementSibling;
    return prev?.id;
   }),'lesson-section-'+expected.index);
  }
  const philosophyOpenings=[
   ['introduction-philosophie',/huit habitants sur dix.*de même coût.*Aucun effet futur/,/si la priorité est/i],
   ['socrate',/tort prévisible.*rendre l’outil immédiatement.*risque prévisible/,/quel critère existerait indépendamment/],
   ['confucius',/ne pas interrompre.*difficulté urgente.*raisons données/,/au début, répéter peut être utile/],
   ['conditions',/ampoule en état.*pile retirée.*contact ouvert/,/réfute la suffisance, pas la nécessité/],
   ['aristote-raisonnement',/tout triangle est un cercle.*tous les carrés sont des quadrilatères/,/une clarinette qui n’est pas une flûte réfute la conclusion/],
   ['doute-argumentation',/18 h.*19 h.*lu cette même page/,/trois publications, mais une seule chaîne d’information/]
  ];
  const knowledgeOpenings=[
   ['platon-connaissance',/calendrier officiel du jour.*ancienne affiche.*horaire ait changé/,/horloge bloquée sur 9 h.*À 9 h 10/],
   ['nyaya-pramana',/deux traits distinctifs.*même catalogue.*reconnu/,/si tu conclus.*restauration parce que tu vois un ruban/i],
   ['zhuangzi-perspective',/Qi wu lun.*Zhuang Zhou.*papillon.*transformation/,/un détail que sa rivale explique mieux/],
   ['descartes',/écran, la table et tes souvenirs.*en train de douter/,/Cette tentative est encore un acte de pensée/i],
   ['hume-induction',/tous les jours de cette semaine.*alimentation peut être coupée/,/absence d’avis est une raison pratique, pas une preuve logique/],
   ['connaissance-scientifique-limites',/dix premières personnes.*5 min.*file vide.*2 min et B 8 min/,/2,3 min reste compatible avec A, pas avec B.*5 min ne cadre avec aucun/]
  ];
  const oldKnowledge=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),knowledgeOpenings.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(oldKnowledge)).digest('hex'),
    'a2dc56fd20c9d9a0093b9612a4d03e5114f34c652d4aa1e8d68ffb456186cf20');
  assert.deepEqual([2.3,5].map(x=>[2,8].filter(prediction=>Math.abs(x-prediction)<=.5)),[[2],[]]);
  const livingOpenings=[
   ['aristote',/deux délégués.*applaudissements.*preuves étaient inversées/,/action réussie, pas encore une disposition/],
   ['epicure-plaisir',/longue marche.*eau disponible.*à crédit.*une dette/,/ne pas confondre plaisir et obligation de satisfaire chaque envie/],
   ['epictete-maitrise',/dossier demandé à temps.*budget a disparu.*faute d’une pièce/,/« cette personne me méprise » va plus loin/],
   ['laozi-non-agir',/boîte à livres.*chaque déplacement.*rayonnage clairement organisé/,/si quelques personnes gardent la clé/],
   ['bouddhisme-attachement',/perd un carnet.*aucun souvenir ne devrait jamais changer/,/ne rend pas la perte imaginaire/],
   ['sens-existence',/Trois cas fictifs.*des listes.*service apprécié.*travail culturel/,/une faible audience ne mesure ni la valeur de la préservation ni l’engagement/]
  ];
  const oldLiving=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),livingOpenings.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(oldLiving)).digest('hex'),
    '37cc208478b54c2d1bbe87de2c9880bb4e1056e174f02b1b1f0c14599142c53c');
  const ethicsOpenings=[
   ['fondements-morale',/Jury fictif.*recommander leurs proches.*mêmes critères.*candidats extérieurs/,/l’objection sur l’accès immédiat change/i],
   ['kant',/deux personnes demandent un prêt.*décidé de ne pas le faire.*remboursement est incertain/,/la tromperie supprime un choix pertinent/],
   ['bentham-mill-utilite',/budget pour une seule option.*soirée très appréciée.*séances calmes réparties dans l’année/,/les heures ne sont pas l’unité du bien-être/],
   ['mencius-xunzi-nature',/aident spontanément un voisin.*aident aussi des personnes.*sans cet encadrement/,/le succès du tour de rôle est compatible avec les deux lectures/i],
   ['care-responsabilite',/réunion est fixée tard.*s’occupent alors de proches.*canal écrit/,/vérifie aussi la possibilité de refuser l’aide sans perdre sa voix/],
   ['bioethique-dilemmes',/sans décision médicale.*usage interne.*publier des résultats.*accord séparé/,/supprimer les détails réduit le risque, mais ne répond pas à la question de l’accord/]
  ];
  const oldEthics=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),ethicsOpenings.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(oldEthics)).digest('hex'),
    '2b9473e5de8bd99a86cf732330d938a089809b4d326931d4860883c1adadbd64');
  const societyOpenings=[
   ['cite-justice-anciens',/acquérir, ranger ou prêter.*lecteurs de l’annexe.*demander qu’une décision soit revue/,/La ponctualité ne départage pas ces deux finalités/],
   ['contrat-social',/deux villages.*prolonger seul.*premier village/,/des horaires différents peuvent servir un besoin commun/],
   ['personne-communaute-afrique',/remerciements publics.*chaque membre.*peu contribué/,/Kwame Gyekye défend une conception.*les moins actifs perdent le droit de critiquer/],
   ['rawls-equite',/A donne 2 et 10, B donne 4 et 7, C donne 6 et 12.*C retire le droit de vote/,/Y est inégal mais améliore le premier indice de 2 points.*condition de chances équitables/],
   ['beauvoir-liberte-situation',/deux soirs libres.*deux soirs d’accueil.*On ne sait pas si elles désirent/,/« La femme indépendante ».*ne déduis pas de ce seul levier/],
   ['droits-desobeissance',/de 10 h à 16 h.*toute cette plage.*dans six mois/,/d’autres perdent quatre mois d’accès/]
  ];
  const oldSociety=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),societyOpenings.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(oldSociety)).digest('hex'),
    'f5fa3d8b06cf3c98654f35d8e2327ffd0acb75d7625fcdaa2cb7c7fd9a7609e8');
  const rankRawls=plans=>plans.filter(({liberty,opportunity})=>liberty&&opportunity)
    .map(({name,x,y})=>({name,min:Math.min(x,y),total:x+y})).sort((a,b)=>b.min-a.min);
  assert.deepEqual(rankRawls([
   {name:'A',x:2,y:10,liberty:true,opportunity:true},
   {name:'B',x:4,y:7,liberty:true,opportunity:true},
   {name:'C',x:6,y:12,liberty:false,opportunity:true}
  ]),[{name:'B',min:4,total:11},{name:'A',min:2,total:12}]);
  assert.deepEqual(rankRawls([
   {name:'X',x:4,y:4,liberty:true,opportunity:true},
   {name:'Y',x:6,y:10,liberty:true,opportunity:true},
   {name:'Z',x:7,y:11,liberty:true,opportunity:false}
  ]),[{name:'Y',min:6,total:16},{name:'X',min:4,total:8}]);
  const finalPhilosophyOpenings=[
   ['etre-metaphysique',/chacune de ses planches.*anciennes planches de A.*histoire d’entretien ininterrompue/,/la plaque a suivi le club/i],
   ['corps-esprit',/six essais.*trois essais avec un rapport positif.*indépendamment du son/,/deux changements peuvent avoir une cause commune/],
   ['identite-conscience',/C1 et C2 vivent séparément.*une seule personne, et non deux/,/quelle personne, au sens de l’imputation de ses actes/],
   ['liberte-determinisme',/si la salle le demandait.*refus déraisonnablement coûteux.*antécédents/,/ce test ne règle pas à lui seul la question de l’origine du choix/],
   ['dieu-religions',/dernier maillon.*condition première.*cette condition est personnelle/,/cette objection attaque la prémisse de la source commune/],
   ['ia-conscience-humanite',/8 réponses exactes sur 10.*couples question-réponse.*questions inédites/,/calcule correctement le facteur 6 ÷ 4 = 1,5/],
   ['nietzsche',/activité exigeant la concentration.*signalent une erreur.*le maintien de la règle/,/un ancien registre renseigne l’origine, un règlement récent renseigne le nouvel usage/i]
  ];
  const oldFinal=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),finalPhilosophyOpenings.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(oldFinal)).digest('hex'),
    'a9214613a6196ed2cdffae6958fe179ed79d6b64c2b22fb3affdc5cfb7d1468d');
  assert.equal(6/4,1.5);
  const allPhilosophyOpenings=[...philosophyOpenings,...knowledgeOpenings,...livingOpenings,...ethicsOpenings,...societyOpenings,...finalPhilosophyOpenings];
  assert.equal(new Set(allPhilosophyOpenings.map(([id])=>id)).size,scope.counts.philosophie);


  const legacyIds=philosophyOpenings.map(([id])=>id);
  const old=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),legacyIds);
  assert.equal(createHash('sha256').update(JSON.stringify(old)).digest('hex'),
    '7c5e7d25202f635d0b5258f6dddca478eb08f0deb63fa31e959f4bb576de6ce3');
  async function checkPhilosophyOpenings(){
   for(const [id,data,analysis] of allPhilosophyOpenings){
    await p.evaluate(id=>spaceLesson('philosophie',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),data,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,id);
    assert.match(await p.locator('#view').textContent(),analysis,id);
   }
  }
  const literatureFoundations=[
   ['intro-litterature',/silence de deux secondes.*répète la phrase.*une fois pour chaque relevé/,/Cendrillon.*suspendre la phrase juste avant minuit.*le public peut attendre la révélation/s],
   ['genres-litteraires',/« Deux hivers passent. \/ Le fleuve garde nos noms. ».*n’est pas prononcée/,/Phèdre de Racine.*rencontre passée.*public assiste à l’aveu présent/s],
   ['odyssee',/Mon nom est Aucun.*n’entendent pas cette annonce.*Un inconnu m’enferme/,/Le Cyclope peut nommer l’auteur de l’attaque.*masquer l’identité.*désigner la personne/s],
   ['fable',/ne pouvait pas accéder à la liste à distance.*aucun nouvel indice/,/changeant ce qu’il faudrait prouver.*la conduite du débat qui le place en position de coupable/s],
   ['japon-heian',/imitations originales.*Les objets sont les mêmes.*avant la tasse/i,/Kiritsubo.*faveur de l’empereur.*réaction de son entourage/s],
   ['commentaire-litteraire',/La pluie les effaça avant l’aube.*Il les effaça lui-même.*l’identité de « il »/,/L’éclair peut décrire une intensité sans désigner un événement météorologique/],
   ['achebe',/une réserve commune.*quand il sera ravitaillé.*Le contenu de cette ligne n’est pas donné/,/c’est un personnage qui imagine un autre récit/]
  ];
  const literaryNarratives=[
   ['tragedie',/La responsable.*autre moyen d’alerter.*obligations entreraient réellement en conflit/,/ce sont les raisons mises en regard qui le rendent explicite/],
   ['heian',/doublure bleue.*sans jugement.*si c’est le même vêtement/,/la pluie et le beau temps/],
   ['gilgamesh-enheduanna',/un survivant raconte à un ami.*adresse rituelle.*elle ne peut pas être traitée comme un mot lu/,/Uta-napishti raconte à Gilgamesh l’envoi successif d’oiseaux/],
   ['mahabharata-ramayana',/elle lui est venue en aide.*il a reçu l’ordre.*Aucune autre raison/,/la différence entre respecter un engagement et préserver une forme d’équité/],
   ['ovide-marie-france',/son serment.*seule une amie disparue.*n’est pas donnée dans B/,/l’un aide un personnage à tirer une conclusion fausse, l’autre remplit une condition/],
   ['nuits-recit-cadre',/Cadre :.*Conte :.*lettre qu’il n’a pas encore ouverte.*reporte sa décision à demain/,/cette réponse ne change pas le passé raconté par le vieillard/],
   ['soundiata-oralite',/cahier A, sans date.*captation B, datée et autorisée.*pas de captation de la scène notée dans A/,/Mamadou Kouyaté.*ne lui permet pas d’entendre une durée/],
   ['popol-vuh-oceanie',/un lieu encore vide.*les lieux émergent avant.*Aucun document ne relie A et B/,/faire émerger et séparer ne jouent pas le même rôle/]
  ];
  const formerNarratives=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literaryNarratives.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerNarratives)).digest('hex'),
    'c4328712909968810d28056056b00ed7637bca12c1278d0b97e98b8a1e68a741');
  const literaryPoetry=[
   ['langage-poetique',/la barre indique la fin d’un vers, pas une pause obligatoire.*Elle range la nuit \/ dans une boîte.*Elle range \/ la nuit/,/une pause possible ne rend pas le premier vers indépendant/],
   ['sappho-sor-juana',/Tu entres ; ma voix se casse.*Vous qui jugez ma voix, voyez qui la coupe.*sans leur attribuer de noms/,/la reprise de « es ».*« nada »/],
   ['li-bai-du-fu',/ici le bol.*au-delà des crêtes.*j’écoutais le bol tinter/,/舉頭.*低頭.*國破山河在.*ce connecteur n’est pas un caractère ajouté à l’original/],
   ['rumi-hafez-darwich',/aucun autre vers ne précise.*Toi qui restes au seuil.*Toi, voyageuse au seuil/,/solliciter une écoute, adresser une demande, relancer une marche/],
   ['basho-hwang-jini',/sans imitation du mètre.*un frisson d’eau.*c’est mon souvenir qui entre/,/l’étang ne donne pas encore le bruit.*le découpage du temps ne donne pas encore son usage/],
   ['baudelaire-harjo-bacon',/sous l’asphalte le jardin disparu.*personne ici n’en a la même carte.*composition du groupe B/,/parler à quelqu’un ne prouve pas parler au nom de tous/]
  ];
  const formerPoetry=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literaryPoetry.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerPoetry)).digest('hex'),
    '7e8760cce543f45fdc9665bcfa84f578b6830550095805fd9439999eb09f03ba');
  const literaryTheatre=[
   ['antigone-conflit',/pause avant la réponse.*juste avant « pour elle ».*aucune pause ajoutée/,/distribution de l’attente, pas l’ordre des raisons/],
   ['hamlet-monologue',/le public voit J.*le tissu le cache à I.*Aucun bruit ne révèle J/,/le geste permet de jouer le soupçon.*ce que le personnage sait/],
   ['tartuffe-table',/derrière un paravent.*O l’ignore.*seconde contradiction.*avant le mensonge/,/la parole suivante n’a plus les mêmes destinataires/],
   ['zeami-no-atsumori',/sans entrée d’acteur.*j’ai reconnu le chemin.*le document ne nomme pas son rôle/,/L’origine sonore change et le regard peut rester sur le rôle principal/],
   ['kalidasa-pansori',/sans durée indiquée.*le tambour répond 1, 2 puis 3 secondes/,/la prescription écrite et la durée effectivement entendue/],
   ['soyinka-dramaturgies',/sans rite.*unique porte.*avant la décision.*X reste pour parler à son proche/,/une décision prise ailleurs qui change les conditions de l’action/]
  ];
  const formerTheatre=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literaryTheatre.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerTheatre)).digest('hex'),
    '3e01286ba1c87549f9c6e0867e315387e193155b98f6259821eb45ef62167cb8');
  const literaryNovels=[
   ['cervantes-quichotte',/devant témoins pour contester ce portrait.*ignore que le livre existe.*une autre personne a écrit le livre/,/Carrasco rend compte d’un livre.*le livre représente les aventures/],
   ['austen-sand',/les hôtes éloignent les chaises.*L’invité ne dit rien de ses préférences/,/le détenteur de l’intérêt.*une réaction corporelle discrète d’Indiana/],
   ['cao-xueqin-pavillon',/cousine B.*aucun lien familial entre C et A.*Non attesté.*inexistant/,/le lien annoncé entre la nièce et la maison.*invitation, hésitation, indication/],
   ['mahfouz-el-saadawi',/quatre répliques.*une seule phrase.*la porte ne s’ouvre pas/,/Le refus modifie qui a accès à la parole.*pas de compter ses répliques/],
   ['dostoievski-woolf',/tout le monde le dévisage.*ses clés.*ne décrit pas les autres regards/,/le locuteur qui se reprend.*d’une perception présente à un souvenir/],
   ['grace-wendt',/le même terme est rendu par « cousine ».*la seconde à la porte.*le lien exact dans l’original/,/la maîtrise de l’arbre.*aux souvenirs et aux jugements de Teuila/]
  ];
  const formerNovels=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literaryNovels.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerNovels)).digest('hex'),
    '4c3f9e3d74f2f655ae0605b7ffb6a410cc109834a6fc08940bb1da65c8ba992d');
  const literaryMemory=[
   ['han-kang-memoire',/mars et avril.*12 mars.*8 avril.*sa visite n’y figurent/,/à la deuxième personne.*former des caractères dans une lettre/],
   ['luxun-cho',/une préface juge le diariste trop soupçonneux.*sans donner les motifs.*la fermeture d’un guichet/i,/le cadre revendique.*la réaction de la mère à la naissance d’une fille/i],
   ['achebe-salih',/se présente comme guide.*il figure comme visiteur.*il traduit leur échange/,/ce qui circule publiquement.*ce qu’une voix ressent en retrouvant un lieu/],
   ['borges-marquez-morrison',/cloche a sonné avant l’aube.*dit ne plus savoir l’heure.*Aucun troisième témoin/,/qu’un chien vu de profil puis de face.*l’usage de la vache.*le numéro 124/i],
   ['shelley-tolkien',/chapitre 1.*ne parlera jamais.*chapitre 2.*à voix entendue par une autre personne.*Aucun narrateur extérieur/i,/un soleil vert.*croyance du personnage, une règle bien établie ou une différence de circonstances/],
   ['leguin-wright',/numéro 17.*« entrée ».*« veille ».*pas du droit de donner un nom officiel/,/le mouvement du serpent ancestral façonne des rivières/]
  ];
  const formerMemory=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literaryMemory.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerMemory)).digest('hex'),
    '22b01a81b94dc4f538965e9e8cfa04df5b1b0ac1cf26ff4a7cd84933dc2fb70e');
  const testedLiterature=[...literatureFoundations,...literaryNarratives,...literaryPoetry,...literaryTheatre,...literaryNovels,...literaryMemory];
  assert.equal(new Set(testedLiterature.map(([id])=>id)).size,scope.counts.litterature);
  await p.evaluate(()=>spaceLesson('litterature','shelley-tolkien'));
  const repairedUrl=await p.locator('#a1-charter-document a').getAttribute('href');
  assert.match(repairedUrl,/en\.wikisource\.org.*First_Edition.*1818.*Volume_1\/Chapter_4$/);
  assert.ok(await p.evaluate(url=>locateLesson('litterature','shelley-tolkien').lesson.sources.some(source=>source[3]===url),repairedUrl));
  const formerLiteraryFoundations=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('litterature',id).slice(0,8)),literatureFoundations.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(formerLiteraryFoundations)).digest('hex'),
    'a5f759f7913bcc92df5615ce1e7b72908dfb856d85499415c63b48024468a47e');
  async function checkLiteratureFoundations(){
   for(const [id,data,analysis] of testedLiterature){
    await p.evaluate(id=>spaceLesson('litterature',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),data,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,id);
    assert.match(await p.locator('#view').textContent(),analysis,id);
   }
  }
  await checkPhilosophyOpenings();
  await checkLiteratureFoundations();
  const literatureCopy=await p.evaluate(ids=>{
   const course=glossaryCourses().find(c=>c.key==='litterature');
   return offlineCourseDocument({...course,lessons:course.lessons.filter(l=>ids.includes(l.id))});
  },testedLiterature.map(([id])=>id));
  for(const [id,data,analysis] of testedLiterature){assert.match(literatureCopy,data,id);assert.match(literatureCopy,analysis,id);}
  const copy=await p.evaluate(ids=>{
   const course=glossaryCourses().find(c=>c.key==='philosophie');
   return offlineCourseDocument({...course,lessons:course.lessons.filter(l=>ids.includes(l.id))});
  },allPhilosophyOpenings.map(([id])=>id));
  for(const [id,data,analysis] of allPhilosophyOpenings){assert.match(copy,data,id);assert.match(copy,analysis,id);}
  await p.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  const box=p.locator('#a1-inquiry-transfer'),feedback=box.locator('[data-a1-inquiry-feedback] details');
  assert.equal(await feedback.count(),0);
  const draft='Je distingue le niveau de la narration et celui de la prise de parole.';
  await box.locator('textarea').fill(draft);
  await box.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await feedback.textContent(),/l’acte d’interrompre appartient au deuxième/);
  await c.setOffline(true);
  await p.reload();
  await checkPhilosophyOpenings();
  await checkLiteratureFoundations();
  await p.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.equal(await box.locator('textarea').inputValue(),draft);
  assert.ok(await p.getByLabel('Pourquoi deux attentes se superposent',{exact:true}).isVisible());
  assert.deepEqual(errors,[]);
  console.log('Humanités : 76 enquêtes, 8 exemples ancrés, trente-sept dossiers de philosophie et trente-neuf dossiers littéraires complétés, corrigé après tentative et copie hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
