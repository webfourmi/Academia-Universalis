# AU-01 — Dossier directeur, révision D
Statut : étude préliminaire, fabrication et réception non autorisées. Aucun achat.

## Index documentaire
| Lot | Document | Maturité |
|---|---|---|
| 6.1 | [Cahier des charges](au-01-cahier-des-charges.md) | Cibles définies |
| 6.2 | [Architecture](au-01-architecture.md) | Hypothèses |
| 6.3 | [Composants](au-01-composants.md) | Configuration 5146 chiffrée à 196,04 € prévisionnels. Devis, provisions et interfaces à confirmer. |
| 6.4 | [CAO](au-01-chassis.md), [macro](au-01-chassis.FCMacro) | Plateau, dégagement et [supports](au-01-supports.md) vérifiés dans FreeCAD. |
| 6.5 | [Électricité](au-01-electrique.md) | Dessin des interfaces et [schéma de puissance C](au-01-puissance.md) contrôlés dans KiCad. Réception F05 ouverte. |
| 6.6 | [Firmware](au01/README.md), [automate](au01/Controller.h), [sketch](au01/au01.ino), [tests](au01/test_controller.cpp) | Diagnostic de distance compilé sur Uno. Tests hôte réussis. Banc réel à réaliser. |
| 6.7 | [Atelier](au-01-fabrication.md) | Guide conditionnel |
| 6.8 | [Essais](au-01-essais.md) | Protocoles, aucune réception |
| 6.9 | Présent document | Consolidation |
| 6.10 | Intégration campus | Liens disponibles dans le bureau et le hangar, mis en cache par la V0.60.1 |

## Nomenclature et budget
Le plafond F11 est de **200 € TTC** pour les composants, hors outils, imprimante et livraison. Le [relevé de la configuration de référence](au-01-composants.md#budget-de-conception--plafond-de-200-) distingue **184,04 €** de références chiffrées et **12 €** de provisions, soit **196,04 €**. Le total avec le chargeur externe candidat est de **214,39 €**. F11 attend la consolidation des prix et des quantités.

## Registre des blocages
B1 : le scénario 5146 est prévisionnellement sous F11 hors chargeur. Consolider les prix, inventaire de l’outillage, connecteurs, fournitures et cotes des adaptateurs.
B2 : le plateau révisé à 140 mm laisse 5 mm de dégagement théorique par côté pour la voie de 180 mm et la largeur de roue de 30 mm. FreeCAD confirme la garde. Avec le gabarit conservateur de 14 mm pour les roues Pololu 1420, la garde atteint 13 mm. Restent les roues et supports réels, la rigidité, les tolérances, les câbles et le montage à blanc.
B3 : schéma de puissance C et références candidates documentés. Vérifier le faisceau, la coordination du fusible, les transitoires de courant, le reset, la coupure et la réalimentation sur banc.
B4 : tests hôte exécutés et départ séparé du réarmement. L’adaptateur du capteur est compilé et testé sur ordinateur. Son contrôle sur banc USB, les encodeurs, la régulation, l’anti-rebond et la validation électrique du reset restent ouverts.
B5 : coupon, montage à blanc, essais progressifs et réception F01–F12.
B6 : liens et preuves intégrés au campus. Navigation, sauvegarde et dossier hors connexion testés sous Chromium. Installation et retour système sur appareil Android à vérifier.
Aucun blocage ne doit être masqué par un résultat simulé. Les seuils sont des objectifs pédagogiques, non des normes de sécurité.
