# Littérature première année · Phase 6 — épreuves universitaires · V1.25.0
Date : 02/01/2027. Branche litterature-a1-phase-5, base vérifiée c430ae872694ae25da41e5992d36f0573da29c9b (V1.24.1). Depuis main : quatre commits d'avance, aucun retard à l'ouverture. La [CI V1.24.1](https://github.com/webfourmi/Academia-Universalis/actions/runs/53165660845) a réussi les contrôles statiques et navigateur. Webfourmi a autorisé la phase 6, pas la fusion.

## Bilan des épreuves
Les sept questions, identifiants, durées et barèmes par partie de la version précédente restent inchangés. Le module literature-exams-a1.js enrichit les grilles, conseils de gestion du temps, corrigés indicatifs et consignes de seconde copie, sans modifier les données enregistrées. Les points des sous-critères sont explicités et peuvent être attribués partiellement. Les modèles ne sont pas des réponses uniques : une lecture concurrente étayée doit être valorisée. Les notes restent de l'autoévaluation ou de la correction par un tiers, sans notation automatique d'une dissertation.

| Épreuve | Durée | Points par partie | Compétences et améliorations |
|---|---:|---|---|
| Cycle I · L'art de lire | 120 min | 4 + 5 + 4 + 7 | Définitions, écriture comparée, deux hypothèses, commentaire construit. Exemples originaux, indice/effet/limite. |
| Cycle II · Comparer deux récits | 90 min | 4 + 6 + 7 + 3 | Rāmāyaṇa et Mahābhārata : statut des reformulations, parole donnée, choix de Nakula, objection sur la marge de décision. |
| Cycle II · Variante inédite | 90 min | 4 + 6 + 7 + 3 | Deux corpus entièrement originaux : récit enchâssé de la gardienne et récit du ruban. Niveaux, positions de savoir, indice et inférence, comparaison avec Les Mille et Une Nuits et Ovide ou autre rapprochement pertinent. |
| Cycle III · Mettre en voix et comparer | 90 min | 4 + 6 + 7 + 3 | Deux essais de diction, coupe, reprise, retournement ; distinguer forme écrite et choix de jeu, sans métrique ni tradition supposée. |
| Cycle IV · Deux mises en scène | 90 min | 4 + 6 + 7 + 3 | Cartes comparées des regards, temporalité de la révélation, Hamlet/Tartuffe ; savoir de B non spécifié. |
| Cycle V · Roman et société | 90 min | 4 + 6 + 7 + 3 | Voix, accès au savoir, analepse, discours collectif ; hypothèse sociale et limite des preuves narratives. |
| Cycle VI · Mémoire et possibles | 90 min | 4 + 6 + 7 + 3 | Trace matérielle, deux lectures de l'absence, règle fictive, cohérence et responsabilité. |
| Épreuve annuelle · Dossier comparé final | 120 min | 4 + 6 + 5 + 5 | Quatre indices, comparaison contextualisée, objection, limites. Le corpus intégré hors ligne vaut autant qu'un choix personnel documenté. |

Toutes les consignes et les corrections restent autonomes hors connexion. Les rapprochements proposés reposent sur les cours et références vérifiés lors des phases 4/5 ; aucune nouvelle citation de texte sous droits ou source payante ajoutée. Aucune prétention à une calibration par un panel d'étudiants. L'épreuve de substitution ne remplace pas le sujet II ni sa note : elle dispose de sa propre clé litterature-cycle2-examen-variante accessible depuis le cycle. Les sept sujets restent strictement identiques, y compris les textes historiques présents dans syntheses.js. Les corrections détaillées s'ouvrent après l'enregistrement d'une première copie ; si elle existait déjà, le corrigé demeure accessible. Deux copies et deux notes indépendantes sont conservées.

## Contrôles
- 75/75 suites statiques réussies. Nouveau test literature-phase6.cjs : 7 sujets et identifiants invariants ; 8 barèmes de quatre parties, somme de chaque sous-critère et total 20 contrôlés ; variante distincte ; corrections et cache.
- Manifeste V1.25.0 : 210 ressources critiques, 51 facultatives. Contrôle du manifeste et des empreintes CSP réussi.
- Nouveau test literature-phase6-browser.cjs : navigation mobile, huit examens, présentation du corrigé après tentative, refus de la note >20, deux copies et deux notes retrouvées après rechargement hors réseau.
- Ajout du point de départ V1.24.1 c430ae8 à pwa-upgrade.cjs : 28 valeurs historiques (7 × 4) conservées et vérification de l'absence de copie de la variante ; test à exécuter en CI.
- Chromium local indisponible (binaire absent) ; aucun résultat navigateur de la V1.25.0 ni essai physique revendiqué avant la CI. Tests syntaxiques des deux fichiers navigateur réussis.

## Prochain point de reprise
1. Vérifier la tête de litterature-a1-phase-5 et les résultats GitHub Actions de la V1.25.0 ; ne pas répéter un commit présent. En cas d'échec, relever la trace précise et corriger avant fusion. Les migrations peuvent nécessiter plusieurs minutes.
2. Phase 7 (à valider) : réception générale des 36 cours, 180 questions, 8 sujets d'examen (7 historiques + 1 variante), sources, figures, annotations, clavier, lecteur d'écran, appareil physique, hors connexion et publication. Prévoir un test d'étudiant en conditions réelles et distinguer l'autoévaluation d'une note attribuée par un correcteur humain.
3. Ne pas fusionner sans validation de Webfourmi. Aucun coût externe. Complexité : rédaction haute (Sol moyen ; Astra élevé seulement pour les arbitrages philologiques spécialisés) ; recette statique et navigateur moyenne (Sol moyen, contrôles mécaniques faible). 
