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
 sar:['Une barre descend-elle de la nuque et l’autre traverse-t-elle la base de la queue ?','Regarde les deux emplacements sur le même flanc. Une seule tache près de la queue ne permet pas de trancher.'],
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
