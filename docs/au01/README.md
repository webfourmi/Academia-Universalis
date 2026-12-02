# AU-01 firmware diagnostic B

Prototype de diagnostic. D11 sert au départ, D12 au réarmement et D8 à la lecture de défaut. D4 reste réservé au canal B de l’encodeur gauche. Voir le [schéma des interfaces](../au-01-electrique.md#schéma-kicad-des-interfaces-de-diagnostic). Le sketch écrit toujours LOW sur les sorties et maintient une lecture volontairement invalide. L’automate mémorise un défaut, accepte un réarmement sur front si la lecture est de nouveau valide et exige ensuite un front de départ distinct. Le seuil de 150 mm est une valeur de test. La distance d’arrêt et la sûreté du montage restent à mesurer.

## Recette
Depuis la racine du dépôt :

- Hôte : `g++ -std=c++11 -Wall -Wextra -Werror -pedantic docs/au01/test_controller.cpp -o /tmp/au01-test && /tmp/au01-test`.
- Cible Uno : `arduino-cli compile --fqbn arduino:avr:uno --warnings all docs/au01`, avec le cœur Arduino AVR installé. La macro ARDUINO exclut le main des tests hôte du build cible.

Recette exécutée avec Arduino CLI 1.6.0 et Arduino AVR 1.8.6 : 2 136 octets de programme et 204 octets de RAM. Les tests hôte ont aussi réussi.

Restent l’acquisition capteur avec statut et délai borné, les encodeurs, la régulation, l’anti-rebond, le contrôle du pilote et des états au reset, ainsi que l’intégration physique. La [fiche Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3/), la [fiche porte-capteur Pololu](https://www.pololu.com/product/2490) et la [fiche TI du DRV8833](https://www.ti.com/lit/ds/symlink/drv8833.pdf) ont été consultées. Aucun téléversement sur carte ni essai moteur réalisé.
