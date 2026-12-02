# AU-01 — Architecture préliminaire, révision A

Base : [cahier des charges](au-01-cahier-des-charges.md). Choix provisoires, sans références commerciales validées ni réception physique.

## Implantation mécanique
Repère x vers l'avant, y vers la gauche, origine au milieu de l'essieu moteur. Plateau cible 190 × 140 mm, épaisseur initiale 4 mm à vérifier par essais. Roues de diamètre nominal 65 mm, voie 180 mm, largeur de roue cible ≤30 mm : largeur hors tout 210 mm. Essieu à x=0, plateau de x=-70 à +120 mm. Appui passif à x=+95 mm, y=0 ; hauteur à ajuster aux roues et au support moteur. Capteur frontal à x≈110 mm ; dégagement du faisceau à vérifier. Batterie basse et centrée, fixée mécaniquement. Prévoir accès à la coupure, démontage, passage des câbles et protection contre leur contact avec les roues. Les interfaces de fixation ne seront cotées définitivement qu'après choix et mesure des composants.

## Budget de masse (allocations, non pesées)
Châssis et supports 300 g ; moteurs et roues 400 g ; appui passif 80 g ; alimentation 450 g ; électronique et capteurs 180 g ; câbles et fixations 140 g. Total 1550 g, réserve 450 g jusqu'à F02. Peser chaque sous-ensemble.

## Stabilité statique
Triangle de sustentation idéal : (0,+90), (0,-90), (95,0), en mm. Cible de projection du centre de masse (30,0) mm. Sur sol horizontal, charge appui avant = mg × 30/95, soit 31,6 % ; chaque roue reçoit 34,2 % si symétrie. À 1,55 kg : environ 4,80 N à l'appui et 5,20 N par roue. Vérifier les charges réelles et la stabilité dynamique ; ne pas assimiler cette estimation à une garantie de stabilité.

## Dimensionnement initial
À 0,20 m/s et rayon 0,0325 m : régime roue 58,8 tr/min. Hypothèses de calcul sur sol horizontal : masse limite 2 kg, accélération 0,2 m/s², résistance au roulement totale supposée 0,5 N. F=0,9 N ; couple utile par roue 0,0146 N·m ; puissance mécanique totale aux roues 0,18 W à vitesse maximale. Marge de présélection ×3 sur le couple utile : 0,044 N·m par roue au point de service, non au blocage. Vérifier démarrage, adhérence, pertes, courant, température et vitesse sous charge ; ne pas dimensionner l'alimentation à partir de la seule puissance mécanique.

## Chaîne d'énergie et d'information
Source basse tension protégée → protection adaptée → coupure physique accessible → distribution vers pilote double pont H et régulateur logique. Pilote → moteurs CC réductés gauche/droite. Régulateur → microcontrôleur et capteur via tensions compatibles. Masse commune si interfaces non isolées. La coupure doit supprimer l'énergie motrice indépendamment du programme ; aucun chemin USB ou autre alimentation ne doit réalimenter les moteurs. La [conception électrique C](au-01-puissance.md) documente les références et le dimensionnement prévisionnel. La coordination des protections, la tenue du faisceau et la vérification d’absence de réalimentation restent à établir au banc.
Capteur frontal → mesure + validité + horodatage → automate → commande bornée → pilote. Encodeurs de roues souhaitables pour odométrie et régulation ; prévoir entrées dédiées. Interface série pour diagnostic. Au démarrage, commande nulle ; défaut ou donnée périmée >100 ms : arrêt mémorisé ; réarmement explicite seulement après vérifications. Le délai de 100 ms n'est pas le délai physique total de freinage.

## Contrats d'interface
| Interface | À vérifier avant achat/montage |
|---|---|
| Source / pilote | Tension min/max réelle, courant simultané de démarrage, protection, énergie de freinage |
| Pilote / moteurs | Tension, courant continu thermique, courant de blocage, mode arrêt, limites de PWM |
| Régulateur / logique | Tension et courant, transitoires, découplage, absence de retour d'alimentation |
| Microcontrôleur / pilote | Niveaux logiques, état au reset, broches PWM, commande inactive par défaut |
| Capteur / microcontrôleur | Tension alimentation et signaux, bus, cadence, validité et champ de mesure |
| Encodeurs / microcontrôleur | Niveaux, résolution, fréquence maximale, sens, interruptions |
| Moteurs / châssis | Entraxes, fixation, arbre, roue, dégagement, démontage |
| Batterie / châssis | Dimensions, retenue, accès, protection des câbles |

## Étapes de réception
Revue des fiches techniques, calcul des interfaces, coupon dimensionnel, montage hors tension, contrôle de continuité/polarité, essais roues levées, essais au sol à vitesse réduite et protocole F06. Aucun essai physique effectué. Les valeurs sont des hypothèses de conception à réviser en phase 6.3.
