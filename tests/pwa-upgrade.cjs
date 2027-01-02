const assert = require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const http=require('node:http');
const os=require('node:os');
const path=require('node:path');
const {chromium,devices}=require('playwright');

const targetVersion = require('../version.json').version;
const releaseBaselines=[
  ['b5475421d5ef51e0d8dd1a6b74554a18fe152fd9','V0.54.0','academia-v0540'],
  ['c7f09f7bba91c21a17f289ec393ec98beae548f0','V0.60.0','academia-v0600'],
  ['6b62502a8cb9289f3d1be8a67470bd01693b62bd','V0.60.0','academia-v0600-r2'],
  ['49313e12325aac9f03b2cd5c86c69d5e252e40a7','V0.60.0','academia-v0600-r3'],
  ['21dc51c79d028cc480726f4f403750fc7cd04daa','V0.60.1','academia-v0601'],
  ['31fab3d9177deadafb275b6f433cf3c2e5c3bb70','V0.60.2','academia-v0602'],
  ['269c65b8076004ad6de2c9dea95bfa8816af5c19','V0.60.3','academia-v0603'],
  ['2eb57df81c84831119a604fea25a786cf1ec2395','V0.60.4','academia-v0604'],
  ['d492c69e96f31cbfbfdee169909984a2ed7c7e8f','V0.62.0','academia-v0620'],
  ['f04743afed8f6f74694c51961c4cba18f2376bdd','V0.62.1','academia-v0621'],
  ['1fa8e6d3f99dbeb34074f13389d7942301972a6d','V0.62.2','academia-v0622'],
  ['59f93e18a4b648c8abc304766c26a7f16cbd8236','V0.62.3','academia-v0623'],
  ['13de0c985d599f6271f9edaa5bda2d359713280d','V0.62.4','academia-v0624'],
  ['a13fa3cb226cc34dbec7065f2515107ec4e5dae4','V0.62.4.1','academia-v0624-r2'],
  ['83ff246e59a1ab2779fdb3153e7f7059fc331604','V0.62.5','academia-v0625'],
  ['b61ccc32d8d3b88e5d3e1150b556f20930d658c9','V0.62.6','academia-v0626'],
  ['e418402aabfb1d0d73e7812d32bb2d205b873e64','V0.62.7','academia-v0627'],
  ['9230ec1cff542087da626593bfe049721bd77b52','V0.62.8','academia-v0628'],
  ['e1bb0d5b586b69ba673e80f2ef58c56bc2b83f08','V0.62.9','academia-v0629'],
  ['f00e76080da3eb3c362d7eb7b0f21325ac1c052e','V0.62.10','academia-v06210'],
  ['73040c92ef73e1855e6859bf79129da0db823bff','V0.62.11','academia-v06211'],
  ['eef6a93fdbfb1685e42d249a6ca9f2de05567fb9','V0.63.0','academia-v0630'],
  ['5ac8420ac0165f8b7503a4ca267d40e4462a3da3','V0.63.1','academia-v0631'],
  ['55d903c6a10c57e28668ba40eb8dddc51c351649','V0.63.2','academia-v0632'],
  ['f6d1ae11aea98e766d71ed461c68d341fd4e6c15','V0.63.3','academia-v0633'],
  ['c3b43c37f0ba3eee6aa1ceb95a1410b1e6eaa206','V0.63.4','academia-v0634'],
  ['2444546495b6649d8e0261bb757c01f75bf6dd58','V0.63.5','academia-v0635'],
  ['214715f8b66c1379bcc682c19b311d522f2d0826','V0.63.6','academia-v0636'],
  ['e1dc1335bee2cc93a22db1b299bd1cfb00a562f7','V0.63.7','academia-v0637'],
  ['870da56a24c2f6ff443d6615930889935099e284','V0.63.8','academia-v0638'],
  ['3158a0501619538a8e5c9a3164c1fe5c3a44db09','V0.63.9','academia-v0639'],
  ['57cefd310c66343e1b3e2947b95fb2a876bf6f08','V0.63.10','academia-v06310'],
  ['c1f95ad4d4d3a4e416098fb6b63bcaebbdeefaf3','V0.63.11','academia-v06311'],
  ['a562062ef70cd69f929714ea861d8c18dff37f06','V0.63.12','academia-v06312'],
  ['20e313ee2dfa8a187790e4fb52511b424417c2c0','V0.64.0','academia-v0640'],
  ['917089ef7882a3ff7320cfe610eb68eb389f5474','V0.64.1','academia-v0641'],
  ['e68755377ddceafb9d6fefa442847786c16b1ab8','V0.64.2','academia-v0642'],
  ['1e0491b25c950d957305ed968dcf2e8be016e5b0','V0.64.3','academia-v0.64.3'],
  ['e1e1960f80043bf006cdaa6de0c76d494884b673','V0.64.4','academia-v0.64.4'],
  ['a8f227cfe7e3427e01befda17919ae639a1d4ff0','V0.64.5','academia-v0.64.5'],
  ['df9975234faf292081f57abf2ff75305c72858b7','V0.64.6','academia-v0.64.6'],
  ['3e6fb6f3dc3a05e2faa895ad0447af7b4c7d0034','V0.64.10','academia-v0.64.10'],
  ['5f8a1b00475c1a3099780bbd1c97f528f7d31d50','V0.64.11','academia-v0.64.11'],
  ['0fdde0752ca8806db1eb1662f7b02ee6c2b82d30','V0.66.0','academia-v0.66.0'],
  ['d358fe4f78253cd538d472e44c8acdbff2d8f10d','V0.67.0','academia-v0.67.0'],
  ['4f8c8ce0d53dfb6a774b5cb1f10ab09831898084','V0.68.0','academia-v0.68.0'],
  ['fa0c1c6ab595a7fceeec0b8ee4a27bd2d60b7cbc','V0.69.0','academia-v0.69.0'],
  ['866dd354eaf60aa740635214d9f786d4b5cb43b2','V0.70.0','academia-v0.70.0'],
  ['74eafa00b2c11c715df69b588c9bde718cc8c740','V0.71.0','academia-v0.71.0'],
  ['4f37242a333d3e791151eebe949684e25328188e','V0.72.0','academia-v0.72.0'],
  ['43b4218606e3ed1fd2ae467c591a21edc5b245cc','V0.73.0','academia-v0.73.0'],
  ['e48dd02e4a0654966478db38ef57aaae5e70dbfa','V0.74.0','academia-v0.74.0'],
  ['474f9a63a6438919b6ffe4df2e598f95892f4638','V0.75.0','academia-v0.75.0'],
  ['a8ed4d95af75e48edc83528a406cc336b4e4fc48','V0.76.0','academia-v0.76.0'],
  ['e263577e15b4a7886c717df9e39ac07b53d8a19c','V0.77.0','academia-v0.77.0'],
  ['e3750c5309bcdf300f5d86d598750a75ea8de3b2','V0.77.1','academia-v0.77.1'],
  ['3c19695358059a268e4ccff48f4ae780e644fddd','V0.78.0','academia-v0.78.0'],
  ['d3cdaf76c69a4e3f07aabffa5da1177be1bd8df6','V0.79.0','academia-v0.79.0'],
  ['eb39ddb5454fb6c25467c79c0a5fdc07f933b4a5','V0.80.0','academia-v0.80.0'],
  ['babad818a9a4b41957d68cd3c963f0cde7a55657','V0.81.0','academia-v0.81.0'],
  ['d6f6ce1f8c4a0196ef54149fe8a1c61dfb68f579','V0.82.0','academia-v0.82.0'],
  ['f6b78579fe2b535e2a10fd3efd69a9c73e49bc0b','V0.83.0','academia-v0.83.0'],
  ['a70186f528184b609163dd18e8ab94e47722a69e','V0.84.0','academia-v0.84.0'],
  ['12dca3fad80b93f48b26df7e61ff0439b774e3ac','V0.85.0','academia-v0.85.0'],
  ['3b1791c8a7d9abf76d6051762f67fe36b3d75c48','V0.86.0','academia-v0.86.0'],
  ['f8ffc8245f9d2c96420e7ac0bd31e5ba5f157d2b','V0.87.0','academia-v0.87.0'],
  ['cec4c10cbcd7eaf2e958bc4977a13c48d2929510','V0.88.0','academia-v0.88.0'],
  ['6e71b5dc4dae3571814ab943546bb5137d299b0d','V0.89.0','academia-v0.89.0'],
  ['c8b9c50ff1ef4b388c3f645db35741a1906844d7','V0.90.0','academia-v0.90.0'],
  ['22c4b822c4485a20819e3b340c246f42f1045bd9','V0.91.0','academia-v0.91.0'],
  ['c68f1640c9ccc65e4201a175201dbc7f8fff2a4d','V0.92.0','academia-v0.92.0'],
  ['62f7ee82442d4bd86f639b972f82b78971f4a2a8','V0.93.0','academia-v0.93.0'],
  ['89411185f5d9f5862f31bce1554bdeffab582467','V0.94.0','academia-v0.94.0'],
  ['f60b92f18cdb23acfe12e9c5444c4810e9afb929','V0.95.0','academia-v0.95.0'],
  ['a21b5d5482fdebdc05f7fe86ba5400a25a9a6183','V0.96.0','academia-v0.96.0'],
  ['ec2b1350b373a48e81bd245a02c3ac5640625729','V0.97.0','academia-v0.97.0'],
  ['4da03b19250206ab80b365d6d5cd71e26305fa9c','V0.98.0','academia-v0.98.0'],
  ['fedd28a95ab8408735df09236fac27b8797f8915','V0.99.0','academia-v0.99.0'],
  ['8aec8d2c5be8582022e7f24d97acb7564e4ddaee','V1.0.0','academia-v1.0.0'],
  ['6cdc95fa0854bc997d3f703e50a04f32658d9b4c','V1.1.1','academia-v1.1.1'],
  ['519c8b1b60ca1c0330497b62e0b720d5d6f02ad1','V1.2.0','academia-v1.2.0'],
  ['46c8e6ccb19b2136c9ebd11432f1ed999c8fc445','V1.3.0','academia-v1.3.0'],
  ['84fa58020a0a88f28207708a812f44b63f8e16f6','V1.4.0','academia-v1.4.0'],
  ['6b179402cc839222ff9915d0ab6eb4cd915c800a','V1.5.0','academia-v1.5.0'],
  ['9df7664d64f8b8664242c0d047ad3d60aeb0f54b','V1.5.1','academia-v1.5.1'],
  ['847ef3b861910638921ca7c9e0020a3e2b6103b6','V1.5.2','academia-v1.5.2'],
  ['d64c06fd65b7d2db6ce676f829f45b31a4b5dce6','V1.6.0','academia-v1.6.0'],
  ['59711c50876e162d4fe17c55697d9c206e673253','V1.7.0','academia-v1.7.0'],
  ['16efd3a4b5e6a201308f94601ac47da9257dab2d','V1.8.2','academia-v1.8.2'],
  ['c13be7cb14d7cc9f31e8dadfa5b5f8ffef61faa4','V1.9.0','academia-v1.9.0'],
  ['3935cad584d10af18c4e5761bb2f69849185ca30','V1.10.0','academia-v1.10.0'],
  ['6e925b3688404d18d499b29e7d3b394a4c858633','V1.11.0','academia-v1.11.0'],
  ['6fd3ea728cf07be06c321b8c55cd4cf5585a6805','V1.12.0','academia-v1.12.0'],
  ['fe98c18ad2b3803847bf3191e7ee4cbcfd9246a9','V1.13.0','academia-v1.13.0'],
  ['c889e01b25112828d028cd73c1d4c329ca7ec0aa','V1.13.1','academia-v1.13.1'],
  ['fb4532c37ed63282ac2e572a9ddf903d533b444e','V1.14.0','academia-v1.14.0'],
  ['4d00ffdfb62c0701ab3b8cb3ba5f2d13e69262c0','V1.15.0','academia-v1.15.0'],
  ['dddf2ec36ad604e0df0e5b1344a09abc3e28f6a9','V1.16.0','academia-v1.16.0'],
  ['689dbe384407cd7175216dee391b1f6150847871','V1.21.0','academia-v1.21.0'],
  ['54f4568ed0b348a033ac2452165c8bfc228baaff','V1.22.0','academia-v1.22.0'],
  ['c430ae872694ae25da41e5992d36f0573da29c9b','V1.24.1','academia-v1.24.1']
];
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8',
  '.css':'text/css;charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.pdf':'application/pdf'};

async function verifyUpgrade(base,version,oldCache){
  const current=process.cwd();
  const baseline=fs.mkdtempSync(path.join(os.tmpdir(),'academia-v054-'));
  const original={done:{'math-fondements-2':true},history:{'physique:forces':true},
    notes:{'physique:forces':'Note avant migration'},hours:6};
  if(oldCache==='academia-v1.24.1'){
    for(const id of Array.from({length:6},(_,i)=>'litterature-cycle'+(i+1)+'-examen').concat('litterature-annee1-examen')){
      original.notes['synthese:'+id]='Première copie historique '+id;
      original.notes['synthese:'+id+'-note-initiale']='13';
      original.notes['synthese:'+id+'-revision']='Seconde copie historique '+id;
      original.notes['synthese:'+id+'-note-revisee']='16';
    }
  }
  if(oldCache==='academia-v0.99.0'){
    original.curriculum='biologie-marine';
    original.notes['biologie-marine:ocean-monde-vivant']='Note de biologie marine avant la refonte mobile';
    original.history['biologie-marine:ocean-monde-vivant']=true;
    original.studyPlan={dailyMinutes:[25,0,45,0,25,0,0],priority:'biologie-marine',from:'',to:''};
  }
  const mathLegacy='math-foundations:fondements-1:recall:'+encodeURIComponent('Quel travail transforme une conjecture en théorème ?');
  const mathCurrent='math-foundations:fondements-1:item:conjecture-theoreme';
  if(['academia-v0.64.3','academia-v0.64.4'].includes(oldCache)){
    const storedId=oldCache==='academia-v0.64.3'?mathLegacy:mathCurrent;
    original.adaptiveStates={[storedId]:{step:1,attempts:1,successes:1,streak:1,days:['2026-12-01'],last:'2026-12-01',due:'2026-12-07',history:[{date:'2026-12-01',rating:'good'}]}};
    original.adaptiveSession={version:1,created:'2026-12-01',mode:'free',minutes:15,queue:[storedId],cursor:0,answers:[]};
  }
  const mathsCycleUpgrade=oldCache==='academia-v0.64.5';
  const cycleLegacy='math-foundations:fondements-6:recall:'+encodeURIComponent('Quelles sont les deux vérifications d’une récurrence simple ?');
  const cycleStable='math-foundations:fondements-6:item:etapes-recurrence';
  const mathsFirstFive=Array.from({length:5}, (_,i)=>'math-fondements-'+(i+1));
  if(mathsCycleUpgrade){
    for(const key of mathsFirstFive)original.done[key]=true;
    original.notes['math:fondements-5']='Ancienne annotation sur la contraposée.';
    original.notes['math-fondements-5-seminaire']='Ancienne copie sur les contre-exemples.';
    original.seminarGrades={'math-fondements-5-seminaire':{first:4,revised:5}};
    original.notes['synthese:math-cycle1-examen']='Ancien brouillon sur la récurrence.';
    original.adaptiveStates={[cycleLegacy]:{step:1,attempts:1,successes:1,streak:1,days:['2026-12-01'],last:'2026-12-01',due:'2026-12-07',history:[{date:'2026-12-01',rating:'good'}]}};
    original.adaptiveSession={version:1,created:'2026-12-01',mode:'free',minutes:15,queue:[cycleLegacy],cursor:0,answers:[]};
  }
  const logicUpgrade=oldCache==='academia-v0.64.10';
  const editorialUpgrade=oldCache==='academia-v0.64.11';
  const editedChapters={
    'academia-v1.22.0':["japon-heian", "mahabharata-ramayana", "soundiata-oralite", "basho-hwang-jini", "baudelaire-harjo-bacon", "kalidasa-pansori", "soyinka-dramaturgies", "cao-xueqin-pavillon", "mahfouz-el-saadawi", "grace-wendt", "borges-marquez-morrison"].map(id=>['litterature',id]),
    'academia-v1.21.0':[['litterature','intro-litterature'],['litterature','gilgamesh-enheduanna'],['litterature','leguin-wright']],
    'academia-v0.66.0':[['philosophie','socrate'],['litterature','odyssee'],['psychologie','methodes']],
    'academia-v0.67.0':[['physique','mesures'],['economie','equilibre'],['chinois','saluer'],['anglais-technique','revue-bilingue']],
    'academia-v0.68.0':[['methode','verification'],['informatique','fichiers-csv'],['informatique','recherche-dichotomique']],
    'academia-v0.69.0':[['logique','contre-modeles-predicats'],['logique','boole'],['robotique','reperes-odometrie']],
    'academia-v0.70.0':[['logique','logique-portee-substitution'],['robotique','automate-latence'],['robotique','portfolio-reception']],
    'academia-v0.71.0':[['physique','forces'],['physique','gravitation-chute'],['mathematiques-appliquees','equations-calibrage']],
    'academia-v0.72.0':[['physique','etats-matiere'],['physique','entropie-second'],['mathematiques-appliquees','integration-matrices'],['mathematiques-appliquees','rang-projection']],
    'academia-v0.73.0':[['physique','oscillations-pendules'],['physique','lentilles-images'],['electronique','circuits'],['electronique','composants-rc']],
    'academia-v0.74.0':[['physique','charges-coulomb'],['physique','induction-ondes-em'],['materiaux','polymeres-structure'],['materiaux','metaux-rigidite']],
    'academia-v0.75.0':[['physique','limites-classique'],['physique','quantique-introduction'],['genie-mecanique','transmissions'],['genie-mecanique','axes-roulements']],
    'academia-v0.76.0':[['physique','puissance'],['physique','moments']],
    'academia-v0.77.1':[['conception-numerique','chassis'],['conception-numerique','fabrication-coupon']],
    'academia-v0.78.0':[['informatique','graphes-bfs'],['informatique','c-types-echantillons'],['informatique','trames-telemetrie']],
    'academia-v0.79.0':[['histoire','uruk'],['histoire','nubie-kerma'],['histoire','ameriques']],
    'academia-v0.80.0':[['histoire','perse-achemenide'],['histoire','qin-administration'],['histoire','han-xuanquan']],
    'academia-v0.81.0':[['histoire','pheniciens-carthage'],['antiquite','athenes'],['antiquite','auguste']],
    'academia-v0.82.0':[['histoire','koush-meroe'],['histoire','mesoamerique-tikal'],['histoire','oceanie-lapita']],
    'academia-v0.83.0':[['histoire','routes-terrestres'],['histoire','techniques-matieres'],['histoire','comparaison']],
    'academia-v0.84.0':[['philosophie','platon-connaissance'],['philosophie','hume-induction'],['philosophie','connaissance-scientifique-limites']],
    'academia-v0.85.0':[['philosophie','aristote'],['philosophie','bioethique-dilemmes'],['philosophie','rawls-equite'],['philosophie','identite-conscience'],['philosophie','nietzsche']],
    'academia-v0.86.0':[['litterature','gilgamesh-enheduanna'],['litterature','nuits-recit-cadre'],['litterature','popol-vuh-oceanie']],
    'academia-v0.87.0':[['litterature','langage-poetique'],['litterature','tartuffe-table'],['litterature','dostoievski-woolf'],['litterature','han-kang-memoire']],
    'academia-v0.88.0':[['psychologie','perception'],['psychologie','distributions-psy'],['psychologie','detection-signal-psy']],
    'academia-v0.89.0':[['economie','concurrence-economie'],['economie','emploi-activite'],['economie','enquete-economique']],
    'academia-v0.90.0':[['chinois','caracteres'],['chinois','a1-ecoute-reparation'],['chinois','a1-civilisation-continuite']],
    'academia-v0.91.0':[['methode','synthese-documentee'],['methode','validation-experimentale'],['methode','a1-relecture']],
    'academia-v0.92.0':[['informatique','graphes-bfs'],['informatique','sql-integrite'],['informatique','projet-reproductible']],
    'academia-v0.93.0':[['electronique','composants-rc']],
    'academia-v0.94.0':[['electronique','instrumentation-basse-tension']],
    'academia-v0.95.0':[['electronique','source-charge-reseau']],
    'academia-v0.96.0':[['genie-mecanique','axes-roulements']],
    'academia-v0.97.0':[['genie-mecanique','statique-flexion']],
    'academia-v0.98.0':[['genie-mecanique','statique-flexion']]
  }[oldCache]||[];
  if(editedChapters.length){
    for(const [course,id] of editedChapters){
      const key=course+':'+id;
      original.history[course==='histoire'?id:key]=true;
      original.notes[key]??='Annotation enregistrée avant la réécriture.';
    }
  }
  if(['academia-v0.73.0','academia-v0.93.0'].includes(oldCache)){
    original.engineeringLabReports={'rc-charge':[{
      date:'2026-12-06',hypothesis:'Doubler C allonge la charge.',
      prediction:'À résistance constante, τ doit doubler.',
      observations:'0,10 s puis 0,20 s.',conclusion:'Vérifié en simulation.',
      snapshot:oldCache==='academia-v0.93.0'
        ?JSON.stringify({parameters:{R:10,C:10,U:5,initial:0,t:.1},metrics:[['Constante de temps',.1,'s'],['Énergie stockée',.000049947050111716,'J']],series:''})
        :'{"parameters":{"r":10000,"c":10}}'
    }]};
  }
  if(oldCache==='academia-v0.94.0'){
    const report=(hypothesis,parameters,metrics)=>[{
      date:'2026-12-08',hypothesis,prediction:'Une lecture inférieure à 2,5 V.',
      observations:'L’écart initial est exprimé en volts.',conclusion:'Vérifié en simulation.',
      snapshot:JSON.stringify({parameters,metrics,series:''})
    }];
    original.engineeringLabReports={
      instrumentation:report('Impédance de 1 MΩ',{source:5,upper:100,lower:100,meter:1000},
        [['Tension sans mesure',2.5,'V'],['Erreur de charge',-0.119047619047619,'V']]),
      'pont-charge':report('Impédance de 10 MΩ',{U:5,R1:100,R2:100,Rm:10000},
        [['Tension idéale',2.5,'V'],['Écart',-0.0124378109452736,'V']])
    };
  }
  if(oldCache==='academia-v0.96.0'){
    original.engineeringLabReports={'reactions-appuis':[{
      date:'2026-12-08',hypothesis:'La charge en porte-à-faux impose un maintien en A.',
      prediction:'Réactions de −4,5 N en A et 22,5 N en B.',
      observations:'Essai archivé à 125 % de la portée.',conclusion:'Vérifié en simulation.',
      snapshot:JSON.stringify({parameters:{L:60,position:125,F:18},
        metrics:[['Réaction A',-4.5,'N'],['Réaction B',22.5,'N']],series:''})
    }]};
  }
  const editorialMathIds={
    'academia-v0.76.0':['math-a1-07','math-a1-12'],
    'academia-v0.77.1':['math-a1-14','math-a1-18'],
    'academia-v0.78.0':['math-a1-19','math-a1-24'],
    'academia-v0.79.0':['math-a1-25','math-a1-30'],
    'academia-v0.80.0':['math-a1-31','math-a1-36']
  }[oldCache]||[];
  for(const id of editorialMathIds){
    original.notes['math:'+id]='Note conservée du chapitre de mathématiques.';
    original.notes['math-'+id+'-brouillon']='Raisonnement écrit avant la mise à jour.';
    original.done['math-'+id]=true;
  }
  const vectorsKey='math:vecteurs-trigonometrie-vitesse';
  const historyNoteKey='histoire:evolution-humaine';
  if(editorialUpgrade){
    original.history['evolution-humaine']=true;
    original.lessonRevisions={'evolution-humaine':2,'math-math-a1-13':2};
    original.done['math-math-a1-13']=true;
    original.notes[historyNoteKey]='Une note sur les branches.';
    original.notes[historyNoteKey+':seminaire']='Copie originale sur Irhoud.';
    original.notes[vectorsKey+':a01']='Le premier vecteur vaut (80 ; 60).';
    original.notes['logique:premisses']='Une raison pour prolonger les horaires.';
    original.seminarGrades={[historyNoteKey+':seminaire']:{first:12,revised:16}};
    original.readingTools={theme:'sepia',size:115,marks:{[historyNoteKey+':0']:{highlight:true,note:'Annotation sur la parenté'}}};
    original.bookmarks=[{courseKey:'histoire',lessonId:'evolution-humaine',section:0,title:'Parentés'}];
  }

  const logicLesson='logique:premisses';
  const logicDraft='Il faut vérifier si les places du bas sont occupées.';
  if(logicUpgrade){
    original.notes[logicLesson]='Note précédente sur la bibliothèque.';
    original.a1Inquiry={[logicLesson]:{start:'2026-12-01',opening:{draft:logicDraft,attempt:logicDraft}}};
  }
  const literatureCycleUpgrade=oldCache==='academia-v0.64.6';
  const litLesson='litterature:basho-hwang-jini', litExam='litterature-cycle3-examen';
  if(literatureCycleUpgrade){
    original.history[litLesson]=true;
    original.notes[litLesson]='Ancienne annotation sur la coupure de la particule ya.';
    original.notes[litLesson+':seminaire']='Ancienne copie sur l’attente dans le sijo.';
    original.seminarGrades={[litLesson+':seminaire']:{first:3,revised:5}};
    original.notes['synthese:'+litExam]='Ancienne comparaison de deux poèmes.';
    original.notes['synthese:'+litExam+'-note-initiale']='14';
  }
  if(oldCache==='academia-v0.64.4'){
    original.notes['litterature:langage-poetique']='Annotation du cours avant la mise à jour.';
    original.notes['litterature:langage-poetique:seminaire']='Analyse du poème avant la mise à jour.';
  }
  if(oldCache!=='academia-v0540'){
    // Keep the V0.99 marine fixture; older releases exercise engineering.
    original.curriculum??='mecatronique';
    original.engineeringProjects={'au-01':{missions:{'1':{completed:true,evidence:'Ancienne preuve AU-01'}}}};
  }
  if(['academia-v0630','academia-v0631','academia-v0632','academia-v0633','academia-v0634','academia-v0635','academia-v0636','academia-v0637','academia-v0638','academia-v0639','academia-v06310','academia-v06311','academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache)){
    original.readingTools={theme:'light',size:100,marks:{'physique:forces:0':{highlight:true,note:'Ancien repère sur les forces'}}};
    original.bookmarks=[{courseKey:'physique',lessonId:'forces',section:0,title:'Premier passage'}];
  }
  if(['academia-v0635','academia-v0636','academia-v0637','academia-v0638','academia-v0639','academia-v06310','academia-v06311','academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))original.a1Inquiry={'math:fondements-1':{start:'2026-04-03',opening:{draft:'Ancienne tentative',attempt:'Ancienne tentative'}}};
  if(['academia-v06311','academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))original.physicsStudy={mesures:{'method-choice':{choice:'C',attemptChoice:'C',draft:'Comparer dans la même eau.',attempt:'Comparer dans la même eau.'}}};
  if(['academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache)){
    original.notes['physique:forces:seminaire']='Copie physique de la version précédente';
    original.seminarGrades={'physique:forces:seminaire':{first:13,revised:17}};
    original.physicsStudy['vitesse-acceleration']={'method-choice':{choice:'B',attemptChoice:'B',draft:'Comparer les durées.',attempt:'Comparer les durées.'}};
  }
  if(oldCache==='academia-v06211'){
    original.history['informatique:fichiers-csv']=true;
    original.notes['informatique:fichiers-csv']='Ancienne lecture CSV à conserver.';
    original.notes['synthese:informatique-annuel-examen-revision']='Ancienne copie révisée.';
  }
  if(oldCache==='academia-v0629'){
    original.history['logique:validite']=true;
    original.notes['logique:validite']='Ancienne note sur les contre-modèles.';
    original.notes['synthese:logique-cycle1-examen']='Ancienne copie du cycle I.';
    original.notes['synthese:logique-cycle1-examen-note-initiale']='15';
    original.notes['physique:ondes']='Ancienne note de physique.';
  }
  if(oldCache==='academia-v0628'){
    original.history['physique:ondes']=true;
    original.notes['physique:forces:laboratoire-hypothese']='Prédiction du chariot avant la mise à jour.';
    original.notes['physique:ondes']='Ancienne note sur les ondes.';
    original.notes['synthese:physique-cycle1-examen']='Ancienne copie de physique.';
    original.notes['litterature:langage-poetique']='Ancienne note de littérature.';
  }
  if(oldCache==='academia-v0627'){
    original.history['litterature:gilgamesh-enheduanna']=true;
    original.notes['litterature:gilgamesh-enheduanna']='Annotation ancienne du cycle II';
    original.notes['synthese:litterature-cycle2-examen']='Copie initiale de littérature';
    original.notes['synthese:litterature-cycle2-examen-revision']='Copie révisée de littérature';
    original.notes['synthese:litterature-cycle2-examen-note-revisee']='14';
  }
  if(oldCache==='academia-v0604'){
    original.history['evolution-humaine']=true;
    original.notes['synthese:histoire-cycle1-examen']='Copie du sujet historique';
    original.notes['synthese:histoire-cycle1-examen-note-initiale']='0';
    original.notes['synthese:histoire-cycle1-examen-note-revisee']='14';
    original.seminarGrades={'histoire:evolution-humaine:seminaire':{first:8,revised:13}};
    original.readingTools={theme:'sepia',size:115,marks:{'histoire:evolution-humaine:0':{highlight:true,note:'Annotation ancienne'}}};
    original.reviews={'evolution-humaine':{date:'2026-12-01',step:0,correct:false,due:'2026-12-03'}};
  }
  const currentCycle='synthese:histoire-cycle1-origines';
  const cityTd='histoire:nubie-kerma:td:0';
  const recentHistory=['academia-v0620','academia-v0621','academia-v0622'].includes(oldCache);
  const originalTd='histoire:evolution-humaine:td:0';
  if(recentHistory){
    Object.assign(original.history,{'evolution-humaine':true,uruk:true,chine:true});
    Object.assign(original.notes,{
      [originalTd]:'TD cycle I original',
      [originalTd+':revision']:'TD cycle I révisé',
      [currentCycle]:'Examen cycle I original',
      [currentCycle+':revision']:'Examen cycle I révisé',
      'histoire:chine':'Note Shang avant le cycle II'
    });
    original.lessonRevisions={'evolution-humaine':2,uruk:1,chine:1};
    original.seminarGrades={[originalTd]:{first:0,revised:17},[currentCycle]:{first:12,revised:18}};
    original.readingTools={theme:'sepia',size:115,marks:{'histoire:evolution-humaine:0':{highlight:true,note:'Annotation cycle I témoin'}}};
    original.reviews={'evolution-humaine':{step:0,last:'2026-12-01',correct:false,due:'2026-12-03'}};
    original.adaptiveStates={'histoire:evolution-humaine:item:v062-mosa%C3%AFque':{step:0,due:'2026-12-05',history:[{date:'2026-12-02',rating:'hard'}]}};
  }
  if(['academia-v0621','academia-v0622'].includes(oldCache)){
    original.history['nubie-kerma']=true;
    original.notes[cityTd]='Copie évaluée du cycle II';
    original.notes[cityTd+':revision']='Copie révisée du cycle II';
    original.seminarGrades[cityTd]={first:0,revised:16};
    original.quizEvidence={
      'evolution-humaine':{success:['2026-12-01'],error:null},
      'nubie-kerma':{success:[],error:{date:'2026-12-02',answer:'Réponse antérieure erronée'}}
    };
    original.reviews['nubie-kerma']={step:0,last:'2026-12-02',correct:false,due:'2026-12-04'};
  }
  const seminarKey='histoire:evolution-humaine:seminaire';
  if(['academia-v0623','academia-v0624','academia-v0624-r2'].includes(oldCache)){
    original.notes[seminarKey]='Brouillon de séminaire conservé';
    original.seminarGrades={[seminarKey]:{first:11,revised:16}};
    original.seminarArchive={[seminarKey]:[{date:'2026-12-01T10:00:00.000Z',stage:'first',text:'Premier rendu archivé',feedback:'Vérifier la chronologie',grade:11}]};
  }
  if(oldCache==='academia-v0625'){
    original.history['robotique:mobile-differentiel']=true;
    original.notes['engineering:au-01:exam:0']='Réponse antérieure de l’examen ingénieur';
    original.notes['synthese:histoire-annee-1:revision']='Dossier d’histoire avant mise à jour';
    original.seminarGrades={'engineering:au-01:exam':{first:11,revised:15}};
    original.engineeringProjects['au-01'].trials={obstacle:{
      simulation:{criterion:'50 mm',evidence:'Trace d’ancienne simulation',outcome:'conforme'},
      physical:{criterion:'50 mm',evidence:'',outcome:'pending'}
    }};
  }
  let directory=baseline, server, browser;
  try{
    const archive=execFileSync('git',['archive',base],{maxBuffer:40*1024*1024});
    execFileSync('tar',['-xf','-','-C',baseline],{input:archive});
    server=http.createServer((request,response)=>{
      const pathname=new URL(request.url,'http://localhost').pathname;
      const relative=pathname==='/'?'index.html':pathname.slice(1);
      const file=path.resolve(directory,relative);
      if(!file.startsWith(directory+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200,{
        'Content-Type':types[path.extname(file)]||'application/octet-stream',
        'Cache-Control':'no-store'
      });
      fs.createReadStream(file).pipe(response);
    });
    await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject));
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
    const context=await browser.newContext(devices['Pixel 7']);
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    assert.ok((await page.locator('#pwa strong').textContent()).includes(version));
    if(logicUpgrade){
      original.quizAttempts=await page.evaluate(()=>{
        const {lesson}=locateLesson('logique','premisses');
        const items=[historyQuiz(lesson)];
        const key=lessonQuizKey('logique','premisses');
        return {[key]:{[quizVersion(items)]:{items,attempts:[{date:'2026-12-01T10:00:00.000Z',choices:[1]}]}}};
      });
    }
    if(editorialUpgrade){
      original.quizAttempts=await page.evaluate(()=>{
        const items=mathMouvementDossier.quiz.map(q=>[q.prompt,q.options,q.answer,q.explanation]);
        const key=lessonQuizKey('math','vecteurs-trigonometrie-vitesse');
        return {[key]:{[quizVersion(items)]:{items,attempts:[{date:'2026-12-05T10:00:00.000Z',choices:items.map(item=>item[2])}]}}};
      });
    }
    if(editedChapters.length){
      original.quizAttempts=await page.evaluate(({chapters,includeApplications,includeComplements})=>{
        return Object.fromEntries(chapters.flatMap(([course,id])=>{
          const {lesson}=locateLesson(course,id);
          const quizzes=[['principal',historyQuiz(lesson)]];
          if(includeApplications&&lesson.practiceQuiz)quizzes.push(['application',lesson.practiceQuiz]);
          if(includeComplements)quizzes.push(['complement',lesson.quizComplement.map(q=>q.slice(0,4))]);
          if(includeComplements)return quizzes.map(([kind,item])=>{
            const items=kind==='complement'?item:[item];
            return [lessonQuizKey(course,id,kind),{[quizVersion(items)]:{
              items,attempts:[{date:'2026-12-30T09:00:00.000Z',choices:items.map(q=>q[2])}]
            }}];
          });
          return quizzes.map(([kind,item])=>[
            lessonQuizKey(course,id,kind),{[quizVersion([item])]:{
              items:[item],attempts:[{date:'2026-12-06T09:00:00.000Z',choices:[item[2]]}]
            }}
          ]);
        }));
      },{chapters:editedChapters,includeComplements:['academia-v1.21.0','academia-v1.22.0'].includes(oldCache),includeApplications:['academia-v1.21.0','academia-v1.22.0','academia-v0.69.0','academia-v0.71.0','academia-v0.72.0','academia-v0.73.0','academia-v0.74.0','academia-v0.75.0','academia-v0.86.0','academia-v0.87.0'].includes(oldCache)});
    }
    if(editorialMathIds.length){
      const mathAttempts=await page.evaluate(ids=>Object.fromEntries(ids.map(id=>{
        const items=mathFoundationGuides[id].quiz.map(item=>item.slice(2));
        return [lessonQuizKey('math',id),{[quizVersion(items)]:{
          items,attempts:[{date:'2026-12-07T06:00:00.000Z',choices:items.map(item=>item[2])}]
        }}];
      })),editorialMathIds);
      Object.assign(original.quizAttempts,mathAttempts);
    }
    const fromMobile=['academia-v1.0.0','academia-v1.1.1','academia-v1.2.0','academia-v1.3.0','academia-v1.4.0','academia-v1.5.0','academia-v1.5.1','academia-v1.5.2','academia-v1.6.0','academia-v1.7.0','academia-v1.8.2','academia-v1.9.0','academia-v1.10.0','academia-v1.11.0','academia-v1.12.0','academia-v1.13.0','academia-v1.13.1','academia-v1.14.0','academia-v1.15.0','academia-v1.16.0','academia-v1.21.0','academia-v1.22.0','academia-v1.24.1'].includes(oldCache);
    if(fromMobile){
      original.studentProfile={displayName:'Lucie'};
      original.readingTools={theme:'sepia',size:100,marks:{'physique:energie:7':{highlight:true,note:'Relire le travail'}}};
      original.history['physique:energie']=true;
      if(['academia-v1.2.0','academia-v1.3.0','academia-v1.4.0','academia-v1.5.0','academia-v1.5.1','academia-v1.5.2','academia-v1.6.0','academia-v1.7.0','academia-v1.8.2','academia-v1.9.0','academia-v1.10.0','academia-v1.11.0','academia-v1.12.0','academia-v1.13.0','academia-v1.13.1','academia-v1.14.0','academia-v1.15.0','academia-v1.16.0','academia-v1.21.0','academia-v1.22.0'].includes(oldCache)){
        original.curriculum='biologie-marine';
        if(['academia-v1.4.0','academia-v1.5.0','academia-v1.5.1','academia-v1.5.2','academia-v1.6.0','academia-v1.7.0','academia-v1.8.2','academia-v1.9.0','academia-v1.10.0','academia-v1.11.0','academia-v1.12.0','academia-v1.13.0','academia-v1.13.1','academia-v1.14.0','academia-v1.15.0','academia-v1.16.0','academia-v1.21.0','academia-v1.22.0'].includes(oldCache))original.libraryShelf={'https://oceanservice.noaa.gov/facts/plankton.html':'saved'};
        original.history['biologie-marine:plancton']=true;
        original.readingTools.marks['biologie-marine:plancton:6']={highlight:true,note:'Migration verticale'};
      }
      if(oldCache==='academia-v1.1.1'){
        original.readingTools.marks['physique:mesures:16']={highlight:true,note:'Vérifier la dispersion'};
        original.history['physique:mesures']=true;
      }
    }
    if(oldCache==='academia-v1.22.0'){
      // Relever le texte réel de l'ancien atelier avant d'installer le nouveau cache.
      for(const [,id] of editedChapters){
        const section=id==='japon-heian'?8:4;
        const text=await page.evaluate(({id,section})=>{
          spaceLesson('litterature',id);
          return document.getElementById('lesson-paragraph-'+section+'-1').textContent.slice(0,12);
        },{id,section});
        original.readingTools.marks['litterature:'+id+':'+section]={note:'Essai '+id,highlight:false,ranges:[{start:0,text}]};
      }
    }
    await page.evaluate(value=>localStorage.setItem('au',JSON.stringify(value)),original);
    if(fromMobile){
      await page.reload();
      await page.locator('#campus-shortcuts').getByRole('button',{name:'Profil',exact:true}).click();
    }
    assert.ok(await page.evaluate(async cache=>(await caches.keys()).includes(cache),oldCache));
    if(['academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))await page.evaluate(async()=>{
      const pack=await caches.open('academia-packs-v1');
      await pack.put(new URL('./cours-hors-ligne/physique.html',location.href),
        new Response('Copie de physique enregistrée avant la mise à jour'));
    });

    directory=current;
    await page.locator(fromMobile?'#profile-pwa':'#campus-installation').click();
    await page.locator('#updates summary').click();
    await page.locator('#check').click();
    await page.getByRole('button',{name:'Installer la mise à jour'}).waitFor({timeout:15000});
    const navigation=page.waitForEvent('load');
    await page.getByRole('button',{name:'Installer la mise à jour'}).click();
    await navigation;
    assert.equal(await page.locator('#pwa strong').textContent(),'Campus numérique · V'+targetVersion);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.au)),original);
    if(['academia-v0.64.3','academia-v0.64.4'].includes(oldCache)){
      const storedId=oldCache==='academia-v0.64.3'?mathLegacy:mathCurrent;
      assert.deepEqual(await page.evaluate(key=>S.adaptiveStates[key],mathCurrent),original.adaptiveStates[storedId]);
      assert.equal(await page.evaluate(()=>S.adaptiveSession.queue[0]),mathCurrent);
    }
    if(['academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))assert.equal(await page.evaluate(()=>S.notes['physique:forces:seminaire']==='Copie physique de la version précédente'&&S.seminarGrades['physique:forces:seminaire'].revised===17&&S.physicsStudy['vitesse-acceleration']['method-choice'].attemptChoice==='B'),true);
    if(['academia-v06311','academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))assert.equal(await page.evaluate(()=>validPhysicsStudy(S.physicsStudy)&&S.physicsStudy.mesures['method-choice'].attemptChoice==='C'),true);
    if(oldCache==='academia-v06211'){
      assert.equal(await page.evaluate(()=>S.history['informatique:fichiers-csv']),true);
      assert.equal(await page.evaluate(()=>S.notes['informatique:fichiers-csv']),'Ancienne lecture CSV à conserver.');
      assert.equal(await page.evaluate(()=>S.notes['synthese:informatique-annuel-examen-revision']),'Ancienne copie révisée.');
    }
    if(['academia-v0630','academia-v0631','academia-v0632','academia-v0633','academia-v0634','academia-v0635','academia-v0636','academia-v0637','academia-v0638','academia-v0639','academia-v06310','academia-v06311','academia-v06312','academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache)){
      assert.equal(await page.evaluate(()=>S.readingTools.marks['physique:forces:0'].note),'Ancien repère sur les forces');
      assert.equal(await page.evaluate(()=>S.bookmarks[0].section),0);
    }
    assert.deepEqual(await page.evaluate(async()=> (await caches.keys()).filter(key=>key.startsWith('academia-v'))),['academia-v'+targetVersion]);

    const session=await context.newCDPSession(page);
    const manifest=await session.send('Page.getAppManifest');
    assert.equal(manifest.errors.filter(error=>error.critical).length,0);
    const {installabilityErrors}=await session.send('Page.getInstallabilityErrors');
    assert.deepEqual(installabilityErrors,[]);
    const parsed=JSON.parse(manifest.data);
    assert.equal(parsed.display,'standalone');
    assert.ok(parsed.icons.some(icon=>icon.sizes==='192x192'));
    assert.ok(parsed.icons.some(icon=>icon.sizes==='512x512'));

    await context.setOffline(true);
    await page.reload();
    if(fromMobile){
      const journal=await page.locator('#updates h4').allTextContents();
      assert.equal(journal[0],'V'+targetVersion);
      assert.ok(journal.indexOf('V1.0.0')>0);
      assert.equal(journal.indexOf('V0.99.0'),journal.indexOf('V1.0.0')+1);
      await page.evaluate(()=>spaceLesson('physique','energie'));
      assert.equal(await page.locator('.power-step').count(),6);
      assert.equal(await page.locator('.physics-reference-notes #lesson-section-7').count(),1);
      assert.equal(await page.evaluate(()=>S.readingTools.marks['physique:energie:7'].note),'Relire le travail');
      assert.equal(await page.evaluate(()=>S.history['physique:energie']),true);
      if(['academia-v1.2.0','academia-v1.3.0','academia-v1.4.0','academia-v1.5.0','academia-v1.5.1','academia-v1.5.2','academia-v1.6.0','academia-v1.7.0','academia-v1.8.2','academia-v1.9.0','academia-v1.10.0','academia-v1.11.0','academia-v1.12.0','academia-v1.13.0','academia-v1.13.1','academia-v1.14.0','academia-v1.15.0','academia-v1.16.0','academia-v1.21.0','academia-v1.22.0'].includes(oldCache)){
        assert.ok(journal.indexOf('V1.2.0')>0);
        await page.evaluate(()=>spaceLesson('biologie-marine','plancton','lesson-section-6'));
        assert.equal(await page.evaluate(()=>S.curriculum),'biologie-marine');
        assert.equal(await page.evaluate(()=>S.history['biologie-marine:plancton']),true);
        assert.equal(await page.evaluate(()=>S.readingTools.marks['biologie-marine:plancton:6'].note),'Migration verticale');
        assert.equal(await page.locator('.power-figure svg').count(),3);
        assert.ok(await page.locator('#lesson-section-6').isVisible());
        assert.equal(await page.locator('.au-video-link').count(),1);
        if(['academia-v1.4.0','academia-v1.5.0','academia-v1.5.1','academia-v1.5.2','academia-v1.6.0','academia-v1.7.0','academia-v1.8.2','academia-v1.9.0','academia-v1.10.0','academia-v1.11.0','academia-v1.12.0','academia-v1.13.0','academia-v1.13.1','academia-v1.14.0','academia-v1.15.0','academia-v1.16.0','academia-v1.21.0','academia-v1.22.0'].includes(oldCache)){
          assert.deepEqual(await page.evaluate(()=>S.libraryShelf),original.libraryShelf);
          assert.equal(await page.locator('.reading-group').count(),3);
          assert.equal(await page.locator('.marine-document').count(),3);
          await page.locator('.marine-photo img').evaluate(img=>img.decode());
          // Les six lames historiques restent distinctes des huit lames du cycle II.
          assert.deepEqual(await page.evaluate(()=>[
            scopeSlides.filter(s=>marineCycleOneIds.includes(s.lesson)).length,
            scopeSlides.filter(s=>marineCycleTwoIds.includes(s.lesson)).length
          ]),[6,8]);
          assert.deepEqual(await page.evaluate(()=>scopeSlides.slice(cycleOneSize,cycleThreeStart).map(s=>s.lesson)),await page.evaluate(()=>marineCycleTwoIds));
          assert.equal(await page.evaluate(()=>scopeSlides.length),30);
          assert.deepEqual(await page.evaluate(()=>scopeSlides.slice(cycleFourStart).map(s=>s.lesson)),await page.evaluate(()=>marineCycleFourIds));
          assert.deepEqual(await page.evaluate(()=>scopeSlides.slice(cycleThreeStart,cycleFourStart).map(s=>s.lesson)),await page.evaluate(()=>marineCycleThreeIds));
          assert.equal(await page.evaluate(()=>marineCascade(0,100)[1][2]),124);
          assert.equal(await page.evaluate(()=>diveReadings(8000).zone),4);
          assert.equal(await page.evaluate(()=>validFieldRecords(S.fieldRecords)),true);
          assert.equal(await page.evaluate(()=>marineKeyCandidates('silhouette').length),8);
          assert.equal(await page.evaluate(()=>Object.keys(marineFieldQuiz).length),8);
          assert.equal(await page.locator('[data-campus-click="marineAtlas|plancton"]').count(),1);
        }
      }
      if(oldCache==='academia-v1.1.1'){
        assert.ok(journal.indexOf('V1.1.1')>0);
        await page.evaluate(()=>spaceLesson('physique','mesures'));
        assert.equal(await page.locator('.physics-reference-notes #lesson-section-16').count(),1);
        assert.equal(await page.evaluate(()=>S.readingTools.marks['physique:mesures:16'].note),'Vérifier la dispersion');
        assert.equal(await page.evaluate(()=>S.history['physique:mesures']),true);
        assert.equal(await page.locator('.power-figure svg').count(),4);
      }
    }
    if(['academia-v0.77.0','academia-v0.77.1','academia-v0.78.0','academia-v0.79.0','academia-v0.80.0','academia-v0.81.0','academia-v0.82.0','academia-v0.83.0','academia-v0.84.0','academia-v0.85.0','academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache)){
      await page.locator('#campus-installation').click();
      await page.locator('#updates summary').click();
      const headings=await page.locator('#updates h4').allTextContents();
      const restored=Array.from({length:7},(_,i)=>'V0.'+(77-i)+'.0');
      assert.equal(headings[0],'V'+targetVersion);
      if(oldCache==='academia-v0.77.1')assert.equal(headings[headings.indexOf(restored[0])-1],'V0.77.1');
      if(['academia-v0.78.0','academia-v0.79.0'].includes(oldCache)){
        const previous=['V0.78.0','V0.77.1'];
        const offset=headings.indexOf(previous[0]);
        assert.ok(offset>0);
        assert.deepEqual(headings.slice(offset,offset+previous.length),previous);
      }
      if(oldCache==='academia-v0.79.0')assert.ok(headings.indexOf('V0.79.0')>0 && headings.indexOf('V0.79.0')<headings.indexOf('V0.78.0'));
      if(oldCache==='academia-v0.80.0'){
        const offset=headings.indexOf('V0.80.0');
        assert.ok(offset>0);
        assert.deepEqual(headings.slice(offset,offset+4),['V0.80.0','V0.79.0','V0.78.0','V0.77.1']);
      }
      if(oldCache==='academia-v0.81.0'){
        const offset=headings.indexOf('V0.81.0');
        assert.ok(offset>0);
        assert.deepEqual(headings.slice(offset,offset+5),['V0.81.0','V0.80.0','V0.79.0','V0.78.0','V0.77.1']);
      }
      if(['academia-v0.82.0','academia-v0.83.0','academia-v0.84.0','academia-v0.85.0','academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache)){
        const previous=['V0.82.0','V0.81.0','V0.80.0','V0.79.0','V0.78.0','V0.77.1'];
        if(oldCache!=='academia-v0.82.0')previous.unshift('V0.83.0');
        if(['academia-v0.84.0','academia-v0.85.0','academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.84.0');
        if(['academia-v0.85.0','academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.85.0');
        if(['academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.86.0');
        if(['academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.87.0');
        if(['academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.88.0');
        if(['academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.89.0');
        if(['academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.90.0');
        if(['academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.91.0');
        if(['academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.92.0');
        if(['academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.93.0');
        if(['academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.94.0');
        if(['academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.95.0');
        if(['academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.96.0');
        if(['academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.97.0');
        if(['academia-v0.98.0','academia-v0.99.0'].includes(oldCache))previous.unshift('V0.98.0');
        if(oldCache==='academia-v0.99.0')previous.unshift('V0.99.0');
        const offset=headings.indexOf(previous[0]);
        assert.ok(offset>0);
        assert.deepEqual(headings.slice(offset,offset+previous.length),previous);
      }
      assert.deepEqual(headings.slice(headings.indexOf(restored[0]), headings.indexOf(restored[0])+restored.length),restored);
      for(const version of restored){
        const note=page.locator('#updates h4').getByText(version,{exact:true}).locator('xpath=following-sibling::*[1]');
        await note.waitFor({state:'visible'});
        assert.ok((await note.textContent()).trim().length>20,version);
      }
      await page.keyboard.press('Escape');
    }
    if(oldCache==='academia-v0.99.0'){
      assert.equal(original.curriculum,'biologie-marine','Le scénario V0.99 doit réellement migrer le parcours marin');
      assert.equal(await page.evaluate(()=>S.curriculum),original.curriculum);
      assert.deepEqual(await page.evaluate(()=>S.studyPlan),original.studyPlan);
      await page.evaluate(()=>go(0));
      await page.locator('#student-welcome').waitFor();
      assert.equal(await page.locator('#welcome-curriculum').count(),0);
      assert.equal(await page.locator('#welcome-minutes').count(),0);
      await page.locator('#student-name').fill('Étudiant de V0.99');
      await page.locator('#student-welcome button[type=submit]').click();
      await page.getByRole('heading',{name:'Bonjour, Étudiant de V0.99'}).waitFor();
      assert.equal(await page.evaluate(()=>S.curriculum),'biologie-marine');
      assert.deepEqual(await page.evaluate(()=>S.studyPlan),original.studyPlan);
      await page.evaluate(()=>spaceLesson('biologie-marine','ocean-monde-vivant'));
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes['biologie-marine:ocean-monde-vivant']);
      assert.equal(await page.evaluate(()=>S.history['biologie-marine:ocean-monde-vivant']),true);
      await page.reload();
      await page.getByRole('heading',{name:'Bonjour, Étudiant de V0.99'}).waitFor();
      assert.equal(await page.evaluate(()=>S.curriculum),original.curriculum);
      assert.deepEqual(await page.evaluate(()=>S.studyPlan),original.studyPlan);
      assert.equal(await page.evaluate(()=>S.notes['biologie-marine:ocean-monde-vivant']),original.notes['biologie-marine:ocean-monde-vivant']);
      assert.equal(await page.evaluate(()=>S.history['biologie-marine:ocean-monde-vivant']),true);
    }
    if(editedChapters.length){
      for(const [course,id] of editedChapters){
        await page.evaluate(([key,lesson])=>spaceLesson(key,lesson),[course,id]);
        assert.equal(await page.locator('#history-notes').inputValue(),original.notes[course+':'+id]);
        if(course==='histoire'||['academia-v0.81.0','academia-v0.84.0','academia-v0.85.0','academia-v0.86.0','academia-v0.87.0','academia-v0.88.0','academia-v0.89.0','academia-v0.90.0','academia-v0.91.0','academia-v0.92.0','academia-v0.93.0','academia-v0.94.0','academia-v0.95.0','academia-v0.96.0','academia-v0.97.0','academia-v0.98.0','academia-v0.99.0'].includes(oldCache)){
          assert.equal(await page.evaluate(([course,id])=>S.history[lessonProgressKey(course,id)],[course,id]),true);
        }
        await page.evaluate(()=>jumpToStudySection('history-quiz'));
        const principal=page.locator('#history-quiz');
        if(course==='litterature'){
          if(oldCache==='academia-v1.22.0'){
            const section=id==='japon-heian'?8:4;
            const key=course+':'+id+':'+section;
            assert.equal(await page.locator('#lesson-paragraph-'+section+'-1 mark[data-course-highlight]').textContent(),original.readingTools.marks[key].ranges[0].text);
            assert.equal(await page.locator('#lesson-paragraph-'+section+'-2 mark[data-course-highlight]').count(),0);
            assert.equal(await page.evaluate(k=>S.readingTools.marks[k].note,key),'Essai '+id);
          }
          // Les anciennes réponses restent liées aux anciens choix, même si la bonne position a changé.
          for(const [kind,selector] of [['principal','#history-quiz'],['application','#lesson-practice-quiz'],['complement','#lesson-quiz-complement']]){
            const key=course+':'+id+':'+kind;
            const prior=original.quizAttempts[key];
            if(!prior)continue;
            const form=page.locator(selector);
            assert.equal(await form.locator('input:checked').count(),0,key);
            assert.deepEqual(await page.evaluate(k=>S.quizAttempts[k],key),prior);
            assert.match(await form.locator('.quiz-attempt-history').textContent(),/Version antérieure/);
            const items=Object.values(prior)[0].items;
            for(const [question,options,right,why] of items){
              const archive=await form.locator('.quiz-attempt-history').textContent();
              assert.ok(archive.includes(question)&&archive.includes(options[right])&&archive.includes(why),key);
            }
            assert.ok((await form.locator('.quiz-attempt-history').textContent()).includes('dernier '+items.length+'/'+items.length));
          }
          if(['academia-v1.21.0','academia-v1.22.0'].includes(oldCache)){
            assert.equal(await page.evaluate(k=>S.history[k],course+':'+id),true);
            const right=await page.evaluate(id=>locateLesson('litterature',id).lesson.quiz[2],id);
            await principal.locator('input[name=answer]').nth(right).check();
            await principal.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
            assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/);
            const key=course+':'+id+':principal';
            const record=await page.evaluate(k=>S.quizAttempts[k],key);
            assert.equal(Object.keys(record).length,2);
            const version=Object.keys(original.quizAttempts[key])[0];
            assert.deepEqual(record[version],original.quizAttempts[key][version]);
          }
        }else{
          assert.equal(await principal.locator('input:checked').count(),1);
          assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/);
          if(original.quizAttempts[course+':'+id+':application']){
            const application=page.locator('#lesson-practice-quiz');
            assert.equal(await application.locator('input:checked').count(),1);
            assert.match(await application.getByRole('status').textContent(),/Réponse correcte/);
          }
        }
        assert.equal(await page.locator('#history-quiz fieldset,#lesson-practice-quiz fieldset,#lesson-quiz-complement fieldset').count(),5);
      }
    }
    for(const id of editorialMathIds){
      await page.evaluate(id=>showMath(id),id);
      assert.equal(await page.locator('#math-lesson-note').inputValue(),original.notes['math:'+id]);
      assert.equal(await page.locator('#math-reasoning').inputValue(),original.notes['math-'+id+'-brouillon']);
      assert.equal(await page.evaluate(id=>S.done['math-'+id],id),true);
      await page.evaluate(()=>jumpToStudySection('math-main-quiz'));
      const quiz=page.locator('#math-main-quiz');
      assert.equal(await quiz.locator('input:checked').count(),1);
      assert.match(await quiz.locator('[data-math-quiz-score]').textContent(),/1 \/ 1 réponses correctes/);
      assert.equal(await page.locator('#math-quiz-complement fieldset').count(),4);
    }
    if(['academia-v0.73.0','academia-v0.93.0'].includes(oldCache)){
      assert.deepEqual(await page.evaluate(()=>S.engineeringLabReports),original.engineeringLabReports);
      await page.evaluate(()=>{
        spaceLesson('electronique','composants-rc');
        jumpToStudySection('lesson-labs');
      });
      const laboratory=page.locator('.engineering-lab-inline');
      await laboratory.locator(':scope > summary').click();
      await laboratory.locator('[data-report-history] summary').click();
      assert.match(await laboratory.locator('[data-report-history]').innerText(),/Vérifié en simulation/);
    }
    if(oldCache==='academia-v0.94.0'){
      assert.deepEqual(await page.evaluate(()=>S.engineeringLabReports),original.engineeringLabReports);
      await page.evaluate(()=>{
        spaceLesson('electronique','instrumentation-basse-tension');
        jumpToStudySection('lesson-labs');
      });
      const laboratory=page.locator('.engineering-lab-inline');
      await laboratory.locator(':scope > summary').click();
      await laboratory.locator('[data-report-history] summary').click();
      assert.match(await laboratory.locator('[data-report-history]').innerText(),/L’écart initial est exprimé en volts/);
    }
    if(oldCache==='academia-v0.96.0'){
      assert.deepEqual(await page.evaluate(()=>S.engineeringLabReports),original.engineeringLabReports);
      await page.evaluate(()=>{
        spaceLesson('genie-mecanique','axes-roulements');
        jumpToStudySection('lesson-labs');
      });
      const laboratory=page.locator('.engineering-lab-inline');
      await laboratory.locator(':scope > summary').click();
      await laboratory.locator('[data-report-history] summary').click();
      assert.match(await laboratory.locator('[data-report-history]').innerText(),/Essai archivé à 125 %/);
    }
    if(logicUpgrade){
      await page.evaluate(()=>spaceLesson('logique','premisses'));
      const opening=page.locator('#a1-inquiry-opening');
      const text=await opening.textContent();
      assert.match(text,/Une bibliothèque ferme son étage.*1\. Quel fait la personne donne-t-elle comme raison \?.*2\. Que faudrait-il vérifier pour savoir si ouvrir plus longtemps serait utile \?/s);
      assert.equal(await opening.locator('textarea').inputValue(),logicDraft);
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes[logicLesson]);
      assert.deepEqual(await page.evaluate(key=>S.a1Inquiry[key],logicLesson),original.a1Inquiry[logicLesson]);
      await page.evaluate(()=>jumpToStudySection('history-quiz'));
      const quiz=page.locator('#history-quiz');
      assert.match(await quiz.textContent(),/« La dépense dépasse la recette prévue, donc le projet nécessite une autre source de financement\. » Quelle est la conclusion/);
      const old=quiz.locator('.quiz-attempt-history');
      await old.locator(':scope > summary').click();
      assert.match(await old.getByText('Version antérieure', {exact:false}).textContent(),/dernier 1\/1/);
      await quiz.locator('input[name=answer]').nth(1).check();
      await quiz.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
      assert.match(await quiz.locator('#quiz-result').textContent(),/Réponse correcte.*dépassement comme raison/);
      assert.equal(await page.evaluate(()=>Object.keys(S.quizAttempts['logique:premisses:principal']).length),2);
    }
    if(editorialUpgrade){
      await page.evaluate(()=>spaceLesson('histoire','evolution-humaine'));
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes[historyNoteKey]);
      assert.equal(await page.getByRole('img',{name:/Humains, chimpanzés et bonobos/}).count(),1);
      assert.equal(await page.evaluate(key=>S.readingTools.marks[key+':0'].note,historyNoteKey),'Annotation sur la parenté');
      assert.equal(await page.evaluate(key=>S.seminarGrades[key+':seminaire'].revised,historyNoteKey),16);
      await page.evaluate(()=>spaceLesson('logique','premisses'));
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes['logique:premisses']);
      await page.evaluate(()=>showMath('math-a1-13'));
      assert.equal(await page.locator('#mouv-a01').inputValue(),original.notes[vectorsKey+':a01']);
      await page.locator('[data-learning-section=quiz] > summary').click();
      const history=page.locator('.quiz-attempt-history');
      await history.locator(':scope > summary').click();
      assert.match(await history.getByText('Version antérieure', {exact:false}).textContent(),/dernier 6\/6/);
      assert.equal(await page.locator('#math-main-quiz input:checked').count(),0);
    }
    if(literatureCycleUpgrade){
      await page.evaluate(()=>showBackup());
      page.once('dialog',dialog=>dialog.accept());
      await page.locator('input[data-campus-change="restore"]').setInputFiles({
        name:'academia-v0.64.6.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(original))
      });
      await page.waitForFunction(()=>localStorage.getItem('au-before-restore') !== null);
      assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.au)),original);
      assert.deepEqual(await page.evaluate(()=>S.seminarGrades),original.seminarGrades);
      assert.equal(await page.evaluate(key=>S.history[key],litLesson),true);
      const cycle=page.locator('section[aria-labelledby=literature-cycle-three]');
      async function openLiterature(){
        await page.evaluate(()=>go(1));
        await page.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();
      }
      await openLiterature();
      const lessons=['langage-poetique','sappho-sor-juana','li-bai-du-fu','rumi-hafez-darwich','basho-hwang-jini','baudelaire-harjo-bacon'];
      const expectedIndices=await page.evaluate(ids=>ids.map(id=>String(locateLesson('litterature',id).index)),lessons);
      assert.deepEqual(await cycle.locator('[data-lesson]').evaluateAll(nodes=>nodes.map(node=>node.dataset.lesson)),expectedIndices);
      for(const [position,id] of lessons.entries()){
        await cycle.locator('[data-lesson]').nth(position).click();
        assert.ok(await page.locator('#lesson-reading .lesson-table tr').count()>=3,id);
        assert.equal(await page.locator('#seminar-course-guide').evaluate(details=>details.open),false,id);
        if(id==='basho-hwang-jini'){
          assert.equal(await page.locator('#history-notes').inputValue(),original.notes[litLesson]);
          assert.equal(await page.locator('#seminar-answer').inputValue(),original.notes[litLesson+':seminaire']);
        }
        await page.locator('#history-back').click();
      }
      const openExam=()=>cycle.getByRole('button',{name:/Évaluation du cycle III/}).click();
      await openExam();
      const copy=page.locator('#project-'+litExam), initial=page.locator('#exam-first-'+litExam);
      assert.equal(await copy.inputValue(),original.notes['synthese:'+litExam]);
      assert.equal(await initial.inputValue(),'14');
      const revised=page.locator('#exam-revised-'+litExam);
      await revised.fill('Je distingue le mouvement de la voix dans le sonnet et le sijo.');
      await revised.locator('xpath=following-sibling::button[1]').click();
      await page.reload();
      await openLiterature();
      await openExam();
      assert.match(await revised.inputValue(),/sonnet et le sijo/);
      assert.equal(await initial.inputValue(),'14');
    }
    if(mathsCycleUpgrade){
      // Import d'une sauvegarde de la version précédente, dans le navigateur hors ligne.
      await page.evaluate(()=>showBackup());
      page.once('dialog',dialog=>dialog.accept());
      await page.locator('input[data-campus-change="restore"]').setInputFiles({
        name:'academia-v0.64.5.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(original))
      });
      await page.waitForFunction(key=>Boolean(JSON.parse(localStorage.au).adaptiveStates?.[key]),cycleStable);
      assert.deepEqual(await page.evaluate(key=>S.adaptiveStates[key],cycleStable),original.adaptiveStates[cycleLegacy]);
      assert.deepEqual(await page.evaluate(()=>S.adaptiveSession.queue),[cycleStable]);
      await page.evaluate(()=>showAdaptiveRevision());
      await page.getByRole('heading',{name:'Quelles sont les deux vérifications d’une récurrence simple ?'}).waitFor();
      await page.getByRole('button',{name:'Afficher la réponse'}).click();
      await page.getByRole('button',{name:'Bien compris'}).click();
      assert.equal(await page.evaluate(key=>S.adaptiveStates[key].attempts,cycleStable),2);
      await page.evaluate(()=>showMath('cycle-1'));
      await page.getByText('5 / 6 leçons autoévaluées',{exact:true}).waitFor();
      for(const id of ['fondements-1','fondements-2','fondements-3','fondements-4','fondements-5','fondements-6']){
        await page.locator('[data-math-open="'+id+'"]').click();
        await page.getByRole('navigation',{name:'Plan de la leçon'}).waitFor();
        if(id==='fondements-5'){
          assert.equal(await page.locator('#math-lesson-note').inputValue(),original.notes['math:fondements-5']);
          assert.equal(await page.locator('#math-seminar').inputValue(),original.notes['math-fondements-5-seminaire']);
          assert.equal(await page.locator('#math-seminar').locator('..').locator('[name=revised]').inputValue(),'5');
        }
        if(id==='fondements-6'){
          await page.locator('[data-math-proof]').evaluate(el=>{for(let node=el.parentElement;node;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;});
          const proof=page.locator('[data-math-proof]');
          await proof.locator('[name=reasoning]').fill('Au rang 1, 2 = 1 × 2. Au rang suivant, je rajoute 2(n+1).');
          await proof.locator('button[type=submit]').click();
          await page.locator('[data-math-assessed]').check();
        }
        await page.getByRole('button',{name:'Retour au cycle I',exact:true}).click();
      }
      await page.getByText('6 / 6 leçons autoévaluées',{exact:true}).waitFor();
      await page.getByRole('button',{name:'Voir les six cycles du programme'}).click();
      await page.locator('[data-math-year-exam="math-cycle1-examen"]').click();
      const exam=page.locator('#project-math-cycle1-examen');
      assert.equal(await exam.inputValue(),original.notes['synthese:math-cycle1-examen']);
      const saveExam=exam.locator('xpath=following-sibling::button[1]');
      await saveExam.click(); // Modifier le brouillon historique.
      await exam.fill('Au rang initial les deux membres valent 1 ; je justifie ensuite le passage au rang suivant.');
      await saveExam.click(); // Enregistrer avant la réouverture.
      await page.reload();
      await page.evaluate(()=>showMath());
      await page.locator('[data-math-year-exam="math-cycle1-examen"]').click();
      assert.match(await exam.inputValue(),/rang initial/);
      assert.equal(await page.evaluate(()=>S.done['math-fondements-6']),true);
      assert.match(await page.evaluate(()=>S.notes['math-fondements-6-tentative']),/2 = 1 × 2/);
    }
    if(oldCache==='academia-v0.64.4'){
      await page.evaluate(()=>spaceLesson('litterature','langage-poetique','lesson-reading'));
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes['litterature:langage-poetique']);
      assert.equal(await page.locator('#seminar-answer').inputValue(),original.notes['litterature:langage-poetique:seminaire']);
    }
    if(['academia-v0640','academia-v0641','academia-v0642','academia-v0.64.3','academia-v0.64.4'].includes(oldCache))assert.equal(
      await page.evaluate(async()=> (await fetch('./cours-hors-ligne/physique.html')).text()),
      'Copie de physique enregistrée avant la mise à jour');
    if(oldCache==='academia-v0629'){
    original.history['logique:validite']=true;
    original.notes['logique:validite']='Ancienne note sur les contre-modèles.';
    original.notes['synthese:logique-cycle1-examen']='Ancienne copie du cycle I.';
    original.notes['synthese:logique-cycle1-examen-note-initiale']='15';
    original.notes['physique:ondes']='Ancienne note de physique.';
  }
  if(oldCache==='academia-v0628'){
    original.history['physique:ondes']=true;
    original.notes['physique:forces:laboratoire-hypothese']='Prédiction du chariot avant la mise à jour.';
    original.notes['physique:ondes']='Ancienne note sur les ondes.';
    original.notes['synthese:physique-cycle1-examen']='Ancienne copie de physique.';
    original.notes['litterature:langage-poetique']='Ancienne note de littérature.';
  }
  if(oldCache==='academia-v0627'){
    original.history['litterature:gilgamesh-enheduanna']=true;
    original.notes['litterature:gilgamesh-enheduanna']='Annotation ancienne du cycle II';
    original.notes['synthese:litterature-cycle2-examen']='Copie initiale de littérature';
    original.notes['synthese:litterature-cycle2-examen-revision']='Copie révisée de littérature';
    original.notes['synthese:litterature-cycle2-examen-note-revisee']='14';
  }
  if(oldCache==='academia-v0604'){
      await page.evaluate(()=>spaceLesson('histoire','evolution-humaine','lesson-history-td'));
      assert.equal(await page.locator('#lesson-history-td').textContent(),'Une fouille archéologique hypothétique');
      assert.ok(await page.locator('#lesson-section-0 + p').evaluate(p=>p.classList.contains('passage-highlight')));
      assert.equal(await page.locator('[data-seminar-grades="histoire:evolution-humaine:seminaire"] [name=revised]').inputValue(),'13');
      await page.evaluate(()=>openHistoryCycleOneExam());
      assert.equal(await page.locator('#exam-first-histoire-cycle1-examen').inputValue(),'0');
    }
    if(recentHistory){
      await page.evaluate(()=>spaceLesson('histoire','evolution-humaine','lesson-history-td'));
      assert.ok(await page.locator('#lesson-section-0 + p').evaluate(p=>p.classList.contains('passage-highlight')));
      assert.equal(await page.locator(`[data-history-copy="${originalTd}"]`).inputValue(),original.notes[originalTd]);
      assert.equal(await page.locator(`[data-history-copy="${originalTd}:revision"]`).inputValue(),original.notes[originalTd+':revision']);
      assert.equal(await page.locator(`[data-seminar-grades="${originalTd}"] [name=first]`).inputValue(),'0');
      await page.evaluate(()=>openHistoryCycleOneExam());
      assert.equal(await page.locator(`[data-history-copy="${currentCycle}:revision"]`).inputValue(),original.notes[currentCycle+':revision']);
      assert.equal(await page.locator(`[data-seminar-grades="${currentCycle}"] [name=revised]`).inputValue(),'18');
      await page.evaluate(()=>spaceLesson('histoire','chine','lesson-reading'));
      assert.equal(await page.locator('#history-notes').inputValue(),original.notes['histoire:chine']);
      assert.equal(await page.locator('[data-learning-path]').getByText('Validation historique',{exact:true}).isVisible(),true);
      assert.deepEqual(await page.evaluate(()=>S.adaptiveStates),original.adaptiveStates);
      assert.deepEqual(await page.evaluate(()=>S.reviews),original.reviews);
      await page.evaluate(()=>openHistoryCycleTwoExam());
      assert.equal(await page.locator('#history-cycle-two-assessment').isVisible(),true);
    }
    if(['academia-v0621','academia-v0622'].includes(oldCache)){
      await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-history-td'));
      assert.equal(await page.locator(`[data-history-copy="${cityTd}:revision"]`).inputValue(),original.notes[cityTd+':revision']);
      assert.equal(await page.locator(`[data-seminar-grades="${cityTd}"] [name=first]`).inputValue(),'0');
      assert.equal(await page.locator(`[data-seminar-grades="${cityTd}"] [name=revised]`).inputValue(),'16');
      assert.deepEqual(await page.evaluate(()=>S.quizEvidence),original.quizEvidence);
      assert.equal(await page.evaluate(()=>S.quizAttempts),undefined);
      assert.equal(await page.locator('[aria-label="Parcours universitaire validé"]').count(),0);
      await page.evaluate(()=>jumpToStudySection('history-quiz'));
      const quiz=page.locator('#history-quiz');
      assert.equal(await quiz.locator('input:checked').count(),0);
      const answer=await page.evaluate(()=>locateLesson('histoire','nubie-kerma').lesson.quiz[2]);
      await quiz.getByRole('radio').nth(answer).check();
      await quiz.getByRole('button',{name:'Vérifier ma réponse'}).click();
      assert.equal(await page.evaluate(()=>Object.values(S.quizAttempts['histoire:nubie-kerma:principal'])[0].attempts.length),1);
      assert.equal(await page.locator('[data-learning-path]').getByText('Validation historique',{exact:true}).isVisible(),true);
    }
    if(['academia-v0623','academia-v0624','academia-v0624-r2'].includes(oldCache)){
      await page.evaluate(()=>spaceLesson('histoire','evolution-humaine','lesson-seminar'));
      assert.equal(await page.locator('#seminar-answer').inputValue(),original.notes[seminarKey]);
      assert.deepEqual(await page.evaluate(()=>S.seminarArchive),original.seminarArchive);
      assert.deepEqual(await page.evaluate(()=>S.seminarGrades),original.seminarGrades);
      assert.equal(await page.getByRole('button',{name:'Préparer une demande de correction'}).isEnabled(),true);
    }
    if(oldCache==='academia-v0624-r2'){
      await page.evaluate(()=>showCivilisations());
      assert.equal(await page.locator('#history-progress').getAttribute('max'),'36');
      await page.evaluate(()=>openHistoryAssessment('history-annual-assessment'));
      assert.ok(await page.locator('#history-annual-assessment').isVisible());
    }
    const mode=page.getByLabel('Mode d’étude');
    if(await mode.inputValue()==='mecatronique')await page.evaluate(()=>go(12));
    else await mode.selectOption('mecatronique');
    await page.getByRole('heading',{name:'Faculté des sciences de l’ingénieur'}).waitFor();
    assert.equal(await page.evaluate(()=>S.notes['physique:forces']),'Note avant migration');
    const oldMission=await page.evaluate(()=>engineeringProject().missions?.[1]?.evidence);
    assert.equal(oldMission,original.engineeringProjects?.['au-01'].missions[1].evidence);
    if(oldCache==='academia-v0625'){
      await page.evaluate(()=>openCurriculumYear(0));
      assert.equal(await page.locator('[data-curriculum-lesson^="robotique:"]').count(),12);
      await page.evaluate(()=>showEngineeringExam());
      assert.equal(await page.locator('#engineering-exam-0').inputValue(),original.notes['engineering:au-01:exam:0']);
      assert.equal(await page.locator('[data-seminar-grades="engineering:au-01:exam"] [name=revised]').inputValue(),'15');
      await page.evaluate(()=>showEngineeringExam('dossier-annuel'));
      assert.ok(await page.getByText('Soutenance et seconde copie · 4 points').isVisible());
      await page.evaluate(()=>showSpace('Hangar robotique'));
      assert.equal(await page.locator('[data-engineering-requirement]').count(),12);
      const f04=page.locator('[data-engineering-requirement="F04"]');
      await f04.locator(':scope > summary').click();
      assert.equal(await f04.locator('[data-acceptance-mode="physical"] [name=outcome]').inputValue(),'pending');
      assert.deepEqual(await page.evaluate(()=>engineeringProject().trials),original.engineeringProjects['au-01'].trials);
      await page.evaluate(()=>openHistoryAssessment('history-annual-assessment'));
      assert.equal(await page.locator('[data-history-copy="synthese:histoire-annee-1:revision"]').inputValue(),
        original.notes['synthese:histoire-annee-1:revision']);
    }
    await page.evaluate(()=>showSpace('Bureau d’études'));
    const dossier=await page.getByRole('link',{name:'Dossier directeur et blocages'}).getAttribute('href');
    const body=await page.evaluate(async path=>{
      const response=await fetch(path);
      if(!response.ok)throw new Error('Dossier hors connexion indisponible');
      return response.text();
    },dossier);
    assert.match(body,/Dossier directeur/);
    for(const [label,file] of [
      ['Télécharger le schéma KiCad du diagnostic','au-01-interfaces-diagnostic.kicad_sch'],
      ['Télécharger le schéma KiCad de puissance','au-01-puissance.kicad_sch'],
      ['Télécharger la macro FreeCAD des supports','au-01-supports.FCMacro']
    ]){
      const downloading=page.waitForEvent('download');
      await page.getByRole('link',{name:label}).click();
      const download=await downloading;
      assert.equal(download.suggestedFilename(),file);
      assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync(path.join(current,'docs',file)));
    }
    if(oldCache==='academia-v1.24.1'){
      const id='litterature-cycle2-examen';
      await page.evaluate(id=>showWrittenProjects(id),id);
      assert.equal(await page.locator('#project-'+id+' + div').innerText(),original.notes['synthese:'+id]);
      assert.equal(await page.locator('#exam-first-'+id+' + div').innerText(),'13');
      assert.equal(await page.locator('#exam-revised-'+id+' + div').innerText(),original.notes['synthese:'+id+'-revision']);
      assert.equal(await page.locator('#exam-second-'+id+' + div').innerText(),'16');
      assert.equal(await page.locator('[data-a1-exam-feedback="'+id+'"] details').count(),1);
      const variant=id+'-variante';
      await page.evaluate(()=>openLiteratureVariantExam());
      assert.equal(await page.locator('#project-'+variant).inputValue(),'');
      assert.equal(await page.locator('[data-a1-exam-feedback="'+variant+'"] details').count(),0);
      assert.ok(await page.evaluate(()=>writtenProjects.filter(p=>p.literaturePhase6).length===8));
    }
    assert.deepEqual(errors,[]);
    console.log('Migration depuis '+oldCache+' vers la V'+targetVersion+', manifeste, données et reprise hors connexion vérifiés.');
  }finally{
    await browser?.close();
    if(server)await new Promise(resolve=>server.close(resolve));
    fs.rmSync(baseline,{recursive:true,force:true});
  }
}

(async()=>{
  const filter=process.env.PWA_UPGRADE_BASELINE;
  const selected=filter?releaseBaselines.filter(([, , cache])=>cache===filter):releaseBaselines;
  assert.ok(selected.length,'Baseline PWA inconnue : '+filter);
  for(const baseline of selected)await verifyUpgrade(...baseline);
})().catch(error=>{console.error(error);process.exitCode=1;});
