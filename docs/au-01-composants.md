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

## Relevé européen du 2 décembre 2026

Prix catalogue affichés à la consultation, hors livraison. Les sous-totaux servent à comparer les variantes pour F11. La disponibilité, la fiscalité au lieu de livraison et les prix sont à confirmer. Aucune commande.

| Poste | Qté | Prix unitaire affiché | Sous-total | Référence et contrôle d’interface |
|---|---:|---:|---:|---|
| Moteur économique | 2 | 13,90 € TTC | 27,80 € | [DFRobot FIT0484 chez Go Tronic](https://www.gotronic.fr/art-motoreducteur-150-1-fit0484-32156.htm). [Fiche fabricant](https://www.dfrobot.com/product-1434.html). Axe D de 3 mm, moteur 14,5 × 12 mm vu de face et longueur totale de référence 40,5 mm sur le plan. Relever les filetages en façade, la cote utile du méplat et le dégagement du connecteur. |
| Pilote | 1 | 11,40 € TTC | 11,40 € | [Pololu 2130 chez Go Tronic](https://www.gotronic.fr/art-commande-de-2-moteurs-cc-drv8833-2x1-2a-21757.htm), carte annoncée 21 × 13 mm. Évaluation thermique et courant de pointe à reprendre pour le FIT0484. |
| Capteur | 1 | 20,95 € TTC | 20,95 € | [Pololu 2490 chez Go Tronic](https://www.gotronic.fr/art-capteur-de-distance-vl53l0x-2490-25155.htm), carte annoncée 13 × 18 mm. Orienter le faisceau et vérifier que le support ne l’occulte pas. |
| Carte compatible Uno | 1 | 14,90 € TTC | 14,90 € | [GT016 chez Go Tronic](https://www.gotronic.fr/art-carte-go-tronic-gt016-26125.htm), 76 × 54 × 15 mm. Vérifier les entraxes, l’accès USB et le comportement de la carte. La compilation précédente cible l’Uno R3. |
| Roues | 1 paire | 7,43 € taxes incluses | 7,43 € | [Pololu 1420 chez RobotShop](https://eu.robotshop.com/products/pololu-wheel-60-8mm-black-pair), délai affiché indéterminé. [Plan fabricant](https://www.pololu.com/file/0J1708/pololu-wheel-dimensions.pdf), p. 3. Diamètre 60 mm, bandage 8 mm, largeur de 11 mm avec moyeu. Tester l’emmanchement et la tenue. |
| Appui passif | 1 | 2,80 € TTC | 2,80 € | [Pololu 951 chez Go Tronic](https://www.gotronic.fr/art-roue-libre-3-8-951-21791.htm). [Plan fabricant](https://www.pololu.com/file/0J1636/pololu-ball-caster-with-0-375in-ball.pdf). Entraxe 13,46 mm et hauteur de base voisine de 10,2 mm. Un adaptateur est nécessaire pour le plateau d’entraxe 20 mm. |
| Coupleur candidat | 1 | 2,70 € TTC | 2,70 € | [BF4XAA chez Go Tronic](https://www.gotronic.fr/art-coupleur-4-piles-lr6-aa-bf4xaa-31559.htm). Courant admissible et chute de tension à vérifier. Son interrupteur est hors du calcul de la coupure de sécurité tant que son calibre continu n’est pas établi. |
| Accus candidats | 1 lot | 13,80 € TTC | 13,80 € | [Quatre AA NiMH chez Go Tronic](https://www.gotronic.fr/art-4-accus-nimh-1-2v-2-5ah-r6-289.htm). Tension nominale du pack 4,8 V. Valider aptitude au courant demandé et chargeur externe compatible avec les cellules retenues. |

**Sous-total économique de 101,78 €**. Le calcul exclut le régulateur, le chargeur externe, la protection, la coupure, le câblage, les supports, le filament et la visserie. Ces postes restent à chiffrer. Les pièces réemployées ne peuvent être retranchées qu’après inventaire et contrôle. La variante économique dépasse déjà le seuil F11 en achat neuf aux prix affichés.

**Variante Pololu 5146**. Le [distributeur Eckstein](https://eckstein-shop.de/Pololu-2981-Micro-Metal-Gearmotor-MP-6V-with-12-CPR-Encoder-Back-Connector-EN) affiche 29,95 € HT, soit 59,90 € HT la paire, avant fiscalité et livraison en France. Le remplacement des deux FIT0484 porte le sous-total comparatif à **133,88 € au minimum**, en utilisant le seul prix HT des moteurs et les mêmes prix affichés pour le reste. Prévoir en plus les câbles d’encodeur. Les deux configurations dépassent F11 avant même la validation des interfaces.

**Point de service du FIT0484**. Pour une roue de 60 mm, le régime maximal correspondant à 0,20 m/s est 63,7 tr/min, avec `v = π D n / 60`, `D` en mètres et `n` en tr/min. Le point fabricant de 60 tr/min à 6 V donne environ 0,188 m/s et 0,098 N·m (conversion de 1 kgf·cm). À vide, 105 tr/min donnent environ 0,330 m/s. La puissance, la vitesse chargée et la chute de tension à 4,8 V restent à mesurer. La limitation de vitesse doit être vérifiée par mesure. Le catalogue fabricant n’indique pas de courant de blocage. Les 170 mA correspondent au point nominal et ne dimensionnent pas la coupure ni le pilote.

Le [plan de face et de profil DFRobot](https://github.com/Arduinolibrary/DFRobot_Micro_Metal_Gearmotor_with_Encoder/blob/bef4588007ef8f37272a2c46f1cae5c8f21c361f/Dimension.jpg), consulté via le clone primaire, montre une cote axiale de 10 mm côté sortie. Le descriptif annonce 9 mm d’axe D. Conserver cette différence dans le dossier avant de dessiner le support ou de valider l’engagement du moyeu.
