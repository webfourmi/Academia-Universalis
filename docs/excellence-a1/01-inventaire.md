# Phase 1 · Catalogue installé et écarts pédagogiques de départ

Référence inspectée : commit e0331e6d83b81bbeaa7d426841fe4095be240c22, base de publication V0.63.12. Contrôles de référence : charte §§ 1, 3 et 4 à 4 quinquies.

## Périmètre mesuré

| Enseignement | Leçons distinctes |
| --- | ---: |
| Histoire : 32 + Antiquité : 4 | 36 |
| Philosophie | 37 |
| Littérature | 39 |
| Mathématiques | 36 |
| Physique : 36 + 4 compléments | 40 |
| Psychologie | 20 |
| Économie | 20 |
| Logique | 19 |
| Chinois | 17 |
| Méthodologie | 12 |
| Informatique | 24 |
| **Tronc commun** | **300** |
| Mathématiques appliquées 10, CAO 4, matériaux 4, électronique 5, mécanique 4, anglais technique 3, robotique 12 | **42** |
| **Total A1, sans doublons de parcours** | **342** |
| Missions du projet intégré AU-01 (recensées séparément) | **12** |

Le parcours mécatronique référence 86 leçons distinctes, dont 42 propres au parcours, 24 d'informatique et 20 autres du tronc commun ; elles ne sont pas ajoutées une seconde fois. Les deux ouvertures de robotique hors A1 ne sont pas dans le périmètre.

## Lire la matrice

- [342 leçons](01-lecons.tsv) et [12 missions](01-missions-au01.tsv). L'identifiant `cours:leçon` correspond au catalogue chargé. Les indices d'anciens passages ne sont pas déplacés.
- **Professeur** : `readingSourceCount` compte les références déclarées, pas les textes lus ; `document` détecte une fiche commentée du registre dédié. Ce n'est pas la seule façon d'intégrer un document. `authenticCheck` signifie que les preuves, dates, droits et limites restent à établir ou à rattacher à un contrôle documenté. Un lien ouvert n'est pas une validation.
- **Étudiant débutant** : objectifs et prérequis sont présents dans les 342 lignes. Ce contrôle ne juge ni leur clarté ni leur usage. `namedExample` trouve un titre d'exemple ou une carte d'œuvre ; `namedVisual` trouve un support déclaré ou une rubrique explicite. L'absence du repère ne prouve pas l'absence de support ou d'exemple dans le texte.
- **Examinateur** : les 342 lignes ont ouverture, transfert et rappel avec libellés différents. Deux libellés différents peuvent néanmoins demander le même raisonnement. Quiz et renvois détectés dans les 342 lignes. Les 306 leçons hors maths ont aussi un barème détecté ; les maths ont des critères de rédaction dans 36/36, sans équivalence automatique avec un barème. Il faut relire les sujets, refaire les calculs, et vérifier que le corrigé ne précède pas l'essai.
- `qualitative` désigne la passation éditoriale complète restant à documenter, non l'absence d'une première lecture. Les constats ciblés ci-dessous et dans les rapports associés ne valent jamais pour des leçons non lues.

Reproduction : `node scripts/inventaire-excellence-a1.cjs` sur la phase 1 ; après modification des cours, `node scripts/inventaire-excellence-a1.cjs --verify-identifiants` conserve le contrat d'identifiants sans écraser la photographie initiale.

## Lectures ciblées conservées pour les phases suivantes

- [Sciences : physique et mathématiques](01-audit-sciences.md).
- [Histoire, philosophie et littérature](01-audit-humanites.md).
- [Psychologie, économie, logique, chinois et méthodologie](01-audit-sciences-humaines-langues.md).
- [Informatique, ingénierie et AU-01](01-audit-ingenierie.md).
- [Résultats techniques exécutés](01-tests.md).

Le recensement et le diagnostic structurel sont terminés. La relecture de fond de chaque leçon, incluant la consultation effective des références, doit être enregistrée dans les lots disciplinaires ; le projet ne passe pas la réception finale sur le seul inventaire.

## Premiers écarts confirmés et ordre de travail

- **Physique** : l'activité et le séminaire reprennent des noyaux de calcul identiques dans 26 leçons. Tester le choix de méthode sur de nouvelles données, notamment lentilles, circuits et interprétation de mesures. Les deux pilotes réussis techniquement restent des références, pas des preuves d'apprentissage.
- **Mathématiques** : en dérivation et Bayes, des variantes de l'ancien transfert et du rappel redemandent la même idée. Faire varier le type de problème et vérifier séparément l'ancienne banque, le transfert et J+7.
- **Histoire** : le dossier de Perse apprend la différence entre total et parts, mais la tablette PF 1321 indique déjà une ration par personne. Séparer cette preuve d'un autre document donnant seulement un total.
- **Économie** : cinq barèmes affichés divergent de leur correction (arbitrages, institutions, crises, élasticité, monnaie) ; préciser aussi déflation et population au chômage.
- **Chinois** : un même clip `a1-temps` apparaît à l'entraînement et à l'examen ; réserver un document réellement inédit à l'évaluation.

## Contrôles et limites

Contrôles structurels reproductibles, navigation sur mobile simulé et conservation des identifiants sont des preuves techniques distinctes de la validation de contenu. Aucun téléphone physique, copie d'étudiant, test matériel AU-01, ou avis scientifique indépendant ne fait partie de ce lot. Les rapports d'audit disciplinaire distinguent les passages effectivement relus des signaux à vérifier.
