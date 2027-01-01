# Littérature A1 · Phase 2 — Sécuriser la lecture

31 décembre 2026 · Branche `litterature-a1-phase-1-diagnostic` · Corrections enregistrées ; réception ciblée réussie, seconde CI générale en cours au moment du bilan. Aucune fusion.

## Référence

Points de départ : [diagnostic de phase 1](litterature-a1-phase1-diagnostic.md), commit `4395857dc6aa4faf1d6c1f3f2ed2b83fcfa8839d` ; main V1.21.0 `689dbe384407cd7175216dee391b1f6150847871`. À l'ouverture de la phase, les deux références étaient inchangées.

## Correctifs et compatibilité

- **Annotations.** Les paragraphes issus de `renderLessonPlan` sont explicitement marqués et chacun reçoit sa commande. La logique commune s'applique également aux autres cours qui utilisent ce rendu. Les lecteurs spécialisés conservent leur comportement historique. Les retours au plan et les encadrés ne sont pas assimilés à des paragraphes du chapitre. Le premier paragraphe conserve exactement la clé `matiere:lecon:section` ; les suivants utilisent `:p2`, `:p3`, etc. Les signets historiques restent associés à la section. Le carnet reconnaît les deux formats, ouvre le paragraphe annoté et la commande correspondante, et permet le retour à la même fiche. Les données existantes ne sont ni déplacées ni réécrites. Pour une future réécriture, conserver les repères des paragraphes existants ou documenter et tester leur migration ; un changement d'ordre ne doit pas déplacer silencieusement une annotation.
- **Applications.** Une carte explicite des 30 leçons des cycles II à VI associe chaque question à l'index de section choisi d'après son texte. Le cours 36 propose en plus le retour au dossier commenté, car la question porte sur la présentation éditoriale. Les renvois fonctionnent par le mécanisme de navigation commun, indépendamment du parcours choisi. Les indices ne sont pas ajoutés aux tableaux de réponses : les signatures des questionnaires et leurs clés de stockage restent inchangées.
- **Export autonome.** Le même rendu d'encadrés que celui du lecteur est inséré à l'endroit correspondant du chapitre. Les paraphrases, analyses, attributions et liens déjà approuvés sont conservés sans importer les œuvres ou ressources externes elles-mêmes. Les renvois littéraires des quiz ciblent des identifiants propres à la leçon. Aucun script, lecteur tiers ou contenu distant injecté. Les ressources externes nécessitent toujours Internet ; distinguer la copie autonome et la PWA installée.
- **Campus.** Les 36 laboratoires du texte existants sont recensés dans Laboratoire par leur identifiant de leçon et leur unique destination. Le laboratoire reste dans son cours, avec une commande de retour au chapitre. Les clés des brouillons d'hypothèse et de révision sont identiques.
- **Version et charte.** Pas de nouvelle version publique ni de fusion à ce stade. Le PDF de charte daté du 4 décembre reste signalé comme antérieur au Markdown du 19 décembre ; sa synchronisation n'est pas comprise dans les quatre corrections validées.

## Résultats mesurés

`node scripts/diagnostic-litterature-a1.cjs` recalculé après corrections ; les contrôles structurels n'exigent plus les anciens défauts. `--baseline` reste réservé à la version de référence avant correction, puisque les anomalies sont intentionnellement résolues.

| Indicateur | Avant | Après |
|---|---:|---:|
| Cours obligatoires et compléments | 36 + 3 | 36 + 3 |
| Paragraphes éligibles sans commande (estimation structurelle) | 26 | 0 |
| Sections / paragraphes | 260 / 286 | 260 / 286 |
| Applications sans renvoi dédié | 30 | 0 |
| Encadrés dans export / lecteur | 0 / 46 | 46 / 46 |
| Corrections de quiz dans export | 180 | 180 |
| Laboratoires référencés au Campus | 0 | 36 |
| Ateliers / séminaires | 41 / 36 | 41 / 36 |
| QCM dont bonne réponse unique la plus longue | 144/180 | 144/180 |

Les 180 QCM, leurs justifications, les sections, références, activités, compléments, révisions et encadrés ont été comparés avant/après au niveau des données assemblées. En excluant exclusivement les deux nouvelles métadonnées de renvoi (`practiceQuizSection`, `practiceQuizDossier`), la représentation JSON du cours et les signatures des quiz (principal, application, compléments) sont identiques. SHA-256 commun `5fbd0b97afed6e930369d5fc5a83e1aff73e9e3b17ee3753e966298b4a830e7c`.

## Tests

Le nouveau test statique a été écrit avant correction : il échouait sur l'absence de marquage de tous les paragraphes. Il passe après modification et vérifie les 36 chapitres, les cibles explicites, la lecture des clés par le carnet, l'export complet, le décompte du Campus et la préservation des corrections.

Onze suites locales exécutées et réussies (code 0) :
- `node tests/literature-content-format.cjs` — OK.
- `node tests/literature-cycle2.cjs` — OK.
- `node tests/literature-cycle3.cjs` — OK.
- `node tests/literature-year1.cjs` — OK.
- `node tests/literature-phase2.cjs` — OK.
- `node tests/videos.cjs` — OK.
- `node tests/a1-programmes.cjs` — OK.
- `node tests/document-levels.cjs` — OK.
- `node tests/excellence-reception-a1.cjs` — OK.
- `node tests/excellence-transfer.cjs` — OK.
- `node tests/excellence-journal.cjs` — OK.

- `node scripts/diagnostic-litterature-a1.cjs` : réussi, indicateurs ci-dessus.
- Comparaison de la représentation des données assemblées, avant/après : empreintes rigoureusement identiques.
- Nouvelle suite `tests/literature-phase2-browser.cjs` : parcours des 36 leçons, 30 liens aux trois niveaux, annotation historique et deuxième paragraphe avec sélection partielle, carnet et retour exact, laboratoire, anciennes signatures de quiz, export/import de notes, restauration de sauvegarde complète, HTML autonome et PWA hors connexion. Le lancement local échoue avant la première assertion car `/usr/lib/chromium/chromium` manque. CI GitHub équipée de Chromium attendue ; aucune recette physique sur téléphone.
- Première CI sur le commit `5f73c27081db407372c72bdc99702fde34195114` : [run 53035033536](https://github.com/webfourmi/Academia-Universalis/actions/runs/53035033536), 69/69 suites statiques, 111/114 suites navigateur. Les trois échecs ont été analysés : deux suites historiques (`a1-enquetes-browser.cjs`, `excellence-humanities-inquiries-browser.cjs`) détectaient les nouveaux paragraphes comme des titres de section ; `literature-phase2-browser.cjs` choisissait un sélecteur HTML trop large dans le laboratoire. Correctif : préfixe des identifiants de paragraphe distinct (`lesson-paragraph-`), clés de stockage inchangées ; sélection par libellé précis du laboratoire. Le test statique verrouille désormais le préfixe. Seconde CI sur le commit `213980b05f425cd6ba495646c3533b9e79a990d7` : [réception ciblée 53038422469](https://github.com/webfourmi/Academia-Universalis/actions/runs/53038422469), trois suites sur trois réussies. Les deux suites historiques passent, ainsi que la suite spécifique phase 2 (36 cours, 3 niveaux, annotations tactiles simulées, sauvegarde/restauration, Campus et mode avion). Les 111 autres suites étaient déjà réussies sur le premier commit ; cela ne constitue pas un résultat de 114/114 sur une seule révision. 
- [Seconde CI générale 53038423140](https://github.com/webfourmi/Academia-Universalis/actions/runs/53038423140) : contrôle statique réussi (69/69), suite générale Chromium en cours lors de la rédaction. Le workflow ciblé temporaire est retiré après réception ; le workflow général est inchangé. Le présent commit de clôture ne modifie que la documentation et retire ce workflow temporaire. Vérifier la fin de la CI générale avant toute publication ou nouvelle phase.
- Les autres suites locales qui nécessitent un navigateur ne sont pas déclarées réussies sans exécution. Le workflow Academia checks est déclenché par push ; vérifier statique et navigateur sur le commit de correction.

## Point de reprise

**Phase 3 — Révision des 180 QCM, complexité haute ; Astra raisonnement élevé recommandé pour l'arbitrage rédactionnel, Sol faible pour les mesures.** Ne lancer qu'après validation de Webfourmi.

1. Vérifier la tête de cette branche et l'état de main. Lire en priorité ce fichier et le diagnostic de phase 1, vérifier le résultat final de la seconde CI générale et du commit documentaire, traiter toute anomalie détectée. Avant une éventuelle publication, effectuer une recette tactile sur téléphone réel et décider de la synchronisation du PDF de charte.
2. Les séries prioritaires de QCM sont celles des cours 4, 9, 15, 17, 18, 20, 23, 24, 25, 26, 30, 36. Les 144 bonnes réponses uniques les plus longues ne sont pas modifiées par la phase 2. Vérifier les distracteurs, leurs justifications et chaque cible, y compris le lien vers le dossier du cours 36.
3. Garder cinq questions distinctes par leçon, une justification par réponse et un renvoi vers la section exacte. Répartir les positions des bonnes réponses, tester les indices de longueur et les erreurs plausibles. Préserver les historiques de versions de quiz et les acquis antérieurs ; ne pas effacer de résultats.
4. Si les sections ou paragraphes sont déplacés lors des phases suivantes, vérifier la compatibilité des clés historiques des annotations, signets et renvois. Conserver l'ensemble des encadrés dans l'export et les liens Campus.
5. Enregistrer les commits, les tests et le prochain point de reprise. Aucune fusion avant validation de Webfourmi.
