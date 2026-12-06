# Phase 12 · Lot 2 · Terminer la réécriture du cycle I de logique

Candidate V0.65.2. La réécriture du chapitre fixe le périmètre du lot. Les quiz suivent la progression du cours, avec cinq questions corrigées et des énoncés complets. Le brouillon de compléments du cycle II reste en attente de la réécriture de ses chapitres.

| Chapitre | Avant | Après |
|---|---|---|
| Validité, vérité et contre-exemple | Trois paragraphes courts, une distinction formulée d’emblée et un tableau des deux formes | Une enquête sur une fiche datée mène à la distinction entre vérité, validité et solidité. Le chapitre compare un usage valide de la règle et le risque de l’inverser, puis construit et vérifie le contre-modèle. Le tableau rend explicite la valeur de chaque énoncé. |
| Induction et qualité des preuves | Trois paragraphes courts présentant la généralisation et le recrutement | Un chiffre observé dans une bibliothèque conduit à délimiter la population et les répondants. Des calculs montrent la non-réponse et la logique d’une comparaison de formulations. Un exercice complet réutilise la méthode sur 20 réponses. |

## Passes de révision réalisées

| Passe | Constat et contrôle |
|---|---|
| Documentation | Les passages sur la validité, la solidité, l’élimination du conditionnel et les biais d’échantillonnage ont été relus. Les exemples français sont originaux. Voir les liens ci-dessous. |
| Spécialité | Dans la fiche datée, P est faux et Q vrai tout en satisfaisant P → Q. Dans l’enquête fictive, 36/40 vaut 90 %, 17/20 vaut 85 %, et 80/120 vaut deux tiers. Les taux de participation renseignent la sélection des répondants sans mesurer les habitudes des absents. |
| Progression | Les situations introduisent les notions avant les symboles ou les calculs. La première leçon ramène à la recherche d’un contre-modèle et la seconde à la portée des observations. Chacune comporte une partie de transfert et un glossaire. |
| Rédaction | Les sections existantes et leurs titres ont été conservés pour permettre de retrouver les passages. Les développements sont divisés en paragraphes et les tableaux portent une légende qui indique leur rôle et leur provenance. |
| Lecture autonome | Les deux exercices donnent les données, puis les opérations ou vérifications à effectuer. Le quiz d’induction expose désormais le recrutement initial avant de demander comment le corriger. Les questions complémentaires renvoient à la section qui permet de reprendre le raisonnement. |
| Relecture scientifique | Les formulations, les étapes des deux exercices et les dix réponses de quiz ont été vérifiés contre les exemples. Les signatures des deux quiz, principaux et complémentaires, correspondent à celles de V0.65.1. |

Ces passes ont été effectuées dans le cadre du comité éditorial virtuel. Une validation scientifique humaine indépendante reste à réaliser.

Sources consultées le 6 décembre 2026.

- Rôle des prémisses, inférence déductive et examen de leurs conditions de vérité. [OpenStax, Introduction to Philosophy, § 5.3](https://openstax.org/books/introduction-philosophy/pages/5-3-arguments).
- Validité, solidité et modus ponens. [Open Logic Project, forall x: Calgary, chapitre 2](https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf#page=17) et [manuel, § 15.3](https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf).
- Strates, échantillonnage de convenance, non-réponse, formulation et confusion entre facteurs. [OpenStax, Introductory Statistics 2e, § 1.2](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling).

## Contrôles effectués

- Inventaire de contenu généré à partir du catalogue. Cinq questions pour chacun des trois cours du cycle I, 342 clés de leçons et 12 missions A1 conservées.
- 31 suites statiques réussies sur la V0.65.2.
- Chromium mobile, deux suites ciblées réussies. Les tableaux et les sections des deux chapitres s’affichent, les dix questions figurent dans les copies HTML, et les tentatives et la réponse écrite testée restent accessibles après rechargement hors connexion. Les exemples du catalogue de logique restent accessibles.
- Mise à jour PWA depuis la V0.64.11 et retour hors connexion réussis sur la V0.65.2. La suite navigateur globale de 49 tests a réussi sur la V0.65.1. Le lot V0.65.2 a fait l’objet des reprises ciblées ci-dessus.

## Point de reprise

Logique, cycle II. Commencer par « Propositions et connecteurs : et, ou, non, si », identifiant `logique:connecteurs-logiques` dans `logique-cycle2.js`. Construire un chapitre à partir du cas des cartes de bibliothèque, former les distinctions de connecteurs sur la table de vérité, conserver le laboratoire et les deux tentatives existantes, puis intégrer trois questions complémentaires après la réécriture.
