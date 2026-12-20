// Exercice à horloge manuelle. Aucun accès aux moteurs, au réseau ou au stockage.
const dobbyAu01Limit = 500;
function dobbyAu01Initial() {
  return { mode:'stop', linked:true, tripped:false, gap:0, elapsed:0 };
}
function dobbyAu01Step(state, action) {
  switch(action) {
    case 'reset': return dobbyAu01Initial();
    case 'cut': return {...state,linked:false};
    case 'restore': return {...state,linked:true,gap:0};
    case 'arm': return state.linked && state.tripped ? {...state,tripped:false,mode:'stop'} : state;
    case 'tick': {
      const elapsed=state.elapsed+100;
      const gap=state.linked?0:state.gap+100;
      const tripped=state.tripped || gap>=dobbyAu01Limit;
      return {...state,elapsed,gap,tripped,mode:tripped?'stop':state.mode};
    }
    default:
      if (!['forward','left','right','stop'].includes(action) || !state.linked || state.tripped) return state;
      return {...state,mode:action};
  }
}
function dobbyAu01Panel() {
  const panel=document.createElement('section');
  panel.className='card';
  panel.setAttribute('aria-labelledby','dobby-au01-heading');
  panel.innerHTML=`<h3 id="dobby-au01-heading">Dobby sur roulettes</h3>
    <p><strong>Projet d’extension AU-01 · Simulation sans achat.</strong> Concevoir un support amovible pour un Android embarqué. Le téléphone sert aux appels à Dobby dans ChatGPT. Le pilotage reste séparé : dans cette activité, aucune commande ne part vers un robot et le micro n’est pas utilisé.</p>
    <p><strong>Prérequis :</strong> savoir convertir des millisecondes en secondes et reconnaître l’aire d’appui d’un objet. Commence par prédire, puis compare au simulateur.</p>
    <h4>Défi : que fait le rover si la liaison tombe ?</h4>
    <p>Le rover simulé reçoit un signal de présence toutes les 100 ms. Coupe la liaison juste après un signal. Le rover ordonne l’arrêt après 500 ms sans signal. Si sa vitesse est supposée constante à 0,10 m/s avant cet ordre, quelle distance parcourt-il jusqu’à l’ordre d’arrêt ? Que doit-il faire quand la liaison revient ?</p>
    <p>Dans le simulateur, le temps ne s’écoule que lorsque tu appuies sur « Avancer de 100 ms ». Les commandes représentent des états, pas un trajet ni une distance de freinage.</p>
    <p><button type="button" data-action="forward">Avancer</button>
    <button type="button" data-action="left">Pivoter à gauche</button>
    <button type="button" data-action="right">Pivoter à droite</button>
    <button type="button" data-action="stop">Arrêter</button></p>
    <p><button type="button" data-action="cut">Couper la liaison</button>
    <button type="button" data-action="tick">Avancer de 100 ms</button>
    <button type="button" data-action="restore">Rétablir la liaison</button>
    <button type="button" data-action="arm">Réarmer</button>
    <button type="button" data-action="reset">Recommencer</button></p>
    <p role="status"></p>
    <details><summary>Corrigé et limites du modèle</summary>
      <p>500 ms = 0,50 s. À 0,10 m/s, le rover parcourt 0,10 × 0,50 = 0,050 m, soit 5 cm <strong>jusqu’à l’ordre d’arrêt</strong>. Un vrai rover peut continuer à avancer pendant le freinage ; ce modèle ne calcule pas cette distance.</p>
      <p>Le retour du signal ne remet pas les moteurs en marche. Il faut d’abord réarmer, puis donner une nouvelle commande. Essaie une commande juste après le retour du signal pour le vérifier.</p>
    </details>
    <details><summary>Conception du support et transfert</summary>
      <p>Mesure ton téléphone avec sa coque et note sa masse. Dessine le support bas et centré, avec accès au micro, au haut-parleur et à la recharge. Sur ton schéma, trace la zone délimitée par les points d’appui au sol. À l’arrêt, sur sol horizontal, la projection verticale du centre de gravité de l’ensemble doit rester à l’intérieur de cette zone. Cela ne garantit pas la stabilité sur une pente ou en virage.</p>
      <p><strong>Transfert :</strong> un autre prototype dépasse une distance maximale de 4 cm avant l’ordre d’arrêt. Il roule à 0,08 m/s et son délai maximal est de 600 ms. Quel délai maximal respecter à vitesse inchangée ?</p>
      <details><summary>Vérifier le calcul</summary><p>0,08 × 0,60 = 0,048 m, soit 4,8 cm : le prototype dépasse la limite. Le délai maximal théorique est 0,04 ÷ 0,08 = 0,50 s, soit 500 ms. Ce seuil ne couvre pas le freinage réel.</p></details>
    </details>
    <p><strong>À déposer dans ton portfolio :</strong> croquis coté, calcul annoté et trace des états à 400 ms, 500 ms, au retour de la liaison et après réarmement. Cette simulation ne valide ni le montage ni l’arrêt réel.</p>`;
  let state=dobbyAu01Initial();
  const status=panel.querySelector('[role="status"]');
  const label={stop:'À l’arrêt',forward:'Avance',left:'Pivote à gauche',right:'Pivote à droite'};
  const render=()=>{
    status.textContent=`Temps simulé : ${state.elapsed} ms. Liaison ${state.linked?'active':'coupée'}. Sans signal : ${state.gap} ms. ${state.tripped?'Arrêt verrouillé':label[state.mode]}.`;
  };
  panel.querySelectorAll('button[data-action]').forEach(button=>{
    button.addEventListener('click',()=>{state=dobbyAu01Step(state,button.dataset.action);render();});
  });
  render();
  return panel;
}
