# Informatique · Année 1 · V0.62.11

## Périmètre et preuves

L’[audit V0.61](audit-pedagogique-v061/matieres/informatique.md) recensait six leçons. Le programme conserve leurs identifiants, livre dix-huit leçons supplémentaires et organise les 24 leçons en quatre blocs et deux semestres. Le premier lot de la PR nº 75 contenait neuf cours de Python et trois d’embarqué ; la suite clôt le programme interne. Voir le [programme annuel](programme-informatique-annee1.md).

Les leçons disposent d’une question de départ, d’objectifs, d’un plan cliquable, d’éléments d’application corrigés et d’une synthèse. Les douze derniers ajouts comprennent chacun un programme original, un exercice et son TD argumenté, un quiz justifié, un séminaire avec pistes et barème, et des révisions. Dix ateliers numériques manipulent des modèles bornés, sans aucun code arbitraire exécuté ni équipement piloté. Deux travaux sur 20 (dossier Python et épreuve annuelle) conservent les copies initiales et révisées localement. Pas de correction automatique.

## Point scientifique S15

Le rapport Python valide le champ distance en millimètres selon le contrat 0–4000 et renvoie aussi les rejets avec indice et motif. Le contrôle temporel, la fraîcheur et un éventuel indicateur de validité sont une autre étape. Le tri stable préserve l’ordre relatif de deux horodatages égaux ; ces paires n’autorisent pas un quotient de différences lorsque Δt = 0. Le fichier CSV impose son schéma et ne remplace jamais une absence par zéro.

## Documentation et portée des sources

Des références d’origine sont citées et commentées dans les leçons : Stanford CS106A, MIT 6.006 et 6.004, documentation Python (dont csv, unittest, collections, struct et sqlite3), SQLite (clés étrangères), projet public WG14 N1570 (C11) et Arduino (exemple de temporisation non bloquante). Les liens publics sont consultables en ligne ; les contenus pédagogiques nécessaires sont intégrés dans la PWA. Les références soutiennent des notions et des choix de progression ; elles n’attestent pas l’équivalence d’un cursus. Les exemples et jeux de données sont originaux et synthétiques.

## Contrôles et limites

- Contrôles de structure et d’identité des 24 leçons, exécution des nouveaux programmes Python et compilation/exécution hôte des exemples C. Les tests vérifient des valeurs limites et distinguent rejet, absence et zéro.
- Recette mobile simulée : accès aux 24 leçons, ateliers et Campus ; test de la sauvegarde des deux évaluations et du carnet après rechargement hors ligne. Les tests PWA gardent les versions antérieures comme base de migration.
- Non attestés : relecture scientifique indépendante, test sur téléphone physique, correction de copies réelles et validation de matériel. Aucun score global de conformité n’est attribué.
