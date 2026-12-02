# Résultats de réception V0.62.0

## Phase 1 · Réception scientifique

Syntaxe JavaScript, smoke, adaptive, conservation des identifiants, titres de sections et énoncés, et bornes des citations vérifiés. Les sources, passages et accès partiels sont consignés dans le registre.
Le premier contrôle a repéré une notice insérée au mauvais endroit et trois décomptes de références obsolètes dans smoke. Corrections appliquées et contrôles relancés avec succès.

## Phase 2 · Excellence pédagogique

Smoke et refonte-smoke réussis. Vérification des objectifs, rappels, plans, études de cas, glossaires et synthèses pour six leçons. Les index des sections et les questions historiques sont conservés.

## Phase 3 · Six travaux dirigés avec double production

Syntaxe, smoke, refonte-smoke et engineering réussis. Le double de test du catalogue a été complété pour charger le nouveau fichier. Six corpus et barèmes totalisant chacun 20, intersection de 10 ka et écart de 40 points contrôlés.

## Phase 4 · Atlas et figures pédagogiques

Smoke et refonte-smoke réussis. Échelles des axes et données de bornes revues. Ajouts SVG et limites de provenance enregistrés. La vérification visuelle sur les deux tailles d’écran est programmée en phase 9.

## Phase 5 · Révisions et tutorat

Adaptive et smoke réussis. Comparaison des banques avant et après ajout : 18 nouveaux items, six compétences distinctes, clés anciennes retrouvées. Les huit rôles disposent chacun d’une activité d’histoire pour les six leçons.

## Phase 6 · Évaluation universitaire de 90 minutes

Smoke et refonte-smoke réussis. Vérification du barème 8 + 6 + 4 + 2, des fréquences 25 et 30 %, des masses de calibration et du scénario inédit. L’ancien sujet et ses clés restent disponibles indépendamment.

## Phase 7 · Architecture annuelle et correspondance

Matrice de 36 séquences contrôlée contre les 16 identifiants actifs des catalogues histoire et antiquité. Six cycles, 20 séquences à rédiger et 100 heures recalculées selon les cinq catégories V0.61.

## Phase 8 · Intégration au campus, carnet, planning et PWA

Smoke, refonte-smoke et engineering réussis. Vérification des raccourcis TD et du cache versionné 0.62.0. Les TD éligibles entrent dans le planning libre et le code garde les mêmes références d’activités en mode ingénieur.

## Phase 9 · Tests et non-régression

Exécution locale sur Node et Chromium 158, avec serveur HTTP de test. Les onze scripts `tests/*.cjs` ont terminé avec le code 0.

| Type | Suites | Résultat observé |
|---|---|---|
| Node, logique et structure | smoke, refonte-smoke, adaptive, history-cycle, engineering, engineering-code, engineering-project-state | 7/7. Intégrité du programme, des barèmes et des corrigés chiffrés, six compétences de révision, huit rôles et conservation des clés existantes. |
| Chromium, écrans simulés | browser, curriculum-browser, history-cycle-browser, pwa-upgrade | 4/4. Les six TD apparaissent une fois dans l’Atelier. Deux productions et deux notes, dont 0/20, sont conservées sur chacune des sept activités. Liens vers les sources en nouvel onglet. Accès depuis le carnet, insertion d’un TD dans le planning, sauvegarde JSON et restauration, lecture du cycle hors connexion sur des écrans de 390 et 1 366 px. |
| Chromium, mises à jour | pwa-upgrade, huit caches de départ | 8/8. V0.54.0, les trois variantes V0.60.0, V0.60.1, V0.60.2, V0.60.3 et V0.60.4. La sauvegarde témoin V0.60.4 inclut validation d’une leçon, annotation, historique de révision, copie et notes 0 puis 14 de l’ancien examen. Les données sont retrouvées après réouverture hors ligne. |
| AU-01, compilation et contrôles sur fichiers | test_controller.cpp, test_ranging.cpp, au01-schematic.py, au01-puissance.py, au01-cad.py, au01-supports.py | 6/6. Calculs et tests C++, réseaux KiCad, géométrie FreeCAD et quatre STL. |
| Appareils physiques | Téléphone, tablette, installation native et robot AU-01 | Non exécutés. |

La première exécution de la nouvelle suite a échoué sur un sélecteur qui recherchait les TD dans le panneau Atelier avant ouverture du groupe. Le test ouvre maintenant la rubrique « La naissance des civilisations » et contrôle les entrées visibles. Le scénario complet est passé sur les deux tailles. Les contrôles de référence externe sont documentés séparément dans le registre scientifique.

## Phase 10 · Réception finale et reprise du cycle II

Suite history-cycle réussie après rédaction. Contrôle des renvois locaux du dossier de réception et des comptes : 16 identifiants distincts, 20 séquences prévues, 100 heures annuelles et 205 minutes de TD du cycle I. Aucun changement de code durant cette phase.
