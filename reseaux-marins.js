// Indices pédagogiques de biomasse, sans unité. Ordre des groupes du bas vers le haut.
const webGroups=['Phytoplancton','Zooplancton','Sprat','Hareng','Morue'];
const webCases=[
 {title:'Disparition du prédateur',target:4,loss:100,observe:0,
  prompt:'La morue disparaît. Après propagation des effets, que devient le phytoplancton ?',
  why:'Les sprats et les harengs subissent moins de prédation. Plus nombreux dans ce modèle, ils consomment davantage de zooplancton. Le phytoplancton, moins brouté, augmente. La morue agit donc sur lui sans le manger.',
  caveat:'En Baltique, le sprat a joué un rôle majeur. Le hareng n’a pas suivi la même trajectoire. Les deux espèces ne sont pas interchangeables.'},
 {title:'Surpêche du sprat',target:2,loss:70,observe:3,
  prompt:'Les prélèvements maintiennent le sprat à un niveau bas. Comment réagit le hareng ?',
  why:'Les sprats consomment moins de zooplancton au total. Le hareng trouve davantage de nourriture. La morue perd une partie de ses proies et exerce moins de pression sur le hareng. Ces deux effets favorisent ici le hareng.',
  caveat:'On impose une baisse du stock de sprats, sans calculer le rendement de la pêche. Dans la nature, la morue pourrait reporter sa chasse sur le hareng.'},
 {title:'Recul du phytoplancton',target:0,loss:50,observe:4,
  prompt:'Le phytoplancton reste moins abondant. Quel effet atteint la morue ?',
  why:'Le zooplancton dispose de moins de nourriture. Les deux poissons qui le consomment diminuent à leur tour. La morue trouve alors moins de proies. Cette cascade remonte le réseau depuis sa base.',
  caveat:'Une biomasse faible peut aussi résulter d’un broutage intense. Ici la baisse est imposée. Le modèle ne permet pas de déduire la production primaire à partir de la seule biomasse.'}
];
function marineCascade(scenario,loss,weight=.7){
 const target=webCases[scenario].target;
 const x=[0,0,0,0,0];
 x[target]=-loss;
 const rows=[x];
 for(let t=1;t<=12;t++){
  const [p,z,s,h,c]=rows[t-1],fish=weight*s+(1-weight)*h;
  const next=[.4*p-.24*z,.4*z+.32*p-.24*fish,.4*s+.32*z-.24*c,
              .4*h+.32*z-.12*c,.4*c+.32*fish];
  next[target]=-loss;
  rows.push(next);
 }
 return rows.map(row=>row.map(d=>100+d));
}
