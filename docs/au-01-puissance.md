# AU-01 — Alimentation et coupure, révision C

**Statut** — Conception basse tension relue et contrôlée sous KiCad. La mise sous tension du robot et la réception F05 restent à faire. Le montage de puissance est distinct du banc USB de diagnostic. Aucun achat.

## Choix d’architecture

[Schéma KiCad 10](au-01-puissance.kicad_sch) · [Interfaces de diagnostic et brochage](au-01-electrique.md) · [Nomenclature et prix](au-01-composants.md#budget-de-conception--plafond-de-200-).

Le pack NiMH Tenergy 11002 (4,8 V nominal, 2 Ah) alimente F1, placé au plus près de la connexion positive du pack, puis l’interrupteur S1. Les branches moteur et logique partent toutes deux du rail coupé. Le négatif est commun. Le pack se débranche pour la charge et pour les interventions. La limite de 2 A continus est donnée par le distributeur. Elle doit être confirmée pour le pack, le connecteur et le faisceau réellement retenus.

| Repère | Référence ou spécification | Fonction |
|---|---|---|
| J1 | Pack Tenergy 11002, fiche Hitec avec contrepartie polarisée | Batterie amovible. Repérer le + et le − sur la pièce et le cordon avant montage. |
| F1 | Littelfuse ATOF 0287002.PXCN, 2 A, 32 V CC, et porte-fusible ATO Littelfuse FHAC0001ZXJG | Protection du faisceau. Position au plus près du pack. Porte-fusible fermé et fil amont protégé mécaniquement. |
| S1 | JH-A11102AB, ON/OFF mécanique, caractéristiques publiées 20 A à 12 V CC | Coupure des deux branches, accessible de l’extérieur. Isoler les deux cosses et vérifier l’ouverture sous charge lors de la recette. |
| C1, R1 | 100 µF, 25 V, électrolytique ±20 % et 2,2 kΩ ±5 %, 0,25 W | Réservoir local et décharge du rail. C1 est implanté au plus près de l’entrée de puissance du pilote. Mesurer les surtensions pour dimensionner le réservoir définitif. |
| J4 | Pololu 2130, DRV8833, ponts séparés vers M1 et M2 | Branche moteur directe. Le fabricant donne 2,7–10,8 V en entrée et environ 1,2 A continu par canal selon la température. Le module possède sa protection de polarité. |
| M1, M2 | Pololu 5146, deux câbles 4763 à six fils | Pour chaque moteur, raccorder les deux bornes de puissance au pont correspondant. Les quatre fils de l’encodeur relèvent du faisceau logique. Identifier les fils par leur broche et la documentation plutôt que par couleur seule. |
| D1, J2 | Vishay SB340 et Pololu 2123 S7V8F5, sortie 5 V | Diode de protection de la branche logique sur l’entrée du convertisseur. Le convertisseur reçoit la tension du rail S1 diminuée de la chute de D1. |
| J3 | Source 5 V vers le port USB unique de la carte Uno compatible | Connecteur USB-A femelle câblé pour l’alimentation uniquement et cordon USB-A vers USB-B du robot. Les lignes de données ne sont pas raccordées dans cette source. La sortie du convertisseur va à VBUS, jamais à VIN ni directement à la broche 5 V. |

Le câble USB-B du robot et le câble USB-B du PC occupent la même prise sur le microcontrôleur. Le mode **service** exige aussi le pack retiré et le faisceau du pilote débranché, y compris les signaux. Le mode **autonome** utilise uniquement le câble USB issu du convertisseur. Identifier et immobiliser les faisceaux. Vérifier la tension aux bornes des modules avant de les accoupler. Les numéros J1–J4 sont des repères du schéma, pas le brochage mécanique des cartes.

Le cuivre de distribution après F1 est prévu à 0,50 mm² avec tenue mécanique des fils. Les pigtails, cosses, connecteurs et longueurs en amont et en aval exigent leurs propres vérifications en courant, chute de tension et échauffement. Le 28 AWG des câbles moteur de série n’est pas repris pour la distribution commune. La méthode de montage devra préserver les isolants et éloigner les fils des roues.

## Estimation de courant

Hypothèse d’étude du pack sous charge **4,0 à 6,0 V**. Cette plage sert au dimensionnement. Elle ne constitue pas un seuil de décharge fabricant. Relever les limites applicables aux cellules et la chute dans le faisceau avant réception. Si le pack chargé dépasse 6,0 V à l’entrée moteur, reprendre le dimensionnement.

- **Moteurs.** Donnée fabricant extrapolée au blocage de 0,67 A par moteur à 6 V, soit 1,34 A pour deux moteurs. La valeur est un majorant de calcul pour une montée à plein rapport cyclique sur la plage retenue, hors transitoires, retour d’énergie et dispersion de résistance. Elle ne doit pas être recherchée par un blocage prolongé.
- **Logique.** Allocation 5 V × 0,25 A = 1,25 W, capteur et encodeurs compris. À l’entrée du convertisseur, hypothèses de 3,5 V après D1 et de rendement 0,75. La demande est 1,25 / (3,5 × 0,75) ≈ 0,48 A. Vérifier capacité de démarrage, rendement et échauffement au point bas réel. La plage constructeur du S7V8F5 est 2,7–11,8 V. La fiche précise que la disponibilité en courant varie avec la tension et les conditions thermiques.
- **Enveloppe combinée.** Addition conservatrice de 1,34 A, 0,476 A et environ 3 mA de R1, soit **1,82 A**. Les deux maxima précédents n’arrivent pas à la même tension. L’appel de C1 et du régulateur, le courant de démarrage réel et les essais à chaud sont hors de ce calcul.
- **F1.** Calibre candidat de 2 A. Le fusible protège le faisceau. À deux fois son calibre, la fiche donne 0,1 à 5 s d’ouverture pour le 2 A. Il ne limite pas instantanément le courant à 2 A et ne protège pas un moteur bloqué. La coordination exige le courant de défaut disponible, le pouvoir de coupure, la tenue du faisceau et la courbe temps-courant. Il faut relever les données de source ou utiliser une méthode de banc limitée en courant, sans court-circuit de la batterie.
- **Coupure.** Pour R1 seule avec C1 tolérancé à +20 %, la décharge idéale à partir de 6 V jusqu’à 0,5 V vaut au pire 2 310 Ω × 120 µF × ln(6 / 0,5) ≈ **0,69 s**. Les capacités et chemins internes, la tension de roue en mouvement et une réalimentation USB sont exclus de ce calcul. Le passage sous 0,5 V en 1 s est un critère d’essai du rail au repos, pas un temps d’immobilisation. Les premières mesures se font sans freinage actif.

## Contrôles de réception à exécuter

| Contrôle | Méthode et trace attendue | État |
|---|---|---|
| Topologie | Export de netlist KiCad. F1 puis S1 en série, deux branches protégées par S1, chute D1 sur la logique, deux ponts séparés, absence de pontage de la coupure. | Vérifié en conception. |
| Connectique et polarités | Contrôle de continuité du faisceau seul, puis mesure sans électronique avec une alimentation de banc limitée. Relever polarités, dégagement du commutateur, état des isolants, résistance et chute de tension des cordons. | À faire. |
| Source et 5 V | Charge étalon de 250 mA ou charge électronique. Relever la tension sur l’entrée USB 4,75 à 5,25 V et la chute au voisinage de 4,0 V côté source. Consigner température, tension au repos et sous charge, et courant de pointe. Arrêter en cas de réinitialisation ou d’échauffement anormal. | À faire. |
| Fusible et appel de courant | Comparer le courant mesuré et sa durée à la courbe de fusion. Vérifier la marge de température et l’absence de déclenchement intempestif. Documenter le courant de défaut disponible et la tenue du faisceau. | À faire. |
| Ouverture et réalimentation | Mesurer VM à l’oscilloscope après ouverture de S1, d’abord sans moteur ni PC. Vérifier <0,5 V en 1 s au repos et absence de chemin de réalimentation depuis l’USB en configuration service. Faire les essais avec moteurs uniquement dans les conditions du protocole progressif. | À faire. |
| Transitoires et démarrage | Sur banc de source limitée, roues levées, capturer courant, VM et chute logique. Fixer un seuil de revue avant d’atteindre la limite de service du pilote (10,8 V), vérifier les états au reset et contrôler les remontées de tension à la coupure. | À faire. |

Les protections natives du pont, le fusible et le logiciel remplissent des fonctions distinctes. Les résultats KiCad établissent la cohérence du dessin au niveau des interfaces. F05 reste ouverte jusqu’à la vérification physique de coupure et d’absence de réalimentation. Le firmware disponible demeure le diagnostic à sorties inactives.

## Références ouvertes le 2 décembre 2026

- [Pololu 5146](https://www.pololu.com/product/5146/) et [câbles d’encodeur](https://www.pololu.com/category/277/6-pin-jst-sh-style-cables-for-micro-metal-gearmotor-encoders) pour les caractéristiques moteur, le connecteur et l’affectation des fils.
- [Pololu 2130](https://www.pololu.com/product/2130/) et [Texas Instruments DRV8833, §9.1](https://www.ti.com/lit/ds/symlink/drv8833.pdf) pour les limites du pont et le choix du condensateur local.
- [Pololu 2123](https://www.pololu.com/product/2123/) et [Vishay SB340](https://www.vishay.com/docs/88719/sb320.pdf) pour le convertisseur et la chute de la diode.
- [Littelfuse 287 ATOF](https://www.littelfuse.com/assetdocs/littelfuse_datasheet_287_atof_r2.7.pdf?assetguid=43dcdce8-8ca2-426f-8998-7e566f048d40) et [porte-fusible ATO](https://fr.farnell.com/littelfuse/fhac0001zxjg/porte-fusible-20a-32v-filaire/dp/9943382) pour l’interface et la courbe.
- [Tenergy 11002](https://www.tenergy.com/11002), [caractéristiques publiées par RobotShop](https://eu.robotshop.com/fr/products/bloc-piles-48v-nimh-2000mah) et [données de la coupure](https://www.eurolec.fr/interrupteur/interrupteur-a-bascule/interrupteur-marine-voiture-etanche.html).
