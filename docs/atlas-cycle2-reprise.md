# Atlas des écosystèmes · Cycle II · 21 décembre 2026

## Phase 1 · Iconographie et sources
Branche v1.15.0-ecosystemes, PR 159. Huit espèces absentes des fiches du cycle I. Chaque série comporte un portrait, un détail et un milieu reconstitué. Illustrations originales générées, hors échelle. La valeur documentaire repose sur les notices scientifiques, pas sur les proportions ou le décompte de détails dans les dessins. Chez le poisson trépied, les longueurs et l’orientation des rayons sont schématiques. N’utiliser ni leur longueur relative ni leur nombre pour identifier l’espèce.

Contrôles réussis, décodage de 24 fichiers WebP de 627 × 627 px et vérification visuelle de la planche contact. Complexité haute pour l’interprétation et la comparaison scientifique (modèle général, raisonnement élevé), moyenne pour le lecteur (mini, moyen), faible pour le contrôle des ressources (mini, faible). Reprise dans showAnatomy et showMarineAtlas pour les légendes, l’accès depuis le laboratoire et les tests hors ligne.

- Cours 9 · [DORIS · FFESSM](https://doris.ffessm.fr/Especes/Pinna-nobilis-Grande-nacre-311)
- Cours 10 · [NOAA Fisheries](https://www.fisheries.noaa.gov/species/staghorn-coral) · [Corals of the World](https://www.coralsoftheworld.org/species_factsheets/species_factsheet_summary/acropora-cervicornis/?version=0.01)
- Cours 11 · [Florida Museum](https://www.floridamuseum.ufl.edu/southflorida/habitats/mangroves/species/)
- Cours 12 · [DORIS · FFESSM](https://doris.ffessm.fr/Especes/Patella-vulgata-Patelle-commune-1191/%28rOffset%29/3)
- Cours 13 · [MarLIN](https://www.marlin.ac.uk/species/detail/1309)
- Cours 14 · [Australian Antarctic Program](https://www.antarctica.gov.au/about-antarctica/animals/krill/) · [British Antarctic Survey](https://www.bas.ac.uk/news/krill-behaviour-takes-carbon-to-the-ocean-depths/)
- Cours 15 · [Florida Museum](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/)
- Cours 16 · [NOAA Ocean Exploration](https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-ex1903-dailyupdates-june29-media-tripod-fish-2/) · [Fishes of Australia](https://fishesofaustralia.net.au/home/species/2779)

## Phase 2 · Atlas interactif et réception
Les trois couches sont indépendantes pour les huit nouvelles espèces. Chaque série comporte quatre repères de portrait, trois de détail et trois de milieu. Le lecteur du poulpe garde les modes Explorer, Entraînement et Examen. Les notes sur 20 restent temporaires et distinctes du cycle. Les 51 fiches photographiques du premier cycle conservent leurs filtres et leurs quiz.

Contrôles du 21 décembre 2026
- npm run test:static, 60 suites réussies sur 60.
- npm run test:browser sous Chromium avec les filtres atlas (3/3), anatomie (3/3) et ecosystemes (1/1). Les tests ont vérifié le décodage hors ligne à 320 px, les huit retours vers les cours, les 80 réponses attendues et les anciens lecteurs.
- npm run release:check et git diff --check réussis. PDF fourni séparément, huit pages relues sur planche contact et onze liens scientifiques.

Reprise sur la PR 159 en brouillon. Dans le laboratoire du cours 9, ouvrir Atlas · Grande nacre, choisir Détail et retrouver le byssus. Le contrôle sur appareil Android physique reste à faire. Prochaine phase proposée après validation, inventorier les stations de plongee.js et leurs correspondances avec les cours 9 à 16. Aucune fusion lancée.
