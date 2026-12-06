# Phase 0 · État des lieux

## Base du 6 décembre 2026

Le [dernier commit de main](https://github.com/webfourmi/Academia-Universalis/commit/5f8a1b00475c1a3099780bbd1c97f528f7d31d50) intègre la [PR 102](https://github.com/webfourmi/Academia-Universalis/pull/102) qui clarifie le premier cours de logique. [La PWA servait V0.64.11](https://webfourmi.github.io/Academia-Universalis/version.json) lors du contrôle, comme `main:version.json`. Aucun tag ni objet GitHub Release relevé. La candidate prend le numéro V0.65.0, une nouvelle version mineure pour un changement éditorial transversal proposé.

Le relevé Git de départ compte 106 branches. Les principaux antécédents sont `v0.64.0-excellence-pedagogique`, `v0.64.8-vecteurs-mouvement`, `v0.64.9-cours-vecteurs`, `v0.64.10-enonce-ensembles` et `v0.64.11-consigne-logique`. Les cinq demandes ouvertes à la consultation étaient [#79](https://github.com/webfourmi/Academia-Universalis/pull/79) (charte), [#70](https://github.com/webfourmi/Academia-Universalis/pull/70) (annotations mathématiques), [#40](https://github.com/webfourmi/Academia-Universalis/pull/40) (fondements), [#38](https://github.com/webfourmi/Academia-Universalis/pull/38) (planning mobile), [#35](https://github.com/webfourmi/Academia-Universalis/pull/35) (économie). Le texte normatif sur la question avant la théorie et le transfert figure déjà dans `main:docs/CHARTE.md`. Aucune de ces branches n’est une dépendance à fusionner pour ce lot.

## Références examinées

- La [charte consolidée](../CHARTE.md), le PDF de charte joint du 29 novembre et le dossier directeur graphique joint. La charte Markdown du 4 décembre est la référence opérationnelle. Le dossier graphique fixe notamment une lecture confortable, des figures légendées et la préservation des préférences.
- L’audit joint V0.29 et le [dossier V0.61](../audit-pedagogique-v061/00-synthese-executive.md) contextualisent l’évolution et les risques. Les effectifs de V0.61 décrivent leur propre instantané.
- Le [bilan V0.64.0](../excellence-a1/57-reception-finale-v0640.md), le [rapport Maths et Logique](../conformite-a1/maths-logique.md) et les [dossiers d’histoire](../v0.62.0-irhoud-dossier.md) donnent les contrôles ciblés déjà réalisés. Contrôler à nouveau les affirmations des pilotes et ne pas extrapoler les bilans à tout le catalogue.
- Le [dossier directeur AU-01](../au-01-dossier-directeur.md) distingue calcul, simulation, essai hôte et réception physique. Aucun achat ou essai matériel n’entre dans les pilotes.
- L’archive jointe est identifiée par `9b93953` (27 novembre). Le clone de `main` est la base de travail.

## Architecture et localisation

L’[architecture](../../ARCHITECTURE.md) décrit un site statique, des registres JavaScript, des sources JSON compilées pour certains contenus, des routes partagées et des données étudiantes locales. Les fichiers d’enquête, glossaires, séminaires, activités et évaluations peuvent compléter une même leçon après son chargement. La lecture hors connexion utilise le service worker et des copies de leçons.

| Pilote | Entrée courante | Risques à vérifier |
|---|---|---|
| Histoire · L’évolution humaine | `histoire:evolution-humaine`, `civilisations-data.js` et enquête `a1-enquetes-histoire.js` | Indices des annotations, frise interactive, données d’Irhoud, barème, validations. |
| Mathématiques · Vecteurs, trigonométrie et vitesse instantanée | `math:math-a1-13`, cycle III. Source `lecons/math/vecteurs-trigonometrie-vitesse.lesson.json`, projection via `math-mouvement.js`. | Ancienne route du dossier, anciennes clés et copies, progression, réponses, identité de quiz. Le cours appliqué `mathematiques-appliquees:fonctions-vecteurs` partage le dossier principal mais possède son propre contexte, ouverture et historique. |
| Logique · Reconstruire un argument | `logique:premisses`, `fondements-data.js` et enquête `a1-enquetes-logique.js` | Préserver le cas complet de bibliothèque avant la théorie, la citation complète du raisonnement au quiz, l’ancienne réponse et les renvois dans les deux parcours. |

## Contrôles de départ

`git status --porcelain` était vide avant création de la branche. `npm run test:static` a réussi (31 suites sur 31). `npm ci` a réussi. Le CDN du navigateur Playwright répond 403 dans cet environnement. Chromium système est installé et sera utilisé pour les essais locaux. La branche locale et distante a été créée au SHA de base.
