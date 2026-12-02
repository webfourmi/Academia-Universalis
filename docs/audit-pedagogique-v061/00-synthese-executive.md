# Academia Universalis · Audit pédagogique V0.61.0

**Base vérifiée** : V0.60.4, commit `2eb57df81c84831119a604fea25a786cf1ec2395` de `main`. Audit du 2 décembre 2026.

**Décision éditoriale**. Le catalogue et les outils forment une base de travail pour l’enseignement autonome. L’année 1 reste incomplète dans les deux cursus. Les leçons, épreuves et preuves de maîtrise à compléter sont identifiées par discipline. Aucune matière n’a reçu de note globale sur 100 pour cette livraison. L’exactitude scientifique demande une relecture des affirmations et des sources au-delà des contrôles ciblés déjà réalisés.

| Périmètre | Résultat |
|---|---|
| Catalogue toutes années | 154 leçons uniques, 43 conteneurs de cours, 41 matières. 117 leçons en A1, 13 en A2, 12 en A3 et 12 en A4 selon leur affectation. A5 ingénieur entièrement en maquette pour ses leçons propres. |
| Comparaison internationale | 41 entrées dont des plans, syllabus, ressources et documents non accessibles. Périmètre et date de chaque consultation indiqués. |
| Contrôles scientifiques | 23 fiches d’observation rattachées à 35 leçons. Passage structurel sur l’ensemble des 154, 639 groupes de renvois dans le format commun. Aucune anomalie critique établie sur les cas examinés. |
| Évaluation pédagogique | 17 dossiers A1 et neuf critères notés sur 85. Sous-totaux entre 35 et 62 sur 85. Le résultat scientifique sur 15 et le total sur 100 restent non évalués. |
| Programmes à construire | 341 leçons ou séquences dans 78 unités, dont 117 existantes et 224 à créer. Chaque discipline prévoit objectifs, prérequis, lectures, activités, examens et temps de travail. |
| Cursus ingénieur | 63 références communes tous niveaux, 52 en A1 ingénieur réparties dans 14 unités. 615 h indicatives, dont 35 h AU-01. |
| État du robot AU-01 | Prototype et dossier technique, avec essais sur hôte et simulations. Réception physique et preuves par exigence à compléter. AU-02 à AU-05 sont planifiés. |

## Risques à traiter en priorité

1. **Rendre l’oral de mandarin évaluable**. Une réponse écrite à un pinyin affiché ne valide pas la perception des tons. Préparer un corpus audio local, des consignes d’écoute sans transcription affichée et un barème d’intelligibilité.
2. **Aligner les contrats d’informatique**. Le filtrage Python des distances ne contrôle ni la validité ni l’ancienneté mentionnées dans le cours. Isoler l’exemple pédagogique de filtrage numérique ou compléter le contrat et ses cas de test.
3. **Tracer les preuves d’AU-01**. Rattacher chaque calcul, simulation, essai hôte et mesure physique à son exigence. Les 615 h prévisionnelles et les 37 simulateurs ne donnent pas l’état de réception d’un robot physique.
4. **Préserver l’historique des révisions**. Les identifiants des questions intègrent aujourd’hui le texte. Toute reformulation doit conserver l’ancienne réponse et son historique, via un identifiant stable ou une correspondance testée.
5. **Renforcer la traçabilité**. Lier affirmation, passage, accès, droits et traduction. Développer des corpus primaires, des données vérifiables et des exercices inédits avec reprise après correction.

Les documents de référence joints et les deux fichiers mécatronique prioritaires étaient disponibles. Les sources web dont l’ouverture a échoué sont signalées dans le référentiel et l’audit scientifique. La charte demeure le point de référence pour une réception disciplinaire.

## Dossiers

| Livraison | Contenu |
|---|---|
| [Inventaire JSON](01-inventaire.json) et [CSV](01-inventaire.csv) | Catalogue, unités et projets. [Méthode](01-methode-inventaire.md). |
| [Référentiel universitaire](02-referentiel-universitaire.md) | Comparaison par discipline, accès et décisions pédagogiques. |
| [Audit scientifique](03-audit-scientifique.md) et [contrôles par leçon](03-controles-par-lecon.csv) | Anomalies, calculs, vérifications ciblées et périmètre. |
| [Grille d’évaluation](04-grille-evaluation.md) et [dossiers des 17 matières](matieres/README.md) | Notes argumentées, décisions et priorités. |
| [Programmes annuels](05-programmes-annuels.md) | Semestres, séquences, objectifs, lectures, activités, évaluations et charge. |
| [Cohérence des cursus](06-coherence-cursus.md) | 615 heures, liens interdisciplines et projets AU-01 à AU-05. |
| [Outils pédagogiques](07-audit-outils-pedagogiques.md) | Apports, limites et gestes d’apprentissage à tester. |
| [Feuille de route](08-feuille-de-route.md) | V0.62.0 à V0.71.0, critères de réception par version. |
| [Résultats des tests](09-resultats-tests.md) et [reprise](REPRISE.md) | Contrôles exécutés et prochain travail à engager après décision. |

Après validation de l’audit, commencer V0.62.0 par le dossier Irhoud, les états d’accès des publications, puis le passage des 16 leçons d’histoire existantes aux 36 séquences annuelles proposées. Réceptionner sur un document inédit et vérifier une sauvegarde ancienne.
