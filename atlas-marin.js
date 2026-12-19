// Les noms proviennent des notices. Les questions portent sur les formes visibles.
const marineAtlas = {
 'ocean-monde-vivant':{
  name:'Ver tubicole géant',scientific:'Riftia pachyptila',group:'Invertébrés',place:'Sources hydrothermales · Galápagos',
  alt:'Des panaches rouges dépassent de longs tubes blancs dressés en bouquets sur la roche.',
  features:['Suis un tube blanc de la base au sommet.','Repère le panache rouge qui dépasse de son ouverture.'],
  limit:'Plusieurs vers des sources hydrothermales portent des panaches rouges. Le lieu et la notice de la NOAA précisent ici l’identification.',
  choices:['Des vers tubicoles','Des anémones de mer','Des éponges en tubes'],prompt:'Quels animaux portent les panaches rouges au bout des tubes blancs ?',
  why:'Le panache sort du tube qui protège le corps du ver. Les petits bouquets de tentacules clairs visibles plus bas appartiennent à d’autres animaux.',
  ref:['NOAA Ocean Exploration','https://origin.oceanexplorer.noaa.gov/wp-content/uploads/2025/04/vent-food-web.pdf#page=10']
 },
 'cellule-marine':{
  name:'Diatomée centrique',scientific:'Coscinodiscus radiatus',group:'Microscopie',place:'Phytoplancton · Vue au microscope',
  alt:'Un disque à bord net est couvert de petits motifs disposés suivant des rayons.',
  features:['Repère le contour circulaire de la valve.','Du centre vers le bord, suis les rangées de ponctuations dans la silice.'],
  limit:'La forme ronde seule ne distingue pas les espèces. Il faut notamment examiner l’ornementation de la valve avec une échelle adaptée.',
  choices:['Une diatomée centrique','Une larve de crustacé','Un filament d’algue'],prompt:'Quelle identification correspond au disque central ?',
  why:'Une valve circulaire et des motifs rayonnants orientent vers une diatomée centrique. Aucune patte articulée ni succession de cellules en fil ne se dessine.',
  ref:['Diatoms of North America','https://diatoms.org/genera/coscinodiscus/guide']
 },
 'origine-evolution':{
  name:'Dickinsonia',scientific:'Dickinsonia costata',group:'Fossiles',place:'Édiacarien · Spécimen de musée',
  alt:'Dans la roche, une empreinte ovale à axe médian présente de nombreux reliefs allongés répétés.',
  features:['Suis la ligne médiane du fossile.','Observe les unités répétées qui s’étendent vers le bord ovale.'],
  limit:'L’empreinte montre une organisation du corps. Les marqueurs chimiques qui renseignent sur sa parenté ont été étudiés sur d’autres spécimens.',
  choices:['Une empreinte de Dickinsonia','Une coquille spiralée d’ammonite','Un oursin à symétrie pentaradiée'],prompt:'Quel fossile présente cette organisation ?',
  why:'Les reliefs se répètent de part et d’autre d’un axe. On ne voit ni enroulement en spirale ni organisation en cinq secteurs.',
  ref:['Bobrovskiy et coll. · Science','https://pubmed.ncbi.nlm.nih.gov/30237355/']
 },
 'plancton':{
  name:'Copépode',scientific:'Corycaeus sp.',group:'Microscopie',place:'Zooplancton · Vue au microscope',
  alt:'Deux lentilles arrondies surmontent un corps translucide muni de petits appendices latéraux.',
  features:['Repère les deux lentilles frontales, tout en haut du cliché.','Cherche les appendices garnis de soies qui dépassent sur les côtés.'],
  limit:'La mention « sp. » indique que la source précise le genre, sans donner de nom d’espèce. Tous les copépodes ne présentent pas de telles lentilles.',
  choices:['Un copépode','Une diatomée centrique','Un œuf de poisson sans embryon visible'],prompt:'Quel organisme porte ces deux grandes lentilles ?',
  why:'Les appendices latéraux et les deux lentilles caractéristiques de ce spécimen orientent vers un petit crustacé. Le contour translucide seul serait un mauvais indice.',
  ref:['Otto Larink · Plankton Net','https://commons.wikimedia.org/wiki/File:Corycaeus_sp..png']
 },
 'algues-plantes':{
  name:'Posidonie',scientific:'Posidonia oceanica',group:'Plantes',place:'Herbier méditerranéen · La Ciotat',
  alt:'De nombreuses feuilles vertes, longues et étroites, émergent en faisceaux serrés du fond marin.',
  features:['Suis une feuille en ruban, aux bords presque parallèles.','Regarde comment les feuilles sont regroupées en faisceaux.'],
  limit:'Les feuilles orientent vers un herbier. Les rhizomes, les racines et les fleurs ne sont pas visibles ici. D’autres plantes marines ont des feuilles rubanées.',
  choices:['Un herbier de posidonies','Un tapis d’algues en grappes','Une colonie de coraux ramifiés'],prompt:'Quel habitat méditerranéen reconnais-tu à ses longs rubans verts ?',
  why:'Les rubans souples et groupés forment un herbier. La notice de La Ciotat identifie la posidonie, une plante à fleurs marine.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Posidonia-oceanica-Posidonie-265']
 },
 'invertebres':{
  name:'Poulpe commun',scientific:'Octopus vulgaris',group:'Invertébrés',place:'Fond rocheux · Méditerranée',
  alt:'Un animal au corps souple étale ses bras sur la roche. Des ventouses sont visibles sous les bras recourbés.',
  features:['Localise l’œil au-dessus de la base des bras.','Observe la face inférieure des bras recourbés et ses rangées de ventouses.'],
  limit:'Le poulpe commun a huit bras, dont certains peuvent être cachés sur le cliché. La couleur varie et ne permet pas à elle seule de reconnaître l’espèce.',
  choices:['Un poulpe','Une étoile de mer','Une anémone'],prompt:'Quel animal se confond ici avec la roche ?',
  why:'Des bras flexibles portant des ventouses rejoignent une tête avec un œil bien développé. Une simple silhouette en étoile serait trompeuse.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Octopus-vulgaris-Poulpe-commun-847']
 },
 'poissons-vertebres':{
  name:'Hippocampe moucheté',scientific:'Hippocampus guttulatus',group:'Vertébrés',place:'Aquarium de Monterey · Hippocampe à long museau',
  alt:'Un poisson jaune moucheté, au museau en tube, présente un cou coudé et une longue queue effilée.',
  features:['Suis le profil du museau jusqu’à la courbure du cou.','Observe la queue effilée qui prolonge le tronc sans grande nageoire terminale.'],
  limit:'La couleur et les taches varient. Pour le distinguer d’un hippocampe à museau court, il faut notamment comparer les proportions du museau sur un bon profil.',
  choices:['Un hippocampe','Un poisson-globe','Une murène'],prompt:'Quel poisson présente cette tête coudée et cette queue effilée ?',
  why:'Le museau tubulaire et la tête inclinée par rapport au tronc sont de bons indices. Le jaune n’est pas un critère fiable.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Hippocampus-guttulatus-Hippocampe-mouchete-302']
 },
 'reseaux-trophiques':{
  name:'Loutre de mer',scientific:'Enhydra lutris',group:'Vertébrés',place:'Pacifique Nord · Relation prédateur-proie',
  alt:'Un mammifère moustachu flotte sur le dos et tient un oursin contre son ventre avec ses pattes antérieures.',
  features:['Observe le museau court garni de longues moustaches.','Repère les deux petites pattes qui maintiennent la proie sur le ventre.'],
  limit:'La posture et la manipulation de la proie sont des indices complémentaires. Une scène de repas ne suffit pas à établir le régime habituel de la population.',
  choices:['Une loutre de mer','Un phoque commun','Un dauphin'],prompt:'Quel mammifère tient ici l’oursin ?',
  why:'Les petites pattes antérieures qui manipulent la proie et la posture sur le dos orientent vers la loutre. Les moustaches seules pourraient faire penser à un phoque.',
  ref:['Monterey Bay Aquarium','https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/sea-otter']
 }
};
