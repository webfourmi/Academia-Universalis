# Littérature A1 — phase 5, étape 1 · 01/01/2027
Base : main V1.23.0, 68fe6d6af13c87e2d6cf6533720c63023bc44b1e. Branche litterature-a1-phase-5. Aucune fusion autorisée à ce stade.

## Réception de l'étape 1
17 B (1, 2, 4, 6, 7, 12, 14, 15, 16, 20, 22, 25, 26, 31, 32, 33, 36), puis 8 C (3, 9, 10, 13, 19, 21, 29, 35) : chaque cours a un nouveau paragraphe de lecture, un exercice autonome, une correction explicitant une limite et une lecture concurrente, un rappel à J+2 et un renvoi vers la section. Tous les exemples construits sont signalés. Les sources existantes restent accessibles ; les notices d'éditeur ne sont pas traitées comme des extraits. Les nouveaux développements s'appuient sur les références déjà présentes et le diagnostic de phase 4 ; certaines éditions et captations restent à collationner intégralement, notamment pour le cours 36. Les 11 A et les trois compléments sont inchangés. Les quiz (180) et examens (7) ne sont pas réécrits dans ce lot.

Tests locaux : 71/71 suites statiques, nouveau test dédié phase 5 réussi (25 ajouts, 14 leçons hors lot identiques, anciens paragraphes inchangés, renvois et barèmes, copie hors connexion). Total de paragraphes annotables : 333. Les tests navigateur sont à réaliser sur CI ; aucun essai physique n'est déclaré. La suite historique a été adaptée à l'augmentation des paragraphes et au périmètre de la phase 4.

## Reprise
Étape 2 autorisée : 25 schémas de lecture légendés, originaux, accessibles, sans dépendance réseau, placés après le passage pertinent et repris dans l'export hors connexion. Vérifier la lisibilité et les repères, puis tests, commit et reprise. Complexité moyenne, Sol moyen ; réserver Astra aux arbitrages de sources et traductions. Pas de fusion. Les autres étapes (sources complémentaires et quiz, examens) ne sont pas lancées.

## Réception de l'étape 2 · branche V1.24.0
Premier commit : dfa63abc8c57789b7e922b62f7bb5dd87a0826e4.
25 figures originales (une par chapitre B/C) : lignes de temps non métriques, circuits d’information, relations de voix, contrastes et cartes de preuve. Les figures présentent de vrais repères du texte ou des exemples signalés comme inventés ; il ne s'agit pas de reproductions de documents historiques. Légendes et liste textuelle accessibles, retour à la ligne sur mobile, aucune ressource distante. Même rendu à l'intérieur du cours et dans la copie autonome. Ajout de la notice UNESCO Mémoire du monde pour distinguer l'archive de Gwangju du récit de Han Kang (notice consultée le 01/01/2027 ; aucune photographie reprise).

Contrôles : 72/72 suites statiques du lot figure ; test dédié vérifiant également les 25 figures dans les deux rendus et la préservation des quiz et séminaires ; manifeste V1.24.0, empreintes CSP vérifiées. Nouveau test navigateur mobile hors réseau ajouté à la CI. Chromium local indisponible (binaire absent) ; aucun résultat navigateur local ni essai sur appareil physique déclaré. Les contrôles distants sont à consulter avant fusion, y compris les migrations historiques de cache. Le premier commit a lancé le workflow 53160779391. Le dernier commit déclenche ses propres contrôles. Aucun déploiement sur main ni fusion.

## Prochain point de reprise après les deux étapes
1. Vérifier la tête de litterature-a1-phase-5 et les contrôles du dernier commit sur GitHub Actions (ne pas renvoyer un commit présent). Sur échec de navigateur, relever les anomalies précises, les corriger et relancer par commit. Sur succès, attendre la validation de fusion de Webfourmi.
2. Étape suivante à faire valider : audit documentaire approfondi des sources et ressources (liens, éditions, métadonnées, traductions, droits), puis révision ciblée des questions si leur alignement le requiert. Priorité au cours 36 (extrait direct et distinction entre notice et texte), 31 (statut historique), 12, 14–16 et 19 (témoins et traduction). Les illustrations supplémentaires issues d'archives restent à vérifier, et aucun droit de redistribution n'a été présumé.
3. Phase 6 : sept examens, variante inédite cycle II. Phase 7 : réception mobile physique, clavier et lecteur d'écran.
Complexité : étape 3 moyenne à haute (Sol moyen ; Astra élevé seulement pour les arbitrages philologiques difficiles), contrôles de liens et des clés faible (Sol faible), examens haute (Sol moyen puis relecture ciblée Astra si nécessaire). Aucun coût externe engagé.
