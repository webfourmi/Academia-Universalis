# AU-01 — Architecture électrique, révision A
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
| D12 | bouton réarmement vers GND | entrée pull-up, anti-rebond logiciel |
| A4,A5 | SDA,SCL | I2C |
| D0,D1 | série USB | diagnostic |
| GND | références communes | retour logique |
Capteur VIN 5 V régulé ; VDD, XSHUT et GPIO1 non connectés. Ne pas appliquer 5 V à XSHUT. Encodeurs : alimentation, brochage et niveaux électriques à confirmer avant connexion. AOUT1/AOUT2 et BOUT1/BOUT2 alimentent chacun un moteur isolé de la masse ; sens à vérifier roues levées. nSLEEP laissé dans son état par défaut sur cette carte, entrées tirées bas ; aucune fonction de sécurité certifiée. Ne pas confondre VMM et VIN. Mode freinage à confirmer par table logique TI et essais.

## Alimentation et protection
Quatre NiMH envisagés mais non retenus définitivement : 4,8 V nominal ne reproduit pas les performances à 6 V. Mesurer tension sous charge et déterminer la vitesse/couple disponibles. L'Uno recommande 7–12 V via VIN : ne pas raccorder directement ce pack à VIN. Envisager convertisseur 5 V avec sortie USB dédiée, courant et transitoires vérifiés, usage exclusif avec USB PC (pas de double source). Architecture à valider avant câblage : pack → protection près du pack → interrupteur général dimensionné CC → branches moteur et logique. Retour commun. Vérifier absence de réalimentation par USB, signaux ou encodeurs lorsque la branche motrice est coupée ; si nécessaire isolation/interface appropriée. Protection et interrupteur non sélectionnés ; vérifier courant de court-circuit, pouvoir de coupure, conducteurs, transitoires régénératifs et limites du pilote. Pas de recharge improvisée.

Bilan indicatif à 6 V : deux courants de blocage extrapolés 0,67 A chacun = 1,34 A. Allocation logique 5 V / 250 mA (hypothèse à mesurer, capteur jusqu'à 40 mA inclus). Avec rendement convertisseur supposé 80 % et entrée 4,8 V, courant logique d'entrée 0,326 A. En scénario purement dimensionnant combinant 1,34 A moteurs et cette logique : 1,67 A. Ce chiffre n'est ni un courant réel mesuré à 4,8 V ni un calibre de fusible ; ne pas provoquer de blocage prolongé.

## Vérification
Contrôler polarité et continuité hors tension ; tester logique seule ; vérifier états au reset, perte de capteur, défaut pilote et absence de redémarrage ; tester coupure indépendamment du logiciel puis roues levées sous surveillance ; mesurer courant et tension, température, délais, distance de freinage. Aucun montage ni essai effectué. Schéma KiCad et nomenclature électrique définitive restent à produire après sélection de l'alimentation et des connecteurs.

## Sources consultées le 2 décembre 2026
Arduino Uno R3 caractéristiques : https://store.arduino.cc/products/arduino-uno-rev3
PWM : https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino
Brochage : https://content.arduino.cc/assets/Pinout-UNOrev3_latest.pdf
Pololu 2490 connexions : https://www.pololu.com/product/2490
Pololu 2130 : copie PDF fabricant datée 2025-03-06, pages 2 et 5 https://atta.szlcsc.com/upload/public/pdf/source/20250306/E73BE3CBD51928140F75162CB71EEF26.pdf ; original https://www.pololu.com/product/2130 à revérifier.
