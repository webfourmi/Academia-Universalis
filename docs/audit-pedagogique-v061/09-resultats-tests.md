# Résultats des contrôles V0.61.0

## Phase 1 · Inventaire automatisé

Extraction Node réussie. Comparaison JSON/CSV avec Python réussie. 154 leçons, 31 unités et 5 projets. Identifiants, provenance et calcul des 615 h contrôlés. Les six suites Node hors navigateur et les deux tests hôte C++11 passent sur la base de référence.

## Phase 2 · Référentiel universitaire international

41 ressources tracées avec URL, établissement, date commune et niveau d’accès. Contrôle du registre et distinction entre notices indexées, pages sans contenu et lectures partielles. Les sept fichiers PDF de référence ont livré du texte.

## Phase 3 · Audit scientifique

Contrôle des 154 structures de quiz, des 639 groupes de renvois du format commun et calculs de référence reproduits. 23 fiches de constats ciblés pour 35 leçons. Le CSV distingue le reste du corpus contrôlé structurellement. La relecture scientifique intégrale reste ouverte.

## Phase 4 · Grille d’évaluation

17 lignes bornées et recalculées. Barème de 100 contrôlé, y compris les neuf critères du sous-total sur 85. Aucun total sur 100 calculé faute d’éléments probants sur l’exactitude scientifique du corpus complet.

## Phase 5 · Audits disciplinaires A1

17 dossiers générés avec décisions sur les 117 leçons A1, neuf observations notées par discipline et références recommandées. Contrôles des identifiants et des bornes. L’inventaire a intégré six simulations économiques, les barèmes des leçons ingénieur et la clé historique des leçons d’histoire.

## Phase 6 · Programmes annuels A1

17 programmes. Contrôle du rattachement unique des 117 identifiants A1, des renvois Rxx et du nombre de cycles. Les heures de chaque discipline distinguent lecture, exercices, révisions, projets et évaluations.

## Phase 7 · Cohérence des cursus et des 615 heures

14 unités comptées, 52 références A1 uniques toutes résolues, 63 références communes tous niveaux. Les enveloppes totalisent 315 h S1 et 300 h S2, dont 35 h AU-01. Suites engineering et engineering-project-state réexécutées et réussies.

## Phase 8 · Audit des outils pédagogiques

Extraction des 8 rôles, 865 questions (140 indexées par notion et remédiation), 238 notices de bibliothèque (22 avec région), 37 laboratoires ingénieur, 14 compétences et 16 épreuves écrites ou synthèses dans les deux banques. Suites adaptive et refonte-smoke réussies. Décompte opérationnel après initialisation de l’application sans navigateur.

## Phase 9 · Feuille de route versions 0.62 à 0.71

Dix versions contrôlées dans l’ordre, livrables et critères de réception définis. Les changements proposés portent sur les dépendances et la priorité de correctifs ciblés. Le premier lot V0.62.0 est identifié.

## Phase 10 · Livrables et réception documentaire

Inventaire reproduit octet pour octet, concordance de 190 lignes CSV, liens relatifs valides, 17 sous-totaux vérifiés, 117 clés A1 rattachées, 341 séquences et 615 h recalculées. PDF A4 de 8 pages extrait et vérifié visuellement.

### Détail des suites de réception

Résultats au 2 décembre 2026. Node 24.22.3, Playwright 1.62.1, Chromium 158.0.8127.0. Les contrôles portent sur l’application de référence et sur les livrables d’audit.

| Commande ou suite | Résultat observé |
|---|---|
| `node tests/smoke.cjs` | Réussie. Structure, mathématiques, sauvegardes, préférences et espace campus. |
| `node tests/refonte-smoke.cjs` | Réussie. Syntaxe, manifeste, ressources hors ligne et blason. |
| `node tests/adaptive.cjs` | Réussie. Révisions, métadonnées, remédiation et alternance. |
| `node tests/engineering.cjs` | Réussie. Catalogue, références, planning, modèles paramétrés, bilans et barèmes. |
| `node tests/engineering-code.cjs` | Réussie. Exemples Python exécutés, C/C++ compilés et exécutés sur hôte, diagnostic logique AU-01. |
| `node tests/engineering-project-state.cjs` | Réussie. 13 cas, dont anciens formats, rejets et persistance. |
| `node tests/browser.cjs` | Réussie, 390 × 844 et 1366 × 768. Navigation, 16 plans d’histoire, cinq espaces mathématiques, réponses, restauration et hors connexion. |
| `node tests/curriculum-browser.cjs` | Réussie. Badge, navigation, sauvegardes, AU-01, tutorat, laboratoires, examens et hors connexion. |
| `node tests/pwa-upgrade.cjs` | Réussie pour les sept caches de référence : 0.54.0, 0.60.0, 0.60.0-r2, 0.60.0-r3, 0.60.1, 0.60.2, 0.60.3. Manifeste, sauvegardes, installation Chromium et reprise hors connexion. |
| `g++ -std=c++11 -Wall -Wextra -Werror -pedantic`, puis exécution de `test_controller.cpp` et `test_ranging.cpp` | Deux réussites sur ordinateur. Contrôleur et lecture de distance. |
| `python3 tests/au01-schematic.py` | Réussie. Onze réseaux KiCad de diagnostic et brochage contrôlés. |
| `python3 tests/au01-puissance.py` | Réussie. Dix réseaux KiCad de puissance et cohérence des estimations. |
| `PYTHONPATH=/usr/lib/freecad-python3/lib /usr/bin/python3 tests/au01-cad.py` | Réussie. FreeCAD 1.0.0, gardes nominales et variante à zéro correctement rejetée. |
| `PYTHONPATH=/usr/lib/freecad-python3/lib /usr/bin/python3 tests/au01-supports.py` | Réussie. Assemblage, dix perçages, coupon et quatre STL. |
| `python3 docs/audit-pedagogique-v061/verifier-livrables.py` | Réussie. Reproductibilité et cohérence des inventaires, structures, liens relatifs, notes, unités, volumes et vérifications ciblées. |
| `pdfinfo`, `pdftotext -layout`, rendu des 8 pages | Réussis. PDF A4, pagination, titres, tableaux et accents contrôlés sur le rendu. |
| `git diff --check` et comparaison au commit de base | Réussies. Les fichiers modifiés appartiennent tous au dossier d’audit. |

Le premier lancement navigateur échouait car le binaire du Chromium système était absent et le téléchargement Playwright refusé. Les trois suites ont été rejouées avec le Chromium embarqué du paquet public gratuit, et les résultats du second lancement figurent ci-dessus. La navigation mobile a été testée sur un viewport simulé. Le matériel Arduino, les essais physiques d’AU-01, l’installation sur un téléphone réel et TalkBack restent hors de ce périmètre.

La vérification des liens relatifs est exhaustive dans le dossier. Pour les sources externes, les statuts de [consultation](02-referentiel-universitaire.md) et les contrôles ciblés du [registre scientifique](03-audit-scientifique.md) font foi. Les autres URL de bibliographie restent déclaratives. Les tests informatiques ne modifient pas l’état de validation scientifique.
