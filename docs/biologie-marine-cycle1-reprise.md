# Biologie marine — cycle I — dossier de reprise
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
