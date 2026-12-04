# Phase 10 · Journal de réception technique

Résultats de la réception locale de la candidate après assemblage des lots.

## Réussis

- `node scripts/inventaire-excellence-a1.cjs --verify-identifiants` : 342 clés et 12 liens de missions identiques à la base.
- Contrôles statiques du workflow Academia (hors lancement de navigateur) : structure hors ligne, confort, dossiers de sauvegarde, révisions adaptatives, histoire I–VI, littérature I–VI, physique A1, logique, informatique, catalogue et cursus ingénieur. Le modèle C++ de classe se compile et passe les assertions sur ordinateur. Aucune conclusion de réception matérielle.
- Vérifications de lot : `node --test tests/excellence-journal.cjs` (3 cas), `node tests/excellence-maths.cjs`, `node tests/excellence-physique.cjs`, `node tests/excellence-economie-logique.cjs`, `node tests/excellence-chinois-methodologie.cjs`.
- Suites Chromium lancées sur le même assemblage : `a1-enquetes-browser.cjs`, `physics-inquiry-browser.cjs`, `excellence-maths-browser.cjs`, `excellence-history-philosophy-browser.cjs`, `excellence-litterature-psychologie-browser.cjs`, `excellence-chinois-methodologie-browser.cjs`, `excellence-transfer-browser.cjs`, `mobile-lesson-layout.cjs`, `learning-comfort-browser.cjs`, `curriculum-browser.cjs`, `backup-folder-browser.cjs`, `restore-folder-browser.cjs`.
- Scénario local `pwa-upgrade.cjs` limité à la dernière référence de publication : V0.63.12 → V0.64.0 réussie. Note de cours, copie, notes du séminaire, progression, signet, annonce de version, cache neuf et reprise hors connexion contrôlés. Les scénarios des anciennes versions restent dans le test GitHub complet.

## Ce que ces tests ne mesurent pas

Chromium a simulé les écrans et le mode hors connexion. Aucun téléphone réel, lecteur d’écran physique, robot physique ni production d’étudiant ne faisait partie de ce test. Les assertions sont une protection de l’application et de ses données ; elles n’attestent pas le niveau d’apprentissage ni une relecture scientifique exhaustive. Les sources effectivement vérifiées sont indiquées dans les rapports disciplinaires, avec leurs limites.
