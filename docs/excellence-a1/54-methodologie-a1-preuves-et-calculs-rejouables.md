# Méthodologie A1 : une conclusion que l’on peut vérifier

Douze enquêtes renforcées sur quatre blocs. Les données utiles sont affichées avant la tentative, un exemple guidé est ajouté dans une section existante, et les rappels différés et exercices de transfert existants restent accessibles. Les identifiants, les huit champs historiques, les indices des sections annotées et les clés d’examen sont conservés. Les chiffres et scénarios nouveaux sont fictifs.

| Séquence | Point professeur | Appui pour débuter | Contrôle examinateur |
|---|---|---|---|
| Vérification | Indépendance des sources et portée de l’affirmation | Dessiner la chaîne « registre → communiqué → reprises » | 120 à 240 entrées double le comptage, pas le nombre de visiteurs différents. |
| Lecture | Dénominateur, qualité et incertitude | Écrire le numérateur et le groupe comparé | 20/25 et 12/15 valent chacun 80 % ; cela ne démontre pas une équivalence. |
| Synthèse | Comparabilité des mesures | Décrire séparément durée d’installation et erreurs | Ne pas construire un verdict unique avec deux critères et des conditions différentes. |
| Citation et licence | Accès, attribution et réutilisation distincts | Vérifier les droits de chaque pièce | La licence d’un schéma ne s’étend pas à la photo voisine. |
| Notes et preuves | Relier la proposition à la trace adaptée | Un registre compte, un entretien documente une raison | Trois copies du registre ne multiplient pas les mesures. |
| Révision avec IA | Vérifier la concordance et protéger les documents | Comparer la phrase au tableau effectivement lu | Un effectif ne justifie pas une durée ; retirer l’attribution erronée. |
| Données reproductibles | Distinguer zéro mesuré et valeur manquante | Conserver quatre tentatives mais trois temps mesurés | (0 + 4 + 8)/3 = 4 min ; imputer zéro ferait 3 min. |
| Planification | Ordonner les dépendances et définir le résultat contrôlable | Tester les règles de doublons avant de recevoir le second fichier | La synthèse n’est complète que si une autre personne retrouve le résultat. |
| Comparaison de méthodes | Un critère de décision répond à un usage | Comparer biais, erreur typique et pire écart | Médianes 0 et 2 mm ; maxima 7 et 2 mm. Sous une limite individuelle de 3 mm sur ce lot, seule B passe. |
| Relecture | Analyse principale et sensibilité distinctes | Associer remarque, modification et preuve | Ne pas retirer la plus haute mesure sans critère fixé ; documenter les deux calculs si utile. |
| Protocole | Exigence, marge conventionnelle et décision | Appliquer une règle à un scénario virtuel borné | 2,9 + 0,2 = 3,1 s ne démontre pas une borne à 3,0 s ; ce n’est pas une durée vraie mesurée. |
| Validation expérimentale | Distinguer lecture répétée et réalisation indépendante | Compter 9 lectures valides sur 10 essais | Une absence ne compte pas comme succès, et dix lignes ne garantissent pas dix cas indépendants. |

## Évaluations

Cinq sujets vérifiés : cycle I, S1, S2, annuel historique et annuel V0.64.0. Contrôles indépendants : taux de 60 % et 40 % (20 points, +50 % relatif) ; écart signé et erreur absolue moyenne du S2 ; scénarios sur la borne de durée de l’annuel (moyennes 8,67 s et 9,67 s contre 9 s, mais 2/3 avant le seuil dans les deux séries). Au S2, le corrigé précise que le seuil de 1 mm porte sur la moyenne des erreurs absolues, pas sur chaque mesure : la série A passe ce critère et contient néanmoins une mesure à 2 mm de la référence. Aucun sujet, barème ou identifiant de copie n’a changé. Un critère calculable dans un petit lot ne prouve pas une performance générale.

## Sources consultées

- [Digital Inquiry Group, recherches sur la lecture latérale](https://www.inquirygroup.org/publications/research-articles) : vérifier une affirmation hors du seul site qui la présente, sans assimiler les reprises à des sources indépendantes.
- [Creative Commons, CC BY 4.0, conditions d’attribution](https://creativecommons.org/licenses/by/4.0/deed.fr) : crédit, lien vers la licence, indication des modifications. Exemple fictif : vérifier la licence de la pièce et non de la seule page.
- [National Academies, *Reproducibility and Replicability in Science*, définitions](https://www.nationalacademies.org/read/25303/chapter/3) : rejouer les mêmes données et règles ne remplace pas une nouvelle collecte et peut reproduire une erreur existante.

## Réception et reprise

Tests : `excellence-chinois-methodologie.cjs` (12 clés, empreinte historique, cinq barèmes et calculs), `excellence-methodologie-revision-browser.cjs` (12 dossiers, exemples, copie hors connexion et réponse conservée), deux suites chinoises et méthodologiques existantes, `a1-enquetes-browser.cjs`, `a1-programmes-browser.cjs`, `a1-programmes.cjs`, `refonte-smoke.cjs` et inventaire 342 leçons / 12 missions. Pixel 7 émulé, aucun test sur téléphone réel, ni auprès d’étudiants. Cas et jeux de données pédagogiques, aucune validation d’un appareil physique.

Prochaine passe : informatique A1, 24 leçons. Vérifier les données d’entrée, les cas limites et les corrections exécutables, puis les matières d’ingénierie et la réception finale.
