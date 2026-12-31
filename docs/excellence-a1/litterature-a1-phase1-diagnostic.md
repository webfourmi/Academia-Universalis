# Littérature mondiale et comparée · Année 1

## Phase 1 — Diagnostic de référence et point de reprise

**31 décembre 2026 — Diagnostic terminé sur une branche de travail. Aucune refonte de cours ni fusion.**

### Référentiel figé

- Dépôt `webfourmi/Academia-Universalis`, branche de publication `main`.
- Version de départ **V1.21.0**, commit [689dbe3](https://github.com/webfourmi/Academia-Universalis/commit/689dbe384407cd7175216dee391b1f6150847871). La tête de main consultée correspond exactement au commit audité. Aucun changement de contenu à réauditer.
- [Charte consolidée](../CHARTE.md), édition du 19 décembre 2026, notamment 4 septies, octies et nonies, ainsi que l'annexe du 1er décembre. Le PDF de charte lié dans l'application porte encore l'édition du 4 décembre. La divergence est confirmée par extraction du texte du PDF. D'après la section 9, le Markdown est la référence opérationnelle. La synchronisation du PDF est à traiter séparément selon le texte approuvé, sans réécrire la charte ; aucune modification normative durant ce diagnostic.
- Les documents de départ sont le rapport de 23 pages `Academia-Audit-Litterature-A1-V1.21.0.pdf` et son fichier de reprise `Academia-Litterature-A1-Reprise.md`. Ils sont conservés dans la bibliothèque du fondateur. Le diagnostic Git est autonome.

### Méthode de reproduction

Le diagnostic reproductible a été enregistré dans le commit [ac99c32](https://github.com/webfourmi/Academia-Universalis/commit/ac99c32a24d80a7ac18b5f228bc619642651036c).

Le script autonome `scripts/diagnostic-litterature-a1.cjs` charge les contenus et enrichissements dans l'ordre des scripts de la page, applique la charte et isole les fonctions réelles du lecteur et de l'export. Le substitut DOM extrait le texte ; il ne teste pas le stockage, le toucher ou la navigation effective. Il distingue les 36 cours obligatoires des trois compléments `achebe`, `tragedie`, `heian`. Il vérifie l'existence des sections visées dans les données et le total des barèmes des sept épreuves. L'estimation des commandes d'annotation repose sur le nombre de paragraphes contenus dans les sections et la logique actuelle de `heading.nextElementSibling`. Les défaillances structurelles arrêtent l'exécution ; le mode `--baseline` vérifie les chiffres de référence, y compris les anomalies.

```sh
# Depuis la racine du dépôt, sur la version auditée
node scripts/diagnostic-litterature-a1.cjs --baseline
# Recalcul après correction : retirer --baseline pour ne pas exiger les anciens écarts.
node scripts/diagnostic-litterature-a1.cjs > diagnostic-litterature-a1.json
```

Le test du diagnostic avec et sans le drapeau donne des JSON identiques sur V1.21.0. Le script ne modifie aucun fichier du dépôt, hormis le fichier de sortie si l'utilisateur redirige la sortie standard.

### Indicateurs reproduits

| Mesure | Valeur de référence | Interprétation et réception future |
|---|---:|---|
| Cours obligatoires / compléments | 36 / 3 | Conserver les identifiants, les six cycles de six et les trois compléments |
| Sections / paragraphes du corps | 260 / 286 | 26 paragraphes sans commande propre, cycle I ; tous les paragraphes éligibles devront recevoir une commande |
| Questions / bonne réponse unique la plus longue | 180 / 144 | 12 séries de 5/5 ; éliminer les indices systématiques de longueur et de position, relire chaque distracteur |
| Applications | 30 | Le formulaire n'a pas de renvoi dédié vers une section ; ajouter une cible précise et vérifier les 150 cibles actuelles |
| Encadrés littéraires / dans l'export | 46 / 0 | Conserver les encadrés, leurs attributions et leurs références dans la copie autonome ; tester la PWA séparément |
| Quiz corrigés dans l'export | 180 | Préserver l'existant |
| Tables pédagogiques | 36 | Légendes, alternatives textuelles, représentation utile à l'exercice selon 4 septies |
| Références principales / URL distinctes | 84 / 76 | Essentiel 29, Universitaire 52, Recherche 3 ; aucun quota par niveau |
| Fiches vidéo structurées | 0 | Sélectionner des médias utiles et libres d'accès seulement si pertinents, avec consigne et retour corrigé |
| Glossaire | 115 entrées de leçons | Préserver et préciser les définitions |
| Laboratoires intégrés / listés au Campus | 36 / 0 | Les faire remonter dans le Campus sans duplication |
| Ateliers / séminaires au Campus | 41 / 36 | Conserver les accès existants |
| Épreuves | 7, sur 20 chacune | 6 examens et dossier annuel ; distinguer entraînement et examen, conserver deux notes |

Le registre documentaire de l'audit initial comporte 95 destinations distinctes (bibliographies, encadrés et documents commentés), dont 76 pages identifiables, 18 vérifications non concluantes et une redirection générale Cambridge. Il est repris comme état documentaire de départ, pas comme une nouvelle mesure réseau de la phase 1. Les 18 résultats non concluants ne démontrent pas un lien mort. La conformité des éditions, des passages et des droits reste un contrôle éditorial de phases 4 et 5.

### Matrice de conformité

| Exigence de la charte | État observé à cette phase | Suite |
|---|---|---|
| §4, 4 bis — rigueur, objectifs, progression, structure | Objectifs, prérequis, chapitres, dossiers, activités corrigées, bibliographie, séminaires et révision structurés ; présence vérifiée, profondeur inégale | Phases 3–5 ; vérifier chaque objectif et la suffisance du dossier |
| §4 ter — documents authentiques et droits | Documents commentés et encadrés présents ; droits et repères d'édition à consolider selon le registre | Phases 4–5 ; identifier provenance, traduction, repères, droit d'usage et alternative |
| §4 quater — autonomie, alignement, corrigés, navigation | 30 applications sans renvoi dédié ; 150 renvois structurels existants ; extraits et consignes parfois insuffisants | Phases 2–4 ; résoudre avec les seules pièces du cours, cible et explication par item |
| §4 quinquies, sexies — apprentissage actif, qualité rédactionnelle | Enquêtes présentes, 46 encadrés ; 11 cours prioritaires, 17 à consolider, 8 à affiner selon l'audit | Phases 4–5 ; texte de référence, lecture guidée, transfert et rappel |
| §4 septies — lecture progressive et illustrations | 26 paragraphes sans commande propre, export incomplet ; parcours commun et niveaux à vérifier, tableau par cours | Phases 2, 5, 7 ; identité des données, retour aux passages, lisibilité mobile et hors ligne |
| §4 octies — vidéothèque | Aucune fiche vidéo littéraire structurée ; des références externes existent | Phase 5 ; médias facultatifs avec objectif, durée et travail de retour |
| §4 nonies — niveaux documentaires | 84 références classées, 3 de niveau Recherche ; pas de quota requis | Phase 5 ; cohérence du registre, accès et numérotation |
| Annexe A — correction formative | 144 bonnes réponses uniques les plus longues, sept égalités de longueur maximale | Phase 3 ; distracteurs plausibles, justification des erreurs, remédiation ciblée |
| §11 — Campus et notes | 36 laboratoires non remontés, sept plans de correction ouvrables avant tentative selon `syntheses.js`, champs pour deux notes présents | Phases 2 et 6 ; tests sur profil vierge, révision, carnet et restauration |
| §8–10 — gouvernance, traçabilité, validation | Présente branche, aucun changement des cours, charte PDF signalée | Vérifier les résultats sur navigateur et sur téléphone avant toute fusion ; pas de certification externe |

### Registre des 36 cours

A = reprise prioritaire du fond, B = consolidation, C = ajustement ciblé. Q = bonne réponse unique la plus longue sur 5, P = nombre de paragraphes sans commande propre estimé, E = encadrés présents au lecteur. Les défauts communs sont traités aussi sur les cours C.

| N° | Cycle | Identifiant stable | Priorité | Q | P | E |
|---:|---:|---|:---:|---:|---:|---:|
| 01 | 1 | `intro-litterature` | B | 2/5 | 4 | 1 |
| 02 | 1 | `genres-litteraires` | B | 4/5 | 3 | 3 |
| 03 | 1 | `odyssee` | C | 3/5 | 5 | 1 |
| 04 | 1 | `fable` | B | 5/5 | 6 | 2 |
| 05 | 1 | `japon-heian` | A | 3/5 | 3 | 1 |
| 06 | 1 | `commentaire-litteraire` | B | 4/5 | 5 | 1 |
| 07 | 2 | `gilgamesh-enheduanna` | B | 4/5 | 0 | 1 |
| 08 | 2 | `mahabharata-ramayana` | A | 4/5 | 0 | 1 |
| 09 | 2 | `ovide-marie-france` | C | 5/5 | 0 | 1 |
| 10 | 2 | `nuits-recit-cadre` | C | 4/5 | 0 | 2 |
| 11 | 2 | `soundiata-oralite` | A | 4/5 | 0 | 2 |
| 12 | 2 | `popol-vuh-oceanie` | B | 4/5 | 0 | 1 |
| 13 | 3 | `langage-poetique` | C | 3/5 | 0 | 2 |
| 14 | 3 | `sappho-sor-juana` | B | 4/5 | 0 | 1 |
| 15 | 3 | `li-bai-du-fu` | B | 5/5 | 0 | 1 |
| 16 | 3 | `rumi-hafez-darwich` | B | 4/5 | 0 | 1 |
| 17 | 3 | `basho-hwang-jini` | A | 5/5 | 0 | 1 |
| 18 | 3 | `baudelaire-harjo-bacon` | A | 5/5 | 0 | 1 |
| 19 | 4 | `antigone-conflit` | C | 4/5 | 0 | 1 |
| 20 | 4 | `hamlet-monologue` | B | 5/5 | 0 | 1 |
| 21 | 4 | `tartuffe-table` | C | 4/5 | 0 | 2 |
| 22 | 4 | `zeami-no-atsumori` | B | 4/5 | 0 | 1 |
| 23 | 4 | `kalidasa-pansori` | A | 5/5 | 0 | 1 |
| 24 | 4 | `soyinka-dramaturgies` | A | 5/5 | 0 | 1 |
| 25 | 5 | `cervantes-quichotte` | B | 5/5 | 0 | 1 |
| 26 | 5 | `austen-sand` | B | 5/5 | 0 | 1 |
| 27 | 5 | `cao-xueqin-pavillon` | A | 1/5 | 0 | 1 |
| 28 | 5 | `mahfouz-el-saadawi` | A | 3/5 | 0 | 1 |
| 29 | 5 | `dostoievski-woolf` | C | 4/5 | 0 | 2 |
| 30 | 5 | `grace-wendt` | A | 5/5 | 0 | 1 |
| 31 | 6 | `han-kang-memoire` | B | 2/5 | 0 | 2 |
| 32 | 6 | `luxun-cho` | B | 4/5 | 0 | 1 |
| 33 | 6 | `achebe-salih` | B | 4/5 | 0 | 1 |
| 34 | 6 | `borges-marquez-morrison` | A | 3/5 | 0 | 1 |
| 35 | 6 | `shelley-tolkien` | C | 4/5 | 0 | 1 |
| 36 | 6 | `leguin-wright` | B | 5/5 | 0 | 2 |

Les 11 priorités de fond sont les cours 5, 8, 11, 17, 18, 23, 24, 27, 28, 30, 34. Les 12 séries à reprendre en premier pour les QCM sont 4, 9, 15, 17, 18, 20, 23, 24, 25, 26, 30, 36. Les deux ensembles sont distincts et se recoupent sur 17, 18, 23, 24, 30.

### Tests et preuves de phase 1

La copie locale du cache obligatoire (203 fichiers) a été contrôlée avec les empreintes des blobs du commit GitHub, aucun fichier obligatoire absent ni altéré. Les documents facultatifs sans rapport avec la littérature ne sont pas tous présents. Dix suites statiques ciblées relancées après récupération de leurs dépendances au même commit, toutes avec code de sortie 0.

- `node tests/literature-content-format.cjs` — OK.
- `node tests/literature-cycle2.cjs` — OK.
- `node tests/literature-cycle3.cjs` — OK.
- `node tests/literature-year1.cjs` — OK.
- `node tests/videos.cjs` — OK.
- `node tests/a1-programmes.cjs` — OK.
- `node tests/document-levels.cjs` — OK.
- `node tests/excellence-reception-a1.cjs` — OK.
- `node tests/excellence-transfer.cjs` — OK.
- `node tests/excellence-journal.cjs` — OK.

- `node scripts/diagnostic-litterature-a1.cjs --baseline` — OK, décomptes conformes.
- `node scripts/diagnostic-litterature-a1.cjs` — OK, sorties identiques via `cmp`.
- Les neuf suites navigateur locales ciblées n'ont pas démarré : le lanceur Chromium existe mais l'exécutable /usr/lib/chromium/chromium manque. Cela concerne les suites d'annotations, cycles éditoriaux II et fin A1, enquêtes humanités, littérature-psychologie, littérature cycles II et III, littérature année 1. Aucune assertion navigateur locale déclarée réussie.
- [Contrôles GitHub sur le commit de référence, exécution 52781391356](https://github.com/webfourmi/Academia-Universalis/actions/runs/52781391356) : statique et navigateur réussis, avec exécution explicite de npm run test:static et npm run test:browser. [Exécution précédente](https://github.com/webfourmi/Academia-Universalis/actions/runs/52766961297) également réussie.
- Ces résultats CI portent sur la V1.21.0 avant la création de la branche. Les défauts reproduits ne constituent pas une régression nouvelle ; les tests existants ne certifient pas l'ensemble des critères pédagogiques. Pas de recette physique sur téléphone, de relecture indépendante, ni de mesure des acquis étudiants.

### Point de reprise après validation

**Prochaine phase : phase 2 — Sécuriser la lecture, complexité moyenne, Sol raisonnement moyen recommandé.** La phase 1 se termine avec ce diagnostic et son script. Les changements à venir sont à valider séparément, sans fusion avant l'accord de Webfourmi.

1. Repartir de la tête de cette branche et vérifier si main a avancé. Ne jamais écraser des travaux parallèles. Reproduire les écarts avec le diagnostic, sans `--baseline` si la version a changé.
2. Priorité aux annotations : dans `civilisations.js`, tester un chapitre du cycle I à plusieurs paragraphes par section. Conserver la clé historique du premier paragraphe, prévoir une clé stable pour les suivants. Vérifier édition, surlignage partiel, réouverture depuis le carnet, import/export et restauration, changement de niveau et conservation des anciennes données. Recette avec au moins deux paragraphes par section et un cas de surlignage tactile ; écarter les paragraphes de navigation.
3. Ajouter une cible textuelle dédiée aux 30 applications et tester le retour à l'objectif précis, de chacun des trois niveaux. Préserver les cinq résultats par leçon et les validations antérieures.
4. Mettre les 46 encadrés, titres, attributions et sources dans la copie autonome en gardant les 180 corrections existantes. Vérifier droits, absence de dépendance réseau pour les contenus nécessaires, accès PWA installée séparément.
5. Lier les 36 laboratoires littéraires aux espaces Campus sans doublon. Vérifier accès et retour au cours.
6. Écrire les tests de comportement avant les changements, puis exécuter les suites existantes et les nouvelles sur un navigateur équipé. La réussite du mode `--baseline` après correctifs n'est pas attendue : recalculer les mesures et comparer avec les critères de réception ci-dessus, notamment le nombre de commandes et d'encadrés exportés.
7. Consigner le commit, les résultats effectifs, les écarts résiduels et le prochain point de reprise. Synchroniser le PDF de charte avec le Markdown après décision sur la publication du document. Ne pas modifier le fond des cours avant les phases éditoriales et ne pas fusionner sans validation.

Les phases suivantes sont prévues dans l'audit : 3 (QCM, haute, Astra élevé), 4 (11 cours prioritaires, haute, Astra élevé), 5 (25 autres cours et supports, moyenne, Sol moyen avec arbitrage Astra), 6 (examens, haute, Astra élevé), 7 (recette générale, moyenne, Sol moyen). Aucune de ces phases n'est engagée ici.
