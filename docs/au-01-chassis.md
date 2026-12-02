# AU-01 — Plateau d'interface CAO, révision B
Macro : [au-01-chassis.FCMacro](au-01-chassis.FCMacro).
Prototype du plateau seul, pas un assemblage complet. Le solide et les enveloppes des roues ont été contrôlés sous FreeCAD 1.0.0.

## Utilisation
Ouvrir la macro dans FreeCAD et l'exécuter dans un document neuf. La feuille Dimensions contient les valeurs initiales. Après modification, appeler build() dans le contexte de la macro pour reconstruire le solide (la modification de la feuille ne déclenche pas automatiquement la reconstruction). Les paramètres track, wheelDiameter et wheelWidth pilotent les enveloppes de contrôle. Exporter le solide Plate seul, sans les deux enveloppes. Enregistrer manuellement le FCStd ; exporter le solide Plate en STL seulement après contrôle. Ne pas écraser un dossier existant.

## Contrôles
Plateau nominal 190 × 140 × 4 mm, origine à l'essieu, x=-70 à +120. 52 trous centraux, quatre lumières de réglage moteur, deux trous appui et deux trous avant. Les trous et lumières sont des interfaces génériques, pas des entraxes fabricant. Vérifier la validité du solide, les distances entre perçages, les ligaments résiduels et l'absence de collision pour chaque variante ; les bornes individuelles ne garantissent pas la compatibilité de toutes les combinaisons.
Avant impression complète : coupon de perçage et lumière, mesurer diamètre et jeu, vérifier profil matière et adhérence. Choisir épaisseur et matière après essai de rigidité ; aucune résistance mécanique démontrée. Les supports moteur, capteur, batterie et appui passif restent à dessiner après mesure des composants. Aucun STL ni FCStd validé fourni. Le plateau nominal entre dans le gabarit F10, sans validation du trancheur.

Le bord intérieur est à (180 − 30)/2 = 75 mm de l’axe médian. Le demi-plateau de 70 mm laisse 5 mm de dégagement nominal par côté. FreeCAD donne 5 mm entre le plateau et chaque enveloppe. L’ancienne largeur de 150 mm est rejetée. Cette vérification exclut les supports moteur, les câbles, les tolérances, la flexion et les roues réelles.

## Réception
Vérifier géométrie dans FreeCAD, export et tranchage, montage à blanc, garde au sol, fixation des câbles, accès à la coupure, pesée et répartition des charges. Ne pas mettre sous tension avant validation électrique. Le fichier est un support pédagogique et non un plan de fabrication réceptionné.
