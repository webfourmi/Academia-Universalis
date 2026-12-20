// Les choix suivent les caractères des fiches DORIS référencées dans marineAtlas.
// Une forme générale seule ne produit jamais une proposition transférable.
const marineKeySteps={
 silhouette:{
  ask:'Quelle forme reconnais-tu le mieux ?',
  tip:'Observe la silhouette entière. Les photos illustrent des formes possibles. Une ressemblance de couleur ne suffit pas.',
  choices:[
   ['Des nageoires et une tête de poisson','fish','saupe'],
   ['Des bras étalés autour d’un centre ou d’une tête','arms','invertebres'],
   ['Une ombrelle en disque avec des appendices dessous','meduse','meduse'],
   ['De longues feuilles en rubans formant un herbier','algues-plantes','algues-plantes']
  ]},
 fish:{
  ask:'Quel profil vois-tu de côté ?',
  tip:'Compare le museau, la position de la tête et le bord de la queue.',
  choices:[
   ['Tête coudée, museau en tube et queue effilée sans grande nageoire','poissons-vertebres','poissons-vertebres'],
   ['Tête massive, grande bouche et queue arrondie','merou','merou'],
   ['Flanc argenté et aplati, queue échancrée','bars','sar']
  ]},
 bars:{
  ask:'Quels dessins distingues-tu sur le flanc ?',
  tip:'Une ligne jaune ne tranche pas. Cherche d’abord deux barres transversales, derrière la tête puis à la base de la queue.',
  choices:[
   ['Deux larges barres noires, une à chaque extrémité du flanc','sar','sar'],
   ['De fines lignes dorées dans la longueur, sans ces deux barres','saupe','saupe']
  ]},
 arms:{
  ask:'Comment les bras rejoignent-ils le corps ?',
  tip:'Repère une tête ou un petit disque central. Des ventouses seules ne suffisent pas à distinguer ces animaux.',
  choices:[
   ['Bras souples sous une tête avec des yeux bien visibles','invertebres','invertebres'],
   ['Bras rayonnant autour d’un petit disque, généralement cinq','etoile','etoile']
  ]}
};
const marineKeyChecks={
 saupe:['Comptes-tu environ dix à douze lignes jaunes et vois-tu une petite bouche ?','Il faut un profil net pour compter les lignes. Une petite marque noire à la base de la nageoire pectorale peut aussi aider.'],
 sar:['Vois-tu une petite bouche sur une tête pointue et une barre qui descend de la nuque à mi-flanc ?','Regarde les deux emplacements sur le même flanc. Une seule tache près de la queue ne permet pas de trancher.'],
 merou:['La tête est-elle robuste avec des marques claires autour de l’œil et une queue arrondie ?','Le dessin des taches varie. Cherche aussi la bordure claire de la queue sur une vue de profil.'],
 'poissons-vertebres':['Vu de profil, le tube du museau paraît-il trois à quatre fois plus long que haut ?','Compare sa longueur à sa propre hauteur. Si le museau est vu de face, garde une identification au niveau du genre Hippocampus.'],
 invertebres:['Distingues-tu huit bras et deux rangées de ventouses sur la face interne d’un bras ?','Un bras peut être caché. Les élédones ont une seule rangée de ventouses. Ne déplace pas l’animal pour vérifier.'],
 etoile:['Sur le dessus des bras rouge orangé, distingues-tu de petites bosses irrégulières ?','Une vue rapprochée du dessus aide à distinguer les espèces rouges. Ne retourne pas l’animal.'],
 meduse:['Vois-tu un dôme central jaune et de nombreux petits boutons violets sous l’ombrelle ?','Observe à distance le profil et les extrémités des appendices. Ne touche pas la méduse.'],
 'algues-plantes':['Les rubans verts, larges d’environ un centimètre, sont-ils groupés en faisceaux de quatre à huit feuilles ?','Regarde plusieurs faisceaux à leur base. Si tu ne peux pas estimer la largeur sans arracher une feuille, laisse ce critère en suspens.']
};
function marineKeyCandidates(step){
 const node=marineKeySteps[step];
 return node?node.choices.flatMap(([,next])=>marineKeyCandidates(next)):[step];
}

function openMarineKey(panel,preview,finish){
 const path=[{id:'silhouette'}];
 let outcome='';
 panel.hidden=false;
 const q=selector=>panel.querySelector(selector);
 const button=(attr,label)=>`<button type="button" ${attr}>${label}</button>`;
 const credits=(id,second=false)=>`<details><summary>Crédit photo</summary>${atlasCredit(id,second)}</details>`;
 const source=id=>{
  const [label,url]=marineAtlas[id].ref;
  return `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} · ${e(marineAtlas[id].name)}</a>`;
 };
 function paint(){
  const {id}=path[path.length-1],node=marineKeySteps[id],item=marineAtlas[id];
  let title,content;
  if(outcome==='yes'){
   title='Hypothèse · '+item.name;
   content=`<p><i>${e(item.scientific)}</i></p><p>Compare ce second cliché à ton observation. Une autre espèce hors de cette sélection peut partager ces caractères.</p>
    ${atlasImage(id,true)}${credits(id,true)}
    <p>${e(item.limit)}</p><p>${source(id)}</p>
    ${button('data-key-apply','Inscrire comme identification probable')}
    <small>Seuls le nom et le degré de certitude changent. Tu pourras relire ta fiche avant de l’enregistrer.</small>`;
  }else if(outcome){
   title='Identification en suspens';
   const unknown=outcome==='unknown';
   content=`<p>${unknown?'Ce détail reste à vérifier. Observe un autre angle si possible.':'Cette sélection ne suffit pas pour identifier ton observation. Tu peux revenir sur tes choix ou garder une simple description.'}</p>
    ${unknown&&item?'<p>'+e(marineKeyChecks[id][1])+'</p>':''}
    ${unknown?'<details><summary>Comparer les fiches possibles</summary>'+marineKeyCandidates(id).map(k=>
     '<p>'+source(k)+'</p>'+atlasImage(k)+credits(k)+'<p>'+e(marineAtlas[k].limit)+'</p>').join('')+'</details>':''}
    ${button('data-key-leave','Garder ma fiche sans changement')}`;
  }else if(node){
   title=node.ask;
   content=`<p>${e(node.tip)}</p><div class="key-options">${node.choices.map(([label,next,pic])=>
    `<div>${button('data-key-choice="'+next+'"',atlasImage(pic)+'<span>'+e(label)+'</span>')}${credits(pic)}</div>`).join('')}</div>
    ${button('data-key-answer="no"','Aucune forme ne correspond')}`;
  }else{
   const [question,hint]=marineKeyChecks[id];
   title=question;
   content=`<p>Vérifie sur ton observation. La photo de référence peut ne pas montrer tous les détails.</p>
    ${atlasImage(id)}${credits(id)}<p>${e(hint)}</p>
    ${button('data-key-answer="yes"','Oui, je distingue ces caractères')}
    ${button('data-key-answer="no"','Non, les caractères diffèrent')}`;
  }
  panel.innerHTML=`<header><small>Clé de détermination · Méditerranée</small>
   <h4 tabindex="-1">${e(title)}</h4></header>
   <p>${path.length===1&&!outcome?'Huit espèces de l’atlas · Choisis d’après ce que tu observes. La photo personnelle ne fait pas l’objet d’une analyse automatique.':'Étape '+path.length+' · '+(node?marineKeyCandidates(id).length+' pistes':'Vérification')}</p>
   <div class="key-personal"></div>
   ${path.length>1?'<details><summary>Mes indices</summary><ol>'+path.slice(1).map(s=>'<li>'+e(s.label)+'</li>').join('')+'</ol></details>':''}
   ${content}
   ${!outcome?button('data-key-answer="unknown"','Je ne sais pas'):''}
   <div class="key-nav">${path.length>1||outcome?button('data-key-back','Retour')+button('data-key-reset','Recommencer'):''}
   ${button('data-key-close','Revenir à la fiche')}</div>`;
  if(!preview.hidden&&preview.src){
   const image=preview.cloneNode();image.className='';image.alt='Ma photo de terrain';
   q('.key-personal').append('Ma photo',image);
  }
  for(const b of panel.querySelectorAll('[data-key-choice]'))b.onclick=()=>{
   path.push({id:b.dataset.keyChoice,label:b.textContent});paint();
  };
  for(const b of panel.querySelectorAll('[data-key-answer]'))b.onclick=()=>{outcome=b.dataset.keyAnswer;paint();};
  if(q('[data-key-back]')){
   q('[data-key-back]').onclick=()=>{if(outcome)outcome='';else path.pop();paint();};
   q('[data-key-reset]').onclick=()=>{path.length=1;outcome='';paint();};
  }
  q('[data-key-close]').onclick=()=>finish();
  if(q('[data-key-leave]'))q('[data-key-leave]').onclick=()=>finish();
  if(q('[data-key-apply]'))q('[data-key-apply]').onclick=()=>finish(item.name+' ('+item.scientific+')');
  q('h4').focus({preventScroll:true});panel.scrollIntoView({block:'start'});
 }
 paint();
}
