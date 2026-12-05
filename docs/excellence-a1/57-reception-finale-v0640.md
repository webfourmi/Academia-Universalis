# Academia Universalis V0.64.0 : bilan de réception A1

Candidate non publiée. Les dix phases sont documentées dans le [dossier de reprise](../v0.64.0-reprise.md). La dernière passe recense **342 leçons distinctes**, dont **300 du tronc commun** et **42 propres au parcours ingénieur**. Les **12 missions AU-01** sont recensées à part. Les 342 enquêtes comportent un dossier visible avant réponse, et leurs corrigés ne sont pas injectés dans la vue d’une première tentative. Ce contrôle de présence s’ajoute à la relecture pédagogique documentée ; il ne valide pas scientifiquement chaque phrase d’un cours.

## Bilan par matière

| Matière | Effectif | Résultat et preuve |
|---|---:|---|
| Physique | 40 | Exemples mesurés et fictifs distingués ; données, unités, calculs et limites avant interprétation. [Bilan des six cycles et compléments](25-physique-a1-bilan.md). |
| Mathématiques | 36 | Preuves, exemples chiffrés, probabilités et modèles ; 30 sujets de séminaire sur les leçons avancées sans écraser d’ancienne copie. [Bilan](31-maths-cycle6-modelisation.md). |
| Histoire | 32 | Dossiers situés, provenance et portée des documents ; [examen annuel inédit](11-histoire-examen.md) et [bilan des cycles](37-histoire-cycle6-circulations-synthese.md). |
| Antiquité | 4 | Étude de documents et distinction témoignage, hypothèse et généralisation. [Lot Antiquité](36-histoire-antiquite-andes-oceanie.md). |
| Philosophie | 37 | Retrouver prémisses et conclusion, tester une objection, rendre les références exploitables. [Bilan des six cycles](43-philosophie-cycle6-et-bilan.md). |
| Littérature | 39 | Exemples et passages attribués, citations courtes ou paraphrases signalées, interprétation expliquée. [Bilan des six cycles](49-litterature-cycle6-memoire-et-bilan.md). |
| Psychologie | 20 | Cas guidés sur perception, mémoire, méthodes et réplication ; calculs et barèmes de cinq sujets vérifiés. [Bilan](50-psychologie-a1-quatre-cycles.md). |
| Économie | 20 | Indicateurs et hypothèses explicités ; cinq sujets vérifiés, dépendance à la base ou au dénominateur démontrée. [Bilan](51-economie-a1-choisir-un-indicateur.md). |
| Logique | 19 | Preuves et contre-modèles, portée des quantificateurs, filtre de Russell ; quatre évaluations vérifiées. [Bilan](52-logique-a1-preuves-et-contre-exemples.md). |
| Chinois | 17 | Dialogues, pinyin, tons, écrit et civilisation ; accès direct aux ateliers ; cinq sujets vérifiés. Audio de synthèse distinct d’une évaluation de prononciation. [Bilan](53-chinois-a1-dialogues-ecoute-et-civilisation.md). |
| Méthodologie | 12 | Provenance, données manquantes, calcul rejouable et critères de décision ; cinq sujets vérifiés. [Bilan](54-methodologie-a1-preuves-et-calculs-rejouables.md). |
| Informatique | 24 | Cas limites, tests Python et SQL exécutés, exemples C compilés ; deux évaluations. Contrôle de structure réparé sans abaisser les exigences. [Bilan](55-informatique-a1-cas-limites-et-tests.md). |
| Mathématiques appliquées | 10 | Coordonnées, unités, calibrage, coût et limites des modèles. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Conception numérique | 4 | Cotes fonctionnelles et bornes de jeux, sans assimiler CAO et pièce réelle. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Matériaux | 4 | Géométrie, orientation, effort et durée distingués ; calculs sur données pédagogiques. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Électronique | 5 | Circuits, transitoires et influence de la mesure dans des modèles idéaux basse tension. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Génie mécanique | 4 | Appuis, transmission et bilans, domaine de validité explicité. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Anglais technique | 3 | Lire une fiche, décrire une mesure et rédiger un rapport, avec traduction et réserves. [Bilan ingénieur](56-ingenieur-a1-sept-matieres.md). |
| Robotique civile | 12 | Chariot intérieur en simulation et modèles sur papier, repères, incertitude et traces séparées. [Bilan ingénieur et limites AU-01](56-ingenieur-a1-sept-matieres.md). |

Le [lot d’évaluations transversales](18-evaluations-audit.md) documente douze dossiers inédits de transfert. Les nouveaux sujets matériellement différents possèdent des clés distinctes. Les enquêtes historiques et les indices annotés sont préservés ; des vérifications ciblées contrôlent les brouillons, les corrections refermées, les notes, les signets, la progression et les copies. Le fichier d’inventaire initial n’est pas régénéré pour masquer un changement d’identifiant.

## Tests et limites

- Recensement : `node scripts/inventaire-excellence-a1.cjs --verify-identifiants` ; réception : `node tests/excellence-reception-a1.cjs`. Présence des dossiers avant réponse pour 342/342 et maintien des 12 missions. La batterie statique locale couvre les exercices, les cas limites, les sauvegardes, les barèmes et le contrôle de structure. Les simulations AU-01 ne sont pas des validations physiques.
- Rendu et usage sur Chromium, notamment Pixel 7 émulé : leçons, parcours, feuilles exportées, brouillons et copies, corrections, « écouter » distinct de « lire », hors connexion. Le scénario de migration de V0.63.12 vers V0.64.0 a été rejoué localement avec données de test : notes, annotations, signets, grades, tentatives et cache. La matrice historique complète relève du contrôle GitHub, sur l’historique complet.
- Sources de référence consultées par lot et indiquées dans les rapports ; références facultatives pour résoudre les exercices repris. Pas de certification scientifique indépendante ni de vérification exhaustive de chaque ancienne source, de chaque licence ou de chaque variante historique. Ne pas assimiler présence structurelle et conformité complète à la charte.
- Aucun test de téléphone physique, d’accessibilité exhaustive, d’oral par un locuteur compétent ni d’efficacité sur des copies réelles. Aucun montage ou essai physique AU-01, achat ou service payant.

## Préparation de la fusion

[PR #91, branche V0.64.0 vers main](https://github.com/webfourmi/Academia-Universalis/pull/91), laissée en brouillon. Vérifier les deux contrôles GitHub sur le **dernier SHA** et l’absence de conflit si la base évolue. Ne pas fusionner, créer une publication ou annoncer une mise à jour en ligne sans autorisation finale explicite. Après autorisation, vérifier le déploiement avant de donner les étapes d’installation.
