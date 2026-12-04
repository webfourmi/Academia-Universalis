# Réception V0.64.0 · Histoire : épreuve annuelle sur corpus inédit

## Ce que mesure le nouveau sujet

Le dossier annuel antérieur (Uruk, Persépolis, Nukuleka) reste une **synthèse sur des documents étudiés**. Ses consignes, copies et notes restent disponibles sous `synthese:histoire-annee-1`. Une épreuve distincte, **Trois écritures en Bretagne romaine**, vérifie l'usage des mêmes méthodes sur d'autres pièces, sans chercher à mesurer de nouveau la mémorisation des cours.

En 120 minutes, l'étudiant corrige un cartel trop affirmatif, justifie son jugement à l'aide de trois documents, propose deux contrôles indépendants et répond à une objection sur le chevauchement des dates. Le sujet fournit noms, lieux, types de support, détails et dates. Il ne requiert ni latin ni consultation en ligne. Correction : ne confondre ni reconnaissance de dette et paiement, ni invitation et visite, ni octroi juridique et preuve d'usage ultérieur ; le chevauchement d'une fourchette avec une date n'identifie aucun lien entre les personnes. Plusieurs réponses peuvent être recevables. Barème sur 20 (6 + 6 + 6 + 2), copie initiale et révisée et deux notes distinctes ; le corrigé se débloque après enregistrement de la première tentative, pas à l'ouverture.

## Dossier primaire contrôlé

Les trois pièces ont des fonctions différentes ; elles ont été consultées dans trois éditions de sources antiques publiées sous l'interface universitaire **Roman Inscriptions of Britain**, dont les éditions latines et traductions sont distinctes de la présentation pédagogique. Les descriptions du sujet sont des paraphrases françaises originales. Aucun fac-similé, traduction éditoriale ou long extrait n'est repris.

| Élément intégré | Identification et section consultée | Données contrôlées et précaution |
|---|---|---|
| A · Dette à Londinium | [Tab. Lond. Bloomberg WT44](https://romaninscriptionsofbritain.org/inscriptions/TabLondBloomberg44), « Support », « Text », « Translation », « Commentary and notes » | Tablette fragmentaire exhumée à Walbrook (trouvaille 7499) ; date interne : 8 janvier 57 ; Tibullus et Gratus dissociés comme débiteur et créancier affranchis ; 105 deniers liés au prix de marchandises déclarées vendues et livrées. Le texte ne contient pas un reçu prouvant le paiement. |
| B · Lettre de Vindolanda | [Tab. Vindol. 291](https://romaninscriptionsofbritain.org/inscriptions/TabVindol291), « Text », « Introduction » (analyse des mains), « Translation » ; British Museum 1986,1001.64 dans cette édition | 97–105 est la datation par contexte ; 11 septembre est le jour de fête mentionné ; Claudia Severa est l'expéditrice, Sulpicia Lepidina la destinataire ; la clôture est attribuée à Severa dans une seconde main. Cela ne documente ni la venue de Lepidina ni un taux de littératie. |
| C · Diplôme de Reburrus | [RIB 2401.1](https://romaninscriptionsofbritain.org/inscriptions/2401.1), « Support », « Text », « Translation » ; British Museum 1813,1211.2 dans cette édition | Diplôme en deux plaques de bronze trouvé près de Malpas ; date interne du 19 janvier 103 ; Reburrus, fils de Severus, identifié dans la copie ; acte de Trajan accordant la citoyenneté aux personnes nommées d'unités précisées, ayant accompli au moins 25 ans de service, et à leurs enfants et descendants. Le texte situe l'original à Rome. La notice RIB est signalée comme provisoire par l'éditeur ; ne pas en supposer l'état définitif. |

Les trois URLs d'édition ont été consultées pour les énoncés ci-dessus, pas pour établir toute la sociologie de ces communautés. La liste ne prétend pas faire le tour des études savantes ou des droits de republication. Aucun site archéologique visité ni copie d'étudiant corrigée à ce stade.

## Données et contrôle technique

- Nouvel identifiant `histoire-annee1-archives-v0640` ; quatre champs de production et de note séparés des deux anciennes productions et anciennes notes. Pas de changement d'identifiant ni de migration de données des dossiers antérieurs.
- Suivi dans **Évaluations → Travaux de synthèse**. Les trois liens ouvrent les notices facultatives dans une autre fenêtre, tandis que le texte et le barème restent disponibles hors connexion. Aucun nouveau script à mettre en cache : le sujet est dans le registre d'évaluations historiques chargé par l'application.
- `node tests/history-cycle.cjs` et `node tests/history-cycle3.cjs` : contrôles historiques existants réussis. `tests/excellence-history-annual-browser.cjs` réussi : accès au nouveau dossier, corrigé conditionné par une tentative et, après recharge hors connexion sur Pixel 7 simulé, conservation séparée des anciennes et nouvelles copies et notes. Aucun contrôle sur téléphone physique.

**Résultat observé :** les deux contrôles historiques et le scénario Chromium Pixel 7 ont réussi. L’ancien sujet et les valeurs 13/16 restaient inchangés ; les nouvelles copies et les valeurs d’essai 11/15 restaient distinctes après rechargement hors connexion, avec le corrigé replié. Poursuivre la relecture documentaire des sujets non couverts. Aucune fusion.
