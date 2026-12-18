# Audit de profondeur éditoriale — Academia Universalis V1.0

**Phase 1 — 18 décembre 2026.** Base vérifiée : main au commit `8aec8d2c5be8582022e7f24d97acb7564e4ddaee`, version 1.0.0. Aucun changement de cours, d’interface, de stockage, de version, ni publication. Cette phase est un constat, pas une certification scientifique.

## Référentiel
La charte fournie « Academia Universalis — Charte fondatrice et cahier des charges » (26 novembre 2026, compléments pédagogiques notamment du 27 novembre, fichier projet Charte_2026-11-29) exige un cours original progressif, en français, des sources fiables, des supports visuels, de la recherche commentée, des activités corrigées, un séminaire, une révision et un bilan éditorial. Les trois parcours durent 30–45 min, 1 h 30–2 h et 3–5 h. Le dossier directeur du 29 novembre 2026 demande de préserver cours et données. Décision validée le 18 décembre : prioriser le contenu, et non ajouter des cycles ni renvoyer les étudiants aux articles pour apprendre les bases. Repère proposé : 2 000 à 4 000 mots de théorie lorsque le sujet le justifie, adapté aux disciplines et sans remplissage artificiel.

## Méthode et limites
- Charge les scripts de index.html, exécute l’initialisation effective dans V8, inventorie tous les objets glossaryCourses() et vérifie leur égalité avec studyItems() et curriculumMathItems(). Aucune lecture des données utilisateur. Identifiants stables, une ligne par paire matière:leçon. Les cursus spécialisés partagent les mêmes objets ; ils ne sont pas ajoutés au total.
- Mesure les mots du corps des sections courantes, sans titres, URL, glossaire, bibliographie, contrôle éditorial ou prérequis explicitement identifiés par leurs titres. Composés avec tirets/apostrophes comptés comme un mot. Exclut exercices, corrigés, QCM, séminaires, textes d’interface et anciens passages repliés du cours de physique (physicsExplained.start). Pour les deux entrées vecteurs (math:math-a1-13 et mathematiques-appliquees:fonctions-vecteurs), compte le même dossier actif, pas l’archive. Ces deux entrées ont leur propre clé de navigation ; un dossier commun est donc compté deux fois dans le volume. Pour les mathématiques, nombre de mots de la méthode guide.method signalé à part ; d’autres compléments intégrés, tableaux, formules, code, figures, exemples contextuels, activités ou rappels ne sont pas comptés. Ce n’est ni le nombre total de mots affichés ni le temps réel d’apprentissage. Les langues et mathématiques exigent des critères qualitatifs adaptés.
- 4 classes de tri, non des notes de qualité : P1 <300 mots (ébauche très courte), P2 300–799 (synthèse), P3 800–1 999 (développé, à approfondir selon le sujet), P4 ≥2 000 (longueur indicative atteinte, à relire). Un cours long n’est pas automatiquement bon ; un cours court peut constituer une excellente activité ciblée mais ne remplace pas un chapitre autonome.
- QCM corrigés : compter les questions distinctes avec options, réponse valide et justification dans les structures du quiz réellement utilisées ; exception marine quizItems et dossier vecteurs. Ne pas compter les révisions adaptatives et les exercices comme QCM. Présence d’un glossaire, d’un exercice/corrigé et repère de barème = signal structurel seulement ; vérifier niveau de difficulté, échelle sur 20, exactitude, correspondance avec objectifs et autonomie sur chaque leçon lors de la réécriture.
- Pas de validation individuelle de la bibliographie, pas de relecture par expert indépendant, pas d’audit visuel navigateur ni test de compréhension par étudiant dans cette phase. Pour la future rédaction, ouvrir les sources originales, confirmer chaque affirmation, vérifier droits des images et distinguer données authentiques et simulations.

## Résultats
- **387 entrées de leçons ; médiane 398 mots, minimum 100, maximum 1841.** 81 ébauches, 276 synthèses, 30 développées, 0 à ≥2 000 mots. 357/387 = 92.2 % sous 800 mots.
- 347/387 entrées ont ≥5 QCM corrigés repérés ; 40 en ont moins de 5. 387 glossaires et 387 exercices/corrigés repérés ; 351 structures de barème repérées, sans vérification de leur pertinence ou échelle.

| Année catalogue | Entrées | Médiane | P1 | P2 | P3 | P4 | QCM ≥5 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 338 | 419 | 44 | 264 | 30 | 0 | 335 |
| 2 | 13 | 124 | 13 | 0 | 0 | 0 | 0 |
| 3 | 24 | 227 | 12 | 12 | 0 | 0 | 12 |
| 4 | 12 | 118 | 12 | 0 | 0 | 0 | 0 |

### Détail par matière

| Matière | Entrées | Médiane | P1 | P2 | P3 | P4 | QCM ≥5 |
|---|---:|---:|---:|---:|---:|---:|---:|
| histoire | 32 | 447 | 0 | 27 | 5 | 0 | 32 |
| antiquite | 4 | 440 | 0 | 4 | 0 | 0 | 4 |
| philosophie | 37 | 450 | 0 | 31 | 6 | 0 | 37 |
| litterature | 39 | 507 | 2 | 32 | 5 | 0 | 36 |
| physique | 40 | 328 | 13 | 27 | 0 | 0 | 40 |
| psychologie | 20 | 423 | 1 | 18 | 1 | 0 | 20 |
| economie | 20 | 354 | 6 | 14 | 0 | 0 | 20 |
| logique | 19 | 363 | 1 | 15 | 3 | 0 | 19 |
| chinois | 17 | 339 | 3 | 14 | 0 | 0 | 17 |
| biologie-marine | 8 | 1158 | 0 | 0 | 8 | 0 | 8 |
| methode | 12 | 343 | 2 | 10 | 0 | 0 | 12 |
| mathematiques-appliquees | 10 | 624 | 0 | 9 | 1 | 0 | 10 |
| informatique | 24 | 327 | 5 | 19 | 0 | 0 | 24 |
| conception-numerique | 4 | 628 | 0 | 4 | 0 | 0 | 4 |
| materiaux | 4 | 595 | 0 | 4 | 0 | 0 | 4 |
| electronique | 5 | 642 | 0 | 5 | 0 | 0 | 5 |
| genie-mecanique | 4 | 619 | 0 | 4 | 0 | 0 | 4 |
| anglais-technique | 3 | 505 | 0 | 3 | 0 | 0 | 3 |
| automatique | 1 | 272 | 1 | 0 | 0 | 0 | 0 |
| anthropologie | 2 | 127 | 2 | 0 | 0 | 0 | 0 |
| medievale | 1 | 131 | 1 | 0 | 0 | 0 | 0 |
| neurosciences | 1 | 154 | 1 | 0 | 0 | 0 | 0 |
| geopolitique | 1 | 123 | 1 | 0 | 0 | 0 | 0 |
| art | 2 | 104 | 2 | 0 | 0 | 0 | 0 |
| musicologie | 2 | 126 | 2 | 0 | 0 | 0 | 0 |
| religions | 1 | 117 | 1 | 0 | 0 | 0 | 0 |
| archeologie | 2 | 121 | 2 | 0 | 0 | 0 | 0 |
| ia | 2 | 124 | 2 | 0 | 0 | 0 | 0 |
| robotique | 14 | 399 | 2 | 12 | 0 | 0 | 12 |
| evolution | 1 | 122 | 1 | 0 | 0 | 0 | 0 |
| medecine | 1 | 125 | 1 | 0 | 0 | 0 | 0 |
| astronomie | 2 | 120 | 2 | 0 | 0 | 0 | 0 |
| finance | 1 | 109 | 1 | 0 | 0 | 0 | 0 |
| ecologie | 2 | 117 | 2 | 0 | 0 | 0 | 0 |
| ethique | 1 | 131 | 1 | 0 | 0 | 0 | 0 |
| ecriture | 1 | 116 | 1 | 0 | 0 | 0 | 0 |
| narratologie | 2 | 120 | 2 | 0 | 0 | 0 | 0 |
| jeu | 2 | 116 | 2 | 0 | 0 | 0 | 0 |
| bonheur | 1 | 128 | 1 | 0 | 0 | 0 | 0 |
| esthetique | 1 | 124 | 1 | 0 | 0 | 0 | 0 |
| applications | 2 | 117 | 2 | 0 | 0 | 0 | 0 |
| pedagogie | 2 | 110 | 2 | 0 | 0 | 0 | 0 |
| memoire-recherche | 1 | 120 | 1 | 0 | 0 | 0 | 0 |
| math | 36 | 333 | 11 | 24 | 1 | 0 | 36 |

### Cursus spécialisés (sous-ensembles, non additionnels)

| Cursus | Leçons identifiées | Médiane | P1 | P2 | P3 | P4 |
|---|---:|---:|---:|---:|---:|---:|
| biologie-marine | 8 | 1158 | 0 | 0 | 8 | 0 |
| mecatronique | 97 | 441 | 17 | 75 | 5 | 0 |

Certaines références ingénieur sont classées ailleurs dans le catalogue général (robotique notamment) : voir colonne route du TSV. Les semestres/cycles annoncés mais non référencés ne sont pas des cours audités. Pour les années 2–4, les matières d’ouverture du catalogue libre n’ont généralement qu’une ou deux leçons : ne pas les présenter comme des années complètes.

### Exemples vérifiés dans les données actives

- Tragédie · Antigone face à Créon (`litterature:tragedie`) : 191 mots de sections principales, 3 sections retenues.
- Physique · Travail et puissance (`physique:puissance`) : 203 mots de sections principales, 3 sections retenues.
- Neurosciences · Du neurone au signal (`neurosciences:ouverture`) : 154 mots de sections principales, 3 sections retenues.
- Anthropologie · Observer et interpréter (`anthropologie:ouverture`) : 124 mots de sections principales, 3 sections retenues.
- L’évolution humaine : un arbre, non une échelle (`histoire:evolution-humaine`) : 1822 mots de sections principales, 7 sections retenues.
- L’océan, un monde vivant (`biologie-marine:ocean-monde-vivant`) : 1465 mots de sections principales, 10 sections retenues.
- Vecteurs, trigonométrie et vitesse instantanée : décrire un mouvement (`math:math-a1-13`) : 1841 mots de sections principales, 7 sections retenues.

Les trois entrées littérature A1 achebe, tragedie, heian n’ont qu’une question corrigée repérée. Les huit leçons de biologie marine disposent bien de cinq questions chacune : l’ancien script inventaire-quiz.cjs n’incluait pas quizItems, ce nouvel inventaire le prend en compte. Le pilote historique et les vecteurs montrent une base plus développée, mais aucun texte principal mesuré n’atteint 2 000 mots. Cela ne signifie pas qu’un même lecteur ne dispose pas de documents et activités supplémentaires.

## Plan de refonte et conditions de réception
1. **Phase 2, pilote (complexité élevée).** Proposer en priorité le chapitre de physique « Puissance » (203 mots de lecture actuelle) : une situation réelle, définitions et unités, constructions mathématiques et hypothèses, raisonnement pas à pas, exemples contrastés, erreurs fréquentes, données commentées, limites, applications, synthèse et quiz. Le pilote doit servir de modèle ; ne pas le publier avant réception et validation du modèle. Choix de la physique proposé, pas imposé.
2. **Phase 3, première année (élevée).** Traiter en premier les 44 entrées P1 puis les 264 P2, regrouper par matière et par cycle pour éviter les recherches redondantes. Contrôler ensuite les 30 P3 et les compléments des cours existants. Ne pas multiplier les leçons ou le nombre de mots sans nécessité scientifique. Préserver les IDs, les indices/ancres de sections et annotations ; lorsque le texte change, conserver l’ancienne lecture ou une correspondance vérifiée.
3. **Phase 4, années 2–4 et parcours spécialisés (élevée).** Les 37 P1 des années supérieures sont des ébauches, auxquelles s’ajoutent 12 P2 de robotique. Reprendre les programmes selon la charte ; ne pas ouvrir de nouveaux cycles tant que les chapitres prioritaires ne satisfont pas le standard approuvé. Réutiliser les cours communs sans dupliquer les états.
4. **Phase 5, réception (élevée).** Relecture scientifique et pédagogique, achats interdits, lecture hors ligne, mobile, liens et sources, quiz (5 questions, justifications autonomes), exercices et séminaires, conservation des progrès, annotations et historique des versions. Si un lien est inaccessible, prévoir une alternative libre et l’expliquer. Tests statiques et navigateur sur la branche exacte avant toute fusion.

### Critère principal : autonomie de compréhension
Un étudiant peut expliquer chaque objectif, reconstruire le raisonnement, effectuer les exercices et comprendre la correction **sans ouvrir une ressource externe**. Les deux parcours Essentiel et Universitaire incluent un texte explicatif autonome ; le niveau Recherche invite à consulter et critiquer la source originale. Revoir la profondeur et le contenu avant de juger la longueur : formules démontrées en mathématiques, preuves et controverses en histoire, exemples et lectures commentées en littérature, corpus et écoute en langues. Rechercher un niveau universitaire accessible, non l’accumulation de mots. Le plan du cours doit rester navigable sur mobile.

### Point de reprise précis
- Phase 1 achevée après vérification du TSV, commit documentaire sur la branche `audit-profondeur-v1`. Reprendre depuis `docs/audit-profondeur-v1.md` et le tableau `docs/audit-profondeur-v1.tsv`.
- Avant rédaction : obtenir la validation utilisateur du chapitre pilote (phase 2). Recommandation économique : Sol raisonnement moyen pour inventaires et tests, Sol raisonnement élevé pour la rédaction scientifique et la vérification des preuves. Ne lancer aucun autre lot sans validation. Aucun achat ni changement de main.
- Commandes reproductibles : `node scripts/audit-profondeur.cjs --check` ; `node scripts/audit-profondeur.cjs --json` ; `node scripts/audit-profondeur.cjs --write` pour actualiser l’inventaire lors d’une phase ultérieure. Le TSV est une photographie de la V1.0.0, pas un fichier runtime.

### Tests de la phase 1
- Inventaire reproduit deux fois, comparaison TSV exacte : réussie ; 387 références uniques, couverture vérifiée contre studyItems et curriculumMathItems.
- Syntaxe du script et contrôle des espaces Git : réussis.
- npm run release:check : réussi (V1.0.0, 167 ressources critiques, 51 facultatives).
- npm run test:static : **37/37 suites réussies**, dont intégrité du journal V1 et données du catalogue. Pas de modification du runtime ; les suites navigateur n’ont pas été relancées pour cette phase documentaire.
