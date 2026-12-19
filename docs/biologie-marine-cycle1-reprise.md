# Biologie marine — cycle I — dossier de reprise
> Note du 19 décembre 2026. Le cadrage ci-dessous est historique. Les huit cours du cycle I et leur épreuve sont intégrés. Pour la lecture progressive et les vérifications, consulter [le dossier V1.3](v1.3-marine-reprise.md).

17 décembre 2026. Base observée : main V0.98.0. Branche de travail : biologie-marine-cycle1.
Statut : cadrage technique et audit scientifique partiel, pas de publication.

## Périmètre validé
Une matière de première année dans les cours généraux et un cursus spécialisé indépendant du parcours ingénieur, avec les mêmes identifiants de leçons et données d’apprentissage. 32 cours prévus en quatre cycles; seuls les huit cours du cycle I et leur examen sont rédigés dans la conversation, pas encore dans les fichiers de l’application.
1. L’océan, un monde vivant
2. La cellule marine
3. L’origine et l’évolution de la vie marine
4. Le plancton
5. Les algues et les plantes marines
6. Les invertébrés marins
7. Les poissons et les vertébrés marins
8. Les réseaux trophiques marins
Cycles II à IV : écosystèmes, stratégies du vivant, avenir de l’océan (à rédiger).
40 questions corrigées, huit séminaires /20 et un examen transversal /20 à transférer avec cours complets, objectifs, prérequis, synthèses, glossaires, atlas, activités et rappels. Ne pas remplacer les cours par des résumés.

## Diagnostic du code (lecture distante)
- index.html : V0.98.0, historique de versions généré et archives antérieures; CSP avec empreintes des scripts intégrés. Les matières générales utilisent raw, firstYearCourses, subjectCard, subjectIcons et installA1GeneralSupplements; ne pas déplacer les index existants.
- curriculum-data.js : objet curricula, validCurriculum/curriculumMode; modèle actuel mécatronique.
- curriculum.js : curriculumLesson référence key:id, locateLesson, lessonProgressKey; showCurriculum comporte une présentation codée pour cinq ans/dix semestres : généraliser la présentation sans altérer la mécatronique. Vérifier tous les chemins de sélection et les hypothèses spécifiques au parcours ingénieur.
- engineering-integration.js : installEngineeringCurriculum illustre le partage de leçons; ne pas intégrer la biologie dans le cursus ingénieur par défaut.
- campus-storage.js : stockage local clé au, validation du champ curriculum par validCurriculum; conserver clés, sauvegardes et récupération. Un seul identifiant stable par leçon dans les deux parcours.
- package.json : npm run test:static, npm run test:browser, npm test, npm run release:check; génération release:prepare et release:generate; tests/run-all.cjs découvre les suites statiques et navigateur.
- Lecture des fichiers ci-dessus réussie; aucun test d’exécution lancé à cette phase.

## Audit éditorial partiel (sources consultées le 17/12/2026)
- Cours 2 : Smyth et al. 2019, PMID 31873658, https://pubmed.ncbi.nlm.nih.gov/31873658/ : pics de taille de Prochlorococcus 0,75 ± 0,25 et 1,75 ± 0,25 µm confirmés; inclure les incertitudes.
- Cours 3 : Dickinsonia, Bobrovskiy et al. 2018, https://researchportalplus.anu.edu.au/en/publications/ancient-steroids-establish-the-ediacaran-fossil-dickinsonia-as-on/ ; vérifier et conserver DOI 10.1126/science.aat7228 (article original), distinguer les commentaires associés. Recalculer le calendrier terrestre et préciser les limites des biomarqueurs.
- Cours 5 : Ruiz et al. 2018, PMID 29102072, https://pubmed.ncbi.nlm.nih.gov/29102072/ : référence confirmée; contrôler chiffres précis de l’expérience dans le texte original.
- Cours 8 : Estes et Duggins 1995, https://pubs.usgs.gov/publication/1007935 : référence et rôle des loutres confirmés; ne pas universaliser le résultat.
- Tous les cours : recontrôler chaque DOI et donnée chiffrée, compléter métadonnées et droits des documents. Liens vers originaux si droits incertains; ne pas copier les images de recherche non attribuées. Vérifier l’alignement objectif/question/correction, la cohérence des schémas, le temps de lecture et les trois niveaux.
- Relecture indépendante non réalisée; aucune prétention de validation externe.

## Point de reprise précis
1. Achever la vérification bibliographique et éditoriale des huit leçons. Récupérer leur texte complet depuis la conversation; conserver toutes les activités et corrections. Préparer un registre des sources et décisions.
2. Examiner locateLesson, catalogues campus, bibliothèques, badges de cursus, navigation, recherche, planning, quiz, glossaire et registre des ressources hors ligne. Ajouter un catalogue biologie-marine et des IDs stables; adapter le sélecteur de parcours de manière additive.
3. Intégrer d’abord le cours 1 comme pilote complet et ses tests; vérifier double accès et persistance, puis cours 2 à 8 et examen. Prévoir alternatives accessibles aux simulateurs et fonctionnement hors ligne sans services payants.
4. Exécuter npm run test:static, npm run test:browser, npm run release:check après génération; tester migration avec données antérieures, changement de cursus, progression commune, notes initiales/révisées, mobile, hors ligne et journal de versions.
5. Commits de phase avec résultats des tests et mise à jour de ce dossier. Ne fusionner qu’après réussite des tests et réception. Ne pas fixer une version finale avant vérification de main au moment de la publication.

Aucun paiement. Aucun changement de code ni de main dans cette phase.

## Phase 2 — contrôle des publications principales et des données (17/12/2026)

Consultation documentaire des références principales des huit cours. Articles en anglais, sauf chronologie ICS en français; accès aux résumés publics ou textes ouverts indiqués. Pas de reproduction des figures ou du texte des publications. Les corrections ci-dessous doivent être appliquées aux leçons lors du transfert; aucun fichier de leçon n'est encore créé.

| Cours | Référence vérifiée | Résultat et décision |
|---|---|---|
| 1 | de Vargas et al., Science 2015, DOI 10.1126/science.1261605, https://pubmed.ncbi.nlm.nih.gov/25999516/ (résumé) | 334 communautés fractionnées par taille, diversité extrapolée d'environ 150 000 OTU; environ un tiers non assignable aux groupes eucaryotes connus. OTU ≠ espèce identifiée; étude de la zone éclairée, pas de tout l'océan. Lien de l'image satellite du cours 1 à recontrôler. |
| 2 | Smyth, Tarran, Sathyendranath, Applied Optics 2019, DOI 10.1364/AO.58.008802, https://pubmed.ncbi.nlm.nih.gov/31873658/ (résumé) | Prochlorococcus : pics de diamètre 0,75 ± 0,25 et 1,75 ± 0,25 µm; Synechococcus : ~1,5 à 2,25–2,50 µm selon régions. Ne pas généraliser à toutes les populations. |
| 3 | Bobrovskiy et al., Science 2018, DOI 10.1126/science.aat7228, https://pubmed.ncbi.nlm.nih.gov/30237355/ ; Crockford et al., 2026, DOI 10.1038/s43247-026-03518-8, https://www.nature.com/articles/s43247-026-03518-8 ; https://stratigraphy.org/chart/?language=fr | Dickinsonia : argument par stéroïdes fossiles, ne date pas l'origine exacte des animaux. Grande Oxydation : début ~2,45 Ga, amplitude et trajectoire incertaines. ICS : limite Cambrien ~538,8 ±0,6 Ma. Calendrier fictif recalculé : 25 mars, 22 juin, 17 novembre, 18 novembre pour 3,5 Ga, 2,4 Ga, 558 Ma, 539 Ma. Conforme. |
| 4 | Clements et al., Annual Review of Marine Science 18 (2026), 301–326, DOI 10.1146/annurev-marine-121422-015330, https://pubmed.ncbi.nlm.nih.gov/40721213/ | Publication confirmée; synthèse, pas une expérience originale. Distinguer estimation du transport actif et mesure directe du flux global. |
| 5 | Ruiz et al., Marine Pollution Bulletin 134 (2018), 49–54, DOI 10.1016/j.marpolbul.2017.10.037, https://pubmed.ncbi.nlm.nih.gov/29102072/ ; Mass flowering... 2026, DOI 10.1038/s43247-026-03631-8, https://www.nature.com/articles/s43247-026-03631-8 (ouvert) | Vague de chaleur expérimentale six semaines, majorité des plants chauffés fleuris, aucun témoin, croissance foliaire réduite. Étude 2026 : floraison dans 76 % des 442 sites; association thermique, non bénéfice démontré du changement climatique. |
| 6 | Albertin et al., Nature 524 (2015), 220–224, DOI 10.1038/nature14668, https://www.nature.com/articles/nature14668 | 33 638 gènes codant des protéines prédits chez O. bimaculoides; pas une mesure de l'intelligence. |
| 7 | Correia et al., J Fish Biol 84 (2014), 872–884, DOI 10.1111/jfb.12304, https://projectseahorse.org/resource/the-use-of-a-non-invasive-tool-for-capture-recapture-studies-on-a-seahorse-hippocampus-guttulatus-population/ ; Watanabe et al., PNAS 2015, DOI 10.1073/pnas.1500316112, https://pmc.ncbi.nlm.nih.gov/articles/PMC4434765/ | 51 adultes et 55 juvéniles; 86,3 et 83,6 % de correspondances; 980 photos de terrain. Préciser que l'application au suivi interannuel concerne des animaux âgés d'au moins six mois. Endothermie musculaire rouge : vitesses de croisière et distances maximales annuelles de migration 2–3 fois supérieures selon comparaison phylogénétique; pas de causalité individuelle démontrée. |
| 8 | Compound-specific stable isotope analysis... Frontiers in Ecology and Evolution 2022, DOI 10.3389/fevo.2022.951047, https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2022.951047/full (tableau 1) ; Estes et Duggins, Ecological Monographs 1995, DOI 10.2307/2937159, https://pubs.usgs.gov/publication/1007935 | Corriger trois effectifs du graphique de la conversation. Ajouter erreurs standards et préciser estimations par acides aminés. Les cascades trophiques observées en Alaska varient entre sites. |

### Tableau corrigé du cours 8
Extrait du tableau 1 de la publication de 2022; position trophique moyenne estimée à partir des acides aminés, erreur standard (ES) telle que publiée, effectif n. Ne pas confondre avec la colonne fondée sur le contenu stomacal.

| Espèce | Position | ES | n |
|---|---:|---:|---:|
| Arenicola marina | 2,1 | 0,1 | 14 |
| Cerastoderma edule | 2,2 | 0,1 | 21 |
| Balanus crenatus | 2,4 | 0,2 | 13 |
| Carcinus maenas | 3,2 | 0,1 | 18 |
| Clupea harengus | 3,4 | 0,0 (arrondi publié) | 10 |
| Chrysaora hysoscella | 3,5 | 0,1 | 8 |

### Tests et réception de phase
- 8/8 cours : au moins une publication principale retrouvée et contrôlée.
- Vérification directe des six lignes du tableau trophique : trois corrections d'effectifs (11→21, 12→13, 14→18).
- Recalcul des quatre repères du calendrier géologique : conforme à l'arrondi au jour dans le cours.
- Lecture des points d'entrée : curriculum-data.js, curriculum.js, civilisations.js, a1-ingenierie-complement.js, navigation.js, campus-search.js, progression.js. Le mode, les références et les badges sont à généraliser; locateLesson doit retrouver le même cours dans les deux parcours.
- Limites : audit de toutes les références secondaires, droits d'images, conformité intégrale de la charte, texte complet des cours 1 et 2 et relecture indépendante restent à obtenir/contrôler. Aucun test applicatif exécuté; aucune intégration ni fusion.

### Prochain point de reprise
Transférer le texte complet du cours 1 (ne pas remplacer par un résumé), vérifier ses documents authentiques et son alignement objectifs/quiz/séminaire. Examiner le schéma exact d'une leçon existante et le catalogue allStudyCourses, validCurriculum, curriculumBadge, navigation et registre de précache. Préparer un pilote de contenu et une suite de tests; intégrer la matière générale et le parcours spécialisé seulement lorsque le pilote est complet. Conserver les IDs existants et la clé de stockage au. Aucun achat ni déploiement.

## Phase 3 — pilote technique : L’océan, un monde vivant
Statut : intégré sur la branche de travail, non fusionné, réception navigateur en attente. Aucun changement de main.

### Livrables
- `biologie-marine-data.js` : objet unique marineBiologyCourse, clé stable biologie-marine, première leçon ocean-monde-vivant, sept identifiants réservés pour le cycle I. Le texte initial mot à mot n’a pas été retrouvé : édition de reprise développée à partir du plan, des activités et des sources retrouvés, et non transcription. 12 sections, 9 sources, objectifs O1–O6, plan, 11 entrées de glossaire, quiz unique 5 questions /20, exercice corrigé après tentative, séminaire /20, recherche, 7 flashcards, deux simulateurs (pression et facteurs limitants).
- `a1-programmes.js` : ajout en fin des matières de l’année 1, index 8 sans renumérotation des anciens cours. La matière n’est pas déclarée achevée.
- `curriculum-data.js`, `curriculum.js` : mode biologie-marine, une année, quatre cycles, 32 leçons prévues. Le premier cycle contient huit références mais une seule leçon réellement disponible ; cycles II–IV annoncés sans contenu fictif. Le volume de 64 h est indicatif (2 h × 32). Pas de compétences ni d’examens ingénieur dans ce cursus. Badge propre.
- `civilisations.js` : réutilisation du moteur de quiz multi-questions, enregistrement par clé commune, score /20, renvois vers le cours, montage des modèles avec contrôles natifs. Comportement des vecteurs conservé.
- `campus.js`, `audit-tools.js`, `progression.js`, `planning-guidance.js` : distinguer mécatronique et biologie marine, éviter le tuteur et le projet robotique par défaut, classer les ressources dans Sciences et environnement. Les références du cours sont récupérées par le catalogue de bibliothèque existant.
- `index.html`, `sw.js` : script ajouté et précaché (166 ressources critiques, contre 165), aucune modification des scripts intégrés ni de leurs empreintes CSP. Version encore V0.98.0 sur la branche : ne pas incrémenter avant réception finale du cycle et rebase/contrôle de main.
- Sources du pilote contrôlées : OpenStax Aquatic Biomes ; NOAA lumière, pression et salinité ; NASA What are Phytoplankton ; OFB Posidonie ; NOAA Ocean Exploration photochemo ; de Vargas et al. 2015, PMID 25999516 ; NASA Bay of Biscay in Bloom, https://science.nasa.gov/earth/earth-observatory/bay-of-biscay-in-bloom-4491/ (Aqua/MODIS, acquisition 16 mai 2004, publication 18 mai). Liens vers originaux, aucune photographie copiée. Les modèles numériques sont explicitement fictifs ou approximatifs.

### Contrôles et résultats
- Analyse syntaxique des scripts modifiés dans l’environnement V8 : réussie.
- 16 assertions ciblées exécutées sur les sources réellement relues du dépôt avec contexte d’application simulé : catalogue et identifiants uniques, modes, 5 questions /20, renvois, barème, glossaire, citations, calculs, filtre, ouverture et progression commune, préservation des notes existantes, quatre cycles sans examens ingénieur. Réussies ; script enregistré dans `tests/biologie-marine.cjs` (commit 0a1c2dd).
- Contrôle statique : script externe présent, précache sans doublon et +1 ressource, scripts inline identiques.
- GitHub Actions : job static-checks réussi pour le commit 5fd83c9 (run 50167957556), puis pour 658e275 (run 50168308403, https://github.com/webfourmi/Academia-Universalis/actions/runs/50168308403). Ces résultats couvrent les tests statiques et le test C++ historique. Le job browser-checks était encore en cours lors de la consultation, pas de résultat final affirmé. `tests/biologie-marine-browser.cjs` (658e275) vérifie les contrôles du laboratoire, le quiz, les deux accès, les notes et résultats, la mécatronique et le hors ligne sur viewport mobile. Dernier ajustement campus/bibliothèque : 20367c5 ; ses tests CI doivent encore être contrôlés. Le clonage direct depuis le conteneur a échoué (DNS réseau) ; pas de suite Playwright locale exécutée.
- Le passage d’un cours existant à un nouveau mode est vérifié dans un contexte simulé, pas encore validé par le navigateur réel. Relecture indépendante et droits d’images non validés.

### Reprise immédiate
1. Lire les workflows GitHub Actions du dernier commit de biologie-marine-cycle1. Contrôler particulièrement `npm run test:static`, `npm run test:browser`, `tests/biologie-marine-browser.cjs`, `npm run release:check`. En cas d’échec, lire les logs, corriger sur la branche et relancer.
2. Confirmer le pilote sur navigateur : double accès, navigation arrière, score et historique du quiz, séminaire, notes, planning, campus, recherche, bibliothèque, mode ingénieur, hors ligne et restauration des données antérieures. Vérifier visuellement les écrans à 320 et 390 px.
3. Récupérer et transférer les sept autres cours et leur examen avec leurs IDs réservés. Pour les textes non récupérables mot à mot, le signaler ; conserver les contenus complets et activités, ne pas les réduire à un sommaire. Appliquer le tableau de corrections de phase 2. Ajouter simulateurs et tests par lot.
4. Mettre à jour le programme et la version (numéro déterminé après vérification de main) par le générateur officiel, préserver l’historique et exécuter les suites complètes avant fusion. Pas de publication du pilote seul.

## Phase 4 — réception du pilote et intégration des cours 2 à 4
Statut : quatre leçons présentes sur la branche, réception complète du lot 2–4 non encore acquise. Aucun changement de main.

### Réception de la phase 3
- Commit 1ac2924 : workflow 50168581081, https://github.com/webfourmi/Academia-Universalis/actions/runs/50168581081 ; terminé avec succès.
- Jobs static-checks et browser-checks réussis, y compris npm run test:static, test C++ historique et npm run test:browser. Le lanceur tests/run-all.cjs exécute les contrôles de génération/version/CSP et découvre les fichiers de test statiques et navigateur. Le pilote (double accès, notes, quiz, modèles, changement vers mécatronique et hors connexion sur 390 px) passe sa suite dédiée. Pas de réception visuelle manuelle ni de validation scientifique indépendante.

### Livrables de la phase 4
- 77612d8 : trois leçons développées ajoutées à biologie-marine-data.js, sans changer l'identifiant ni l'ordre du pilote. Le texte intégral des versions conversationnelles n'a pas été retrouvé : éditions de reprise à partir des plans détaillés et des études identifiées. Ce ne sont pas des transcriptions. Toutes comportent objectifs O1–O6, plan, cours, document, exercice, corrigé, cinq questions et leurs renvois, séminaire sur 20, glossaire, dix flashcards, rappel et travail de recherche.
- Cellule marine : 12 sections, étude Smyth et al. 2019 avec incertitudes publiées ; atelier d'osmose sur pomme de terre ; modèles géométrique (S/V = 6/a) et osmotique qualitatif.
- Origine et évolution : 12 sections, modèle de sélection, calendrier géologique, documents ROM et ICS, étude de Bobrovskiy et al. 2018 sur Dickinsonia, atelier d'empreintes. 538,8 ±0,6 Ma selon la charte ICS actuelle. cdb8246 : ajout de la synthèse Crockford et al. 2026 sur la Grande Oxydation (DOI 10.1038/s43247-026-03518-8).
- Plancton : 13 sections, documents NASA (Dueling Blooms, 2014), revue Clements et al. 2026 (type de publication explicitement distingué d'une étude originale), étude Tara Oceans, modèle de migration et de transfert du carbone. Les données numériques de simulation ne sont pas des observations.
- Bibliographie recontrôlée : PMID 31873658, 30237355, 40721213 ; OpenStax ; NOAA ; NASA ; WHOI ; ROM (galerie Burgess Shale) ; ICS ; revue Crockford 2026. Images conservées sous forme de liens ; droits de reproduction et revue indépendante restent à traiter. Les sources publiques non reproduites peuvent exiger une connexion. Le cours 4 conserve un atlas documentaire lié plutôt que les images initiales de la conversation.
- Les laboratoires des trois leçons ont été ajoutés dans le fichier de données déjà précaché. Aucun nouvel actif ni changement de format de stockage ; le catalogue et les deux parcours partagent les mêmes objets.

### Tests et résultats
- 18 assertions directes V8 réussies sur les données du lot (ordre des IDs, 4× quiz/barèmes/citations, cinq modèles numériques).
- 2d75c49 : suite tests/biologie-marine.cjs mise à jour. Exécutée avec adaptateur mémoire sur les fichiers réellement relus de la branche : 16 contrôles antérieurs et assertions du lot réussis. Vérification du cube 4 µm (S/V 1,5), flux osmotique dans les trois situations, sélection à 5 générations ~96,97 %, migration 800 m, export 12,8 unités.
- fe0f4e0 : suite navigateur étendue aux leçons 2–4 (curseurs, quiz /20, persistance après rechargement hors ligne).
- Workflow 50174618743 (fe0f4e0) : static-checks réussi, browser-checks en cours à la dernière consultation. Workflow 50174681753 (cdb8246) : en cours, réception non affirmée. Aucun test visuel manuel.
- Version du dépôt non incrémentée. Aucune fusion, aucun achat.

### Point de reprise
1. Consulter les workflows du dernier commit de la branche et contrôler les suites navigateur/statiques du lot 2–4. Corriger les échecs réels et enregistrer les résultats.
2. Intégrer le lot 5–8 en respectant les IDs réservés : algues-plantes, invertebres, poissons-vertebres, reseaux-trophiques. Reprendre les textes conversationnels complets si accessibles ; sinon documenter une édition développée de reprise. Appliquer le tableau de correction des effectifs du cours 8. Chaque cours : cinq questions /20, séminaire, sources, laboratoire et tests.
3. Intégrer l'examen final transversal (8 QCM + analyse 6 points + synthèse 6 points) dans les deux parcours, avec conservation des résultats, notes initiales/révisées et corrections ; contrôler campus, glossaire, planning, annotations, bibliothèque, accès hors ligne, historiques et compatibilité avec la mécatronique.
4. Réception complète du cycle, contrôle de main, génération officielle de la nouvelle version préservant le journal, tests complets et fusion seulement si validée.


## Phase 5 — cours 5 à 8 intégrés (18/12/2026)

### Réception de la phase 4
Workflow 50174816298, commit fcea974 : terminé avec succès, les jobs static-checks (y compris C++ historique) et browser-checks réussis. Lien : https://github.com/webfourmi/Academia-Universalis/actions/runs/50174816298.

### Livrables de la phase 5
- fa345e6 : données des quatre nouvelles leçons (algues-plantes, invertebres, poissons-vertebres, reseaux-trophiques), 12 sections chacune, respectivement 1 204, 1 087, 1 137, 1 271 mots de sections. Chacune comporte 6 objectifs, 3 niveaux, prérequis, plan, schéma/tableau, document, exercice et correction, 5 questions /20, barème du séminaire /20, glossaire, 10 flashcards, rappel et travail de recherche. Les éditions développées suivent le dossier et les références retrouvés, non une transcription mot à mot des cours initiaux indisponibles.
- Les algues et plantes marines : diversité, thalles et organes, pigments, atténuation lumineuse, kelps, herbiers, carbone bleu, floraison ; comparer l'expérience Ruiz et l'enquête 2026 ; laboratoire I/I0.
- Invertébrés marins : porifères, cnidaires, mollusques, annélides, arthropodes, échinodermes, cténophores, tuniciers ; plans corporels et fonctions, clé de détermination, étude génomique du poulpe ; laboratoire de filtration.
- Poissons et vertébrés marins : parentés, respiration, osmorégulation, flottabilité, reproduction, convergence, endothermie régionale, photo-identification ; laboratoire Lincoln-Petersen, cas nuls et impossibles exclus, hypothèses explicitement indiquées.
- Réseaux trophiques : flux, positions trophiques, boucles, cascades, lecture isotopique ; tableau Wadden corrigé, six moyennes, ES et effectifs conformes au dossier de phase 2 ; laboratoire efficacité de transfert et régime mixte.
- Sources recontrôlées : Ruiz PMID 29102072 ; 2026 DOI 10.1038/s43247-026-03631-8 ; OFB Posidonie et herbiers ; NOAA kelp ; OpenStax chapitres 23, 28, 29 et 46 ; WoRMS ; Albertin DOI 10.1038/nature14668 ; Watanabe PMC4434765 ; Correia PMID 24502668 ; Frontiers DOI 10.3389/fevo.2022.951047 ; Estes et Duggins DOI 10.2307/2937159. Aucun visuel externe copié. Les données numériques des laboratoires sont fictives. Relecture scientifique indépendante et contrôle iconographique exhaustif non réalisés.
- 80ed626 : libellé du programme général actualisé ; 8/8 cours disponibles sur la branche, 40 questions corrigées, huit séminaires, quatre cycles annoncés dont II–IV non rédigés. Examen final non encore intégré. Identifiants, architecture, précache et stockage existants conservés, pas de publication.

### Tests
- 48 assertions V8 directes sur les 8 cours et nouveaux modèles : réussies (IDs, questions, renvois, barèmes, citations résolues, ressources, lumière, capture, cas limites, énergie et position trophique).
- e70c277 : suite statique étendue aux 8 leçons, aux quatre nouveaux modèles et aux six lignes du tableau scientifique. Exécution avec adaptateur mémoire sur les fichiers relus du dépôt : 16 contrôles ciblés, vérifications des huit leçons et contrôles du nouveau lot réussis.
- 7ad7093 : suite Playwright étendue aux quatre nouveaux modèles, quiz et sauvegardes après rechargement hors ligne ; syntaxe vérifiée. Workflow 50240852218 (commit 80ed626), https://github.com/webfourmi/Academia-Universalis/actions/runs/50240852218, static-checks terminé avec succès (npm run test:static) ; browser-checks en cours lors de la dernière consultation. Réception automatisée complète non encore confirmée. Pas de test visuel manuel.
- Version encore V0.98.0 sur la branche. Aucun achat ni fusion.

### Point de reprise précis
1. Consulter le workflow 50240852218 et celui du présent commit. Vérifier les logs si échec ; enregistrer résultats et corrections.
2. **Phase 6 : examen transversal sur 20** : 8 QCM (8 points), analyse de document (6), synthèse (6), réponses attendues, barème analytique, renvois aux huit cours. Étudier l'architecture existante des examens/projets écrits, réutiliser le moteur de stockage et de restitution, éviter les doublons. Rendre l'examen visible dans les deux parcours avec même identifiant et historique initial/révisé ; tests dédiés.
3. **Phase 7 : réception complète** : navigation retour, campus, glossaire, recherche, planning, bibliothèque, annotations, historique, quiz, examen, largeur 320/390 px et mode hors connexion, restauration des données, compatibilité mécatronique ; contrôle scientifique/editorial, droits et ressources. Vérifier main pour les éventuels changements intervenus.
4. Si réception complète réussie, préparer la version par le générateur officiel, conserver tout le journal des mises à jour, contrôler release:check et les suites complètes ; fusion seulement après réussite et conformité à l'autorisation de publication. Les cycles II–IV restent hors périmètre.



## Phase 6 — examen universitaire de biologie marine, cycle I (18/12/2026)

### Livrables
- Examen de 90 minutes : 8 QCM originaux couvrant chacun une des 8 leçons (8 points), analyse du tableau scientifique de la mer des Wadden (6 points), synthèse d’un scénario côtier (6 points). Document inclus dans la PWA via le tableau déjà vérifié de la leçon 8 ; DOI de l’article, correction analytique de chaque question et renvois aux leçons. Références Ruiz et Estes–Duggins recontrôlées. L’examen est une édition originale de reprise, non une transcription du texte antérieur indisponible.
- Un seul objet marineCycleOneExam enregistré dans a1GeneralWrittenProjects ; accès dans le programme général (cycle I, évaluations écrites) et dans le cursus spécialisé au cycle I. Intégration dans Travaux de synthèse, pas de nouvel écran ni nouveau système de stockage. Le premier rendu est conservé séparément du rendu révisé. Le QCM est calculé automatiquement ; l'analyse et la synthèse, notées chacune sur 6 avec un barème détaillé, sont évaluées par l'étudiant ou un correcteur : saisir la somme écrite /12, puis le total /20 est calculé.
- Les copies et notes utilisent les quatre clés existantes de format synthese:biologie-marine-cycle1-examen, -note-initiale, -revision, -note-revisee. Le Carnet et la progression les réutilisent ; le portfolio expose les deux scores sans duplication. Pas de modification libre des copies ou totaux depuis le Carnet (la note peut être ajustée depuis l’épreuve). Corrigé et révision accessibles après enregistrement de la première copie ; le second rendu n'est pas une nouvelle épreuve à l'aveugle. Le formulaire ne sauvegarde pas les brouillons non rendus ; la copie reste en place si la sauvegarde échoue.
- Navigation : route projects conserve le projet ouvert ; retour de lecture d'une leçon restaure l'épreuve. Tous les actifs restent dans leurs fichiers précachés. Aucun changement de la clé au, du schéma de backup, des 8 IDs de leçons ou de la version.

### Contrôles de phase
- Suite statique marine exécutée sur les fichiers relus de la branche avec adaptateur mémoire, y compris les 16 checks antérieurs, 8 leçons, tableau, modèles et nouvelles assertions de l'examen (couverture 8/8, barème 20, score 0–8, cas invalides, copies distinctes, note écrite 0–12 par demi-point, totaux /20, notes initiales/révisées et intégration) : réussie.
- Vérification syntaxique V8 des fichiers modifiés : réussie. Contrat de tests/a1-programmes.cjs recontrôlé : barème 20, question >65 caractères, correction >90.
- Playwright dédié étendu au premier rendu à 7/8 puis total 17,5/20, lecture des notes dans parcours libre, second rendu 20/20, copie initiale intacte, portfolio et rechargement hors connexion. Suite navigateur non exécutée localement ; CI à contrôler.
- Phase 5 : workflow 50240852218 et workflow 50240986256 : static-checks réussis, browser-checks en cours à la dernière consultation. Ne pas déclarer la réception complète réussie sans vérifier les conclusions.

### Reprise immédiate (phase 7, réception puis publication)
1. Consulter le workflow du commit contenant l'examen et les deux workflows précédents. Lire les journaux si échec, corriger sur la branche et relancer.
2. Tester de bout en bout les accès, mobile 320/390 px, persistance des copies/notes initiales et révisées, retour depuis le corrigé, progression, portfolio, Carnet, planning, campus, glossaire, recherche, bibliothèque, mode hors ligne, sauvegarde/restauration, non-régression des autres cours et de mécatronique. Réception manuelle, revue scientifique indépendante et contrôle des droits secondaires encore à effectuer.
3. Vérifier main au moment de publier, générer la nouvelle version par les scripts officiels en préservant l'historique, exécuter release:check et les suites complètes. Ne fusionner qu'après réussite et conformité à l'autorisation de publication. Les cycles II à IV restent à rédiger. Aucun achat ni déploiement à cette étape.

### Contrôle après commit
- Commit atomique 1ccec5f (10 fichiers) : workflow 50242016005, https://github.com/webfourmi/Academia-Universalis/actions/runs/50242016005, static-checks (npm run test:static) réussi ; browser-checks en cours, test navigateur pas encore lancé à la dernière consultation.
- Comparaison GitHub main → branche après commit : 30 commits en avance, 0 en retard, main à 4da03b1 ; vérifier de nouveau au moment de publier.
- Aucun merge et aucun déploiement. Reprendre par les résultats de la CI 50242016005 et du commit documentaire.

## Phase 7 — réception et version candidate V0.99.0 (18/12/2026)

### Diagnostic et corrections
- Workflow de phase 6 : 50242016005, job navigateur 154956612381, 74/75 suites réussies. Seul échec du test biologie-marine-browser : TypeError de filtrage du Carnet pour une copie verrouillée (absence volontaire du bouton Modifier). La première note 17,5/20, la révision 20/20 et le portfolio avaient déjà été vérifiés avant cet échec.
- notes.js : le filtre associe désormais la catégorie à la clé stable de la note, indépendamment du bouton d'édition et du tri chronologique. Les copies et notes d'examen restent verrouillées, tandis que les annotations ordinaires restent éditables.
- campus.js : huit entrées de biologie marine en amphithéâtre, liens des huit laboratoires vers l'activité interactive et du cabinet de recherche vers le travail de recherche ; séminaires et ateliers conservés. campus-search.js : index de toutes les références dédupliquées de la bibliothèque, avec leurs disciplines et titres de leçons ; accès direct à l'examen depuis le Carnet en conservant la route de projet. Règle CSS ciblée de largeur pour le formulaire d'examen.
- Candidat V0.99.0 généré par npm run release:prepare, sans réécriture du journal ni réinitialisation des données. Version main de référence V0.98.0, commit 4da03b19250206ab80b365d6d5cd71e26305fa9c. Baseline de migration supplémentaire depuis ce commit. Les cycles II–IV ne sont pas rédigés.

### Résultats effectivement obtenus
- npm run test:static : **32/32 suites réussies** sur la copie Git locale incluant la version candidate. Suite marine enrichie dans le contexte réel de la PWA : couverture des cinq espaces, ancrages, glossaire des huit leçons, toutes les sources reliées et sans doublons d'URL, restauration du stockage, catégories des notes verrouillées, portfolio et planning spécialisé. Les 16 contrôles ciblés précédents, les huit cours, tous les modèles et les barèmes restent validés.
- npm run release:check : réussi, 166 ressources critiques et 51 facultatives. node --check sur les deux suites navigateur modifiées et git diff --check : réussis.
- Tests navigateur enrichis : Carnet (filtre année/matière/mot-clé, notes verrouillées et éditables, ouverture des deux résultats), laboratoire et recherche depuis le campus, index bibliographique, largeur 320/390 px, migration depuis V0.98.0. **À exécuter en CI sur ce candidat.** L'environnement local ne dispose pas d'un Chromium exploitable ; le téléchargement Playwright standard a été refusé (HTTP 403). Ne pas assimiler les tests statiques à une réception navigateur ou visuelle.
- La relecture scientifique indépendante et le contrôle exhaustif des droits secondaires demeurent non réalisés. Voir les sources vérifiées et limites des phases 2–6. Aucun achat.

### Point de reprise
1. Consulter GitHub Actions pour le HEAD du commit de réception V0.99.0 de la branche biologie-marine-cycle1 ; attendre les deux jobs static-checks et browser-checks. En cas d'échec, lire le log exact, corriger, consigner le résultat et relancer.
2. Contrôler que main reste compatible et que la branche n'a pas changé entre réception et fusion. Ne pas fusionner si une suite est rouge, en attente ou absente. Une fois les contrôles concluants et la réception conforme à l'autorisation de publication, fusionner puis vérifier la CI de main, le journal et la PWA publiée.
3. Prochaine mission pédagogique, après validation : planifier le cycle II de biologie marine selon la charte ; ne pas lancer sa rédaction avant autorisation.
