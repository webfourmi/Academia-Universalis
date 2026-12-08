const labNumber = (value, digits = 3)=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:digits}).format(value);

function robotPose(left,right,track,time) {
  const v=(right+left)/2;
  const omega=(right-left)/track;
  const angle=omega*time;
  // Forme au demi-angle pour éviter la division par une vitesse angulaire proche de zéro.
  const half=angle/2;
  const distance=v*time*(Math.abs(half)<1e-8 ? 1 : Math.sin(half)/half);
  return {x:distance*Math.cos(half),y:distance*Math.sin(half),angle,v,omega};
}

function projectArm(first,second,shoulder,elbow) {
  const angle=shoulder+elbow;
  const joint=[first*Math.cos(shoulder),first*Math.sin(shoulder)];
  return {joint,tip:[joint[0]+second*Math.cos(angle),joint[1]+second*Math.sin(angle)]};
}

function simulatePid({kp,ki,kd,target}) {
  const dt=0.05, tau=0.7, gain=0.5;
  let measured=0, previous=0, integral=0, saturated=0;
  const points=[{t:0,y:0,u:0}];
  for (let step=1;step<=120;step++) {
    const error=target-measured;
    const derivative=-(measured-previous)/dt;
    const trialIntegral=integral+error*dt;
    const trial=kp*error+ki*trialIntegral+kd*derivative;
    if (!((trial>1&&error>0)||(trial<0&&error<0))) integral=trialIntegral;
    const command=kp*error+ki*integral+kd*derivative;
    const applied=Math.max(0,Math.min(1,command));
    if (command!==applied) saturated++;
    previous=measured;
    measured=gain*applied+(measured-gain*applied)*Math.exp(-dt/tau);
    points.push({t:step*dt,y:measured,u:applied});
  }
  return {points,saturated};
}

function sensorStatistics(readings,target,resolution) {
  const n=readings.length;
  const mean=readings.reduce((sum,value)=>sum+value,0)/n;
  const variance=readings.reduce((sum,value)=>sum+(value-mean)**2,0)/(n-1);
  return {mean,bias:mean-target,sd:Math.sqrt(variance),uncertainty:Math.sqrt(variance/n+resolution**2/12)};
}

const gridSize=6;
const gridObstacles=new Set(['2,1','2,2','2,3','3,3','4,3']);
const gridDirections=[[1,0],[0,1],[-1,0],[0,-1]];
const gridKey=([x,y])=>x+','+y;
const gridInside=([x,y])=>x>=0&&y>=0&&x<gridSize&&y<gridSize;

function mapLabGrid(range,scan) {
  const poses=[[0,0],[0,2],[0,4],[2,4],[4,4],[5,4],[5,5]];
  const seen=new Map([[gridKey(poses[0]),'libre']]);
  for (const [x,y] of poses.slice(0,scan)) {
    seen.set(gridKey([x,y]),'libre');
    for (const [dx,dy] of gridDirections) {
      for (let step=1;step<=range;step++) {
        const cell=[x+step*dx,y+step*dy], key=gridKey(cell);
        if (!gridInside(cell)) break;
        if (gridObstacles.has(key)) {
          seen.set(key,'occupée');
          break;
        }
        seen.set(key,'libre');
      }
    }
  }
  const start=[0,0], goal=[5,5], queue=[[start]];
  const visited=new Set([gridKey(start)]);
  let path=[];
  while (queue.length) {
    const route=queue.shift(), [x,y]=route.at(-1);
    if (x===goal[0]&&y===goal[1]) {path=route;break;}
    for (const [dx,dy] of gridDirections) {
      const cell=[x+dx,y+dy],key=gridKey(cell);
      if (visited.has(key)||seen.get(key)!=='libre') continue;
      visited.add(key);
      queue.push([...route,cell]);
    }
  }
  return {seen,path};
}

const engineeringLabs = {
  circuits:{
    title:'Circuits électriques', references:['ohm','kirchhoff'],
    parameters:[['volts','Tension (V)',0,12,0.1,6],['first','Résistance 1 (Ω)',10,2000,10,100],['second','Résistance 2 (Ω)',10,2000,10,200],['parallel','Montage',[['0','Série'],['1','Parallèle']],0]],
    model:'Source idéale de tension continue et deux résistances ohmiques. U=RI et P=UI. Le modèle ignore la chaleur et les limites électriques de la source.',
    task:'Sous 6 V, comparer 100 Ω et 200 Ω en série puis en parallèle. Prédire le courant total avant de changer le montage.',
    answer:'En série, somme des résistances : R=300 Ω, I=20 mA. En parallèle, la tension est commune : 60 mA + 30 mA = 90 mA. La puissance fournie est respectivement 0,12 W et 0,54 W. Contrôler chaque puissance admissible avant de reproduire le montage.',
    calculate({volts,first,second,parallel}){
      const R=parallel?1/(1/first+1/second):first+second, I=volts/R;
      const i1=parallel?volts/first:I, i2=parallel?volts/second:I;
      return {metrics:[['Résistance équivalente',R,'Ω'],['Courant total',1000*I,'mA'],['Courant 1',1000*i1,'mA'],['Courant 2',1000*i2,'mA'],['Puissance totale',volts*I,'W']]};
    }
  },
  moments:{
    title:'Forces et moments',references:['torque'],
    parameters:[['force','Force (N)',0,40,0.1,12],['arm','Distance au pivot (m)',0,0.5,0.01,0.05],['angle','Angle signé entre bras et force (°)',-180,180,1,-90]],
    model:'Moment signé τ=rF sin θ autour du pivot. Une force dans le plan est appliquée à un solide rigide. Le modèle ne calcule pas la déformation.',
    task:'Comparer un poids de 12 N à 5 cm du pivot pour θ = −90°, puis −30°.',
    answer:'À −90°, τ=0,05×12×(−1)=−0,60 N·m. À −30°, τ=−0,30 N·m. Le signe indique un moment horaire. À 0° ou 180°, la ligne d’action passe par le pivot.',
    calculate({force,arm,angle}){
      return {metrics:[['Moment',arm*force*Math.sin(angle*Math.PI/180),'N·m']]};
    }
  },
  transmissions:{
    title:'Engrenages et transmissions',references:['mechanicalPower','design'],
    parameters:[['input','Dents du pignon',8,60,1,12],['output','Dents de la roue',8,120,1,48],['rpm','Régime d’entrée (tr/min)',0,2000,10,800],['torque','Couple d’entrée (N·m)',0,2,0.01,0.04],['efficiency','Rendement (%)',10,100,1,80]],
    model:'Une paire d’engrenages extérieurs en régime établi, i=z₂/z₁. Le sens de la sortie est opposé. Rendement constant choisi par l’étudiant, jeu et inertie négligés.',
    task:'Passer du rapport 4 au rapport 2 puis expliquer l’effet sur le couple et la vitesse à rendement constant.',
    answer:'Avec 12/48 dents, 800 tr/min, 0,04 N·m et 80 %, la sortie vaut 200 tr/min et 0,128 N·m. Avec 12/24 dents, elle vaut 400 tr/min et 0,064 N·m. Les deux configurations transmettent environ 2,68 W.',
    calculate({input,output,rpm,torque,efficiency}){
      const ratio=output/input, eta=efficiency/100;
      return {metrics:[['Rapport',ratio,''],['Vitesse de sortie',rpm/ratio,'tr/min'],['Couple de sortie',eta*ratio*torque,'N·m'],['Puissance de sortie',eta*torque*rpm*2*Math.PI/60,'W']]};
    }
  },
  cinematique:{
    title:'Cinématique d’un bras plan',references:['arm','trig'],
    parameters:[['first','Segment 1 (m)',0.05,0.35,0.01,0.2],['second','Segment 2 (m)',0.05,0.35,0.01,0.15],['shoulder','Angle de l’épaule (°)',-180,180,1,0],['elbow','Angle relatif du coude (°)',-180,180,1,90]],
    model:'Bras idéal à deux articulations de rotation dans un plan. Le second angle est relatif au premier segment. Pas de butée, élasticité ou collision.',
    task:'Avec les deux segments à 0,20 m et 0,15 m, choisir θ₁=0° et θ₂=90°, puis inverser θ₂.',
    answer:'À +90°, le premier segment contribue (0,20,0) m et le second (0,0,15) m. La pointe vaut (0,20 ; 0,15) m. Avec −90°, seule la coordonnée verticale change de signe.',
    calculate({first,second,shoulder,elbow}){
      const {joint,tip}=projectArm(first,second,shoulder*Math.PI/180,elbow*Math.PI/180);
      return {metrics:[['Position x',tip[0],'m'],['Position y',tip[1],'m']], plot:labPlot([[0,0],joint,tip],[-.75,-.75,.75,.75],'Position des deux segments dans le plan','x (m)','y (m)')};
    }
  },
  pid:{
    title:'Régulation PID',references:['pid'],
    parameters:[['kp','Gain P (s/m)',0,10,0.1,2],['ki','Gain I (1/m)',0,8,0.1,3],['kd','Gain D (s²/m)',0,1.5,0.01,0.04],['target','Consigne (m/s)',0.05,0.7,0.01,0.3]],
    model:'Moteur idéal : τy′+y=Ku, τ=0,70 s, K=0,50 m/s. Pas 0,05 s, commande tenue entre échantillons, saturation [0,1]. Dérivée sur la mesure et intégrale conditionnelle. Bruit, délais et quantification exclus.',
    task:'Tester une consigne de 0,60 m/s. Pourquoi un gain I plus élevé ne permet-il pas d’atteindre la consigne ?',
    answer:'Même à commande 1, l’équilibre donne y=K=0,50 m/s. La consigne de 0,60 m/s dépasse la limite du modèle. La saturation bloque la commande, et l’intégration conditionnelle évite de continuer à l’accumuler dans ce sens.',
    calculate(parameters){
      const {points,saturated}=simulatePid(parameters), final=points.at(-1).y;
      const peak=Math.max(...points.map(point=>point.y));
      return {metrics:[['Vitesse à 6 s',final,'m/s'],['Erreur à 6 s',parameters.target-final,'m/s'],['Vitesse maximale',peak,'m/s'],['Durée en limitation',saturated*0.05,'s']],
        plot:labPlot(points.map(({t,y})=>[t,y]),[0,0,6,.75],'Vitesse du modèle et consigne','temps (s)','vitesse (m/s)',[[0,parameters.target],[6,parameters.target]])};
    }
  },
  incertitudes:{
    title:'Capteurs et incertitudes',references:['uncertainty','sensor'],
    parameters:[['target','Distance de référence (mm)',50,500,1,200],['bias','Décalage simulé (mm)',-15,15,0.5,2],['spread','Échelle de dispersion (mm)',0,15,0.5,1.5],['resolution','Résolution affichée (mm)',0.1,5,0.1,1]],
    model:'Série synthétique de cinq valeurs, arrondies à la résolution spécifiée. Incertitude-type illustrative √(s²/n + q²/12), avec s l’écart-type expérimental et q le pas d’une hypothèse d’arrondi rectangulaire indépendante. Un dispositif réel peut nécessiter d’autres composantes et une analyse de dépendance.',
    task:'Comparer le résultat pour un décalage de 0 mm et de 2 mm. Que change le calcul de l’incertitude si la dispersion reste identique ?',
    answer:'Le décalage déplace les lectures et la moyenne, parfois par pas discrets à cause de l’arrondi. À dispersion et résolution fixes, la composante d’incertitude ne corrige pas un biais. La validation doit examiner le biais par rapport à une référence.',
    calculate({target,bias,spread,resolution}){
      const samples=[-1.6,-0.5,0,0.7,1.4].map(factor=>Math.round((target+bias+factor*spread)/resolution)*resolution);
      const stats=sensorStatistics(samples,target,resolution);
      return {metrics:[['Moyenne',stats.mean,'mm'],['Écart moyen à la référence',stats.bias,'mm'],['Écart-type des mesures',stats.sd,'mm'],['Incertitude-type illustrative',stats.uncertainty,'mm']], series:samples.map(n=>labNumber(n)).join(' ; ')+' mm'};
    }
  },
  mobile:{
    title:'Déplacement d’un robot mobile',references:['mobile','odometry'],
    parameters:[['left','Roue gauche (m/s)',-0.4,0.4,0.01,0.1],['right','Roue droite (m/s)',-0.4,0.4,0.01,0.2],['track','Voie entre roues (m)',0.08,0.4,0.01,0.2],['time','Durée (s)',0,6,0.1,2]],
    model:'Deux roues, sol plan, roulement idéal et vitesses constantes. v=(vD+vG)/2, ω=(vD−vG)/b. L’intégration donne un arc de cercle ou une droite. Le cap initial est zéro vers +x.',
    task:'Simuler vG=0,10 m/s et vD=0,20 m/s pendant 2 s avec b=0,20 m. Inverser les roues et comparer la trajectoire.',
    answer:'On trouve v=0,15 m/s, ω=+0,50 rad/s, θ=+1 rad et R=0,30 m. Inverser les vitesses conserve v, inverse le cap et reflète la trajectoire par rapport à x.',
    calculate({left,right,track,time}){
      const result=robotPose(left,right,track,time);
      const points=Array.from({length:41},(_,i)=>{const pose=robotPose(left,right,track,time*i/40);return [pose.x,pose.y];});
      const limit=Math.max(.35,...points.flatMap(pair=>pair.map(Math.abs)))*1.1;
      return {metrics:[['x final',result.x,'m'],['y final',result.y,'m'],['Cap final',result.angle,'rad'],['Vitesse',result.v,'m/s'],['Vitesse de rotation',result.omega,'rad/s']],
        plot:labPlot(points,[-limit,-limit,limit,limit],'Trajectoire du centre du robot','x (m)','y (m)')};
    }
  },
  navigation:{
    title:'Navigation et cartographie',references:['mobile','odometry'],
    parameters:[['range','Portée de balayage (cases)',1,5,1,3],['scan','Positions visitées',1,7,1,4]],
    model:'Grille 6×6, poses exactes connues, quatre rayons orthogonaux sans bruit et déplacements limités à quatre voisins. Chaque case libre traversée coûte une étape. La recherche en largeur emprunte seulement les cases observées libres. Le modèle isole une carte d’occupation simplifiée.',
    task:'Compare une seule pose et sept poses. Explique pourquoi augmenter la portée ne permet pas de voir à travers un obstacle.',
    answer:'Une pose initiale n’observe que sa ligne et sa colonne, insuffisantes pour joindre la case d’arrivée. Plusieurs poses libèrent des branches du trajet. Un rayon cesse à la première case occupée, donc les cellules derrière restent inconnues tant qu’un autre point de vue ne les observe pas.',
    calculate({range,scan}){
      const {seen,path}=mapLabGrid(range,scan);
      return {metrics:[['Cases observées',seen.size,'/ 36'],['Longueur du trajet',path.length?path.length-1:'Indisponible',path.length?'déplacements':'']], plot:gridLabPlot(seen,path)};
    }
  },
  energie:{
    title:'Consommation énergétique',references:['battery','mechanicalPower'],
    parameters:[['volts','Tension nominale (V)',1,12,0.1,6],['ah','Capacité nominale (Ah)',0.1,6,0.1,2],['usable','Énergie utilisable (%)',10,100,1,75],['idle','Puissance à l’arrêt (W)',0,12,0.1,1],['driving','Puissance en mouvement (W)',0,20,0.1,5],['share','Temps en mouvement (%)',0,100,1,50]],
    model:'E ≈ UQ, P moyenne pondérée par le temps, t ≈ E utile/P moyenne. Tensions et capacités nominales, charges par paliers. Température, résistance interne et pointes de courant ne sont pas simulées.',
    task:'Pour 6 V et 2 Ah utilisables à 75 %, compare 50 % et 100 % du temps en mouvement avec 1 W à l’arrêt et 5 W en mouvement.',
    answer:'E utile=9 Wh ; à mi-temps la puissance moyenne vaut 3 W, soit 3 h estimées. À plein temps on atteint 5 W, soit 1,8 h. Comparer à un enregistrement de courant et de tension sur un scénario réel.',
    calculate({volts,ah,usable,idle,driving,share}){
      const available=volts*ah*usable/100;
      const power=idle*(1-share/100)+driving*share/100;
      return {metrics:[['Énergie utile',available,'Wh'],['Puissance moyenne',power,'W'],['Autonomie estimée',power>0?available/power:'Indéterminée pour une charge nulle',power>0?'h':'']]};
    }
  }
};

function labPlot(points,[xmin,ymin,xmax,ymax],label,xLabel,yLabel,comparison=[],{marker=points.at(-1),xDigits=2}={}) {
  const x = value=>62+176*(value-xmin)/(xmax-xmin);
  const y = value=>208-176*(value-ymin)/(ymax-ymin);
  const path = series=>series.map(([a,b])=>x(a).toFixed(2)+','+y(b).toFixed(2)).join(' ');
  const xAxis=y(Math.max(ymin,Math.min(ymax,0))), yAxis=x(Math.max(xmin,Math.min(xmax,0)));
  return `<svg class="engineering-plot" viewBox="0 0 310 255" role="img" aria-label="${e(label)}">
    <g fill="none" stroke="currentColor" opacity=".45"><path d="M62 ${xAxis}H238 M${yAxis} 32V208"/></g>
    <polyline points="${path(points)}" fill="none" stroke="#237666" stroke-width="3"/>
    ${comparison.length?`<polyline points="${path(comparison)}" fill="none" stroke="#ac6b25" stroke-width="2" stroke-dasharray="6 4"/>`:''}
    <circle cx="${x(marker[0])}" cy="${y(marker[1])}" r="4" fill="#237666"/>
    <g fill="currentColor" font-size="12"><text x="62" y="228">${labNumber(xmin,xDigits)}</text><text x="238" y="228" text-anchor="end">${labNumber(xmax,xDigits)}</text>
    <text x="155" y="247" text-anchor="middle">${e(xLabel)}</text><text x="42" y="19">${e(yLabel)} · ${labNumber(ymin,2)} à ${labNumber(ymax,2)}</text></g></svg>`;
}

function gridLabPlot(seen,path) {
  const size=36;
  const cells=Array.from({length:gridSize**2},(_,i)=>{
    const x=i%gridSize,y=Math.floor(i/gridSize), kind=seen.get(gridKey([x,y]));
    const fill=kind==='occupée'?'#6c5344':kind==='libre'?'#dceee4':'#e2e4e6';
    return `<rect x="${x*size+1}" y="${y*size+1}" width="34" height="34" fill="${fill}"/>`;
  }).join('');
  return `<svg class="engineering-plot" viewBox="0 0 216 216" role="img" aria-label="Carte à six lignes et six colonnes. Vert pâle, libre. Brun, occupé. Gris, inconnu.">
    ${cells}${path.length?`<polyline points="${path.map(([x,y])=>[x*size+18,y*size+18].join(',')).join(' ')}" fill="none" stroke="#237666" stroke-width="4"/>`:''}
    <g fill="#183b38" font-size="13" font-weight="bold" text-anchor="middle"><text x="18" y="23">D</text><text x="198" y="203">A</text></g>
  </svg>`;
}

function validEngineeringLabReports(value) {
  if(value===undefined)return true;
  return !!value && typeof value==='object' && !Array.isArray(value) &&
    Object.entries(value).every(([id,rows])=>Object.hasOwn(engineeringLabs,id)&&Array.isArray(rows)&&rows.length<=10&&rows.every(row=>row&&typeof row==='object'&&auditDate(row.date)&&['hypothesis','prediction','observations','conclusion'].every(k=>typeof row[k]==='string'&&row[k].trim().length>0&&row[k].length<=3000)&&typeof row.snapshot==='string'&&row.snapshot.length<=12000));
}
function engineeringLabReport(panel,id,form,lab){
  const section=document.createElement('section');
  section.innerHTML='<h4>Carnet expérimental</h4><p>Formule une hypothèse et une prédiction avant de modifier les paramètres. Compare ensuite les résultats et précise les limites du modèle.</p><form data-report>'+[['hypothesis','Hypothèse'],['prediction','Prédiction chiffrée'],['observations','Observations et écarts'],['conclusion','Conclusion et limites']].map(([k,label])=>'<label>'+label+'<textarea name="'+k+'" required maxlength="3000" rows="3"></textarea></label>').join('')+'<button type="submit">Enregistrer le compte rendu</button></form><p role="status" data-report-status></p><div data-report-history></div>';
  const report=section.querySelector('form'),status=section.querySelector('[data-report-status]'),history=section.querySelector('[data-report-history]');
  const render=()=>{const rows=validEngineeringLabReports(S.engineeringLabReports)?S.engineeringLabReports?.[id]||[]:[];history.innerHTML=rows.slice().reverse().map(row=>'<details><summary>'+e(row.date)+' · Compte rendu</summary>'+[['hypothesis','Hypothèse'],['prediction','Prédiction'],['observations','Observations'],['conclusion','Conclusion'],['snapshot','Paramètres et résultats simulés']].map(([k,label])=>'<h5>'+label+'</h5><p style="white-space:pre-wrap">'+e(row[k])+'</p>').join('')+'</details>').join('');};
  report.onsubmit=event=>{event.preventDefault();if(!form.checkValidity()){status.textContent='Corrige les paramètres du modèle.';return;}const fields=Object.fromEntries(new FormData(report));if(Object.values(fields).some(v=>!v.trim())){status.textContent='Complète les quatre étapes.';return;}const params=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)]));const result=lab.calculate(params);const snapshot=JSON.stringify({parameters:params,metrics:result.metrics,series:result.series||''},null,2);const old=S.engineeringLabReports||{};if(!validEngineeringLabReports(old)){status.textContent='Historique invalide : sauvegarde non modifiée.';return;}const next={...old,[id]:[...(old[id]||[]),{...fields,date:localStudyDate(),snapshot}].slice(-10)};if(!validEngineeringLabReports(next)){status.textContent='Compte rendu hors limites.';return;}if(auditSave({engineeringLabReports:next})){status.textContent='Compte rendu enregistré (10 derniers par laboratoire).';report.reset();render();}};
  render();panel.append(section);
}

function engineeringLabPanel(id) {
  const lab=engineeringLabs[id];
  const panel=document.createElement('section');
  panel.className='card engineering-lab';
  panel.id='engineering-lab-'+id;
  panel.innerHTML=`<h3>${curriculumBadge()}${e(lab.title)}</h3><p>${e(lab.model)}</p>
    <form><fieldset><legend>Paramètres du modèle</legend><div class="engineering-parameters">${lab.parameters.map(parameter=>{
      const [name,label,min,max,step,value]=parameter;
      return Array.isArray(min)
        ? `<label>${e(label)} <select name="${name}">${min.map(([key,text])=>`<option value="${key}" ${String(max)===key?'selected':''}>${e(text)}</option>`).join('')}</select></label>`
        : `<label>${e(label)} <input type="number" name="${name}" min="${min}" max="${max}" step="${step}" required value="${value}"></label>`;
    }).join('')}</div></fieldset><button type="submit">Recalculer</button> <button type="reset">Rétablir les paramètres</button></form>
    <p role="status" data-lab-status></p><div data-engineering-results></div><div data-engineering-plot></div>
    <h4>Exercice</h4><p>${e(lab.task)}</p><details><summary>Voir le corrigé</summary><p>${e(lab.answer)}</p></details>
    <p>Références : ${lab.references.map(key=>{const [,title,,url]=engineeringSources[key]; return `<a href="${e(url)}" target="_blank" rel="noopener">${e(title)}</a>`;}).join(' · ')}</p>`;
  const form=panel.querySelector('form'), status=panel.querySelector('[data-lab-status]');
  const draw=()=>{
    if(!form.checkValidity()){
      status.textContent='Corrige la valeur hors limites pour actualiser les résultats.';
      panel.querySelector('[data-engineering-results]').replaceChildren();
      panel.querySelector('[data-engineering-plot]').replaceChildren();
      return;
    }
    const result=lab.calculate(Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,Number(value)])));
    panel.querySelector('[data-engineering-results]').innerHTML=`<dl>${result.metrics.map(([label,value,unit,digits])=>
      `<div><dt>${e(label)}</dt><dd>${typeof value==='number'?labNumber(value,digits):e(value)}${unit?' '+e(unit):''}</dd></div>`).join('')}</dl>${result.series?`<p>Mesures : ${e(result.series)}</p>`:''}`;
    panel.querySelector('[data-engineering-plot]').innerHTML=result.plot||'';
    status.textContent='Résultats calculés.';
  };
  form.addEventListener('input',draw);
  form.onsubmit=event=>{event.preventDefault();draw();};
  form.onreset=()=>setTimeout(draw,0);
  draw();
  engineeringLabReport(panel,id,form,lab);
  return panel;
}

function engineeringLabCatalog() {
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML=`<h3>${curriculumBadge()}Banc d’essai numérique</h3><div class="grid">${Object.entries(engineeringLabs).map(([id,lab])=>
    `<button class="title-action" type="button" data-engineering-lab="${id}">${e(lab.title)}</button>`).join('')}</div>`;
  panel.querySelectorAll('[data-engineering-lab]').forEach(button=>button.onclick=()=>showEngineeringLab(button.dataset.engineeringLab));
  return panel;
}

function showEngineeringLab(id) {
  if (!Object.hasOwn(engineeringLabs,id)) return;
  rememberCampusRoute('engineering-lab',{id});
  v.innerHTML=`<button type="button" data-campus-click="showSpace|Banc d’essai">Retour au banc d’essai</button><h2>Laboratoire de mécatronique</h2>`;
  v.append(engineeringLabPanel(id));
}

function inlineEngineeringLab(id) {
  const wrap=document.createElement('details');
  wrap.className='engineering-lab-inline';
  const heading=document.createElement('summary');
  heading.innerHTML=curriculumBadge()+'Ouvrir le laboratoire · '+e(engineeringLabs[id].title);
  wrap.append(heading,engineeringLabPanel(id));
  return wrap;
}

function integrateTrapezoids(samples) {
  return samples.slice(1).reduce((sum,[time,value],index)=>{
    const [previousTime,previousValue]=samples[index];
    return sum+(time-previousTime)*(value+previousValue)/2;
  },0);
}

function firstOrderStep(initial,target,tau,dt,steps) {
  let euler=initial;
  return Array.from({length:steps+1},(_,n)=>{
    const time=n*dt;
    const point={time,exact:target+(initial-target)*Math.exp(-time/tau),euler};
    euler+=dt/tau*(target-euler);
    return point;
  });
}

Object.assign(engineeringLabs, {
  integration:{
    title:'Intégration de mesures par trapèzes', references:['riemann','integral'],
    parameters:[['samples','Nombre d’intervalles',1,30,1,2],['duration','Durée (s)',0.5,4,0.5,2]],
    model:'Vitesse idéale v(t)=t² avec coefficient 1 m/s³ et t en s. Échantillonnage uniforme. Les trapèzes intègrent l’interpolant linéaire et le résultat exact vaut T³/3.',
    task:'Avec T=2 s, compare n=2 et n=4. Vérifie le signe et la réduction de l’erreur.',
    answer:'Les trapèzes donnent 3 m, puis 2,75 m, pour 2,6667 m exacts. L’erreur positive diminue de 1/3 m à 1/12 m parce que la corde d’une parabole convexe est au-dessus de la courbe et que le pas est divisé par deux.',
    calculate({samples,duration}){
      const readings=Array.from({length:samples+1},(_,index)=>{const t=duration*index/samples;return [t,t*t];});
      const estimate=integrateTrapezoids(readings),exact=duration**3/3;
      return {metrics:[['Trapèzes',estimate,'m'],['Exact',exact,'m'],['Erreur signée',estimate-exact,'m']],
        plot:labPlot(readings,[0,0,duration,duration**2],'Échantillons reliés par segments','temps (s)','vitesse (m/s)')};
    }
  },
  'premier-ordre':{
    title:'Réponse du premier ordre et pas de calcul', references:['ode'],
    parameters:[['tau','Constante de temps (s)',0.2,1.2,0.05,0.4],['dt','Pas d’Euler (s)',0.05,1,0.05,0.1],['target','Équilibre (m/s)',0.1,1,0.05,0.3]],
    model:'Démarrage à zéro et commande constante. Deux solutions sont tracées : l’exponentielle exacte en pointillé et Euler explicite en trait plein. Seize pas, sans bruit ni saturation. Une divergence numérique ne traduit pas forcément une instabilité physique.',
    task:'À τ=0,4 s, comparer des pas de 0,1 s et 0,9 s. Inspecte le signe du facteur multiplicatif.',
    answer:'Avec 0,1 s, le facteur vaut 0,75 et Euler converge sans alternance. Avec 0,9 s, le facteur vaut −1,25, l’erreur alterne et croît. La réponse exacte converge toujours pour τ>0.',
    calculate({tau,dt,target}){
      const points=firstOrderStep(0,target,tau,dt,16),last=points.at(-1),factor=1-dt/tau;
      const lo=Math.min(0,...points.map(point=>point.euler)), hi=Math.max(target,...points.map(point=>point.euler));
      return {metrics:[['Facteur d’erreur',factor,''],['Vitesse exacte',last.exact,'m/s'],['Vitesse Euler',last.euler,'m/s'],['Temps final',last.time,'s']],
        plot:labPlot(points.map(p=>[p.time,p.euler]),[0,lo,last.time,hi],'Comparaison intégration exacte et Euler','temps (s)','vitesse (m/s)',points.map(p=>[p.time,p.exact]))};
    }
  }
});

const voltmeterLoadStudy={
  model:'Source idéale et résistances en régime continu. Le voltmètre se branche en parallèle de la résistance basse. Les champs sont en kΩ : 10 MΩ vaut 10 000 kΩ et 1 MΩ vaut 1 000 kΩ. L’écart signé est la tension avec voltmètre moins la tension sans voltmètre.',
  task:'Garde la source à 5 V et les deux résistances à 100 kΩ. Prédis la lecture avec 10 MΩ puis avec 1 MΩ. Calcule l’écart par rapport à la tension sans voltmètre.',
  answer:'Sans voltmètre, la sortie vaut 2,5 V. Avec 10 MΩ, elle vaut environ 2,4876 V et l’écart est de −12,44 mV (−0,50 %). Avec 1 MΩ, elle vaut environ 2,3810 V et l’écart est de −119,05 mV (−4,76 %). Les pourcentages utilisent la tension sans voltmètre comme référence.'
};

function voltmeterLoadResults(source,upper,lower,meter){
  const equivalent=lower*meter/(lower+meter);
  const unloaded=source*lower/(upper+lower);
  const measured=source*equivalent/(upper+equivalent);
  const difference=measured-unloaded;
  const millivolts=1000*difference;
  const percent=unloaded ? 100*difference/unloaded : null;
  const errorDigits=value=>Math.abs(value)<.005 ? 6 : 2;
  return {metrics:[
    ['Tension sans voltmètre',unloaded,'V',4],
    ['Branche basse avec voltmètre',equivalent,'kΩ',4],
    ['Tension avec voltmètre',measured,'V',4],
    ['Écart signé (avec − sans voltmètre)',millivolts,'mV',errorDigits(millivolts)],
    ['Écart relatif',percent ?? 'Indéfini',percent===null ? '' : '%',errorDigits(percent)]
  ]};
}

Object.assign(engineeringLabs,{
  instrumentation:{
    title:'Circuit de mesure et effet du voltmètre', references:['meter','ohm'],
    parameters:[['source','Source (V)',1,12,0.1,5],['upper','Résistance haute (kΩ)',1,500,1,100],['lower','Résistance basse (kΩ)',1,500,1,100],['meter','Impédance du voltmètre (kΩ)',10,10000,10,1000]],
    ...voltmeterLoadStudy,
    calculate({source,upper,lower,meter}){return voltmeterLoadResults(source,upper,lower,meter);}
  },
  'source-charge-reseau':{
    title:'Source réelle à vide et sous charge', references:['a1Emf','a1Networks'],
    parameters:[
      ['E','Tension à vide (V)',0,12,.1,4],
      ['internal','Résistance interne (Ω)',0,500,1,100],
      ['load','Résistance de charge (Ω)',1,2000,1,900],
      ['connected','État du circuit',[['0','À vide'],['1','Charge branchée']],'0']
    ],
    model:'Source idéale E avec une résistance interne r en série, sans effet d’instrument. À vide, le circuit est ouvert et I = 0. Une charge branchée de résistance R donne I = E/(r + R). La tension aux bornes vaut E − rI.',
    task:'Avec E = 4 V et r = 100 Ω, observe la tension à vide. Branche ensuite la charge de 900 Ω puis celle de 300 Ω. Compare les deux tensions à celle d’une source idéale.',
    answer:'À vide, les deux sources donnent 4 V. Avec 900 Ω, le courant du modèle réel vaut 4 mA et la chute interne 0,40 V. La charge reçoit 3,60 V. Avec 300 Ω, le courant vaut 10 mA et la chute interne 1,00 V. La charge reçoit 3,00 V. La source idéale reste à 4 V dans les deux cas.',
    calculate({E,internal,load,connected}){
      const current=connected===1 ? E/(internal+load) : 0;
      const drop=internal*current;
      return {metrics:[
        ['Source idéale aux bornes',E,'V'],
        ['Source avec résistance interne aux bornes',E-drop,'V'],
        ['Courant du modèle avec résistance interne',1000*current,'mA'],
        ['Chute interne rI',drop,'V',4]
      ]};
    }
  },
  tolerances:{
    title:'Tolérances, jeu et coupon imprimé', references:['techdraw','printer'],
    parameters:[['part','Largeur de patte (mm)',2,20,0.01,10],['slot','Largeur de logement (mm)',2,22,0.01,10.2],['partTol','Écart absolu de patte (mm)',0,0.5,0.01,0.05],['slotTol','Écart absolu de logement (mm)',0,0.5,0.01,0.05],['margin','Marge de mesure par cote (mm)',0,0.2,0.01,0.02]],
    model:'Deux intervalles symétriques sur les cotes et une marge conservatrice par cote. Les effets de l’orientation, du fluage et des erreurs corrélées ne figurent pas dans le modèle.',
    task:'Évalue un jeu de 0,10 à 0,40 mm avec les valeurs initiales. Essaie un logement de 10,30 mm et compare.',
    answer:'Le jeu nominal de 0,20 mm varie dans la plage 0,06 à 0,34 mm après tolérances et marge. À 10,30 mm, il varie entre 0,16 et 0,44 mm. Un logement de 10,25 mm donne 0,11 à 0,39 mm dans le modèle, à vérifier sur coupon.',
    calculate({part,slot,partTol,slotTol,margin}){
      const nominal=slot-part, spread=partTol+slotTol+2*margin;
      const low=nominal-spread, high=nominal+spread;
      return {metrics:[['Jeu nominal',nominal,'mm'],['Jeu minimal',low,'mm'],['Jeu maximal',high,'mm'],
        ['Plage cible de 0,10 à 0,40 mm',low>=.1-1e-10&&high<=.4+1e-10?'Critère du modèle satisfait':'Critère du modèle à revoir','']]};
    }
  }
});

Object.assign(engineeringLabs,{
 calibrage:{
 title:'Calibrage affine et résidu',references:['systems'],
 parameters:[['x1','Référence 1 (mm)',0,100,1,20],['x2','Référence 2 (mm)',101,200,1,120],['y1','Lecture 1 (mm)',0,150,1,25],['y2','Lecture 2 (mm)',0,250,1,130],['x','Référence indépendante (mm)',0,200,1,80],['y','Lecture indépendante (mm)',0,250,1,91]],
 model:'Deux points déterminent une droite y=ax+b. Le troisième point est indépendant ; le résidu est la lecture moins la prédiction. Pas de modèle probabiliste.',
 task:'Prédire la lecture à 80 mm avant de calculer. Modifier ensuite la lecture indépendante sans modifier les points de calibrage.',
 answer:'Avec les valeurs initiales a=1,05, b=4 mm, prédiction 88 mm et résidu +3 mm. La lecture indépendante ne change pas la droite.',
 calculate({x1,x2,y1,y2,x,y}){const a=(y2-y1)/(x2-x1),b=y1-a*x1,p=a*x+b;return {metrics:[['Gain',a,''],['Décalage',b,'mm'],['Prédiction',p,'mm'],['Résidu',y-p,'mm']],plot:labPlot([[0,b],[200,200*a+b]],[0,Math.min(0,b,200*a+b),200,Math.max(1,b,200*a+b,y)],'Droite de calibrage','Référence (mm)','Lecture (mm)',[[x,p],[x,y]])};}
 },
 optimisation:{
 title:'Optimiser une vitesse sous contrainte',references:['derivative'],
 parameters:[['v0','Vitesse initiale (m/s)',0,1,.05,.2],['a','Coefficient linéaire (m/s²)',0,1,.05,.6],['b','Coefficient quadratique (m/s³)',.05,.5,.05,.15],['T','Durée maximale (s)',.5,4,.5,1]],
 model:'v(t)=v0+at−bt² sur [0,T]. Maximum de la fonction signée, pas de sa valeur absolue. Modèle mathématique, sans limites de motorisation.',
 task:'Comparer T=1 s puis T=3 s. Prédire si le maximum est intérieur ou sur une borne.',
 answer:'Le sommet est à 2 s. Sur [0,1], maximum 0,65 m/s à 1 s ; sur [0,3], maximum 0,80 m/s à 2 s.',
 calculate({v0,a,b,T}){const f=t=>v0+a*t-b*t*t,t=Math.min(T,a/(2*b)),pts=Array.from({length:81},(_,i)=>[T*i/80,f(T*i/80)]);return {metrics:[['Temps optimal',t,'s'],['Vitesse maximale',f(t),'m/s'],['Dérivée au maximum',a-2*b*t,'m/s²']],plot:labPlot(pts,[0,Math.min(0,f(T)),T,Math.max(.01,f(t))],'Vitesse selon le temps','Temps (s)','Vitesse (m/s)',[[t,Math.min(0,f(T))],[t,f(t)]])};}
 },
 rotations:{
 title:'Rotations planes et composition',references:['complex','polar'],
 parameters:[['x','Coordonnée x (m)',-5,5,.1,3],['y','Coordonnée y (m)',-5,5,.1,4],['alpha','Première rotation (°)',-180,180,1,90],['beta','Seconde rotation (°)',-180,180,1,0]],
 model:'Rotation active autour de l’origine, sens positif antihoraire. Composition par addition des angles. Norme conservée.',
 task:'Prédire la rotation de (3,4) de 90°, puis ajouter −90°. Comparer les normes.',
 answer:'Après 90°, (−4,3) ; après −90° supplémentaire, (3,4). Norme 5 m dans les deux cas.',
 calculate({x,y,alpha,beta}){const t=(alpha+beta)*Math.PI/180,X=x*Math.cos(t)-y*Math.sin(t),Y=x*Math.sin(t)+y*Math.cos(t),n=Math.hypot(x,y),m=Math.max(1,n)*1.1;return {metrics:[['x final',X,'m'],['y final',Y,'m'],['Norme initiale',n,'m'],['Norme finale',Math.hypot(X,Y),'m']],plot:labPlot([[0,0],[X,Y]],[-m,-m,m,m],'Vecteur tourné et vecteur initial','x (m)','y (m)',[[0,0],[x,y]])};}
 },
 fiabilite:{
 title:'Série sans échec et borne de fiabilité',references:['binomial'],
 parameters:[['n','Essais indépendants tous réussis',1,500,1,20],['confidence','Confiance unilatérale (%)',80,99,1,95]],
 model:'Essais de Bernoulli indépendants à probabilité constante. Pour n succès sur n, borne inférieure exacte unilatérale p=(1−confiance)^(1/n). Ne démontre pas la sûreté du robot.',
 task:'Comparer 20 et 299 succès à 95 %. Expliquer pourquoi répéter un seul scénario ne suffit pas à valider tous les usages.',
 answer:'Bornes ≈86,09 % et 99,003 %. Les hypothèses d’indépendance et de probabilité constante doivent être justifiées.',
 calculate({n,confidence}){const a=1-confidence/100,p=a**(1/n);return {metrics:[['Borne inférieure',100*p,'%'],['Borne supérieure du taux d’échec',100*(1-p),'%']],plot:labPlot(Array.from({length:100},(_,i)=>{const k=1+5*i;return [k,100*a**(1/k)]}),[1,0,500,100],'Borne selon le nombre de succès','Nombre de succès','Borne (%)')};}
 }
});

Object.assign(engineeringLabs,{
 pente:{
 title:'Adhérence sur un plan incliné',references:['friction'],
 parameters:[['mass','Masse (kg)',.5,5,.1,2],['angle','Pente (°)',0,45,1,10],['mu','Coefficient statique',0,1,.01,.25]],
 model:'Solide au repos, plan rigide, gravité 9,81 m/s². Le frottement statique équilibre la composante tangentielle si elle ne dépasse pas μN. Aucun mouvement après décrochage n’est simulé.',
 task:'Prédire si le solide reste au repos à 10° puis 20° pour μ=0,25.',
 answer:'À 10°, tan(10°)≈0,176<0,25 ; à 20°, tan(20°)≈0,364>0,25. Le second équilibre est impossible.',
 calculate({mass,angle,mu}){const t=angle*Math.PI/180,N=mass*9.81*Math.cos(t),F=mass*9.81*Math.sin(t),limit=mu*N;return {metrics:[['Réaction normale',N,'N'],['Effort tangent',F,'N'],['Frottement maximal',limit,'N'],['Équilibre statique',F<=limit+1e-10?'Possible':'Impossible',''],['Angle limite',Math.atan(mu)*180/Math.PI,'°']]};}
 },
 freinage:{
 title:'Latence et freinage idéal',references:['motion','friction'],
 parameters:[['speed','Vitesse initiale (m/s)',0,.6,.01,.3],['delay','Délai total (s)',0,1,.05,.2],['decel','Décélération (m/s²)',.1,2,.1,.6]],
 model:'Vitesse constante pendant le délai, puis décélération constante jusqu’à immobilité. Ne constitue pas une garantie de sécurité ; les délais, l’adhérence et les défauts réels doivent être évalués.',
 task:'Comparer un délai nul et 0,2 s à 0,3 m/s et 0,6 m/s².',
 answer:'Freinage 0,075 m dans les deux cas ; délai 0,2 s ajoute 0,06 m, total 0,135 m.',
 calculate({speed,delay,decel}){const t=speed/decel,d=speed*delay+speed*speed/(2*decel),end=delay+t;return {metrics:[['Distance pendant le délai',speed*delay,'m'],['Distance de freinage',speed*speed/(2*decel),'m'],['Distance totale',d,'m'],['Durée totale',end,'s']],plot:labPlot([[0,speed],[delay,speed],[end,0]],[0,0,Math.max(.1,end),Math.max(.1,speed)],'Profil de vitesse idéal','Temps (s)','Vitesse (m/s)')};}
 },
 'energie-cinetique':{
 title:'Travail et énergie cinétique',references:['energy'],
 parameters:[['mass','Masse (kg)',.5,5,.1,2],['initial','Vitesse initiale (m/s)',0,1,.05,0],['final','Vitesse finale (m/s)',0,1,.05,.5],['work','Travail moteur (J)',0,5,.05,.4]],
 model:'Translation d’un solide de masse constante. Le théorème de l’énergie cinétique donne le travail net ; le travail des autres forces est déduit, non mesuré.',
 task:'Avec les valeurs initiales, calculer le travail net et celui des autres forces.',
 answer:'Variation d’énergie cinétique 0,25 J ; autres forces −0,15 J.',
 calculate({mass,initial,final,work}){const delta=.5*mass*(final**2-initial**2);return {metrics:[['Énergie initiale',.5*mass*initial**2,'J'],['Énergie finale',.5*mass*final**2,'J'],['Travail net',delta,'J'],['Travail des autres forces',delta-work,'J']]};}
 },
 'force-magnetique':{
 title:'Force magnétique sur un conducteur',references:['field','magneticForce'],
 parameters:[['B','Champ uniforme (T)',0,.5,.01,.1],['I','Courant (A)',0,3,.1,1],['L','Longueur active (m)',.01,.2,.01,.03],['angle','Angle courant-champ (°)',0,180,1,90]],
 model:'Conducteur rectiligne dans un champ uniforme. Norme F=BIL sin θ ; direction donnée par le produit vectoriel. Ne modélise ni un moteur complet ni son échauffement.',
 task:'Comparer les angles 0°, 30° et 90° avec les autres valeurs initiales.',
 answer:'0 N, 0,0015 N et 0,003 N. La force est maximale à 90°.',
 calculate({B,I,L,angle}){const F=B*I*L*Math.sin(angle*Math.PI/180);return {metrics:[['Force magnétique',F,'N'],['Force magnétique',1000*F,'mN']],plot:labPlot(Array.from({length:181},(_,i)=>[i,1000*B*I*L*Math.sin(i*Math.PI/180)]),[0,0,180,Math.max(.001,1000*B*I*L)],'Force selon l’angle','Angle (°)','Force (mN)')};}
 }
});

Object.assign(engineeringLabs,{
 'rc-charge':{
 title:'Charge et décharge RC',references:['rc','ohm'],
 parameters:[['R','Résistance (kΩ)',1,100,.1,10],['C','Capacité (µF)',1,100,1,10],['U','Tension finale (V)',0,12,.1,5],['initial','Tension initiale (V)',0,12,.1,0],['t','Temps observé (s)',0,50,.0001,.1]],
 model:'Circuit RC idéal. Avec R en kΩ et C en µF, divise leur produit par 1 000 pour obtenir τ en secondes. Le point sur la courbe indique la tension à l’instant saisi.',
 task:'Rejoue l’exercice du cours : saisis 4,7 kΩ et 47 µF, puis observe la charge de 0 à 5 V à une constante de temps. Inverse les tensions pour comparer avec la décharge au même instant.',
 answer:'τ = 4,7 × 47 / 1 000 = 0,2209 s. À cet instant, la charge atteint 3,161 V et la décharge 1,839 V. Le courant est positif pendant la charge et négatif pendant la décharge. À 5τ, il reste environ 0,674 % de l’écart initial.',
 calculate({R,C,U,initial,t}){
  const tau=R*C/1000;
  const delta=U-initial;
  const tension=time=>initial-delta*Math.expm1(-time/tau);
  const observed=tension(t);
  const fiveTau=5*tau;
  const end=Math.max(t,fiveTau);
  const times=[...new Set([...Array.from({length:121},(_,i)=>fiveTau*(i/120)),tau,t])].sort((a,b)=>a-b);
  const marker=[t,observed];
  const label=`Tension du condensateur à ${labNumber(t,4)} s : ${labNumber(observed)} V`;
  return {
   metrics:[['Constante de temps',tau,'s',4],['Tension observée',observed,'V'],
    ['Courant signé',delta*Math.exp(-t/tau)/R,'mA',4],['Énergie stockée',.5*C*observed**2,'µJ']],
   plot:labPlot(times.map(time=>[time,tension(time)]),[0,0,end,Math.max(1,U,initial)],
    label,'Temps (s)','Tension (V)',[],{marker,xDigits:4})
  };
 }
 },
 'pont-charge':{
 title:'Pont diviseur et charge du voltmètre',references:['meter','ohm'],
 parameters:[['U','Source (V)',0,12,.1,5],['R1','Résistance haute (kΩ)',1,200,1,100],['R2','Résistance basse (kΩ)',1,200,1,100],['Rm','Résistance du voltmètre (kΩ)',10,10000,10,10000]],
 ...voltmeterLoadStudy,
 calculate({U,R1,R2,Rm}){return voltmeterLoadResults(U,R1,R2,Rm);}
 },
 'moteur-cc':{
 title:'Moteur CC : courant et puissance',references:['drive','mechanicalPower','ohm'],
 parameters:[['U','Tension (V)',1,12,.1,6],['R','Résistance (Ω)',1,20,.1,4],['fraction','Force contre-électromotrice (% de U)',0,100,1,67]],
 model:'Régime permanent moteur idéal : E=fraction×U, I=(U−E)/R. Puissance convertie EI avant pertes mécaniques. Le courant de blocage théorique U/R ne dimensionne pas seul les protections.',
 task:'Comparer le blocage et E=4 V pour U=6 V et R=4 Ω.',
 answer:'Blocage 1,5 A, 9 W Joule ; à E=4 V, 0,5 A, 1 W Joule et 2 W convertis.',
 calculate({U,R,fraction}){const E=U*fraction/100,I=(U-E)/R;return {metrics:[['Courant',I,'A'],['Courant théorique de blocage',U/R,'A'],['Puissance électrique',U*I,'W'],['Pertes Joule',R*I*I,'W'],['Puissance convertie',E*I,'W']],plot:labPlot([[0,U/R],[100,0]],[0,0,100,U/R],'Courant selon la force contre-électromotrice','E/U (%)','Courant (A)')};}
 }
});

Object.assign(engineeringLabs,{
 'train-engrenages':{
 title:'Transmission à deux étages',references:['mechanicalPower','design'],
 parameters:[['i1','Rapport étage 1',1,10,.5,3],['i2','Rapport étage 2',1,10,.5,4],['eta1','Rendement 1 (%)',50,100,1,90],['eta2','Rendement 2 (%)',50,100,1,85],['rpm','Régime moteur (tr/min)',0,3000,10,1200],['torque','Couple moteur (N·m)',0,.5,.01,.02]],
 model:'Deux étages en série, régime établi, rendements constants. Les rapports et rendements se multiplient. Inertie, jeu et résistance des dents non évalués.',
 task:'Prédire le régime et le couple de sortie avec les valeurs initiales. Comparer les puissances.',
 answer:'Rapport 12, rendement 76,5 %, 100 tr/min, 0,1836 N·m ; puissances 2,513 W et 1,923 W.',
 calculate({i1,i2,eta1,eta2,rpm,torque}){const i=i1*i2,eta=eta1*eta2/10000,P=torque*rpm*2*Math.PI/60;return {metrics:[['Rapport total',i,''],['Rendement total',100*eta,'%'],['Régime de sortie',rpm/i,'tr/min'],['Couple de sortie',torque*i*eta,'N·m'],['Puissance entrée',P,'W'],['Puissance sortie',P*eta,'W']]};}
 },
 'reactions-appuis':{
 title:'Réactions aux appuis et charge décentrée',references:['machineElements','torque'],
 parameters:[['L','Distance entre appuis (mm)',20,100,1,60],['position','Position de la charge (% de L)',0,150,1,33],['F','Charge verticale (N)',0,40,1,18]],
 model:'Axe de poids négligé et charge verticale descendante. La réaction positive pointe vers le haut et le moment positif tourne dans le sens antihoraire. Les pourcentages 0 et 100 placent la charge à A et à B. Au-delà de 100 %, elle est en porte-à-faux.',
 task:'Rejoue le cas du cours. Saisis une portée de 40 mm et une force de 10 N. Compare la charge sur B à 100 % et à 60 mm de A, soit 150 % de la portée.',
 answer:'Sur B, A ne porte aucun effort et B reprend 10 N. À 150 %, la charge produit −0,60 N·m autour de A et B fournit +0,60 N·m. La réaction en B vaut +15 N et le calcul exige −5 N en A. Un appui placé sous l’axe ne peut exercer cette force vers le bas.',
 calculate({L,position,F}){
  const ratio=position/100;
  const x=L*ratio;
  const B=F*ratio;
  const A=F-B;
  const loadMoment=F===0||x===0 ? 0 : -F*(x/1000);
  const momentB=B*(L/1000);
  const contact=F===0 ? 'Aucun effort sur les appuis' :
    A<0 ? 'Maintien vers le bas nécessaire en A' :
    A===0 ? 'Appui A sans effort de contact' :
    B===0 ? 'Appui B sans effort de contact' :
    'Les deux appuis poussent vers le haut';
  const graphLabel=`Réaction A à ${labNumber(position)} % de la portée : ${labNumber(A)} N`;
  return {
   metrics:[['Position depuis A',x,'mm'],['Réaction A',A,'N'],['Réaction B',B,'N'],
    ['Moment de la charge autour de A',loadMoment,'N·m',4],
    ['Moment de B autour de A',momentB,'N·m',4],
    ['Bilan vertical',A+B-F,'N'],['Appuis sous l’axe',contact,'']],
   plot:labPlot([[0,F],[1.5,-.5*F]],[0,Math.min(-1,-.5*F),1.5,Math.max(1,F)],
    graphLabel,'x/L','Réaction A (N)',[],{marker:[ratio,A]})
  };
 }
 },
 'statique-flexion':{
 title:'Moment fléchissant d’une tablette sur deux appuis',references:['a1Static','a1Flexure'],
 parameters:[
  ['span','Portée (mm)',100,1000,10,500],
  ['force','Charge verticale (N)',0,50,1,12],
  ['loadPosition','Position de la charge (% de la portée)',0,100,1,40],
  ['cutPosition','Position de la coupe (% de la portée)',0,100,1,40]
 ],
 model:'Tablette sur deux appuis simples, poids propre négligé et charge descendante ponctuelle. Le moment positif correspond à une flexion qui tend la face inférieure. Les bras de levier sont convertis en mètres.',
 task:'Garde la portée de 500 mm et la charge de 12 N. Laisse la charge à 40 % et déplace la coupe de l’appui gauche à l’appui droit. Déplace ensuite la charge à 70 % et relève le nouveau maximum.',
 answer:'Avec la charge à 40 %, les appuis reprennent 7,2 N à gauche et 4,8 N à droite. Le moment est nul aux deux appuis et atteint 1,44 N·m sous la charge. À 70 %, l’appui droit reprend 8,4 N et le moment maximal vaut 1,26 N·m.',
 calculate({span,force,loadPosition,cutPosition}){
  const length=span/1000;
  const load=length*loadPosition/100;
  const cut=length*cutPosition/100;
  const right=force*loadPosition/100;
  const left=force-right;
  const maximum=left*load;
  const moment=cut<=load ? left*cut : right*(length-cut);
  const label=`Diagramme du moment fléchissant à la coupe de ${labNumber(1000*cut)} mm : ${labNumber(moment,4)} N·m`;
  return {
   metrics:[['Position de la charge',1000*load,'mm'],['Réaction gauche',left,'N'],['Réaction droite',right,'N'],
    ['Position de la coupe',1000*cut,'mm'],['Moment à la coupe',moment,'N·m',4],['Moment maximal',maximum,'N·m',4]],
   plot:labPlot([[0,0],[1000*load,maximum],[span,0]],[0,0,span,maximum||1],
    label,'Position depuis l’appui gauche (mm)','Moment (N·m)',[],{marker:[1000*cut,moment]})
  };
 }
 },
 'rigidite-axe':{
 title:'Rigidité en flexion d’un axe circulaire',references:['elasticity','machineElements'],
 parameters:[['d','Diamètre (mm)',2,12,.5,4],['L','Portée (mm)',20,150,5,60],['E','Module de Young (GPa)',10,220,10,200],['F','Charge centrale (N)',0,40,1,18]],
 model:'Poutre circulaire pleine simplement appuyée, charge centrale, élasticité linéaire et petites déformations. I=πd⁴/64 ; flèche FL³/(48EI). Ne valide pas fatigue, contraintes locales ni roulements.',
 task:'Comparer les diamètres 4 et 6 mm à charge et portée constantes.',
 answer:'Le moment quadratique est multiplié par (6/4)^4=5,0625 ; la flèche est divisée par ce facteur.',
 calculate({d,L,E,F}){const I=Math.PI*d**4/64,def=F*L**3/(48*E*1000*I),stress=(F*L/4)*(d/2)/I;return {metrics:[['Moment quadratique',I,'mm⁴'],['Flèche centrale',def,'mm'],['Contrainte de flexion maximale',stress,'MPa'],['Flèche / portée',100*def/L,'%']]};}
 },
 'dimensionnement-traction':{
 title:'Dimensionnement de la traction du robot',references:['motion','mechanicalPower','machineElements'],
 parameters:[['m','Masse (kg)',.5,5,.1,2],['a','Accélération (m/s²)',0,1,.1,.2],['angle','Pente montante (°)',0,20,1,5],['loss','Résistance au roulement supposée (N)',0,3,.1,.5],['r','Rayon de roue (m)',.02,.1,.005,.04],['v','Vitesse (m/s)',0,.6,.01,.2],['ratio','Rapport de réduction',1,50,1,10],['eta','Rendement transmission (%)',50,100,1,75]],
 model:'Deux roues motrices partageant également la traction, roulement sans glissement, inerties de rotation négligées. F=ma+mg sin θ+résistance. Calcul instantané, sans validation thermique ni adhérence.',
 task:'Avec les valeurs initiales, estimer le couple par roue et la puissance totale avant transmission.',
 answer:'F≈2,61 N ; couple par roue≈0,0522 N·m ; puissance mécanique aux roues≈0,522 W ; puissance mécanique totale côté moteurs≈0,696 W.',
 calculate({m,a,angle,loss,r,v,ratio,eta}){const F=m*a+m*9.81*Math.sin(angle*Math.PI/180)+loss,T=F*r/2,P=F*v;return {metrics:[['Traction totale',F,'N'],['Couple par roue',T,'N·m'],['Régime roue',v/r*60/(2*Math.PI),'tr/min'],['Couple par moteur',T/(ratio*eta/100),'N·m'],['Régime moteur',ratio*v/r*60/(2*Math.PI),'tr/min'],['Puissance aux roues',P,'W'],['Puissance mécanique côté moteurs',P/(eta/100),'W']]};}
 }
});

Object.assign(engineeringLabs,{
 traction:{
 title:'Traction et élasticité linéaire',references:['elasticity','solids'],
 parameters:[['F','Force (N)',0,200,5,60],['A','Section (mm²)',5,100,1,20],['L','Longueur utile (mm)',20,150,5,100],['E','Module supposé (GPa)',1,210,1,3]],
 model:'Barre homogène, traction axiale, petites déformations, élasticité linéaire. Module choisi par l’étudiant, non garanti pour une pièce imprimée.',
 task:'Comparer E=3 GPa et E=70 GPa sous 60 N, section 20 mm² et longueur 100 mm.',
 answer:'Contrainte 3 MPa dans les deux cas ; allongements 0,1 mm et environ 0,00429 mm.',
 calculate({F,A,L,E}){const stress=F/A,strain=stress/(1000*E);return {metrics:[['Contrainte',stress,'MPa'],['Déformation',100*strain,'%'],['Allongement',strain*L,'mm'],['Raideur axiale',1000*E*A/L,'N/mm']],plot:labPlot([[0,0],[200*L/(1000*E*A),200]],[0,0,200*L/(1000*E*A),200],'Force selon allongement','Allongement (mm)','Force (N)')};}
 },
 fluage:{
 title:'Fluage : modèle viscoélastique illustratif',references:['polymer','elasticity'],
 parameters:[['F','Charge constante (N)',0,20,1,4],['k','Raideur instantanée (N/mm)',1,20,1,10],['extra','Amplitude retardée (% de la déformation initiale)',0,200,5,75],['tau','Temps caractéristique (h)',.5,24,.5,4],['t','Durée (h)',0,48,1,8]],
 model:'Modèle phénoménologique fictif : δ(t)=F/k × [1+α(1−exp(−t/τ))]. Paramètres non mesurés, pas de prédiction de durée de vie ni de loi universelle des polymères.',
 task:'Comparer t=0 et t=8 h avec les valeurs initiales. Expliquer pourquoi un essai court ne suffit pas.',
 answer:'0,4 mm initialement ; environ 0,659 mm à 8 h. La déformation retardée tend ici vers 0,3 mm supplémentaires.',
 calculate({F,k,extra,tau,t}){const d=F/k,f=x=>d*(1+extra/100*(1-Math.exp(-x/tau))),end=Math.max(t,5*tau);return {metrics:[['Déformation initiale',d,'mm'],['Déformation à la durée choisie',f(t),'mm'],['Déformation asymptotique',d*(1+extra/100),'mm']],plot:labPlot(Array.from({length:101},(_,i)=>[end*i/100,f(end*i/100)]),[0,0,end,Math.max(.01,d*(1+extra/100))],'Fluage illustratif','Temps (h)','Déplacement (mm)')};}
 },
 'coupon-plan':{
 title:'Plan expérimental de coupons imprimés',references:['printer','printSafe','polymer'],
 parameters:[['orientations','Orientations comparées',1,3,1,2],['settings','Réglages comparés',1,4,1,2],['repeats','Pièces indépendantes par combinaison',1,10,1,3],['minutes','Temps estimé par pièce (min)',5,90,5,20],['grams','Masse estimée par pièce (g)',1,30,1,5]],
 model:'Plan factoriel complet équilibré, estimations de temps et matière hors préparation et déchets. Aucun lien prédictif entre réglages et résistance.',
 task:'Prévoir deux orientations, deux réglages et trois pièces distinctes par combinaison. Proposer un ordre aléatoire et conserver les autres paramètres.',
 answer:'12 pièces, 240 min et 60 g aux estimations initiales. Identifier chaque pièce, noter les conditions et mesurer séparément les résultats.',
 calculate({orientations,settings,repeats,minutes,grams}){const n=orientations*settings*repeats;return {metrics:[['Combinaisons',orientations*settings,''],['Pièces distinctes',n,''],['Temps estimé',n*minutes/60,'h'],['Matière estimée',n*grams,'g']]};}
 }
});

Object.assign(engineeringLabs,{
 'automate-robot':{
  title:'Automate de commande et injection de défauts',references:['boolean','arduinoExamples'],
  parameters:[['obstacle','Obstacle au pas (21 = absent)',1,21,1,8],['fault','Défaut capteur à partir du pas',1,21,1,21],['reset','Demande de réarmement au pas',1,21,1,11],['start','Nouvel ordre de départ au pas',1,21,1,14]],
  model:'Simulation sur 20 pas, initialement en marche. Obstacle ponctuel et défaut persistant imposent un arrêt mémorisé. Le réarmement ramène à Prêt et un ordre distinct est nécessaire ensuite. Le pas 21 désactive un événement. Délais physiques et rebonds exclus.',
  task:'Observer l’arrêt au pas 8, le réarmement au pas 11 et le départ au pas 14. Avancer le défaut au pas 5 puis vérifier sa priorité.',
  answer:'Sans défaut persistant, la demande reste nulle aux pas 8 à 13 et reprend au pas 14. Un défaut au pas 5 maintient ensuite la demande nulle. Un arrêt logique ne garantit pas un arrêt physique.',
  calculate({obstacle,fault,reset,start}){
    let state='marche';
    const rows=[];
    for(let i=1;i<=20;i++){
      if(i>=fault||i===obstacle)state='verrouillé';
      else if(state==='verrouillé'&&i===reset&&i!==start)state='prêt';
      else if(state==='prêt'&&i===start&&i!==reset)state='marche';
      rows.push([i,Number(state==='marche')]);
    }
    return {metrics:[['État au pas 20',state,''],['Pas avec commande',rows.filter(([,active])=>active).length,'/ 20']],
      plot:labPlot(rows,[1,0,20,1.1],'Demande logique de marche','pas','commande')};
  }
 },
 'temporisation-boucle':{
 title:'Boucle périodique et échéances',references:['arduinoExamples','testing'],
 parameters:[['period','Période souhaitée (ms)',10,200,10,50],['compute','Durée de traitement (ms)',1,250,1,20],['count','Nombre de tâches',2,20,1,10]],
 model:'Tâches périodiques sur un processeur unique, durée constante, exécution séquentielle sans préemption. Les tâches en retard attendent ; échéance à la prochaine période.',
 task:'Comparer un traitement de 20 ms puis 70 ms pour une période de 50 ms.',
 answer:'20 ms : aucune échéance manquée. 70 ms : toutes les tâches dépassent leur échéance, retard croissant.',
 calculate({period,compute,count}){let end=0,miss=0,max=0;const rows=[];for(let i=0;i<count;i++){const release=i*period,start=Math.max(release,end);end=start+compute;const late=Math.max(0,end-release-period);if(late>0)miss++;max=Math.max(max,late);rows.push([i+1,late]);}return {metrics:[['Charge théorique',100*compute/period,'%'],['Échéances manquées',miss,''],['Retard maximal',max,'ms']],plot:labPlot(rows,[1,0,count,Math.max(1,max)],'Retard par tâche','Tâche','Retard (ms)')};}
 },
 'compteur-modulaire':{
 title:'Compteur non signé et débordement',references:['integerTypes','arduinoExamples'],
 parameters:[['bits','Largeur du compteur (bits)',4,16,1,8],['before','Lecture initiale (% du maximum)',0,100,1,95],['elapsed','Temps écoulé (ticks)',0,100000,1,40]],
 model:'Compteur modulo 2^bits. La différence modulaire retrouve la durée seulement si elle est strictement inférieure à un tour complet. Modèle entier exact dans les bornes proposées.',
 task:'Avec 8 bits et 40 ticks, observer le passage par zéro. Puis essayer 296 ticks.',
 answer:'Les deux durées donnent la même différence modulaire de 40 ticks. Le nombre de tours complets est perdu.',
 calculate({bits,before,elapsed}){const M=2**bits,a=Math.floor((M-1)*before/100),b=(a+elapsed)%M,d=(b-a+M)%M;return {metrics:[['Module',M,'ticks'],['Lecture initiale',a,''],['Lecture finale',b,''],['Différence modulaire',d,'ticks'],['Durée reconstructible sous hypothèse < un tour',elapsed<M?'Oui':'Non','']]};}
 }
});

Object.assign(engineeringLabs,{
 'odometrie-erreur':{
 title:'Odométrie et erreur de diamètre des roues',references:['mobile','odometry'],
 parameters:[['speed','Vitesse nominale (m/s)',.05,.4,.01,.2],['track','Voie (m)',.1,.4,.01,.24],['time','Durée (s)',1,20,1,10],['error','Erreur relative roue droite (%)',-10,10,.5,2]],
 model:'Roulement sans glissement, vitesses constantes. La roue droite réelle diffère de la vitesse nominale ; la gauche est exacte. L’odométrie nominale prédit une droite.',
 task:'Comparer une erreur nulle et +2 % avec les valeurs initiales.',
 answer:'Sans erreur : 2 m en ligne droite. Avec +2 % : angle final 0,1667 rad, soit 9,55°, et déviation latérale environ 0,168 m.',
 calculate({speed,track,time,error}){const right=speed*(1+error/100),p=robotPose(speed,right,track,time),rows=Array.from({length:101},(_,i)=>{const q=robotPose(speed,right,track,time*i/100);return [q.x,q.y]});const extent=Math.max(.1,speed*time,...rows.map(q=>Math.abs(q[0])),...rows.map(q=>Math.abs(q[1])));return {metrics:[['Position réelle x',p.x,'m'],['Déviation latérale',p.y,'m'],['Erreur de cap',p.angle*180/Math.PI,'°'],['Erreur de position',Math.hypot(p.x-speed*time,p.y),'m']],plot:labPlot(rows,[-extent,-extent,extent,extent],'Trajectoire réelle et nominale','x (m)','y (m)',[[0,0],[speed*time,0]])};}
 },
 'capteur-bruit':{
 title:'Bruit, biais et filtrage de distance',references:['sensor','uncertainty'],
 parameters:[['distance','Distance réelle (mm)',50,400,5,150],['bias','Biais (mm)',-30,30,1,5],['noise','Amplitude du bruit simulé (mm)',0,40,1,20],['window','Fenêtre de moyenne',1,10,1,5],['threshold','Seuil (mm)',50,400,5,160]],
 model:'Suite déterministe de perturbations, non aléatoire : alternance ± amplitude. Moyenne glissante causale sur les échantillons disponibles. Aucun modèle de probabilité ni garantie de détection.',
 task:'Comparer les fenêtres 1 et 2 avec les valeurs initiales. Le filtrage supprime-t-il le biais ?',
 answer:'Les lectures alternent 175 et 135 mm. Après deux lectures la moyenne vaut 155 mm ; le biais de +5 mm demeure. Une fenêtre peut retarder la détection d’un changement réel.',
 calculate({distance,bias,noise,window,threshold}){const raw=Array.from({length:20},(_,i)=>distance+bias+noise*(i%2?-1:1)),filtered=raw.map((_,i)=>{const a=raw.slice(Math.max(0,i-window+1),i+1);return a.reduce((s,v)=>s+v,0)/a.length}),lo=Math.min(distance,threshold,...raw)-5,hi=Math.max(distance,threshold,...raw)+5;return {metrics:[['Dernière lecture filtrée',filtered[19],'mm'],['Lectures brutes sous seuil',raw.filter(v=>v<threshold).length,'/ 20'],['Lectures filtrées sous seuil',filtered.filter(v=>v<threshold).length,'/ 20']],plot:labPlot(filtered.map((v,i)=>[i+1,v]),[1,lo,20,hi],'Distance filtrée et brute','Échantillon','Distance (mm)',raw.map((v,i)=>[i+1,v]))};}
 },
 'pid-perturbation':{
 title:'Régulation PI et perturbation de charge (année 2)',references:['pid'],
 parameters:[['kp','Gain proportionnel',0,10,.1,3],['ki','Gain intégral',0,10,.1,2],['target','Consigne (m/s)',.05,.4,.01,.25],['load','Perte de vitesse équivalente (m/s)',0,.3,.01,.1]],
 model:'Premier ordre, τ=0,7 s, gain 0,5 m/s, commande bornée entre 0 et 1. Perturbation constante à partir de 3 s, intégration conditionnelle anti-saturation. Modèle pédagogique sans validation matérielle.',
 task:'Comparer ki=0 et ki=2 avec une perturbation de 0,1 m/s. Observer erreur finale et saturation.',
 answer:'L’intégrale peut réduire l’erreur permanente si la consigne est atteignable et la boucle stable. Si la charge impose une commande supérieure à 1, aucun réglage ne peut atteindre la consigne dans ce modèle.',
 calculate({kp,ki,target,load}){const dt=.05;let y=0,I=0,sat=0;const rows=[[0,0]];for(let i=1;i<=200;i++){const e=target-y,j=I+e*dt,trial=kp*e+ki*j;if(!((trial>1&&e>0)||(trial<0&&e<0)))I=j;const cmd=kp*e+ki*I,u=Math.max(0,Math.min(1,cmd));if(cmd!==u)sat++;const eq=.5*u-(i>60?load:0);y=eq+(y-eq)*Math.exp(-dt/.7);rows.push([i*dt,y]);}return {metrics:[['Vitesse finale',y,'m/s'],['Erreur finale',target-y,'m/s'],['Pas saturés',sat,'/ 200'],['Consigne atteignable après perturbation',target<=.5-load?'Oui en régime permanent':'Non','']],plot:labPlot(rows,[0,Math.min(-.01,...rows.map(p=>p[1])),10,Math.max(.5,target,...rows.map(p=>p[1]))],'Réponse à une charge à 3 s','Temps (s)','Vitesse (m/s)',[[0,target],[10,target]])};}
 }
});
