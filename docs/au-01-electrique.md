# AU-01 — Architecture électrique et diagnostic, révision B
Document de conception non autorisé pour montage définitif. Voir au-01-composants.md et au-01-architecture.md.

## Affectation proposée
Arduino Uno R3 / DRV8833 Pololu 2130 / VL53L0X Pololu 2490.
| Uno | Destination | Fonction |
|---|---|---|
| D5,D6 | AIN1,AIN2 | PWM gauche |
| D9,D10 | BIN1,BIN2 | PWM droite |
| D2,D4 | Encodeur gauche A,B | interruption A, lecture B |
| D3,D7 | Encodeur droit A,B | interruption A, lecture B |
| D8 | nFAULT | entrée pull-up, défaut actif bas |
| D12 | bouton de réarmement vers GND | entrée pull-up, anti-rebond à développer |
| D11 | bouton de départ vers GND | entrée pull-up distincte du réarmement et des encodeurs |
| A4,A5 | SDA,SCL | I2C |
| D0,D1 | série USB | diagnostic |
| GND | références communes | retour logique |
Capteur VIN 5 V régulé ; VDD, XSHUT et GPIO1 non connectés. Ne pas appliquer 5 V à XSHUT. Encodeurs : alimentation, brochage et niveaux électriques à confirmer avant connexion. AOUT1/AOUT2 et BOUT1/BOUT2 alimentent chacun un moteur isolé de la masse ; sens à vérifier roues levées. nSLEEP laissé dans son état par défaut sur cette carte, entrées tirées bas ; aucune fonction de sécurité certifiée. Ne pas confondre VMM et VIN. Mode freinage à confirmer par table logique TI et essais.

## Alimentation et protection
La [révision C de l’alimentation](au-01-puissance.md) retient pour l’étude un pack NiMH 4,8 V et les moteurs Pololu 5146. Elle détaille la coupure commune, le fusible, le découplage du pilote et le régulateur USB. La carte ne doit pas recevoir le pack sur VIN. Le mode service exige de retirer le pack et de débrancher le faisceau du pilote avant de connecter l’USB du PC.

## Vérification
Contrôler polarité et continuité hors tension ; tester logique seule ; vérifier états au reset, perte de capteur, défaut pilote et absence de redémarrage ; tester coupure indépendamment du logiciel puis roues levées sous surveillance ; mesurer courant et tension, température, délais, distance de freinage. Aucun montage ni essai effectué. Le schéma de puissance C fixe le câblage de référence à vérifier. Les interfaces physiques et les protections attendent les mesures de banc.

## Schéma KiCad des interfaces de diagnostic

Le [schéma B](au-01-interfaces-diagnostic.kicad_sch) s’ouvre avec KiCad 10. Il représente la logique alimentée par USB, les boutons, le connecteur d’interface I²C et des points de test côté Uno. Ses numéros J1 et J2 représentent un ordre de signaux logique. Les identifiants imprimés sur les modules et leur documentation font foi. Le bloc de puissance et le pilote restent débranchés pour cette recette. Le sketch de diagnostic D maintient les sorties à LOW et lit le capteur avec un délai d’acceptation et un contrôle de statut. Le mode d’acquisition et sa vérification sont détaillés dans le [dossier du firmware](au01/README.md).

L’ancienne affectation du bouton de départ à D4 entrait en conflit avec le canal B de l’encodeur gauche. Le sketch et le schéma utilisent D11 pour le départ et D12 pour le réarmement. D4 reste réservé à l’encodeur. L’entrée D8 utilise le pull-up interne pour le signal nFAULT à drain ouvert, conformément à la fiche du pilote. Un niveau haut avec un pilote débranché ne prouve pas l’absence de défaut. Une lecture de capteur invalide impose l’arrêt logique enregistré dans le diagnostic.

Recette locale avec les bibliothèques de symboles KiCad installées :
- `kicad-cli sch erc --severity-all --exit-code-violations --output /tmp/au01-erc.rpt docs/au-01-interfaces-diagnostic.kicad_sch`.
- `python3 tests/au01-schematic.py` exporte la netlist et vérifie les signaux, les boutons et l’absence de connexion de puissance ou d’encodeur sur cette feuille.

Cette feuille ne couvre pas F05. Le schéma de puissance C et sa nomenclature sont à vérifier au banc, avec un relevé du courant de démarrage et des transitoires. Les états au reset, la coupure, la décharge des condensateurs et la prévention de la réalimentation exigent une vérification sur montage réel.

## Sources consultées le 2 décembre 2026
Arduino Uno R3 caractéristiques : https://store.arduino.cc/products/arduino-uno-rev3
PWM : https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino
Brochage : https://content.arduino.cc/assets/Pinout-UNOrev3_latest.pdf
Pololu 2490 connexions : https://www.pololu.com/product/2490
Pololu 2130 : [description et schéma officiels](https://www.pololu.com/product/2130/) consultés le 2 décembre 2026. Le courant de sortie annoncé dépend des conditions thermiques et de la configuration du module.
