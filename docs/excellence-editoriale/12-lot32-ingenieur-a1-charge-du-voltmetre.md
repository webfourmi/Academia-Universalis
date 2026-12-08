# Phase 12 · Lot 32 · Charge du voltmètre au parcours ingénieur A1

Le cours d’instrumentation A1 propose de comparer deux voltmètres sur un pont de deux résistances de 100 kΩ sous 5 V. Les deux simulateurs obtenaient la bonne tension et utilisaient des libellés différents. L’affichage à trois décimales masquait le dernier chiffre de l’exemple sous 10 MΩ. La V0.95.0 partage le calcul et affiche la tension sans voltmètre, la résistance équivalente de la branche basse, la tension avec voltmètre et les écarts signés en mV et en pourcentage.

| Voltmètre | Valeur à saisir | Branche basse équivalente | Tension lue | Écart signé |
| --- | ---: | ---: | ---: | ---: |
| 10 MΩ | 10 000 kΩ | 99,0099 kΩ | 2,4876 V | −12,44 mV (−0,50 %) |
| 1 MΩ | 1 000 kΩ | 90,9091 kΩ | 2,3810 V | −119,05 mV (−4,76 %) |

La tension de référence vaut 2,5 V sans appareil branché. Le voltmètre ajoute une branche en parallèle. L’écart se calcule dans le sens « tension avec voltmètre moins tension sans voltmètre », à partir des valeurs avant arrondi. Le calcul du pourcentage utilise la tension sans voltmètre comme dénominateur. Quand cette tension vaut zéro, l’écart en mV vaut zéro et le pourcentage est indéfini.

Le cours indique les conversions à saisir et les deux chemins d’accès, le laboratoire rattaché à la leçon et le Banc d’essai. Les comptes rendus archivés portent les valeurs et unités du moment de leur enregistrement.

Le branchement en parallèle a été contrôlé dans [OpenStax, University Physics, §10.4, Electrical Measuring Instruments](https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments). Les préfixes k et M suivent le [BIPM, préfixes du SI](https://www.bipm.org/en/measurement-units/si-prefixes). Les valeurs du tableau ont été recalculées en arithmétique décimale indépendamment du simulateur. Le modèle suppose une source idéale et un voltmètre résistif en régime continu.

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. L’inventaire du parcours ingénieur couvre 42 dossiers dans sept matières.
- Le test Chromium sur Pixel 7 simulé vérifie hors connexion les deux chemins d’accès et la parité des lectures sous 10 MΩ et 1 MΩ. Il contrôle une résistance hors limites, un pont asymétrique, une source à zéro et un très petit écart négatif.
- La migration ciblée depuis la V0.94.0 vérifie la reprise de l’annotation, de la validation, de la réponse au quiz et des comptes rendus des deux simulateurs, dont les écarts sont exprimés en volts. Elle vérifie aussi le journal, le manifeste et la reprise hors connexion.
- Les 74 suites Chromium et les 73 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48076507768) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48076543571) ont réussi. La [demande n° 133](https://github.com/webfourmi/Academia-Universalis/pull/133) a été fusionnée le 8 décembre 2026 dans `f60b92f18cdb23acfe12e9c5444c4810e9afb929`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48079071870) a réussi. Les six fichiers publics contrôlés correspondent octet par octet à la version testée. Le journal public conserve toutes ses entrées de la V0.71.0 à la V0.95.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir `electronique:source-charge-reseau`. Refaire le cas des deux sources à 4 V à vide et de la résistance interne de 100 Ω. Vérifier les tensions sous 900 Ω puis 300 Ω et l’explication de la distinction entre tension à vide et sous charge dans l’exercice, le corrigé et le quiz. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
