# Arthur — reprise de conformité (V1.26.1 candidate)

02/01/2027 · Base main c17f9d7374bc3311844dba632c37ba7e5553c3e1 (V1.26.0). Validation de reprise par Webfourmi, pas de fusion autorisée.

## Phase 1 — diagnostic en lecture seule

Sources internes : docs/CHARTE.md (19/12/2026, notamment 4 bis à 4 octies), docs/excellence-a1/litterature-a1-phase7-reception.md, docs/reprise-tolkien-2027.md, tolkien-2027.js, civilisations.js, learning-paths.js, campus-search.js et tests Tolkien/littérature. La réception des 36 chapitres A1 documente 333 paragraphes, 90 références, 264 cartes, 36 laboratoires, 180 QCM et 36 barèmes /20. Arthur possède déjà cinq sections, 15 paragraphes de base, cinq analyses, trois niveaux, cinq QCM, barème et calendrier, mais son écran autonome ne suit pas le lecteur commun. Absents ou distincts : sommaire hiérarchique commun, outils de lecture/surlignage, progression des trois parcours, historique du séminaire, laboratoire, cartes et rappels J+7, notes/quiz communs, tuteur. Les données de l'ancien écran doivent rester consultables sans modifier les réponses passées. Les 36 cours obligatoires ne doivent pas changer.

Sources externes réexaminées par recherche : Tolkien Estate, préface abrégée de Christopher Tolkien (FR et EN), chronologie (2013) ; notice universitaire Rochester, The Alliterative Morte Arthure. Les ressources déjà documentées sont réutilisées ; pas de prétention à une lecture intégrale des livres ni à une validation philologique indépendante.

Tests phase 1 : lecture des fichiers au SHA exact et comparaison structurelle au rapport de réception ; clone direct bloqué par certificat TLS (non contourné), accès GitHub via connecteur confirmé. Aucun cours modifié. CI de branche à consulter si déclenchée.

## Point de reprise

Phase 2 : construire Arthur en chapitre facultatif avec le lecteur natif des cours de littérature, en préservant ses identifiants historiques et le dossier de lecture existant (archive de sauvegardes accessible). Donner des objectifs mesurables, cours approfondi, exemples paraphrasés localisés, figure accessible, synthèse, sources, laboratoire, exercices, cinq QCM alignés, cartes, rappel et séminaire. Préserver le carnet Arthur et les données de Kullervo/Formation. Vérifier la navigation et la reprise de lecture, progression hors A1, sauvegarde, hors connexion ; tests ciblés puis CI complète. Pas de fusion avant validation. Complexité : diagnostic moyenne (Sol moyen), intégration et rédaction haute (Sol haut), réception moyenne (Sol moyen). Aucun achat.

## Phases 2–3 — candidat intégré et contrôle éditorial ciblé

- Le bouton « Ouvrir le cours Arthur » ouvre showLesson, et non un deuxième moteur de cours. Objet de leçon autonome résolu par locateLesson, hors catalogue A1. Les 36 chapitres A1 et le calendrier Tolkien restent inchangés. Retour au sous-cursus, recherche du Campus et reprise de lecture par le mécanisme commun.
- 5 sections / 35 paragraphes avec annotations natives ; 5 exemples de lecture guidée identifiés et paraphrasés, 5 analyses universitaires et 5 enquêtes Recherche ; plan à trois parties, synthèse, 12 cartes, dossier documentaire, tableau et schéma de lecture, laboratoire, question initiale, transfert inédit et rappel J+7. 5 QCM corrigés (questions historiques conservées), renvois, exercice, séminaire /20 et production recherche. Sélecteur et progression à trois niveaux communs. Les ressources et durées sont indicatives.
- Les notes historiques sont copiées au premier accès dans les repères du lecteur commun si aucun repère n’existe, sans effacer le carnet, sans écraser une note native, ou prétendre convertir un ancien quiz en validation. L’ancien dossier demeure dans un panneau replié : calendrier, quiz, réponses et saisies accessibles. Les nouvelles notes natives ne sont pas resynchronisées vers l’ancien panneau ; les annotations ajoutées ultérieurement dans l’archive ne sont pas transférées automatiquement. Kullervo/Formation ne sont pas réécrits.
- Vérification documentaire ciblée aujourd’hui : préface abrégée officielle EN https://www.tolkienestate.com/writing/christopher-tolkien-the-fall-of-arthur/ (épigraphe, 1934, 1955, incertitude sur rédaction), FR https://www.tolkienestate.com/fr/ecriture/christopher-tolkien-la-chute-darthur/ (hypothèse de genèse), notice signée Leila K. Norako https://d.lib.rochester.edu/crusades/text/the-alliterative-morte-arthur.html (Summary, Fortune et Craddock, distinguée du poème moderne). Pas de reproduction du texte protégé ; autres notices reprises des contrôles précédents, pas de nouveau visionnage de la conférence.
- Tests locaux sur fichiers exacts récupérés par connecteur : syntaxe des modules et du test navigateur ; node tests/tolkien-2027.cjs (données, 35 paragraphes, 5 QCM, 12 cartes, barème, conservation des notes/quiz historiques, migration idempotente) réussi. npm release généré/vérifié avec fixture des chemins du précache (211 critiques, 51 facultatifs), pas une copie intégrale. Clone GitHub bloqué par TLS ; aucun contournement. Le scénario navigateur étendu vérifie la route native, sélecteur, commandes d’annotation et dossier ancien, mais n'a pas été exécuté localement car le campus complet n'est pas matérialisé. CI complète obligatoire.
- V1.26.1 candidate uniquement. Ne pas fusionner sans validation explicite de Webfourmi et réussite de tous les contrôles. Aucun achat ni travail Kullervo.

## Reprise phase 4
Contrôler la CI push et PR de la tête candidate. En cas d'échec, noter le job et son premier défaut, sauvegarder et attendre le feu vert ; ne pas relancer automatiquement. Si succès, réception sur mobile (lecture, niveaux, surlignage/notes, quiz, séminaire, retour, hors ligne, progression A1 inchangée) et validation par Webfourmi avant fusion. Une validation par étudiant et une lecture critique du livre intégral restent à faire ; aucune certification indépendante. Kullervo demeure provisoire jusqu'à réception d'Arthur.

## Phase 4 · 2 janvier 2027 · Lire Arthur avec le livre ouvert

Sur la branche de la PR 172, à partir de 5e89c8a47efd755ed24cc100a4330e7dc69b4b08. Le contrôle navigateur du run 53321858625 relevait une entrée supplémentaire dans le registre A1. La spécialisation dispose désormais de son enquête facultative via a1InquiryFor, hors registre obligatoire. Aucun assouplissement du test A1.

Le calendrier fermé précède le titre cliquable Hiver · La Chute d’Arthur. Dans le lecteur commun de Littérature, cinq arrêts de lecture proposent chacun un repère de vers, une observation, une question, un indice et une interprétation repliés, puis une consigne pour la suite du chant. L’analyse et l’enquête s’ajoutent avec les niveaux Universitaire et Recherche. Le champ facultatif tolkienStudy.chant (0 à 4) reprend le dernier chant sans attribuer de validation. L’ancien dossier conserve son quiz. L’enquête, la quatrième question du quiz du lecteur et le séminaire privilégient la lecture du poème. Pour les futurs cours Tolkien, réutiliser le lecteur de Littérature et ses trois niveaux. Kullervo reste provisoire.

### Sources et limite éditoriale

J.R.R. Tolkien, La Chute d’Arthur, édition de Christopher Tolkien, traduction de Christine Laferrière, Christian Bourgois, 2013. Extraits bilingues publiés par Tolkiendil avec autorisation de l’éditeur, vérifiés le 2 janvier 2027. Le guide renvoie aux vers, sans dépendre de la pagination.
- [I, 1–9](https://www.tolkiendil.com/tolkien/extraits/arthur/cht1v1) · départ et intention défensive.
- [II, 124–134](https://www.tolkiendil.com/tolkien/extraits/arthur/cht2v124) · discours de Mordret.
- [III, 19–28](https://www.tolkiendil.com/tolkien/extraits/arthur/cht3v19) · portrait et effet de traduction au vers 23.
- [IV, 124–136](https://www.tolkiendil.com/tolkien/extraits/arthur/cht4v124) · regard et bannière de Benwick.
- [V, 1–11](https://www.tolkiendil.com/tolkien/extraits/arthur/cht5v1) · sensations désirées et non garanties.
Ces passages fondent les explications. Une relecture de bout en bout avec le volume reste à faire, notamment pour les questions de prolongement.

### Contrôles et reprise

Syntaxe Node réussie sur les quatre modules et deux scénarios. Test ciblé node tests/tolkien-2027.cjs réussi sur les fichiers de la branche, dont cinq chants, trois niveaux, mémorisation, rejet des valeurs invalides, simulation d’échec de sauvegarde, conservation des notes et du quiz, enquête hors registre A1. Rendu HTML contrôlé par analyse des balises, ordre calendrier/Arthur et identifiants uniques. Pas de binaire Chromium local. Le scénario mobile et hors ligne est étendu, à contrôler en CI.

Prochain point de reprise · relever le SHA de cette phase dans la PR 172, vérifier ses jobs static-checks et browser-checks, en particulier a1-enquetes-browser et tolkien-2027-browser. En cas d’échec, conserver le premier défaut et attendre Webfourmi sans relance. Si tout réussit, réception mobile et pédagogique avant validation explicite de la fusion. Aucune publication durant cette phase. Ne reprendre Kullervo qu’après réception d’Arthur et validation de la suite.
