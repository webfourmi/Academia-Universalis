# AU-01 — Présélection des composants, révision A
Statut : présélection, pas de commande ni de validation matérielle. Pages fabricant ouvertes directement le 2 décembre 2026.

| Quantité | Référence candidate | Données fabricant | Prix catalogue USD unitaire |
|---|---|---|---|
| 2 | Pololu 5146 | 6 V, 297,92:1, encodeur 12 CPR, arbre D 3 mm, 73 tr/min à vide, courant blocage extrapolé 0,67 A | 29,95 |
| 1 | Pololu 2130 DRV8833 | 2,7–10,8 V, 1,2 A continu typique par canal à température ambiante, 2 A crête | 10,95 |
| 1 | Pololu 2490 VL53L0X | carte avec régulateur et adaptation I2C, 2,6–5,5 V selon tableau technique (retenir VIN 5 V), 40 mA crête | 19,95 |

Sources consultées : [moteur 5146](https://www.pololu.com/product/5146/), [pilote 2130](https://www.pololu.com/product/2130/) et [capteur 2490](https://www.pololu.com/product/2490/). [Alternative 5138 à documenter](https://www.pololu.com/product/5138/specs). Au rendement maximal du 5146 : 56 tr/min, 0,50 kgf·cm soit 0,049 N·m, 0,17 A. Roue 65 mm : 0,191 m/s à 56 tr/min. Point de service proche du besoin de présélection 0,044 N·m, sans preuve de tenue continue ; vitesse sous charge et dispersion à mesurer. À vide 73 tr/min correspond à 0,248 m/s : limitation de vitesse nécessaire. Ne jamais provoquer un blocage prolongé.

Deux courants de blocage extrapolés totalisent 1,34 A à 6 V, hors logique. La capacité nominale du pilote paraît compatible, mais vérifier température, transitoires, limitation de courant et alimentation réelle. Ne pas traiter 2 A crête comme courant permanent ni la protection interne comme protection du moteur.

## Interfaces restant à sélectionner
- Microcontrôleur candidat Arduino Uno R3, logique 5 V selon la [documentation Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3/) : quatre entrées encodeurs, quatre sorties commande pont H, I2C, entrée réarmement, diagnostic. Vérifier ressources interruptions et PWM.
- Alimentation candidate quatre éléments NiMH avec chargeur externe adapté, tension réelle sous charge et à pleine charge à vérifier ; régulation 5 V de type buck-boost envisagée pour la logique. Aucun raccordement définitif avant validation. Prévoir coupure physique, protection, découplage et prévention de réalimentation USB.
- Deux roues 65 mm pour arbre D 3 mm, largeur ≤30 mm, supports moteur adaptés au carter 10 × 12 mm et dégagement de l'encodeur ; appui passif, connecteurs encodeurs, câblage, fixations. Références et cotes commerciales non vérifiées.
- Capteur : SDA/SCL adaptés à VIN sur la carte 2490 ; XSHUT non tolérant 5 V, ne pas piloter directement à 5 V. Vérifier statut de mesure et cadence réelle.

## Arbitrage économique
Sous-total des trois références, quantités comprises : 90,80 USD, avant autres pièces, fiscalité et livraison. Ce n'est pas un devis français ni un montant en euros. Objectif 100 EUR non démontré et probablement difficile avec cette configuration. Ne pas engager d'achat. Rechercher une variante économique avec fiches techniques complètes ou soumettre une hausse du budget ; conserver critères de sécurité et compatibilité. La CAO suivante devra rester paramétrique tant que la nomenclature complète n'est pas figée.
