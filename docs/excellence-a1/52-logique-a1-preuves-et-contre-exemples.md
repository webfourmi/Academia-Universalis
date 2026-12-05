# Logique A1 : énoncer les hypothèses, prouver ou réfuter

Les 19 enquêtes d’ouverture affichent désormais leurs données avant la réponse. Les huit champs historiques de chaque enquête, les clés de tentative et les indices des sections annotées sont maintenus. Les exemples nouveaux sont fictifs et commentés dans une section existante, distinctement de la correction de l’enquête.

| Leçon | Regard professeur : notion | Regard débutant : repère | Regard examinateur : résultat ou limite |
|---|---|---|---|
| Prémisses | Rendre explicite le lien d’un fait à une décision | Distinguer une salle insuffisante d’un manque de prises | Le manque est compatible avec une autre solution ; l’ouverture ne suit pas du seul constat. |
| Validité | Vraies prémisses et conclusion fausse | Construire une carte datée d’une autre origine | Un seul contre-modèle réfute la réciproque, pas la règle de départ. |
| Induction | Population couverte et non-réponse | 40 réponses favorables sur 50, tous abonnés | Les 80 % décrivent des répondants ; protéger la comparaison de la sélection. |
| Connecteurs | Ou inclusif ou exclusif | Énumérer les quatre cas d’inscription et d’accompagnement | Le cumul distingue les deux règles. |
| Tables et équivalences | Table exhaustive ou valuation de réfutation | Partir de P fausse, Q vraie | L’implication est vraie et la conjonction fausse sur cette ligne. |
| Déduction naturelle | Fermer une hypothèse sans en conserver les conséquences isolées | Sous A, obtenir B puis C | A→C est justifié, pas C seul ; vérifier par la valuation tout faux. |
| Quantificateurs | Ordre et dépendance des témoins | Trois listes contenant chacune deux noms | Aucun nom commun malgré la couverture de chaque jour. |
| Contre-modèles et prédicats | Vérité vacante et existence | Deux personnes, aucune réservation | Universelle vraie, existentielle fausse. |
| Russell | Compréhension globale et séparation | Filtrer A={2,4,6} et distinguer un ensemble de ses éléments | Rₐ⊆A n’implique pas Rₐ∈A ; la seconde hypothèse mène à contradiction. |
| Portée et substitution | Renommage avant substitution | Remplacer x par y libre dans ∃y R(x,y) | ∃z R(y,z) et ∃y R(y,y) divergent avec le seul lien R(a,b). |
| Identité | Existence et unicité | Un nom à la caisse et une autre tâche partagée | « Au plus une » est compatible avec zéro ; « exactement une » ne l’est pas. |
| Preuves quantifiées | Élimination d’une existence avec nom frais | Détacher R(c) avant d’introduire ∃x R(x) | La conclusion ne dépend pas du nom provisoire. |
| Normalisation | Distribution et équivalence | Pour K∨(L∧M), séparer K vraie et K fausse | La distribution produit deux clauses conjointes, pas disjointes. |
| Satisfaisabilité | Résolution et clause vide | Partir de U∨V, ¬U, ¬V | Sans ¬V, U fausse et V vraie est un témoin, pas un échec de recherche. |
| Induction et données | Comparer des hypothèses alternatives | Cinq dossiers, un seul créneau | Relever d’autres jours et contrôler la version du formulaire. |
| Raisonnement par cas | Couvrir les branches même si elles peuvent coexister | Dossier par portail ou poste | Prouver la même conclusion dans les deux branches ou fournir le contre-modèle. |
| Invariants | Initialisation, maintien, limites | Stock initial de six et deux types de transitions | L’égalité entre compteurs peut tenir avec un retour réel oublié. |
| Algèbre de Boole | Distinguer veto et contrôle | Tester tous vrais puis contrôle faux sans blocage | Deux valuations distinctes montrent deux erreurs. |
| Algorithmes et états | État, événement, sûreté et vivacité | Ajouter, annuler puis valider | Pas de transmission ; une condition de sûreté n’est pas une promesse de progrès. |

## Quatre évaluations vérifiées

- Cycle I : le contre-modèle conserve l’inventaire sans authentification ; table de l’implication et modus tollens ; 72/80 = 90 % sur les seuls répondants.
- Cycle II : traduction de « seulement si », portée dans la preuve, deux témoins opposés au témoin unique, et preuve de séparation.
- Annuel historique : clé, texte et corrigé archivés. Le corrigé distingue déjà un invariant de la justesse du classement.
- Annuel V0.64.0 : l’énoncé du compteur E explicite désormais les compteurs initialement nuls et les trois transitions données par le corrigé existant. Ce sont les mêmes opérations, la même réponse et le même barème, sans déplacement de copies. Les quatre contraintes de C sont incompatibles ; sans la contrainte du lien L→S, une seule des huit valuations est admissible.

## Références consultées

- [Open Logic Project, *forall x: Calgary*](https://forallx.openlogicproject.org/) : conséquences, tables de vérité, syntaxe et déduction naturelle. Les cas du cours sont originaux.
- [Bertrand Russell, *Introduction to Mathematical Philosophy* (1919), chapitre XIII, autour de la page 136](https://courses.umass.edu/klement/imp/imp.html#page136), édition Kevin C. Klement (UMass) : source du récit de la contradiction. La méthode moderne de séparation n’est pas présentée comme la solution historique de Russell.
- [MIT OpenCourseWare, *Mathematics for Computer Science*, §5.4](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=144) : vérifier l’état initial et le maintien à chaque transition ; aucun schéma reproduit.

## Réception et reprise

Tests : `excellence-economie-logique.cjs` (ancien contenu et clés, quatre barèmes /20, valuations et invariants), `logic-cycle2.cjs`, `a1-programmes.cjs`, `refonte-smoke.cjs`, et inventaire 342 leçons / 12 missions ; Chromium Pixel 7 émulé : `excellence-logique-revision-browser.cjs`, `excellence-economics-logic-browser.cjs`, `a1-enquetes-browser.cjs`, `a1-programmes-browser.cjs`. Dossiers visibles, exemples et copie hors connexion, réponse conservée, correction refermée au rechargement. Pas de test sur téléphone réel, de mesure des acquis ni de certification indépendante. Ne vaut pas une réécriture exhaustive des cartes de révision.

Prochaine passe : Chinois A1, 17 séquences. Revoir la distinction entre consigne, oral, transcription et traduction, l’autonomie des dialogues et la portée des tests sans promettre une validation par des locuteurs natifs.
