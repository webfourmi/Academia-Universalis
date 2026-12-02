# AU-01 — Guide atelier, révision A
Guide conditionnel, non réceptionné. Aucun achat ni mise sous tension autorisé par ce document. Références internes relues : [CAO](au-01-chassis.md), [électricité](au-01-electrique.md), [firmware](au01/README.md), [cahier des charges](au-01-cahier-des-charges.md).

## 1. Préparer le poste
FreeCAD, trancheur compatible Ender-3 V3 Plus, pied à coulisse, balance, règle, visserie et outils adaptés, lunettes pour opérations présentant un risque de projection. Suivre notices imprimante et filament ; ventilation, plateau et buse chauds, ne pas toucher les pièces mobiles. Aucun réglage thermique universel imposé. Identifier version CAO, matière, lot et profil.

## 2. Contrôler la CAO
Exécuter la macro dans un document neuf ; vérifier solide unique, cotes nominales 190 × 140 × 4 mm, trous et lumières, ligaments et collisions. Enregistrer FCStd puis exporter STL en mm. Vérifier dimensions dans le trancheur. Si macro invalide ou export incorrect, arrêter et corriger. Le plateau n'est pas encore validé.

## 3. Coupon avant plateau
Dessiner un coupon 50 × 30 × 4 mm avec trous nominaux 3,2 / 3,4 / 3,6 / 3,8 mm, centres espacés de 10 mm, et lumière 18 × 3,4 mm séparée des trous. Vérifier ligaments avant export. Imprimer à plat avec le profil fabricant adapté à la matière ; noter buse, hauteur de couche, parois, remplissage, températures, orientation et temps. Mesurer trois fois les cotes accessibles, relever dispersion, tester passage libre de la vis réelle sans forcer. Un pied à coulisse peut être insuffisant pour mesurer précisément un petit trou : utiliser piges adaptées si disponibles. Choisir la cote CAO selon résultat, pas selon une compensation universelle. Critère pédagogique : longueur et largeur à ±0,3 mm, vis de passage libre sans fissure ; seuil provisoire à ajuster aux interfaces. Aucun coupon nouveau testé.

## 4. Plateau prototype
Seulement après contrôle CAO et coupon conforme. Trancher à plat, vérifier encombrement, aperçu couches, absence de géométrie manquante. Après refroidissement, contrôler planéité, fissures, cotes et masse. Objectif provisoire de planéité : écart maximal 1 mm sur surface de référence ; ne démontre pas la rigidité en service. Ne pas monter un plateau fissuré ou délaminé.

## 5. Montage mécanique à blanc (bloqué jusqu'aux supports validés)
Mesurer les composants réels, concevoir supports démontables et vérifier entraxes, dégagement des encodeurs et roues. Fixer moteurs sans déformer carters, aligner essieu, monter appui passif, vérifier contact des trois appuis, rotation libre et garde au sol. Fixer alimentation et cartes sur supports isolants adaptés, accès à coupure, retenue des câbles loin des roues. Aucun couple de serrage inventé : suivre fabricant. Peser ensemble, vérifier F01/F02, projection du centre de masse dans triangle de sustentation, mesurer charges sur appuis. Ne pas poursuivre si instable.

## 6. Contrôles électriques (bloqués jusqu'au schéma définitif)
Alimentation et USB débranchés : inspection, continuité et polarité selon schéma approuvé ; ne jamais mesurer résistance sur circuit alimenté. Vérifier protection et coupure CC, isolation des cartes, absence de court-circuit et chemins de réalimentation. Ne pas raccorder batterie candidate directement à VIN. Aucun câblage définitif sur la base du schéma fonctionnel actuel.

## 7. Diagnostic logique seul
Après validation de l'alimentation logique, énergie motrice physiquement déconnectée : compiler et exécuter tests hôte, puis compiler le sketch Arduino séparément du test hôte. Vérifier messages STOP, sorties inactives, reset. Le [diagnostic USB](au01/README.md#fiche-de-réception-sur-banc-usb) lit le capteur avec le pack et le faisceau du pilote débranchés. Le sketch garde les sorties moteur à LOW. Les essais motorisés requièrent un firmware de commande et la réception électrique.

## 8. Réception progressive (future)
Roues levées sur support stable, zone dégagée, coupure accessible, essais sous surveillance ; puis sol plan à vitesse réduite après validation des étapes précédentes. Arrêter sur bruit, échauffement anormal, câble mobile, défaut ou mouvement imprévu. Protocole détaillé phase 6.8. Ne pas tester un blocage prolongé.

## Fiche atelier à renseigner
Date ; révision ; matière/profil ; instrument et résolution ; cote nominale ; trois mesures ; écart ; critère ; conforme/écart/non testé ; photo ou référence ; action corrective. Conserver mesures brutes et résultats négatifs. Aucun résultat simulé ne valide la fabrication physique.

## Portes de validation
G1 CAO valide ; G2 coupon conforme ; G3 plateau contrôlé ; G4 montage mécanique validé ; G5 schéma et protections approuvés ; G6 diagnostic logique réussi ; G7 firmware complet et essais roues levées ; G8 réception au sol. La validité du solide et la garde nominale du plateau ont été vérifiées dans FreeCAD. La compilation du diagnostic et ses tests sur ordinateur sont réussis. La réception mécanique, les contrôles sur carte et les essais physiques G1 à G8 restent à documenter. Le guide est consultable depuis le hangar, y compris hors connexion après mise en cache.
