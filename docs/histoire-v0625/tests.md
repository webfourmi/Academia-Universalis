# Réception technique · Histoire A1 V0.62.5

Recette locale effectuée le 3 décembre 2026 sur les fichiers du commit de PR [40668ea](https://github.com/webfourmi/Academia-Universalis/commit/40668eaaff21a670577925c2528fdf990bd0b9e8). Les contrôles ont utilisé Node et Chromium 158, avec tailles d’écran simulées.

| Contrôles | Résultat et périmètre |
|---|---|
| `node tests/history-cycle.cjs` | Réussi. 36 clés, 36 TD sur 20, neuf évaluations, six cycles, renvois et références du corpus, reprise des identifiants des cycles I et II. |
| `node tests/history-cycle-browser.cjs` | Réussi. Cycles I et II à 390 et 1 366 px, navigation annuelle à 390 px, lien Carthage–Athènes, production et révision de TD, note initiale, note révisée et dossier annuel hors connexion. |
| `node tests/browser.cjs` | Réussi. 36 plans d’histoire aux deux largeurs, remédiation, sauvegarde et hors connexion, navigation et principaux parcours transversaux. |
| `node tests/catalog-layout.cjs` | Réussi. 174 leçons, 42 cours du catalogue, navigation clavier et préférences à 320, 390 et 1 366 px. |
| `node tests/pwa-upgrade.cjs` | Réussi. 14 migrations de la V0.54.0 à la V0.62.4.1 vers V0.62.5, conservation des témoins, manifeste, reprise hors connexion et accès au dossier annuel depuis la V0.62.4.1. |
| Autres suites Chromium | Réussies : cursus de mécatronique, confort d’apprentissage, sauvegarde et restauration par dossier, affichage mathématique à 150 % et séminaires sur mobile simulé. |
| Autres contrôles Node et C++ | Réussis : `smoke`, `learning-comfort`, `backup-folder`, `adaptive`, `refonte-smoke`, `engineering`, `engineering-code`, `engineering-project-state` et compilation et exécution de `docs/au01/test_controller.cpp`. |
| `git diff origin/main --check` | Réussi. |

Le téléchargement Chromium standard a été bloqué dans l’environnement local. Les suites ont été rejouées avec un exécutable Chromium disponible, y compris les trois suites qui cherchent le navigateur au chemin par défaut de Playwright. Le contrôle automatique de la documentation et les suites distantes de ce commit sont consultables dans la [PR #67](https://github.com/webfourmi/Academia-Universalis/pull/67).

Les essais sur appareils physiques, la vérification avec un lecteur d’écran et la validation indépendante des contenus pédagogiques restent à documenter. Le temps de travail observé sur des copies réelles et la note globale de la charte demeurent non évalués.
