// Les positions des repères sont relatives au cliché entier, depuis son coin supérieur gauche.
const scopeSlides=[
 {
  photo:marinePhotoAssets['cellule-marine'],lesson:'cellule-marine',step:0,
  title:'Une diatomée centrique',name:'Coscinodiscus radiatus',
  alt:'Un disque à bord net présente une multitude de ponctuations régulièrement disposées.',
  task:'Centre le grand disque. Agrandis-le, puis suis une rangée de points jusqu’au bord.',
  points:[[.747,.46,'Bord circulaire'],[.46,.42,'Motifs réguliers']],
  question:'Quelle structure correspond à ce disque ornementé ?',
  options:['Un œil de crustacé','Une valve de diatomée','Une chaîne de cellules'],answer:1,
  why:'Le contour continu et les rangées de ponctuations caractérisent ici une valve, une des pièces de la paroi siliceuse. Les points correspondent à une ornementation de cette pièce, pas à une multitude de cellules.',
  limit:'La forme ronde seule ne détermine pas l’espèce. Le nom précis vient de la notice du cliché.',
  ref:['Diatoms of North America','https://diatoms.org/genera/coscinodiscus/guide']
 },
 {
  photo:marinePhotoAssets.plancton,lesson:'plancton',step:0,
  title:'Un copépode de face',name:'Corycaeus sp.',
  alt:'Un corps translucide porte deux lentilles en haut et des appendices aux bords garnis de soies.',
  task:'Examine le sommet du corps, puis descends vers les appendices latéraux. Quels indices vont par paire ?',
  points:[[.425,.21,'Lentille frontale'],[.8,.72,'Appendice latéral']],
  question:'Quelle hypothèse explique à la fois les lentilles et les appendices ?',
  options:['Un petit crustacé','Une valve de diatomée','Un grain minéral'],answer:0,
  why:'Les deux lentilles frontales et les appendices garnis de soies appartiennent ici à un copépode. Les lentilles ne sont pas deux cellules isolées dans le champ.',
  limit:'La notice précise le genre Corycaeus. Elle ne permet pas de donner un nom d’espèce. La capacité à lutter contre le courant ne se mesure pas sur cette image fixe.',
  ref:['Otto Larink · Plankton Net','https://commons.wikimedia.org/wiki/File:Corycaeus_sp..png']
 },
 {
  photo:scopePhotos['D-10_(200X)_pic_11_copy'],lesson:'plancton',step:1,
  title:'Des diatomées en chaîne',name:'Chaetoceros',
  alt:'Des lignes courbes ou droites sont formées de petits éléments répétitifs. Deux lignes se croisent à droite.',
  task:'Suis une ligne isolée au centre puis compare-la au croisement sur la droite. Cherche les limites entre unités.',
  points:[[.432,.65,'Répétition des unités'],[.838,.686,'Croisement apparent']],
  question:'Quelle description rend le mieux compte de la répétition observée ?',
  options:['Une seule cellule à deux cornes','Un animal à pattes articulées','Plusieurs cellules en chaîne'],answer:2,
  why:'Les unités se succèdent le long des chaînes de Chaetoceros. Au croisement, chacune conserve sa direction. Une superposition sur une photographie ne prouve pas une connexion.',
  limit:'La notice propose Chaetoceros furcellatus. On reste au genre pour cet exercice. Les détails fins des soies ne sont pas assez nets pour contrôler l’espèce.',
  ref:['Diatoms of North America','https://diatoms.org/genera/chaetoceros/guide']
 },
 {
  photo:scopePhotos.Ceratium_furca,lesson:'plancton',step:0,
  title:'Une cellule à prolongements',name:'Tripos furca',
  alt:'Une région centrale anguleuse se prolonge à gauche par une pointe et à droite par deux pointes inégales.',
  task:'Pars du centre et suis le contour de chaque pointe. Vérifie si des unités successives se répètent.',
  points:[[.23,.49,'Prolongement gauche'],[.72,.554,'Deux pointes inégales']],
  question:'Quelle interprétation correspond au contour visible ?',
  options:['Une file de cellules identiques','Un dinoflagellé à prolongements','Un copépode avec deux yeux'],answer:1,
  why:'Les trois prolongements rejoignent un seul corps central sans répétition des unités observées sur la lame précédente. La notice utilise l’ancien nom Ceratium furca. WoRMS retient Tripos furca.',
  limit:'Ces pointes ne sont pas les flagelles. Une photographie fixe ne montre ni leur mouvement ni la trajectoire de la cellule.',
  ref:['WoRMS · Nomenclature','https://www.marinespecies.org/aphia.php?p=taxlist&tName=Ceratium+furca']
 },
 {
  photo:scopePhotos.Noctiluca_scintillans_unica,lesson:'cellule-marine',step:1,
  title:'Une noctiluque',name:'Noctiluca scintillans',
  alt:'Grand contour arrondi et translucide, avec une encoche en haut et des zones internes très contrastées.',
  task:'Compare ce contour à celui de la lame 1. Observe la zone brillante interne. Peux-tu déterminer l’origine de la lumière ?',
  points:[[.48,.13,'Encoche du contour'],[.49,.59,'Contrastes internes']],
  question:'Quelle conclusion est justifiée sur ce cliché de noctiluque ?',
  options:['La cellule émet nécessairement la lumière visible','Le fond sombre prouve une prise de vue nocturne','Le cliché seul ne démontre pas la bioluminescence'],answer:2,
  why:'On observe une cellule globuleuse et des contrastes. Cette espèce peut produire de la lumière, mais la luminosité de la photo dépend aussi de l’éclairage et de la prise de vue.',
  limit:'Il faudrait connaître les conditions d’acquisition et disposer d’un enregistrement de l’émission sans éclairage parasite. Un fond noir ne donne pas cette information.',
  ref:['DORIS · FFESSM','https://doris.ffessm.fr/Especes/Noctiluca-scintillans-Noctiluque-2678']
 },
 {
  photo:scopePhotos.Diatoms_through_the_microscope,lesson:'plancton',step:3,
  title:'Un assemblage antarctique',name:'Diatomées du détroit de McMurdo',
  alt:'Plusieurs formes allongées, un disque et une série de bandes parallèles se superposent sur fond sombre.',
  task:'Compare le disque en haut à droite aux formes allongées. Agrandis la zone striée du bas puis reviens au champ entier.',
  points:[[.61,.32,'Forme circulaire'],[.49,.81,'Série striée']],
  question:'Peut-on déduire le nombre exact d’espèces en comptant les silhouettes ?',
  options:['Non, il faut d’autres caractères et d’autres vues','Oui, chaque forme correspond à une espèce','Oui, en comptant seulement les objets nets'],answer:0,
  why:'Cette photographie de diatomées associées à la glace de mer montre plusieurs morphologies. Une même cellule peut présenter des profils différents selon son orientation. Des espèces distinctes peuvent aussi se ressembler.',
  limit:'Un seul champ ne représente pas toute la communauté. Il faudrait des champs comparables et une identification fondée sur plusieurs caractères pour estimer la diversité.',
  ref:['NOAA Corps Collection · McMurdo','https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg']
 }
];
