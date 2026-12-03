# Informatique · Année 1 · V0.62.11

## Périmètre

L’audit pédagogique V0.61 recensait six leçons (trois sur Python et trois sur l’embarqué). Les six identifiants sont maintenus pour préserver progression et travaux. Le semestre Python passe à neuf leçons, dont six nouvelles : modules, exceptions et contrats, structures et index, CSV, comparaison des coûts, automatisation des tests. Le semestre embarqué conserve ses trois leçons d’introduction. Cette version ne prétend pas constituer une année complète de licence en informatique.

La page de la matière présente ces deux ensembles dans l’ordre pédagogique. Les six ajouts sont aussi référencés dans le semestre 1 de mécatronique. Chaque ajout fournit un cours, un exemple reproductible, un dossier, un quiz expliqué, un exercice, un TD, un séminaire avec barème et pistes, des notions et des révisions. Le dossier pratique Python (90 min) dispose d’un sujet et d’un corrigé, d’un barème /20 et d’une copie initiale et révisée conservées localement. Pas de notation automatique ni d’exécution du code saisi. Les ateliers utilisent des jeux synthétiques et ne commandent pas d’équipement.

## Point scientifique S15

Le rapport Python valide le champ distance en millimètres selon le contrat 0–4000 et renvoie aussi les rejets avec indice et motif. Le contrôle temporel, la fraîcheur et un éventuel indicateur de validité du capteur sont explicitement des contrats d’une autre étape. Le tri stable des doublons d’horodatage est traité séparément : ces paires ne permettent pas un quotient temporel lorsque Δt = 0. Le fichier CSV de l’exemple pédagogique impose son schéma et ne remplace jamais une absence par zéro.

## Sources et portée

- [Stanford CS106A](https://web.stanford.edu/class/cs106a/syllabus) : comparaison des objectifs d’introduction à la programmation, pas attribution du cours Academia à Stanford.
- [MIT 6.006, notes 1, 2 et 4](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/) : modèle de coût, structures et hypothèses de hachage.
- Documentation Python officielle : [modules](https://docs.python.org/fr/3/tutorial/modules.html), [exceptions](https://docs.python.org/fr/3/tutorial/errors.html), [collections](https://docs.python.org/fr/3/tutorial/datastructures.html), [CSV](https://docs.python.org/fr/3/library/csv.html), [unittest](https://docs.python.org/fr/3/library/unittest.html) et [tri stable](https://docs.python.org/3/howto/sorting.html). Les sites externes nécessitent une connexion ; les exemples et activités intégrés n’en nécessitent pas.

## Recette

- Tests statiques : catalogue, références et cours anciens, exécution des six programmes Python, schémas CSV, variante régressive volontaire, comptes des ateliers et barème.
- Recette navigateur : ouverture des neuf cours Python et des trois ateliers en simulation mobile, persistance du compte rendu et de l’épreuve, contrôle des bornes de note et fonctionnement hors ligne. Les tests de migration couvrent les caches et données d’étude antérieurs.
- Non attestés : relecture scientifique indépendante, test sur téléphone physique et correction de copies réelles. Aucun score global de conformité n’est attribué.
