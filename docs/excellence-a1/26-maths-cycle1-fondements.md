# Mathématiques A1 · Cycle I : Fondements

Relecture du 5 décembre 2026, six leçons. Les données utiles sont affichées avant la tentative, dans le campus et dans le document de lecture hors connexion. Les questions, corrections, transferts et rappels déjà associés aux copies n’ont pas été réécrits. Les passages ont été approfondis sans changer de titre ni de numéro de section. Les exemples sont autonomes ; les références servent à approfondir.

| Leçon | Regard professeur : résultat vérifié | Regard débutant : explication ajoutée | Regard examinateur : confusion à éviter |
|---|---|---|---|
| `fondements-1` · Mathématiques et preuve | Pour 3 × 5, périmètre 16 et aire 15 : huit essais favorables n’établissent pas l’universelle. Dans le plan euclidien, le point de coordonnées (d/2 ; √3 × d/2) est bien à la distance d des deux centres (0 ; 0) et (d ; 0), si d > 0. | Les formules utiles sont explicites, et la construction d’Euclide montre comment vérifier l’intersection plutôt que la supposer d’après le dessin. | Identifier domaine, hypothèse et conclusion ; ne pas présenter le calcul de coordonnées comme une reconstruction des axiomes originaux. |
| `fondements-2` · Nombres et opérations | 3/4 L = 75 cL ; 1 ÷ 0 n’est pas défini, tandis que 1 ÷ 2 est défini mais n’est pas entier. La preuve de √2 par la fraction simplifiée reste en place. | Séparer changement d’unité, existence du quotient et appartenance à l’ensemble. | Un même résultat peut être représenté par une autre valeur numérique selon l’unité ; aucune notation ne rend la division par zéro définie. |
| `fondements-3` · Ensembles et applications | Les flèches 1, 1, 2 sur une arrivée à trois éléments laissent un casier sans antécédent ; réduire l’arrivée rend l’application surjective, pas injective. | Une sortie peut être atteinte, sans permettre de retrouver une entrée unique. | Distinguer « une image par entrée », « au moins un antécédent par sortie » et « au plus un ». |
| `fondements-4` · Quantificateurs | Avec A→α et B→β exclusivement, tout élève a accès à un mentor et aucun mentor n’est commun. | Le choix du mentor peut dépendre de l’élève. Pour nier l’accès de chacun à un mentor, il faudrait trouver au moins un élève sans mentor. | Ne pas confondre le changement d’ordre des quantificateurs avec la négation de la proposition. |
| `fondements-5` · Démonstrations | Pour un entier n, n(n−1) ≥ 0 car n ≥ 1 ou n ≤ 0. Le réel 1/2 donne (1/2)² < 1/2. | Un contre-exemple doit appartenir au domaine annoncé. La parité et les hypothèses sont écrites dans l’énoncé. | Un contre-exemple sur ℝ ne réfute pas un résultat établi sur ℤ. |
| `fondements-6` · Récurrence | Sₙ₊₁ = Sₙ + (n + 1), puis n(n + 1)/2 + 2(n + 1)/2 = (n + 1)(n + 2)/2. Le pavage à deux cases gagne exactement trois cases par rang à partir de zéro. | Montrer le terme ajouté et la factorisation ; la formule au rang n + 1 est la conclusion, pas une hypothèse. | Pas de propagation à rebours. La preuve couvre les rangs après l’initialisation, pas les précédents. |

## Sources ciblées, consultées le 5 décembre 2026

- Euclide, [Éléments I.1, édition commentée de David E. Joyce, Clark University](https://mathcs.clarku.edu/~djoyce/elements/bookI/propI1.html), proposition et commentaire sur l’intersection des deux cercles. La vérification en coordonnées est écrite pour le cours, dans le plan euclidien.
- Exo7, [Les nombres réels, §§1.1–1.2](https://exo7.emath.fr/cours/ch_reels.pdf) et A. R. Meyer / R. Rubinfeld, [MIT 6.042J, exercice p. 1](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/da284f811125570135690a010a7f528e_cp2m.pdf#page=1) : écriture rationnelle, dénominateur non nul et réduction d’une fraction.
- Exo7, [Ensembles et applications, §3](https://exo7.emath.fr/cours/ch_ensembles.pdf) et [Logique et raisonnements, §§1.3 et 2](https://exo7.emath.fr/cours/ch_logique.pdf) : quantificateurs, antécédents, portée d’un contre-exemple et principe de récurrence. Les conditions de départ et de transmission sont écrites ici avec leurs bornes incluses. Pas de reproduction de passage ou de figure.

## Contrôles et reprise

`tests/excellence-maths.cjs` : six données facultatives ajoutées, vérification numérique et logique et comparatif des huit champs historiques de chaque enquête ; les trente sujets historiques des cycles II–VI restent également inchangés. Inventaire de 342 clés et 12 liens de mission conservés. Le test Chromium vérifie les six énoncés avant réponse, les explications, la copie hors connexion, d’anciens brouillons, les notes et les révisions ; tests mathématiques intégrés au workflow Academia.

Les suites Chromium ciblée Mathématiques, Programmes A1 et Enquêtes A1 sont passées sur mobile simulé et hors connexion. Les contrôles de la candidate sur GitHub restent à confirmer.

Prochain lot : cycle II de mathématiques, fonctions et modèles ; examiner les domaines, la composition, les conditions d’application et l’interprétation du résultat. Pas de fusion avant autorisation finale. Les autres leçons et références ne sont pas auditées par ce lot.
