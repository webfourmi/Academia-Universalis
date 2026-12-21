// Les trois stations et leurs mesures sont fictives. Les références portent sur les mécanismes.
const marineSurveys=[
{
 title:'Les trouées de l’herbier',gear:'Grille photographique',source:1,
 aim:'L’herbier est-il moins couvrant à proximité des mouillages ?',
 protocol:'À 6 m de profondeur, superpose à chaque photo une grille de 50 intersections. Compte une intersection quand son centre touche une feuille de posidonie.',
 sites:[['A · Anse abritée','Les feuilles se rejoignent au-dessus du sable.',40],['B · Chenal','Deux langues de sable coupent la prairie.',32],['C · Mouillages','Des bandes de sable séparent les faisceaux.',23]],
 unit:'points sur 50',task:'Quelle est la couverture au site C, en % ?',suffix:'%',example:'Points sur feuilles ÷ 50 × 100. Avec 15 points, on obtient 30 %.',
 result:46,work:'23 ÷ 50 × 100 = 46 %. A et B couvrent 80 % et 64 %. L’écart entre A et C atteint 34 points de pourcentage.',
 choices:['Les ancres expliquent toutes les trouées.','La couverture est plus faible près des mouillages dans ce relevé.','Les trois photos montrent la même couverture.'],correct:1,
 report:'Le couvert diminue de A à C. Les ancres peuvent arracher des faisceaux, mais le fond et la houle diffèrent peut-être aussi. Comparer plusieurs zones similaires avant et après la pose de bouées, avec des zones témoins.'
},
{
 title:'Un récif qui pâlit',gear:'Suivi photographique',source:1,
 aim:'La proportion de colonies pâles revient-elle à son niveau initial après un épisode chaud ?',
 protocol:'Photographie les mêmes 40 colonies vivantes à 5 m, avec une charte de couleur. Relève les colonies dont une large surface pâlit. Ne compte pas les seules pointes claires de croissance.',
 sites:[['A · Avant','Quelques colonies ont perdu leur couleur sur de larges plages.',4],['B · Pic chaud','Des branches entières deviennent claires.',24],['C · Six semaines après','La coloration est revenue sur une partie des colonies.',10]],
 unit:'pâles sur 40',task:'De combien de points le pourcentage de colonies pâles baisse-t-il de B à C ?',suffix:'points',example:'Soustrais les pourcentages. Passer de 18 à 10 sur 40 donne (18 − 10) ÷ 40 × 100 = 20 points.',
 result:35,work:'24 ÷ 40 = 60 % et 10 ÷ 40 = 25 %. La baisse est de 35 points. Avant le pic, 4 sur 40 représentaient 10 %.',
 choices:['Toutes les colonies pâles sont mortes.','Le récif a complètement récupéré.','Le pâlissement recule mais reste plus fréquent qu’avant.'],correct:2,
 report:'À C, le pâlissement dépasse encore le niveau initial de 15 points. La perte de symbiotes peut être réversible. Suivre les mêmes individus plus longtemps et vérifier le tissu vivant permettrait de distinguer récupération et mortalité.'
},
{
 title:'Le piège des racines',gear:'Collecteur de sédiments',source:0,
 aim:'Le dépôt de particules augmente-t-il au milieu des racines échasses ?',
 protocol:'Sur une même marée, récupère trois collecteurs horizontaux de 0,25 m². Les masses indiquées sont celles des sédiments secs, après retrait de la masse du récipient.',
 sites:[['A · Vasière nue','L’eau traverse une zone dégagée.',3],['B · Lisière','Quelques racines croisent le courant.',5],['C · Racines denses','Un réseau serré entoure le collecteur.',9]],
 unit:'g',task:'Quelle masse par mètre carré a été recueillie en C sur cette marée ?',suffix:'g/m²',example:'Masse ÷ surface. Avec 4 g sur 0,25 m², on obtient 16 g/m².',
 result:36,work:'9 ÷ 0,25 = 36 g/m². A reçoit 12 g/m², B en reçoit 20. Le dépôt en C est trois fois celui de A.',
 choices:['Le dépôt mesuré augmente avec la densité des racines.','Le dépôt est identique aux trois sites.','La mangrove gagnera nécessairement du terrain chaque année.'],correct:0,
 report:'Les racines peuvent ralentir l’eau et favoriser le dépôt. Une seule marée ne mesure pas le bilan annuel, qui dépend aussi des remises en suspension. Répéter à différentes marées en mesurant la vitesse du courant.'
},
{
 title:'Refuges à marée basse',gear:'Sonde de température',source:1,
 aim:'Une fissure ombragée reste-t-elle plus fraîche que la roche exposée ?',
 protocol:'À pied sur l’estran, compare trois sondes de contact placées à la même hauteur sur le rivage, deux heures après le retrait de l’eau. Les trois mesures concernent la surface de la roche.',
 sites:[['A · Plein soleil','La roche est sèche entre les patelles.',31],['B · Bord de flaque','La roche reste humide au bord de l’eau.',26],['C · Fissure','La surface est humide et ombragée.',22]],
 unit:'°C',task:'Quel est l’écart de température entre A et C ?',suffix:'°C',example:'Température la plus haute moins la plus basse. Entre 28 et 24 °C, l’écart vaut 4 °C.',
 result:9,work:'31 − 22 = 9 °C. Le bord de flaque donne une valeur intermédiaire.',
 choices:['La sonde mesure la température interne des patelles.','La fissure offre ici un microclimat plus frais.','L’ombre explique forcément tout l’écart.'],correct:1,
 report:'Les surfaces diffèrent malgré une durée d’émersion comparable. Humidité et ombrage peuvent agir ensemble. Pour isoler leur effet, comparer des surfaces sèches et humides au soleil et à l’ombre sur plusieurs marées.'
},
{
 title:'Sous la canopée',gear:'Capteur de lumière',source:0,
 aim:'Une trouée dans le kelp laisse-t-elle passer plus de lumière vers le fond ?',
 protocol:'À 8 m, mesure la lumière sous trois couverts. Chaque capteur est apparié à un capteur de référence au-dessus des lames, qui indique ici 400 unités au même instant.',
 sites:[['A · Forêt dense','Les lames se chevauchent.',40],['B · Lisière','La voûte est interrompue par endroits.',120],['C · Trouée','Un large espace sépare les stipes.',240]],
 unit:'unités',task:'Quel pourcentage de la lumière de référence atteint le fond en B ?',suffix:'%',example:'Mesure au fond ÷ 400 × 100. Avec 80 unités, le résultat est 20 %.',
 result:30,work:'120 ÷ 400 × 100 = 30 %. Le fond reçoit 10 % en A et 60 % en C.',
 choices:['Le fond de la trouée reçoit six fois la lumière du site dense.','Les oursins ont créé la trouée.','Toutes les algues poussent six fois plus vite en C.'],correct:0,
 report:'La lumière varie avec le couvert. Le relevé ne renseigne ni sur la cause de la trouée ni sur la croissance des algues. Répéter à profondeur et turbidité comparables, puis suivre les organismes du sous-étage.'
},
{
 title:'Sous la banquise',gear:'Caméra sous glace',source:1,
 aim:'Les jeunes krills sont-ils plus nombreux dans les images prises sous les plages riches en algues ?',
 protocol:'Pilote une caméra sous la glace. Pour chaque zone, examine cinq images de même surface, sans chevauchement. Le compteur donne le total de jeunes krills visibles dans les cinq champs.',
 sites:[['A · Glace claire','Peu de pigmentation sous la glace.',10],['B · Plages dispersées','Des taches brun-vert apparaissent.',25],['C · Plages étendues','Une grande partie du plafond est colorée.',45]],
 unit:'individus',task:'Combien de jeunes krills observes-tu en moyenne par image en C ?',suffix:'par image',example:'Total ÷ nombre d’images. Pour 15 individus sur 5 images, la moyenne vaut 3.',
 result:9,work:'45 ÷ 5 = 9 par image. On en observe en moyenne 2 en A et 5 en B.',
 choices:['Chaque image de C contient exactement neuf individus.','Toute la banquise abrite la même densité.','Les individus visibles sont plus nombreux en moyenne en C.'],correct:2,
 report:'L’association est compatible avec la consommation d’algues de glace par les jeunes krills. Leur regroupement en essaims peut aussi peser sur le comptage. Répéter les transects et mesurer la quantité d’algues à plusieurs dates.'
},
{
 title:'La couleur du large',gear:'Bouée et satellite',source:0,
 aim:'Les estimations satellitaires concordent-elles avec les prélèvements de surface ?',
 protocol:'Échantillonne au passage du satellite. La sonde indique la chlorophylle mesurée dans l’eau. Chaque observation précise l’estimation satellitaire en mg/m³ quand le ciel est dégagé.',
 sites:[['A · Eau claire','Satellite · 1,1 mg/m³.',1],['B · Sous un nuage','Satellite · aucune donnée exploitable.',1.4],['C · Eau chargée','Satellite · 3,0 mg/m³.',2]],
 unit:'mg/m³',task:'En C, de combien le satellite dépasse-t-il le prélèvement, en % de la mesure dans l’eau ?',suffix:'%',example:'(Satellite − eau) ÷ eau × 100. Si le satellite donne 6 et la sonde 5, l’écart relatif vaut 20 %.',
 result:50,work:'(3 − 2) ÷ 2 × 100 = 50 %. L’écart en A est de 10 %. En B, il ne peut pas être calculé.',
 choices:['Le nuage indique une chlorophylle nulle.','La surestimation relative est plus forte en C qu’en A.','La production de carbone a triplé.'],correct:1,
 report:'Le signal optique peut être modifié par d’autres particules. Deux paires de mesures ne suffisent pas à établir un biais général. Répéter par ciel clair et mesurer aussi la turbidité. Le pigment seul ne donne pas une vitesse de production.'
},
{
 title:'La neige des abysses',gear:'Sous-marin · pièges à particules',source:1,
 aim:'Quelle fraction du flux de carbone mesuré à 500 m atteint le piège profond ?',
 protocol:'Rejoins les trois balises dans la coupe de l’océan. Règle la profondeur et le cap horizontal, allume les projecteurs puis relève le flux journalier du piège. Les pièges sont décalés sur le dessin pour faciliter le pilotage. On suppose une même colonne d’eau et un régime stable.',
 sites:[['A · 500 m','De nombreux agrégats passent dans le faisceau.',80],['B · 2 000 m','Les particules sont plus dispersées.',32],['C · 4 100 m','Le piège est suspendu au-dessus de la plaine abyssale.',12]],
 unit:'mg C/m²/j',task:'Quel pourcentage du flux mesuré en A retrouve-t-on en C ?',suffix:'%',example:'Flux profond ÷ flux de référence × 100. Si 20 unités sur 100 atteignent le fond, le transfert vaut 20 %.',
 result:15,work:'12 ÷ 80 × 100 = 15 %. En B, 32 ÷ 80 × 100 = 40 %. Le flux diminue de 68 mg de carbone par m² et par jour entre A et C.',
 choices:['Le carbone manquant est intégralement stocké dans le fond.','Le piège mesure directement la photosynthèse à 4 100 m.','Une fraction du flux de surface exporté franchit les profondeurs intermédiaires.'],correct:2,
 report:'Le flux profond représente 15 % du flux à 500 m. La consommation et la décomposition pendant la descente peuvent réduire ce transfert. Des courants latéraux peuvent aussi déplacer les particules. Répéter les mesures sur plusieurs périodes et suivre les courants.'
}
];
