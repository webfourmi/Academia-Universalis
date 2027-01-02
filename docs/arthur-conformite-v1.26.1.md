# Arthur — reprise de conformité (V1.26.1 candidate)

02/01/2027 · Base main c17f9d7374bc3311844dba632c37ba7e5553c3e1 (V1.26.0). Validation de reprise par Webfourmi, pas de fusion autorisée.

## Phase 1 — diagnostic en lecture seule

Sources internes : docs/CHARTE.md (19/12/2026, notamment 4 bis à 4 octies), docs/excellence-a1/litterature-a1-phase7-reception.md, docs/reprise-tolkien-2027.md, tolkien-2027.js, civilisations.js, learning-paths.js, campus-search.js et tests Tolkien/littérature. La réception des 36 chapitres A1 documente 333 paragraphes, 90 références, 264 cartes, 36 laboratoires, 180 QCM et 36 barèmes /20. Arthur possède déjà cinq sections, 15 paragraphes de base, cinq analyses, trois niveaux, cinq QCM, barème et calendrier, mais son écran autonome ne suit pas le lecteur commun. Absents ou distincts : sommaire hiérarchique commun, outils de lecture/surlignage, progression des trois parcours, historique du séminaire, laboratoire, cartes et rappels J+7, notes/quiz communs, tuteur. Les données de l'ancien écran doivent rester consultables sans modifier les réponses passées. Les 36 cours obligatoires ne doivent pas changer.

Sources externes réexaminées par recherche : Tolkien Estate, préface abrégée de Christopher Tolkien (FR et EN), chronologie (2013) ; notice universitaire Rochester, The Alliterative Morte Arthure. Les ressources déjà documentées sont réutilisées ; pas de prétention à une lecture intégrale des livres ni à une validation philologique indépendante.

Tests phase 1 : lecture des fichiers au SHA exact et comparaison structurelle au rapport de réception ; clone direct bloqué par certificat TLS (non contourné), accès GitHub via connecteur confirmé. Aucun cours modifié. CI de branche à consulter si déclenchée.

## Point de reprise

Phase 2 : construire Arthur en chapitre facultatif avec le lecteur natif des cours de littérature, en préservant ses identifiants historiques et le dossier de lecture existant (archive de sauvegardes accessible). Donner des objectifs mesurables, cours approfondi, exemples paraphrasés localisés, figure accessible, synthèse, sources, laboratoire, exercices, cinq QCM alignés, cartes, rappel et séminaire. Préserver le carnet Arthur et les données de Kullervo/Formation. Vérifier la navigation et la reprise de lecture, progression hors A1, sauvegarde, hors connexion ; tests ciblés puis CI complète. Pas de fusion avant validation. Complexité : diagnostic moyenne (Sol moyen), intégration et rédaction haute (Sol haut), réception moyenne (Sol moyen). Aucun achat.
