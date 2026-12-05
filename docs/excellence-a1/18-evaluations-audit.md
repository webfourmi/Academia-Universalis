# Réception complémentaire · Les douze dossiers de transfert A1

Périmètre : les douze exercices autonomes du lot 9, pas l’ensemble des examens de l’application. Les documents et données de ces sujets sont fictifs. L’énoncé reste distinct du corrigé et du détail des points. Les trois catégories publiques gardent chacune leur total et les sous-critères précisent comment donner des points à un raisonnement partiellement réussi. Le corrigé reste fermé et ne devient disponible qu’après un premier dépôt non vide. La première copie se relit séparément du brouillon ; elle n’est ni renotée ni réécrite.

## Relecture sous les trois angles

| Matière | Professeur : résultat ou notion vérifiée | Débutant : ce qu’on doit pouvoir déduire du dossier | Examinateur : évaluation et limites |
|---|---|---|---|
| Histoire | Une date d’ouverture prévue, un inventaire et des reçus n’établissent pas la même chose. Des rebuts marqués dans un four sont plus probants qu’un vase fini. | Relier la marque des reçus au lieu est une vérification à proposer, pas une information déjà donnée. | Séparer intention, équipement et origine des objets ; créditer un autre indice discriminant expliqué. |
| Philosophie | La prémisse selon laquelle vérifier nécessite de divulguer est contestable. | Distinguer égalité de la procédure et possibilité réelle de l’utiliser à partir du cas de représailles. | Juger la reconstruction, le mécanisme de l’objection et la cohérence de la protection proposée ; pas d’adhésion doctrinale exigée. |
| Littérature | « Il crut » attribue une perception au frère ; « Évidemment » permet plusieurs lectures. | Citer deux indices et distinguer un geste rapporté de l’intention qu’on lui prête. | Une lecture de la première phrase comme voix du narrateur est recevable si argumentée ; ne pas déduire un sourire avéré. |
| Mathématiques | Les deux modèles valent −3 en 2 et +2 en 3. Seul le polynôme continu s’annule. Calculs : −0,75 en 2,5 et +0,5625 en 2,75. | Les deux fonctions et l’intervalle sont fournis ; aucune formule de résolution n’est exigée. | Accepter un autre encadrement strictement plus étroit justifié par des évaluations et la continuité ; le modèle à saut n’a aucun zéro. |
| Physique | +0,9 m/s en moyenne sur chaque seconde ; une vitesse constante à tout instant impliquerait une résultante horizontale nulle et −2,0 N pour la somme hors traction. | Masse constante, repère supposé inertiel, lecture fiable, sens et résolution du contrôle explicités. | Récompenser la distinction entre vitesse moyenne, instantanée et force ; aucun frottement spécifique ne se déduit des données. |
| Psychologie | 8 − 6 = 2 réponses ; heure et pause sont associées, avec autosélection. | Comparer pause et absence de pause à horaire fixé ; une comparaison causale des horaires demande un plan supplémentaire. | Accepter tout plan qui identifie ce qu’il isole et sa limite ; ne pas confondre précision et représentativité. |
| Économie | (108 − 96) / 96 = +12,5 % ; (108 − 112) / 112 ≈ −3,57 %. | Panier et base communs, périodes indiquées ; un écart en points d’indice n’est pas un écart en %. | Donner des points séparément au choix des périodes, aux calculs relatifs et à la limite du diagnostic. |
| Logique | Le « ou » inclusif sous le quantificateur et le « ou » des deux universelles ne sont pas équivalents. | Le domaine a deux salles et les deux prédicats sont explicitement renseignés. | La première proposition est vraie et la seconde fausse dans ce modèle ; aucune démonstration de la réciproque n’est exigée. |
| Chinois | Samedi 15 h refusé, samedi 10 h confirmé ; par exemple 星期六上午十一点可以吗？ pour la contre-proposition. | Le lexique aide à repérer refus et accord ; aucune compétence orale n’est requise pour ce dossier écrit. | Accepter le pinyin et toute formulation claire qui maintient samedi matin et propose 11 h. |
| Méthodologie | 9 / 18 = 0,5 ; on vérifie le rapport des médianes publiées, pas le calcul des médianes elles-mêmes. | Les jours, effectifs et périmètre d’un seul guichet sont donnés ; absence explicite des observations individuelles, de l’heure et de l’affluence. | Accorder séparément des points à l’arithmétique, au périmètre, à une reformulation descriptive et à la recherche des traces manquantes. |
| Informatique | Pour x, x, y, chaîne vide, le résultat de référence est 2 ; les deux propositions donnent 3 pour des raisons différentes. | Une chaîne vide a zéro caractère ; les chaînes sont comparées telles quelles. | Accepter tout jeu qui démasque les deux, même si leurs résultats diffèrent entre eux ; justifier aussi le résultat du cas limite. |
| Mécatronique | 130 ms jusqu’à la demande logicielle, 220 ms jusqu’à la capture ; elle ne permet pas de trancher le critère strict de 200 ms. | Horloge commune ; preuve d’un état visible à l’instant de la capture, pas du premier instant visible. Toute borne basse suppose un état initial éteint et aucun allumage avant la demande. | Distinguer une trace horodatée avec précision annoncée d’un état échantillonné ; à 200 ms exactement, l’exigence n’est pas satisfaite. Aucune conclusion matérielle. |

## Références ponctuellement consultées

- [OpenStax, Calculus vol. 1, §2.4](https://openstax.org/books/calculus-volume-1/pages/2-4-continuity) : continuité sur l’intervalle et théorème des valeurs intermédiaires.
- [OpenStax, University Physics vol. 1, §5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) : résultante des forces extérieures et accélération.
- [NIST, plans en blocs randomisés](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) : comparaison d’un traitement au sein d’horaires fixés pour neutraliser un facteur de confusion.
- Ces références étayent les principes, non les données fictives. Pas d’étalonnage des notes sur des copies réelles, de certification scientifique externe ou de test sur téléphone physique.

## Contrôles et reprise

- `node tests/excellence-transfer.cjs` : 12 clés identiques, 36 catégories détaillées alignées sur les barèmes publics, calculs et scénarios quantitatifs principaux reproduits.
- `node scripts/inventaire-excellence-a1.cjs --verify-identifiants` : 342 clés de leçons et 12 liens de missions inchangés ; `node tests/refonte-smoke.cjs` réussi.
- `tests/excellence-transfer-browser.cjs` : Chromium, Pixel 7 émulé ; dix nouvelles tentatives saisies hors connexion, dépôt vide refusé, détail masqué avant soumission puis accessible, première copie et révision relues après rechargement, copie et note annuelles existantes préservées. Pas de changement de clé de stockage. Ces deux tests de transfert sont intégrés aux contrôles GitHub.
- Les suites navigateur des examens en histoire, psychologie et chinois/méthodologie sont passées localement. Les résultats GitHub du nouveau commit restent à vérifier.
- Migration navigateur V0.63.12 → V0.64.0 : cache et reprise hors connexion, note de cours, copie, notes du séminaire, progression et signet conservés.
- Reprendre ensuite la vérification des notions et des ressources encore non documentées dans les rapports individuels, avec priorité aux liens d’où dépend l’explication d’un cours. Préparer la réception sans fusionner.
