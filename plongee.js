// Les rencontres sont des stations documentaires et non des aires de répartition.
const diveStops=[
 {start:0,z:20,zone:'Épipélagique',name:'Diatomées',habitat:'Pleine eau',
  scene:'Ces microalgues utilisent la lumière pour fabriquer de la matière organique. Leur enveloppe de silice dessine des motifs que tu peux examiner dans le microscope du cursus.',
  question:'Une eau très claire suffit-elle à garantir une forte production de microalgues ?',
  options:['Oui, la lumière suffit','Non, les nutriments comptent aussi'],
  correct:1,why:'Même en pleine lumière, un manque d’azote ou de phosphore peut limiter la croissance. Compare les deux facteurs dans le laboratoire du cours 1.',
  ref:['Diatoms of North America · Coscinodiscus','https://diatoms.org/genera/coscinodiscus/guide']},
 {start:200,z:700,zone:'Mésopélagique',name:'Vampire des abysses',habitat:'Pleine eau',
  scene:'Vampyroteuthis infernalis déploie deux filaments collants. Ils recueillent de minuscules débris qui tombent depuis les eaux de surface. On appelle cette pluie de particules la neige marine.',
  question:'Quelle observation soutient le mieux cette stratégie alimentaire ?',
  options:['Des débris sur les filaments','Une peau sombre'],
  correct:0,why:'Les débris constituent un indice direct de collecte. La couleur renseigne peu sur le régime alimentaire. Une partie de la production de surface nourrit ainsi les animaux plus bas.',
  ref:['MBARI · Vampire squid','https://www.mbari.org/animal/vampire-squid/']},
 {start:1000,z:2000,zone:'Bathypélagique',name:'Baudroie abyssale',habitat:'Pleine eau',
  scene:'Observe le filament au-dessus de la gueule. Chez de nombreuses femelles de baudroies abyssales, un leurre lumineux peut attirer des proies à portée des mâchoires.',
  question:'Un point lumineux à cette profondeur prouve-t-il que le soleil pénètre jusque-là ?',
  options:['Oui, il reste du soleil','Non, la lumière peut être produite sur place'],
  correct:1,why:'La bioluminescence est une émission de lumière par le vivant. Le capteur de cette simulation représente uniquement la lumière solaire descendante.',
  ref:['MBARI · Deep-sea anglerfish','https://www.mbari.org/animal/deep-sea-anglerfish/']},
 {start:4000,z:4500,zone:'Abyssale',name:'Cochon de mer',habitat:'Fond sédimentaire',
  scene:'Cette holothurie du genre Scotoplanes avance sur de longs pieds ambulacraires. Elle exploite la matière organique déposée sur les sédiments. La caméra s’est ici déplacée vers une plaine abyssale.',
  question:'À 4 500 m, un filet en pleine eau suffit-il pour recenser cette espèce ?',
  options:['Non, il faut observer le fond','Oui, la profondeur suffit'],
  correct:0,why:'La profondeur et le type d’habitat sont deux informations distinctes. Un animal benthique vit au contact du fond, que le filet peut ne jamais atteindre.',
  ref:['MBARI · Sea pig','https://www.mbari.org/animal/sea-pig/']},
 {start:6000,z:7900,zone:'Hadale',name:'Amphipode prédateur',habitat:'Fosse océanique',
  scene:'Dans la fosse d’Atacama, quatre spécimens de Dulcibella camanchaca ont été collectés à 7 902 m. Ce petit crustacé utilise des appendices préhensiles pour capturer d’autres amphipodes.',
  question:'Ces quatre captures permettent-elles de connaître sa densité dans toutes les fosses ?',
  options:['Oui, toutes les fosses se ressemblent','Non, il faut comparer plusieurs sites'],
  correct:1,why:'La collecte établit une présence locale. Pour comparer des densités, il faudrait mesurer l’effort d’échantillonnage et tenir compte des différences entre sites et engins.',
  ref:['Woods Hole Oceanographic Institution · Fosse d’Atacama','https://www.whoi.edu/press-room/news-release/dulcibella-camanchaca/']}
];
// Profil fictif de pleine mer stratifiée, interpolation linéaire par segments.
const diveTemperatures=[[0,23],[50,23],[200,16],[700,7],[1000,5],[2000,3],[4500,2],[8000,2]];
function diveReadings(z,k=.035){
 const end=diveTemperatures.findIndex(([depth],i)=>i>0&&depth>=z);
 const [a,t]=diveTemperatures[end-1],[b,u]=diveTemperatures[end];
 return {zone:diveStops.filter(s=>s.start<=z).length-1,pressure:marineDepthPressure(z),
  temp:t+(z-a)*(u-t)/(b-a),sun:100*Math.exp(-k*z),limit:Math.log(100)/k};
}
