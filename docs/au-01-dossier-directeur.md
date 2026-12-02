# AU-01 — Dossier directeur, révision A
Statut : étude préliminaire, fabrication et réception non autorisées. Aucun achat.

## Index documentaire
| Lot | Document | Maturité |
|---|---|---|
| 6.1 | [Cahier des charges](au-01-cahier-des-charges.md) | Cibles définies |
| 6.2 | [Architecture](au-01-architecture.md) | Hypothèses |
| 6.3 | [Composants](au-01-composants.md) | Trois références candidates documentées. Interfaces et budget à valider. |
| 6.4 | [CAO](au-01-chassis.md), [macro](au-01-chassis.FCMacro) | Plateau et dégagement nominal vérifiés dans FreeCAD |
| 6.5 | [Électricité](au-01-electrique.md) | Schéma fonctionnel, pas de KiCad validé |
| 6.6 | [Firmware](au01/README.md), [automate](au01/Controller.h), [sketch](au01/au01.ino), [tests](au01/test_controller.cpp) | Diagnostic, tests hôte réussis et compilation Arduino Uno confirmée |
| 6.7 | [Atelier](au-01-fabrication.md) | Guide conditionnel |
| 6.8 | [Essais](au-01-essais.md) | Protocoles, aucune réception |
| 6.9 | Présent document | Consolidation |
| 6.10 | Intégration campus | Liens disponibles dans le bureau et le hangar, mis en cache par la V0.60.1 |

## Nomenclature et budget
Prix catalogue américains des trois références candidates relevés directement sur les pages du fabricant le 2 décembre 2026. Vérifier les interfaces sur les pièces retenues et établir des devis TTC datés avant toute sélection.
| Élément | Quantité | Prix catalogue USD | Statut |
|---|---:|---:|---|
| Pololu 5146 candidat | 2 | 59,90 | Candidat documenté |
| Pololu 2130 candidat | 1 | 10,95 | Candidat documenté |
| Pololu 2490 candidat | 1 | 19,95 | Candidat documenté |
| Arduino Uno R3 candidat | 1 | inconnu | À sélectionner |
| Roues | 2 | inconnu | À sélectionner |
| Appui passif | 1 | inconnu | À sélectionner |
| Pack, chargeur adapté, régulateur | 1 ensemble | inconnu | À dimensionner |
| Protection, coupure, connecteurs, câbles | 1 ensemble | inconnu | À dimensionner |
| Filament, supports, visserie | 1 ensemble | inconnu | À quantifier |
Sous-total partiel 90,80 USD, hors taxes et livraison. Aucun total EUR établi. F11 (100 EUR hors outils, imprimante et livraison) non démontrée. Comparer variante économique et variante documentée avec devis TTC datés ; aucune hausse du budget sans accord. Les éléments inconnus ne valent pas zéro.

## Registre des blocages
B1 : caractéristiques principales des trois références candidates et prix catalogue vérifiés. Sélectionner les supports, les roues, l’alimentation et les protections, puis vérifier les interfaces et le budget TTC.
B2 : le plateau révisé à 140 mm laisse 5 mm de dégagement théorique par côté pour la voie de 180 mm et la largeur de roue de 30 mm. FreeCAD confirme la garde. Restent les roues et supports réels, la rigidité, les tolérances, les câbles et le montage à blanc.
B3 : produire schéma KiCad et nomenclature électrique, vérifier reset, coupure et réalimentation.
B4 : tests hôte exécutés et départ séparé du réarmement. L’adaptateur capteur, les encodeurs, la régulation, l’anti-rebond et la validation électrique du reset restent à développer et tester.
B5 : coupon, montage à blanc, essais progressifs et réception F01–F12.
B6 : liens et preuves intégrés au campus. Navigation, sauvegarde et dossier hors connexion testés sous Chromium. Installation et retour système sur appareil Android à vérifier.
Aucun blocage ne doit être masqué par un résultat simulé. Les seuils sont des objectifs pédagogiques, non des normes de sécurité.
