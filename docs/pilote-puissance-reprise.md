# Phase 2 — pilote de profondeur : Travail et puissance

Réception préparée le 18 décembre 2026. Branche `audit-profondeur-v1`, à partir du constat de l'audit V1.0.0 (commit GitHub a7d01738165b1e63d9e47e862c3d18256565b901). Phase 2 autorisée ; aucune fusion, publication, dépense ou réécriture en série autorisée à ce stade.

## Livrable et vérifications

- Source canonique : `physique-cours-expliques.js`, fonctions `installPhysicsPowerPilot` et tableau `physicsPowerPilotSections`, installés après la préparation de la charte A1.
- Lecture de réception : [pilote-puissance-v1.md](pilote-puissance-v1.md), reproduite depuis la leçon exécutée avec `node tests/physics-power-pilot.cjs --preview`.
- Texte explicatif actif : 3 482 mots selon la convention de l'audit, 10 sections (contre 203 mots et 3 sections dans la V1.0.0 de référence). Aucune nouvelle entrée au catalogue. Sept références, huit termes de glossaire, cinq questions corrigées, laboratoire calculé et exercice existant conservé.
- Sources examinées : OpenStax University Physics vol. 1 (§ 7.1, 7.3, 7.4, 10.8), vol. 2 (§ 9.5), brochure SI BIPM, rapport NREL/TP-500-38060 (2009, tableau 5-1 et chapitre 7). Les exemples inventés sont présentés comme des modèles, pas comme des données mesurées. Le dossier NREL contient les paramètres, le calcul et les limites nécessaires sans consultation externe.
- Révision du cours 6 → 7 ; clé historique inchangée. Les anciens passages 0 à 7 restent à leurs indices dans l'archive annotable ; les nouveaux occupent 8 à 17. Les quiz conservent leurs questions, choix et réponses ; renvois mis à jour. Pas de changement du format de sauvegarde, du journal de versions ou du numéro de version tant que le pilote n'est pas publié. Le TSV d'audit V1.0 reste une photographie de départ.

## Résultats des tests

- `node tests/physics-power-pilot.cjs` : réussi. Comparaison SHA-256 avec les anciens passages, les quiz, l'exercice, le corrigé, les sources et le séminaire ; cohérence des dix ancres actives, cinq QCM, références, identifiants, laboratoire et calculs de rotation.
- `npm run test:static` : 38/38 suites réussies.
- `npm run release:check` : réussi (V1.0.0, 167 ressources critiques, 51 facultatives).
- `node scripts/audit-profondeur.cjs --json` : 387 entrées, une P4, chapitre pilote 3 482 mots. Le TSV de départ est volontairement inchangé.
- `node --check tests/physics-power-pilot-browser.cjs` : réussi ; la suite navigateur est incluse dans l'exécution CI habituelle. Elle vérifie lecture mobile, anciens repères annotés, labo, quiz, stockage et hors connexion. Chromium n'est pas disponible dans l'environnement local ; ne pas considérer la suite navigateur comme réussie avant réception de GitHub Actions.
- Relecture scientifique : vérification des références et recalculs par l'auteur ; aucune relecture indépendante par un second expert à ce stade.

## Point de reprise précis

1. Vérifier les résultats GitHub Actions sur le commit du pilote de cette branche. Corriger les écarts éventuels, notamment les renvois de quiz et la conservation des annotations. Consigner le résultat et committer.
2. Attendre la réception du cours par Webfourmi : profondeur, clarté, autonomie sans articles externes, progression des exemples, niveau et longueur adaptés. Le fichier Markdown est une copie de lecture ; l'intégration demeure dans le JS.
3. Après validation explicite, proposer un petit lot suivant (priorité aux entrées A1 P1, regroupées par matière/cycle), avec liste exacte des leçons et complexité. Rédaction et contrôle scientifique : complexité haute, Sol raisonnement élevé ; inventaire, génération des aperçus et tests de non-régression : faible à moyenne, Sol raisonnement moyen. Ne pas réitérer les recherches communes pour chaque cours. La cible de 2 000 à 4 000 mots constitue une indication, pas un quota.
4. Avant fusion, procéder à la réception scientifique et pédagogique, confirmer l'intégralité des tests statiques et navigateur, préparer une version et son historique sans perdre les anciennes entrées, puis obtenir la validation de publication.

## Phase 2 — version illustrée du 18 décembre 2026

Six schémas originaux accompagnent les calculs des sections 2, 3, 4, 5, 6 et 8. Les données proviennent des exemples du chapitre et du rapport NREL pour le dernier schéma. Les illustrations avec légende et titre accessible sont intégrées dans la lecture et la copie HTML autonome. Les fichiers de docs/puissance sont les rendus pour la lecture sur GitHub. Les anciennes sections et les clés de progression sont inchangées.

Contrôles locaux réussis — 38/38 suites statiques, cohérence de la version, décompte des six figures dans chaque sortie, syntaxe du test navigateur et inspection visuelle des six dessins rendus avec librsvg. Chromium local indisponible. Le test navigateur de cette révision vérifie les figures sur mobile, au rechargement hors ligne et dans la copie HTML.

Reprise — contrôler GitHub Actions pour le commit illustré, vérifier le rendu à 320 et 390 px et relever le retour sur la lisibilité. Pour corriger un dessin, modifier powerFigure dans physique-cours-expliques.js, régénérer avec node tests/physics-power-pilot.cjs --preview et relancer npm run test:static et npm run test:browser. Aucune fusion effectuée.
