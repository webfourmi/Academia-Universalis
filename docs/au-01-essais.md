# AU-01 — Protocoles de réception, révision A
Base : [cahier des charges](au-01-cahier-des-charges.md), [guide atelier](au-01-fabrication.md). Tous les essais physiques sont non testés. Aucun essai motorisé avant réception mécanique, électrique et firmware complet. Le firmware diagnostic actuel ne commande pas les moteurs.

| ID | Méthode et données brutes | Critère |
|---|---|---|
| F01 | Mesurer longueur, largeur, hauteur assemblage complet | ≤250 × 220 × 150 mm |
| F02 | Peser robot complet avec alimentation | ≤2 kg |
| F03 | Journal consigne et mesure indépendante de vitesse sur segment connu ; vérifier aussi les pointes avec vidéo étalonnée si possible | Consigne ≤0,20 m/s ; vitesse réelle à contrôler avant F06 |
| F04 | Roues levées : injecter mesure invalide, absence de mise à jour >100 ms, défaut pilote ; relever horodatages, sorties, retour de mesure valide sans action | Commande arrêt et absence de reprise automatique ; délai réel à documenter |
| F05 | Inspection tension nominale et coupure, essai roues levées après validation électrique ; vérifier absence de réalimentation | ≤12 V CC nominal, coupure accessible indépendante du logiciel |
| F06 | 10 essais supervisés devant cible opaque fixe ≥200 mm de largeur couvrant le faisceau ; vitesse réelle ≤0,20 m/s ; relever distance finale indépendante et contact | Chaque essai sans contact et distance ≥50 mm |
| F07 | 5 parcours de 1 m, mesurer écart latéral final absolu | Chaque écart ≤100 mm |
| F08 | 5 rotations de 90°, mesurer angle indépendamment de l'odométrie | Chaque erreur absolue ≤15° |
| F09 | 20 min, 30 s marche / 30 s arrêt, journal tension, anomalies, température selon limites fabricant | Cycle complet sans anomalie ni dépassement de limite |
| F10 | CAO, trancheur, coupon, montage et accès | Chaque pièce ≤230 × 200 mm, accès fixations/coupure |
| F11 | Nomenclature datée en EUR, quantités et taxes, hors outils, imprimante et livraison. Indiquer aussi le total avec le chargeur externe | ≤200 € TTC |
| F12 | Revue plans, nomenclature, schéma, code versionné et résultats | Dossier reproductible complet |

## Préparation F06
Mesurer d'abord à vitesse réduite en zone dégagée les délais acquisition/décision/action et la distance parcourue après commande d'arrêt, sans cible proche. Augmenter progressivement la vitesse seulement après contrôle. Estimation initiale du seuil : 50 mm + vitesse maximale réelle × délai total majoré + distance de freinage majorée + marge d'incertitude et décalage géométrique capteur/avant du robot. Ne pas compter deux fois une distance mesurée incluant déjà le délai. Utiliser les conditions défavorables observées et une marge justifiée ; ce n'est pas une garantie. Si le seuil dépasse la plage de détection fiable, réduire la vitesse ou revoir la conception. Interrompre dès contact, mouvement imprévu ou défaut ; conserver le résultat et reprendre seulement après correction. Pas de personne sur la trajectoire, coupure accessible, aucune épreuve de blocage prolongé.

## Diagnostic
- Aucun démarrage : couper, inspecter alimentation, protection, connecteurs, puis vérifier logique seule et état mémorisé. Ne pas contourner les protections.
- Une roue immobile : hors tension vérifier liberté mécanique et câbles ; après autorisation, roues levées, comparer commandes et mesures des deux canaux. Ne pas permuter sous tension.
- Trajectoire courbe : contrôler diamètre effectif, alignement, frottements, signes et résolution encodeurs ; comparer vitesses indépendantes avant réglage.
- Arrêt intempestif : journaliser statut capteur, âge des mesures, tension, défaut pilote ; vérifier champ optique et cadence. Ne pas désactiver l'arrêt pour masquer le défaut.
- Arrêt trop tardif : suspendre essais au sol ; revoir vitesse réelle, délai, mode d'arrêt, adhérence, seuil et incertitude.
- Échauffement ou odeur : couper immédiatement, débrancher si cela peut être fait sans risque, laisser refroidir, examiner courant et limites fabricant avant reprise.

## Fiche de résultat
ID ; date ; opérateur ; révision mécanique/électrique/logicielle ; conditions ; instrument/résolution ; seuil fixé avant essai ; numéro de répétition ; valeurs brutes et unités ; incertitude ; anomalies ; conforme/écart/non testé ; preuve ; correction ; référence du nouvel essai. Ne pas remplacer un échec par un succès ultérieur. Si incertitude empêche de conclure, conserver non testé avec motif ou écart selon règle préétablie. Les dix essais F06 ne démontrent pas une fiabilité générale.

## Décision
Réception seulement si toutes exigences obligatoires démontrées et dossier complet ; exigences souhaitables en écart documenté. Simulation et tests hôte ne valent pas réception physique. Aucun résultat inventé. Ce protocole est enregistré mais non intégré à la PWA.
