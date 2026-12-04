# Réception complémentaire · Épreuves autonomes de psychologie

Le [rapport de phase 5](05-litterature-psychologie.md) relevait que l’examen S2 reprenait les quatre comptes de la leçon de détection et que l’annuel reprenait les effectifs du cours de préenregistrement. Ni l’un ni l’autre ne différenciait complètement restitution et transfert. Les deux sujets historiques, corrigés, notes et brouillons conservent leurs clés et sont identifiés comme anciens. Les deux nouveaux sujets ont des clés distinctes, suffixées `-v0640`.

| Regard | Semestre II | Annuel |
| --- | --- | --- |
| Professeur | 9/15 et 12/15, 5/25 et 10/25 : les dénominateurs sont ceux des conditions avec et sans cible. L’évolution commune est compatible avec un changement de critère ; la difficulté non contrôlée des séries empêche d’isoler l’effet de la consigne. | 31/36, 20/30 et 51/66 vérifiés. L’unité de randomisation est la classe. Les largeurs d’intervalle sont 7 et 3 points. L’exclusion de zéro d’un seul intervalle ne constitue pas un test de la différence entre les deux effets. |
| Débutant | Les décomptes sont fournis, et leur caractère agrégé et apparié est explicite. Voir détection, seuils et fausses alarmes. | Population observée, délai, unité du score, intervalles fournis et analyse exploratoire sont dans l’énoncé. Le calcul du contraste n’est pas demandé sans les données nécessaires. |
| Examinateur | Le cas nouveau oblige à choisir les bons dénominateurs, puis à concevoir une expérimentation où le contenu des images varie indépendamment de la consigne. | Étude par classes avec pertes différentes, protocole prospectif et défense de la portée de l’incertitude. Les élèves ne sont pas traités comme des unités de randomisation indépendantes. |

Sources directement consultées lors du contrôle (anglais, liées sans reproduction, données d’épreuve entièrement fictives) :

- John Kihlstrom, University of California, Berkeley, [*Sensation*, section Signal Detection](https://www.ocf.berkeley.edu/~jfkihlstrom/IntroductionWeb/sensation_supplement.htm) : distinction des résultats cible présente/absente et du critère.
- Nosek et al., [*The Preregistration Revolution*, PNAS, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5856500/) : séparation de la démarche confirmatoire et de l’exploration après lecture des données.
- Gelman et Stern, [*The Difference Between “Significant” and “Not Significant” is not Itself Statistically Significant*, 2006](https://sites.stat.columbia.edu/gelman/surveys.course/GelmanStern2006.pdf) : ne pas confondre deux décisions de test avec le test d’un contraste entre effets.

Toutes les épreuves versionnées V0.64.0 exigent une première réponse enregistrée avant l’affichage du plan indicatif. Les épreuves historiques gardent leur fonctionnement initial. Ce lot ne certifie pas la validité empirique des situations fictives, ni l’efficacité de l’enseignement.

**Tests réussis :** `node tests/excellence-psychologie-examens.cjs` (quatre taux, trois taux de complétude, deux largeurs, barèmes sur 20, anciennes données) ; `tests/excellence-psychologie-examens-browser.cjs` et `tests/excellence-chinois-methodologie-browser.cjs` sous Chromium Pixel 7 simulé (absence de corrigé avant sauvegarde, correction repliée après réouverture, ancienne et nouvelle copie distinctes et hors ligne) ; `tests/a1-programmes.cjs`, `tests/refonte-smoke.cjs` et contrôle d’identifiants. Pas de téléphone réel.

**Reprise :** vérifier la mise à jour des autres séminaires de maths sans écraser leurs clés, puis les épreuves qui demandent encore de répéter un dossier historique. Ne pas fusionner.
