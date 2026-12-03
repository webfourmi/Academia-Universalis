# Journal des modifications et tests · Premières villes et États

Branche de travail `v0.63.0-histoire-cycle2`. La base de réception est `41470d82`, issue de V0.62.0 (`d492c69`). Les tests exécutés et les contrôles laissés ouverts sont consignés par phase.

## Phase 1 · Réception des lots Uruk et Narmer

La base 41470d8 contient neuf commits de contenu et de suivi après V0.62.0. Onze suites .cjs locales réussies sur cette base, dont le navigateur et les huit scénarios historiques de mise à jour. Après correction des sources d’Uruk et de l’accès à la notice Narmer, syntaxe, smoke et history-cycle réussis. Les deux TD ont chacun un barème sur 20 et une seconde production. Les références effectivement retrouvées, dont le dossier archéologique d’Eanna, sont dans le registre. V0.62.1 retenue pour préserver V0.63.0 Mathématiques.

## Phase 2 · Lot 2.2b · Nil et représentations royales

Syntaxe, smoke et history-cycle réussis. Chronologie comparée et schéma du Nil dessinés d’après les notices. Vérification des recouvrements, orientation amont-aval et distinction contexte de sanctuaire, contexte funéraire et interprétation du motif de Qustul. Test d’affichage prévu dans la recette du cycle II.

## Phase 3 · Lot 2.3 · Nubie et Kerma

Syntaxe, smoke et history-cycle réussis. Vérification du nouvel identifiant nubie-kerma et du barème sur 20. La navigation thématique organise le cycle par identifiants. Le rapport original de Qustul et le dossier soudanais distinguent assemblages locaux, dépôts et chaînes d’inférence. Test navigateur mis à jour pour les 17 leçons d’histoire.

## Phase 4 · Lot 2.4 · Les villes de l’Indus

Syntaxe, smoke et history-cycle réussis. Les sections et les questions historiques gardent leurs positions et clés. Le TD vérifie une proportion 1:2:4, la relation de recoupement et deux modèles de coordination. La fiche de l’objet 49.40.3 distingue attribution régionale et provenance de fouille.

## Phase 5 · Lot 2.5 · Centres Shang et archives oraculaires

Syntaxe, smoke et history-cycle réussis. Positions historiques et ancienne question conservées. Deux notices épigraphiques identifiées séparément et confrontées à un extrait de recherche de la CASS sur les moules. Institutions, production et répertoires documentaires remis à leurs échelles.

## Phase 6 · Lot 2.6 · Andes et Mésoamérique

Syntaxe, smoke et history-cycle réussis. Vérification des six TD sur 20 et de leurs 210 minutes. Les apports de la revue péruvienne et de l’INAH sont distingués des interprétations sur la gouvernance. Suppression de la dépendance pratique aux ressources facultatives inaccessibles.

## Phase 7 · Parcours transversal · supports, révisions et tutorat

Smoke, refonte-smoke et history-cycle réussis. Vérification des exercices, six compétences et dix-huit nouveaux items adaptatifs avec préfixe distinct. Les moteurs de TD, séminaire, carnet et planning sont réutilisés. Nouveau cache academia-v0621 et libellé public V0.62.1 sur la branche. Les figures, le budget de 18 h et l’entraînement figurent au dossier.

## Phase 8 · Épreuve sur deux quartiers urbains

Syntaxe, smoke et history-cycle réussis. Vérification du total 8+6+4+2 et des opérations 36/18 = 20/10 = 2. Les deux dossiers de cycle ont des clés et ancres distinctes. Le moteur commun enregistre productions et notes. Le carnet et le portfolio ouvrent les évaluations.

## Phase 9 · Recette et conservation des sauvegardes

Les onze suites `tests/*.cjs` passent en local sur Node et Chromium 158. Les six contrôles AU-01 passent également.

| Exécution | Résultat et périmètre |
|---|---|
| 7 suites Node | smoke, adaptive, refonte-smoke, history-cycle, engineering, engineering-code et engineering-project-state. Contrôle des identifiants, citations internes, barèmes, corrigés, cours et nouvelles questions. Comparaison directe de l’état V0.62.0 et de la branche pour les IDs, titres de section et énoncés historiques. Les six fiches du cycle I sont identiques. |
| 4 suites navigateur Chromium | browser, curriculum-browser, history-cycle-browser, pwa-upgrade. Deux tailles simulées de 390 et 1 366 px pour le parcours histoire, six TD uniques à l’Atelier, deux copies et les notes initiale et révisée dont 0/20, entraînement accessible via le carnet, examen distinct, planning à partir de 35 minutes, révisions et restauration JSON. Reprise hors connexion et autres cursus vérifiés. |
| 9 points de départ PWA | V0.54.0, les trois variantes V0.60.0, V0.60.1, V0.60.2, V0.60.3, V0.60.4 et V0.62.0. Contrôle du manifeste, du cache, de l’intégrité du JSON et des dossiers AU-01 hors connexion. Le témoin V0.62.0 vérifie deux travaux du cycle I, des notes dont zéro, une annotation, des révisions anciennes et adaptatives et les acquis des leçons historiques. |
| 6 contrôles AU-01 | Deux binaires C++ compilés et exécutés, deux contrôles KiCad, deux contrôles FreeCAD. État antérieur du projet confirmé dans les migrations navigateur. |
| Vérification visuelle | Captures Chromium de la carte du Nil et de la grille des Amériques en vue simulée de 390 px, titres, légendes, repères et encadrement du texte SVG contrôlés. |
| Essais physiques | Aucun appareil physique, assistance vocale ou matériel AU-01 utilisé. |

La première recette du cycle II a repéré une note d’entraînement enregistrée mais sans raccourci vers sa leçon. Le rattachement au carnet a été corrigé pour la clé dédiée. La suite navigateur a réussi après correction, puis l’ensemble des suites a été relancé avec succès après ajout des repères géographiques.

## Phase 10 · Dossier de réception et reprise du cycle III

Renvois internes et cohérence des tableaux vérifiés. Six identifiants de cycle, 17 séquences associées sur 36, 18 h sur le cycle et 100 h annuelles. La suite history-cycle passe après rédaction. Aucun changement de code pendant cette phase.
