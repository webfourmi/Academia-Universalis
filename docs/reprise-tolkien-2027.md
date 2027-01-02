# Une année avec Tolkien — reprise V1.24.0 candidate

- Validé : parcours facultatif rattaché à Littérature, quatre saisons et lectures de pause ; premier séminaire hiver seulement. Aucune affiliation au club The Middle Page, aucun texte protégé reproduit ; les ressources de lecture sont en accès externe ou en emprunt.
- Accès Littérature et Salon de lecture, progression de lecture dans le carnet existant (identifiant tolkien-arthur), quiz de cinq questions avec correction argumentée, 8 semaines, cours structuré, dossier documentaire, atelier et séminaire sur 20 autoévaluable. A1 reste à 36 cours.
- Point de reprise : relire le dossier Arthur, tester l'entrée, les réponses, carnet, retour et hors ligne. Les trois saisons restantes sont explicitement à préparer, aucune mission lancée pour elles.
- 72/72 suites statiques locales réussies. Le test Chromium a été bloqué au démarrage (exécutable Chromium absent, téléchargement refusé 403). La suite navigateur a été ajoutée pour la CI GitHub ; ne pas prétendre avoir testé un appareil Android réel ni fusionner avant réception et validation.

## 2 janvier 2027 — enrichissement validé

- Mars : L’Histoire de Kullervo devient lecture essentielle ; quatre semaines, trois sections documentées, cinq questions corrigées, séminaire sur 20 et entrée de carnet distincte. Sources : éditeur Christian Bourgois, BnF et Société de littérature finlandaise (SKS).
- Décembre : La Formation de la Terre du Milieu (tome IV) devient lecture Recherche facultative ; atelier original de cosmologie, carte, annales et variantes de tradition pour la création d’univers de JDR ; accès carnet distinct. Le bilan annuel reste prévu.
- Notices françaises vérifiées : Kullervo, trad. Aurélien Blanchard, parution 17/09/2026, 280 p., ISBN 9782267058482, 27 € ; Formation, trad. Daniel Lauzon, 416 p., ISBN 9782267019216, 27 € (prix éditeur observés, non garantis). Aucun achat ni reproduction de texte ou carte.
- Tests locaux sur les fichiers exacts de la branche récupérés via GitHub : syntaxe JS de tolkien-2027.js, campus.js et du test navigateur OK ; suite statique ciblée Tolkien OK (calendrier, cinq questions Kullervo, barème /20, bibliographie, carnet et intégration existante). Le test navigateur a été étendu mais n’a pas été exécuté localement : le clone complet est indisponible (certificat TLS non accepté). CI GitHub à vérifier sur le nouveau commit.
- Point de reprise : vérifier les deux pipelines sur ce commit, en particulier le nouveau quiz Kullervo, accès aux carnets et hors ligne ; résoudre la compatibilité avec main si nécessaire, sans écraser d’autres modifications ; demander validation explicite de la fusion. Trois séminaires saisonniers (Nord, monde anglo-saxon, Faërie) restent à rédiger. Aucun test Android réel confirmé.

## Phase 1 — Socle Études tolkieniennes 2027–2029 (02/01/2027)

- Sous-cursus de Littérature, 3 années / 12 cycles, catalogue 22 ouvrages avec possession et lecture distinctes dans le carnet existant, ressources 9 fiches et 5 portails. Contrôle éditorial et technique à poursuivre.
- CI précédente 7a3824e : success (run 53297279876). Nouvelle suite statique ciblée + syntaxe + test isolé des commandes de bibliothèque : OK. Chromium local indisponible (binaire absent) ; test navigateur étendu, CI du nouveau commit à vérifier.
- Charte consolidée 19 décembre 2026 consultée. Audit détaillé : [études tolkieniennes — socle et diagnostic](tolkien-2027-2029-audit.md). Arthur et Kullervo non réceptionnés ; aucun nouveau chapitre déclaré prêt. Prochaine phase : corriger Arthur et Kullervo ligne par ligne selon le diagnostic, notamment passages authentiques, annotations, progression et niveaux ; tests et commit. Revoir la compatibilité avec main et le journal avant toute fusion explicite.
