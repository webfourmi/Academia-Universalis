# AU-01 — Firmware de diagnostic USB, révision D

Le diagnostic lit le VL53L0X et journalise son état à 115 200 bauds. Les quatre sorties moteur restent à LOW. La réception mécanique, électrique et motrice suit le [dossier directeur](../au-01-dossier-directeur.md).

## Interface du banc

Le [schéma des interfaces](../au-01-electrique.md#schéma-kicad-des-interfaces-de-diagnostic) donne le brochage. Débrancher le pack et le faisceau du pilote, signaux compris. Utiliser uniquement l’alimentation USB du PC. Sur le porte-capteur Pololu 2490, vérifier VIN, GND, SDA et SCL par leur marquage. Garder XSHUT et GPIO1 libres. D11 sert au départ simulé, D12 au réarmement et D8 à la lecture de défaut. D4 reste réservé au canal B de l’encodeur gauche.

La bibliothèque Pololu initialise le capteur, à l’adresse 0x29, avec un budget optique demandé de 33 ms. L’acquisition suivante se fait par mesures simples, au plus une requête toutes les 50 ms. Elle contrôle l’état du bus et acquitte chaque résultat avant de l’utiliser. Les retours de longueur inattendue et les erreurs I²C sont rejetés. Chaque opération Wire utilise un délai de 3 ms avec réinitialisation du périphérique sur expiration. Le délai de 70 ms couvre la requête et l’acceptation d’une mesure, horodatée **au début** de la requête. Une lecture dépassant ce délai est rejetée. Cette limite d’acceptation ne représente ni une borne mesurée du temps de boucle sur la carte ni un délai de freinage.

La plage du diagnostic est de 30 à 1 200 mm, avec statut brut « mesure terminée » (11) et signal retourné d’au moins 0,25 Mcps. Ce filtre de banc ne reproduit pas toute l’API de correction ST et doit être qualifié sur les cibles réelles. Au-delà de 100 ms depuis la requête, la donnée devient périmée. Une erreur de communication ou une expiration de mesure arrête l’acquisition jusqu’au redémarrage de la carte. Une lecture optique invalide est signalée au contrôleur, mais la mesure suivante peut être acquise. Après un défaut le contrôleur exige un front de réarmement puis un départ distinct. Le seuil de 150 mm est une valeur de diagnostic.

## Compilation et essais sur ordinateur

- Outils de référence : Arduino CLI 1.6.0, cœur Arduino AVR 1.8.6 et bibliothèque [VL53L0X Pololu 1.3.1](https://github.com/pololu/vl53l0x-arduino/tree/1.3.1), licence MIT.
- Installation de la bibliothèque avec le gestionnaire Arduino : `arduino-cli lib install "VL53L0X@1.3.1"`. On peut également compiler avec `--library chemin/vers/VL53L0X` qui pointe vers ce tag.
- Compilation Uno depuis la racine : `arduino-cli compile --fqbn arduino:avr:uno --warnings all docs/au01`.
- Tests hôte : compiler successivement `docs/au01/test_controller.cpp` et `docs/au01/test_ranging.cpp` avec `g++ -std=c++11 -Wall -Wextra -Werror -pedantic`, puis exécuter les binaires.

Les tests hôte contrôlent la séquence de registres, le traitement des erreurs, les limites de distance et de signal, l’expiration avant et après lecture, le passage par zéro de l’horloge 32 bits et le verrouillage de l’automate. La compilation Uno a produit 10 016 octets de programme et 452 octets de SRAM statique. La plate-forme AVR signale des avertissements de paramètres inutilisés dans `new.cpp`. Aucun téléversement sur carte n’a été réalisé.

## Fiche de réception sur banc USB

| Contrôle | Trace attendue |
|---|---|
| Démarrage avec le capteur débranché | `absent … STOP` au port série. Les sorties de commande restent à LOW, vérification à l’instrument. |
| Cible diffuse et mate à 100, 200 et 400 mm | Dix résultats valides par distance si les conditions le permettent. Reporter distance mesurée indépendamment, lumière, cible, valeurs et rejets. À 100 mm, l’automate affiche STOP. |
| Réarmement et départ distincts à 200 mm | STOP après une mesure invalide. Après retour d’une mesure valide, relâcher les boutons, réarmer puis presser le départ. Une demande simulée peut apparaître, toujours avec sorties à LOW. |
| Coupure de communication | Éteindre le banc avant toute modification du faisceau. Utiliser une coupure de ligne préparée hors tension pour l’essai sur banc, pack et pilote isolés. Observer l’erreur I²C ou l’expiration, STOP et absence de reprise automatique. |
| Redémarrage à commandes maintenues | STOP jusqu’à relâchement puis nouveau réarmement si nécessaire. Mesurer les sorties au reset séparément. |

La [documentation du module Pololu 2490](https://www.pololu.com/product/2490/), les [sources de Pololu 1.3.1](https://github.com/pololu/vl53l0x-arduino/blob/1.3.1/VL53L0X.cpp) et les définitions de statut et de format 9.7 de l’API ST distribuée dans [Adafruit VL53L0X 1.2.5](https://github.com/adafruit/Adafruit_VL53L0X/tree/1.2.5/src) ont été contrôlées. La bibliothèque utilisée au build est celle de Pololu. La phase de mesure sur matériel, les encodeurs, la régulation, l’anti-rebond et la réception F04/F05/F06 restent ouverts.
