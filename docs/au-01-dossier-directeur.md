# AU-01 — Dossier directeur, révision A
Statut : étude préliminaire, fabrication et réception non autorisées. Aucun achat.

## Index documentaire
| Lot | Document | Maturité |
|---|---|---|
| 6.1 | [Cahier des charges](au-01-cahier-des-charges.md) | Cibles définies |
| 6.2 | [Architecture](au-01-architecture.md) | Hypothèses |
| 6.3 | [Composants](au-01-composants.md) | Présélection non vérifiée intégralement |
| 6.4 | [CAO](au-01-chassis.md), [macro](au-01-chassis.FCMacro) | Plateau et dégagement nominal vérifiés dans FreeCAD |
| 6.5 | [Électricité](au-01-electrique.md) | Schéma fonctionnel, pas de KiCad validé |
| 6.6 | [Firmware](au01/README.md), [automate](au01/Controller.h), [sketch](au01/au01.ino), [tests](au01/test_controller.cpp) | Diagnostic, tests hôte réussis et compilation Arduino Uno confirmée |
| 6.7 | [Atelier](au-01-fabrication.md) | Guide conditionnel |
| 6.8 | [Essais](au-01-essais.md) | Protocoles, aucune réception |
| 6.9 | Présent document | Consolidation |
| 6.10 | Intégration campus | Liens disponibles dans le bureau et le hangar |

## Nomenclature et budget
Prix historiques reportés du document composants, non revérifiés dans cette étape. Ne pas traiter les affirmations antérieures de consultation fabricant comme preuve de vérification : vérifier directement références, caractéristiques et prix avant sélection.
| Élément | Quantité | Prix USD reporté | Statut |
|---|---:|---:|---|
| Pololu 5146 candidat | 2 | 59,90 | À vérifier |
| Pololu 2130 candidat | 1 | 10,95 | À vérifier |
| Pololu 2490 candidat | 1 | 19,95 | À vérifier |
| Arduino Uno R3 candidat | 1 | inconnu | À sélectionner |
| Roues | 2 | inconnu | À sélectionner |
| Appui passif | 1 | inconnu | À sélectionner |
| Pack, chargeur adapté, régulateur | 1 ensemble | inconnu | À dimensionner |
| Protection, coupure, connecteurs, câbles | 1 ensemble | inconnu | À dimensionner |
| Filament, supports, visserie | 1 ensemble | inconnu | À quantifier |
Sous-total historique partiel 90,80 USD, hors taxes et livraison. Aucun total EUR établi. F11 (100 EUR hors outils, imprimante et livraison) non démontrée. Comparer variante économique et variante documentée avec devis TTC datés ; aucune hausse du budget sans accord. Les éléments inconnus ne valent pas zéro.

## Registre des blocages
B1 : vérifier fiches constructeur, prix et interfaces ; choisir alimentation et protections.
B2 : le plateau révisé à 140 mm laisse 5 mm de dégagement théorique par côté pour la voie de 180 mm et la largeur de roue de 30 mm. FreeCAD confirme la garde. Restent les roues et supports réels, la rigidité, les tolérances, les câbles et le montage à blanc.
B3 : produire schéma KiCad et nomenclature électrique, vérifier reset, coupure et réalimentation.
B4 : tests hôte exécutés et départ séparé du réarmement. L’adaptateur capteur, les encodeurs, la régulation, l’anti-rebond et la validation électrique du reset restent à développer et tester.
B5 : coupon, montage à blanc, essais progressifs et réception F01–F12.
B6 : intégrer documents et preuves au campus, vérifier navigation, sauvegarde et hors ligne.
Aucun blocage ne doit être masqué par un résultat simulé. Les seuils sont des objectifs pédagogiques, non des normes de sécurité.
