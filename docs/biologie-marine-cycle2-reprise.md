# Biologie marine · Cycle II · Les écosystèmes marins

## Phase 1 · 20 décembre 2026
Base main fb4532c, V1.14.0. Branche v1.15.0-ecosystemes. Ordre du programme de curriculum-data.js conservé. Source pédagogique interne, charte fondatrice, articles 1 à 8. Les exercices doivent rester résolubles sans connexion. Distinguer observations publiées et jeux de données pédagogiques. Préserver les identifiants du cycle I et la double entrée matière/cursus.
Complexité faible pour l’inventaire et les contrôles de structure (modèle mini, raisonnement faible), moyenne pour le rendu et les tests (mini, moyen), haute pour la rédaction scientifique et la séparation des copies (modèle général, élevé).
Tests de référence réussis : node tests/biologie-marine.cjs. Prochaine étape : rédiger les huit cours, puis intégrer les deux parcours et l’examen indépendant.
### Ressources ouvertes le 20 décembre
9. [Posidonie (Posidonia oceanica)](https://ofb.gouv.fr/especes/posidonie-posidonia-oceanica) · [Les herbiers de posidonies](https://ofb.gouv.fr/les-herbiers-de-posidonies)
10. [Coral reef ecosystems](https://www.noaa.gov/education/resource-collections/marine-life/coral-reef-ecosystems) · [What is coral bleaching?](https://oceanservice.noaa.gov/facts/coral_bleach.html)
11. [What is a "mangrove" forest?](https://oceanservice.noaa.gov/facts/mangroves.html) · [Adaptations to Life in the Estuary: Estuaries Tutorial](https://oceanservice.noaa.gov/education/tutorial_estuaries/est07_adaptations.html)
12. [What is the intertidal zone?](https://oceanservice.noaa.gov/facts/intertidal-zone.html) · [What is a tide pool?](https://oceanservice.noaa.gov/facts/tide-pool.html)
13. [Kelp Forest](https://sanctuaries.noaa.gov/visit/ecosystems/kelpdesc.html) · [What lives in a kelp forest](https://oceanservice.noaa.gov/facts/kelplives.html)
14. [Why Sea Ice Matters](https://nsidc.org/learn/parts-cryosphere/sea-ice/why-sea-ice-matters) · [Animals of the Ice: Antarctic Krill](https://oceantoday.noaa.gov/animalsoftheice_krill/)
15. [What are Phytoplankton?](https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/) · [Ocean Crossroads](https://science.nasa.gov/earth/earth-observatory/ocean-crossroads-49492/)
16. [What are abyssal plains?](https://oceanexplorer.noaa.gov/ocean-fact/what-are-abyssal-plains/) · [What is "marine snow"?](https://oceanexplorer.noaa.gov/ocean-fact/marinesnow/) · [What is the difference between photosynthesis and chemosynthesis?](https://oceanexplorer.noaa.gov/ocean-fact/photochemo/)

## Phase 2 · Contenus
Huit études de milieux, 32 étapes, 56 termes, 40 questions, huit exercices, modèles et séminaires, épreuve indépendante de 90 minutes. Données simulées explicitement distinguées des ressources. Test node tests/ecosystemes.cjs réussi après correction de la comparaison numérique des dénominateurs. Prochaine étape : relier le catalogue aux cours, générer les activités et séparer les deux examens.

## Phase 3 · Intégration de la V1.15.0
Les 16 leçons sont accessibles par la matière et le cursus. Le cycle II apporte 24 schémas, huit études scientifiques commentées et 26 références au total. Chacun des huit TD est précédé d’un exemple résolu avec d’autres données. Les séries chiffrées pédagogiques sont simulées. Les questions fermées de l’examen sont corrigées automatiquement. Les deux réponses rédigées se notent à l’aide du barème. Les copies initiale et révisée sont conservées séparément pour chaque cycle.

Contrôles locaux du 20 décembre 2026 sous Chromium en format mobile
- npm run release:check réussi, 192 ressources critiques et 51 facultatives.
- npm run test:static réussi, 59 suites sur 59.
- npm run test:browser -- --match=ecosystemes réussi, 40 réponses, huit modèles, deux rendus et reprise hors ligne.
- Migration V1.14.0 vers V1.15.0 réussie sur la copie locale du même arbre Git que fb4532c, avec vérification des données et du manifeste.
- Livret de lecture fourni séparément, 36 pages numérotées et 26 liens.
- Tests navigateur complémentaires réussis pour marine (6/6), document-levels (1/1) et a1-programmes (1/1). Les deux cycles couvrent 16 cours et 48 schémas à 320 px sur trois niveaux de lecture.

## Point de reprise
Branche v1.15.0-ecosystemes. Avant fusion, consulter les résultats GitHub Actions, en particulier les migrations historiques. Pour la relecture, ouvrir Biologie marine, cycle II, cours 9, comparer l’exemple guidé et les relevés A/B, puis contrôler le passage du premier rendu à la révision dans le portfolio. Le test sur appareil Android physique reste à faire. Attendre la validation de la fusion.
