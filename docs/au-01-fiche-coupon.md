# AU‑01 — Fiche d’atelier du premier coupon

[Télécharger le coupon STL](../models/au01-coupon-supports.stl) · [Dossier des supports](au-01-supports.md)

## Trancher et imprimer

1. Importe le STL en millimètres, à l’échelle 100 %. Son encombrement est de **52 × 48 × 8 mm**. Pose le fond plat à z = 0, ouverture rectangulaire vers le haut et bloc des perçages en relief. Centre la pièce sur le plateau.
2. Sélectionne **Ender-3 V3 Plus**, le diamètre de la buse effectivement montée et le profil de ton filament. Pour comparer le coupon au support final, conserve la matière, la buse, l’orientation et les réglages dimensionnels. Pour le premier relevé, note les corrections XY et de première couche actives. Les trous doivent rester dégagés sur l’aperçu.
3. Lance l’impression du coupon seul depuis ton trancheur. Laisse la pièce refroidir avant de la retirer et de la mesurer. Le STL ne contient ni trajectoire ni réglage de températures.

Le volume de la machine est documenté par [Creality](https://www.creality.com/products/creality-ender-3-v3-plus). La découpe catalogue de **37,2 × 21,2 mm** correspond à la [coupure JH-A11102AB documentée par Eurolec](https://www.eurolec.fr/interrupteur/interrupteur-a-bascule/interrupteur-marine-voiture-etanche.html). Le coupon modélise 0,20 mm de jeu total sur chaque axe. L’épaisseur de 2 mm est une valeur d’essai du modèle.

## Tranchage de référence

Le STL a été tranché avec OrcaSlicer 2.5.3 et ses [profils de référence](https://github.com/OrcaSlicer/OrcaSlicer/tree/v2.5.3/resources/profiles/Creality) pour l’Ender‑3 V3 Plus, buse de 0,4 mm, couches standard de 0,20 mm et Hyper PLA. Le tranchage en mode strict a produit 40 couches sans avertissement ni matériau de support. Le temps et la masse estimés sont de **10 min 29 s** et **4,43 g**. Ces estimations dépendent du profil. La fiche de mesure ci-dessous sert à vérifier les dimensions et l’ajustement réels.

## Relever les cotes refroidies

Date …………………… · Matière …………………… · Buse …………………… · Couches ……………………

Trancheur et profil …………………… · Corrections XY / première couche ……………………

Avec l’ouverture rectangulaire en haut et le bloc de perçage en bas, les trous se lisent de gauche à droite **Ø1,6 / Ø3,4 / Ø1,8 mm**. Mesure les faces opposées de l’ouverture à plusieurs endroits. Pour un petit trou, consigne le diamètre d’une tige lisse mesurée qui passe librement et celui de la tige suivante qui ne passe pas. La queue lisse d’un foret peut servir de calibre si son diamètre a été mesuré. Présente-la à la main, sans forcer.

| Relevé | Valeur CAO | Mesure ou constat |
|---|---:|---|
| Longueur intérieure de l’ouverture | 37,4 mm | |
| Largeur intérieure de l’ouverture | 21,4 mm | |
| Épaisseur au bord de l’ouverture | 2,0 mm | |
| Hauteur du bloc des perçages | 8,0 mm | |
| Trou gauche | Ø1,6 mm | |
| Trou central pour passage M3 | Ø3,4 mm | |
| Trou droit | Ø1,8 mm | |
| Clipsage de la coupure, hors tension, si disponible | Insertion manuelle, deux clips engagés, retrait possible sans déformation | |

**Décision à consigner.** Si la coupure se clipse correctement et le passage M3 est libre, reporter le profil et les cotes retenues dans la feuille du support. Si l’ouverture frotte ou si les clips restent engagés d’un seul côté, mesurer l’écart entre l’ouverture et le corps de la coupure avant de corriger un axe. Réimprimer le coupon après correction. Le résultat sur les avant-trous sert au choix de fixation. La tenue de l’appui sous charge exige son propre essai.

Vérification en attente · ouverture …………………… · clips …………………… · perçages …………………… · décision ……………………
