# Phase 1 · Tests exécutés

Sur le catalogue V0.63.12 et les documents de la V0.64.0, sans changement applicatif.

| Vérification | Résultat observé |
| --- | --- |
| `node scripts/inventaire-excellence-a1.cjs` | Matrices reproductibles; 342 clés uniques, aucun renvoi d’enquête ou de parcours appliqué perdu et 12 liens de mission résolus. |
| `node scripts/inventaire-excellence-a1.cjs --verify-identifiants` | Clés et liens AU-01 conformes à la photographie de référence. |
| `node tests/a1-programmes.cjs`, `node tests/engineering.cjs`, `node tests/refonte-smoke.cjs` | Programmes, barèmes structurés, modèles, manifeste et ressources hors ligne OK. |
| `node tests/a1-enquetes-browser.cjs` (Chromium, Pixel 7 simulé) | 260 entrées du tronc commun hors physique et 42 ingénieur ; rendu, réponses et réactivation hors ligne OK. |
| `node tests/physics-inquiry-browser.cjs` (même environnement) | 40 entrées, 6 cycles, deux pilotes, rappel et reprise hors connexion OK. |
| `node tests/engineering-project-state.cjs` | 19 cas de conservation et de validation des données AU-01 réussis. |

Ces tests n’attestent pas l’autonomie réelle d’un cours, l’accessibilité exhaustive, ni sa validation scientifique. Aucun contrôle matériel ou sur téléphone physique dans cette phase.
