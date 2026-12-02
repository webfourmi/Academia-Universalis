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

## Ancien plafond de 100 €
Sous-total des trois références, quantités comprises : 90,80 USD, avant autres pièces, fiscalité et livraison. Ce n'est pas un devis français ni un montant en euros. Ce relevé est antérieur à la révision du plafond F11. La CAO suivante devra rester paramétrique tant que la nomenclature complète n'est pas figée.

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

**Sous-total économique de 101,78 €**. Le calcul exclut le régulateur, le chargeur externe, la protection, la coupure, le câblage, les supports, le filament et la visserie. Ces postes restent à chiffrer. Les pièces réemployées ne peuvent être retranchées qu’après inventaire et contrôle. La variante économique dépassait déjà l’ancien seuil de 100 € en achat neuf aux prix affichés.

**Variante Pololu 5146**. Le [distributeur Eckstein](https://eckstein-shop.de/Pololu-2981-Micro-Metal-Gearmotor-MP-6V-with-12-CPR-Encoder-Back-Connector-EN) affiche 29,95 € HT, soit 59,90 € HT la paire, avant fiscalité et livraison en France. Le remplacement des deux FIT0484 porte le sous-total comparatif à **133,88 € au minimum**, en utilisant le seul prix HT des moteurs et les mêmes prix affichés pour le reste. Prévoir en plus les câbles d’encodeur. Les deux configurations dépassaient l’ancien seuil de 100 € avant la validation des interfaces.

**Point de service du FIT0484**. Pour une roue de 60 mm, le régime maximal correspondant à 0,20 m/s est 63,7 tr/min, avec `v = π D n / 60`, `D` en mètres et `n` en tr/min. Le point fabricant de 60 tr/min à 6 V donne environ 0,188 m/s et 0,098 N·m (conversion de 1 kgf·cm). À vide, 105 tr/min donnent environ 0,330 m/s. La puissance, la vitesse chargée et la chute de tension à 4,8 V restent à mesurer. La limitation de vitesse doit être vérifiée par mesure. Le catalogue fabricant n’indique pas de courant de blocage. Les 170 mA correspondent au point nominal et ne dimensionnent pas la coupure ni le pilote.

Le [plan de face et de profil DFRobot](https://github.com/Arduinolibrary/DFRobot_Micro_Metal_Gearmotor_with_Encoder/blob/bef4588007ef8f37272a2c46f1cae5c8f21c361f/Dimension.jpg), consulté via le clone primaire, montre une cote axiale de 10 mm côté sortie. Le descriptif annonce 9 mm d’axe D. Conserver cette différence dans le dossier avant de dessiner le support ou de valider l’engagement du moyeu.

## Budget de conception — plafond de 200 €

Configuration de référence du [schéma C](au-01-puissance.md), prix relevés le 2 décembre 2026. La variante Pololu 5146 est retenue pour l’étude parce que le fabricant publie son courant de blocage extrapolé. Les 170 mA nominaux du FIT0484 ne permettent pas cette comparaison sans autre donnée. Tous les coûts sont en euros, hors livraison. Les prix et la compatibilité des pièces physiques restent à confirmer.

| Poste | Qté | Total TTC ou estimé | Source et périmètre |
|---|---:|---:|---|
| Moteurs 5146 | 2 | 71,88 € TTC estimés | [Eckstein, 29,95 € HT par moteur](https://eckstein-shop.de/Pololu-2981-Micro-Metal-Gearmotor-MP-6V-with-12-CPR-Encoder-Back-Connector-EN), multiplié par 1,20 pour budgéter la [TVA française au taux normal](https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mes-autres-impots-et-taxes/tva-quels-sont-les-taux-de-votre-quotidien). Vérifier le prix France et la disponibilité. |
| Câbles moteur 4763 | 2 | 7,28 € TTC | [TME, 3,64 € l’unité](https://www.tme.eu/fr/details/pololu-4763/robotique-et-accessoires-rc/pololu/6-pin-female-jst-sh-style-cable-30cm/). Vérifier stock et longueur utile routée. |
| Pilote 2130, capteur 2490 et carte GT016 | 1 chacun | 47,25 € TTC | Prix individuels 11,40 €, 20,95 € et 14,90 € du relevé européen ci-dessus. |
| Roues 1420 et appui 951 | 1 paire et 1 pièce | 10,23 € TTC | Prix 7,43 € et 2,80 € du relevé européen ci-dessus. Disponibilité des roues à confirmer. |
| Pack NiMH 11002 | 1 | 19,53 € TTC | [RobotShop, Tenergy](https://eu.robotshop.com/fr/products/bloc-piles-48v-nimh-2000mah), pack assemblé avec fiche Hitec. |
| Régulateur 2123 | 1 | 9,60 € TTC | [Go Tronic, S7V8F5](https://www.gotronic.fr/art-regulateur-5-v-s7v8f5-21748.htm). |
| Fusible F1 et porte-fusible | 1 lot et 1 pièce | 11,49 € TTC | [RS, lot de dix 0287002.PXCN](https://fr.rs-online.com/web/p/fusibles-automobiles/7874126) à 4,48 € et [FHAC0001ZXJG](https://fr.rs-online.com/web/p/porte-fusibles/7874356) à 7,01 €. Format ATO partagé. |
| Coupure S1 et cosses | 1 interrupteur et 2 cosses | 6,78 € TTC | [Eurolec, JH-A11102AB](https://www.eurolec.fr/interrupteur/interrupteur-a-bascule/interrupteur-marine-voiture-etanche.html) à 5,38 € et cosses isolées à 0,70 € chacune. |
| D1, C1, R1 et plaquette | 1 de chaque | 3,00 € provisionnés | Références et caractéristiques listées dans le dossier puissance. |
| Faisceaux, contrepartie Hitec, port USB et deux boutons | 1 lot | 4,50 € provisionnés | Cordon USB fourni avec la carte. Chiffrer les références et quantités définitives. |
| Filament, adaptateurs et visserie | 1 lot | 4,50 € provisionnés | Poids et métrage à confirmer après export des adaptateurs et tranchage. |

**Sous-total des références chiffrées : 184,04 €**, dont 71,88 € estimés au taux français pour les moteurs. **Total prévisionnel des composants : 196,04 €**, en comptant 12,00 € de provisions. Marge de **3,96 €** sur le plafond. Le total est prévisionnel. Une variation de prix ou une provision sous-estimée peut absorber la marge. F11 restera ouverte jusqu’à consolidation des devis TTC et des fournitures.

**Chargeur externe à part.** Le [VPVTE500PVDE](https://breizh-modelisme.com/products/chargeur-4-10-nimh-500ma-tamiya-futaba-3-5x1-6mm-rx-tx-vpvte500pvde) est affiché 18,35 €. C’est un candidat chiffré pour quatre éléments NiMH avec prise Futaba. Confirmer le courant de charge admis par le pack, le détrompage, la polarité et l’état du chargeur avant de l’utiliser. Avec ce chargeur neuf, l’enveloppe prévisionnelle est **214,39 € hors livraison**, au-dessus de 200 €. L’inventaire d’un chargeur réutilisable reste à faire.
