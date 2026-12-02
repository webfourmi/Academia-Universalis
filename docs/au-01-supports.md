# AU-01 — Supports et coupon d’ajustement, révision D

[Macro FreeCAD 1.0](au-01-supports.FCMacro) · [Plateau](au-01-chassis.md) · [Guide atelier](au-01-fabrication.md)

Ces pièces sont des prototypes de montage à blanc en millimètres. La validation numérique porte sur les volumes, les interfaces et le maillage. Le verrouillage des pièces, la résistance, la garde au sol ainsi que l’accès à la coupure se vérifient sur l’assemblage réel, alimentation retirée.

| Pièce de la macro | Implantation et interface | À relever avant série |
|---|---|---|
| `BacPack` | Centré en x = 10, posé sur le dessus du plateau. Logement de 52 × 31 mm pour le pack nominal de 50 × 29 × 29 mm. Retenue par sangle et ouverture au bout du bac. Quatre passages Ø3,4 aux x −10 et 30, y ±20. | Dimensions et passage du connecteur, jeu réel, espace pour retirer la fiche. Choisir une sangle adaptée à la gorge de 12 mm sans effort sur les fils. |
| `PontCoupure` | x = 50, y = 40. Découpe modélisée de 37,4 × 21,4 mm. Deux pieds aux coordonnées (20, 40) et (80, 40). Panneau de 2 mm, base de la découpe à 32 mm au-dessus du plateau. | Tenue des clips, accès au levier et dégagement des cosses isolées et des câbles. Les 2 mm de panneau et la hauteur sont des hypothèses mesurables. |
| `AdaptateurAppui` | Sous le plateau à x = 95. Fixation plateau avec un entraxe de 20 mm. Les avant-trous à entraxe 13,46 mm sont orientés à 90° pour les éloigner des vis du plateau. Hauteur du bloc 28 mm. | Choisir le mode de fixation des deux vis, tester la fixation dans un coupon épais et relever la hauteur nécessaire avec le diamètre réel des roues et l’axe monté. |
| `CouponSupports` | Reproduit la découpe et l’épaisseur clipsée. Le bloc comporte un avant-trou nominal de 1,6 mm, sa variante de 1,8 mm et un passage M3 de 3,4 mm. | Mesurer largeur, longueur, épaisseur et diamètres refroidis. Tester le clipsage et le perçage utile sur ces éprouvettes. |

Les dimensions du pack sont celles du [fabricant Tenergy](https://www.tenergy.com/11002). La découpe de 37,2 × 21,2 mm est publiée par [Eurolec pour la coupure JH-A11102AB](https://www.eurolec.fr/interrupteur/interrupteur-a-bascule/interrupteur-marine-voiture-etanche.html). L’entraxe de la roulette provient du [plan original Pololu 951](https://www.pololu.com/file/0J1636/pololu-ball-caster-with-0-375in-ball.pdf). La roulette mesure environ 10,2 mm de haut sans entretoise. L’adaptateur + roulette totalisent environ 38,2 mm sous le plateau. Contrôler ce résultat sur le montage des roues avant de fixer la cote.

## Préparer le coupon et le montage à blanc

Le [STL nominal du coupon](../models/au01-coupon-supports.stl) est prêt à importer. La [fiche d’atelier](au-01-fiche-coupon.md) contient les cotes attendues et les relevés. Reproduire le STL depuis le dépôt avec `PYTHONPATH=/usr/lib/freecad/lib /usr/bin/python3 tests/au01-supports.py --regenerer-coupon` sous FreeCAD 1.0.

1. Ouvrir la macro dans FreeCAD et l’exécuter. Les trois supports sont placés dans le même repère que le plateau. Le coupon est masqué dans la vue d’assemblage. Le rendre visible dans l’arborescence pour l’exporter seul.
2. Ajuster les paramètres de la feuille à partir des mesures. Relancer `build()` dans le contexte de la macro. Reporter la même épaisseur du plateau dans les deux feuilles. Enregistrer un nouveau FCStd si nécessaire. Vérifier la validité des pièces et exporter les pièces une à une.
3. Importer le coupon dans le trancheur de l’Ender-3 V3 Plus en millimètres. Poser sa plus grande face sur le plateau. Garder la même matière, la même buse et les mêmes réglages d’impression pour le support final. Après refroidissement, noter les cotes, le jeu, les écarts et l’effort ressenti au clipsage et au serrage. Trancher et comparer les supports après correction, y compris les ponts ou zones nécessitant un support.
4. Présenter les pièces sans alimentation. Vérifier l’assise, la rotation de chaque roue, la répartition des appuis, l’accès à la coupure et le passage des fils sans arête vive. Photographier les écarts. Monter le pack uniquement comme gabarit déconnecté et protégé contre tout contact de ses bornes. La recette électrique reste celle du [plan F05](au-01-puissance.md).

Le volume de la carte, le faisceau et les masses réelles devront être ajoutés au montage. Aucun coupon n’a été imprimé et aucune résistance mécanique n’a été mesurée.
