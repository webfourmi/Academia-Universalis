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
