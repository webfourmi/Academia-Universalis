# Plongée scientifique · 21 décembre 2026

## Phase 1 · Scénarios
Branche v1.15.0-ecosystemes, PR 159. Les cinq stations de plongee.js restent disponibles. Les huit missions suivent marineCycleTwoIds, avec 24 relevés fictifs et une comparaison par mission. Les chiffres servent à apprendre le calcul. Les références scientifiques concernent les mécanismes. Les vues de l’atlas sont illustratives et ne doivent pas servir de base à un dénombrement.

Complexité haute pour la vérification des interprétations et du pilotage (modèle général, effort élevé), moyenne pour le lecteur et la sauvegarde (mini, moyen), faible pour les tests répétitifs (mini, faible). Tests node tests/plongee.cjs et node tests/missions-marines.cjs réussis. Reprise dans showSpace, mountMarineAdditionalLabs et le lecteur des missions pour l’exploration, les rapports et la navigation hors connexion.

### Notices consultées
- [Cours 9](https://ofb.gouv.fr/les-herbiers-de-posidonies)
- [Cours 10](https://oceanservice.noaa.gov/facts/coral_bleach.html)
- [Cours 11](https://oceanservice.noaa.gov/facts/mangroves.html)
- [Cours 12](https://oceanservice.noaa.gov/facts/tide-pool.html)
- [Cours 13](https://sanctuaries.noaa.gov/visit/ecosystems/kelpdesc.html)
- [Cours 14](https://oceantoday.noaa.gov/animalsoftheice_krill/)
- [Cours 15](https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/)
- [Cours 16](https://oceanexplorer.noaa.gov/ocean-fact/marinesnow/)

## Phase 2 · Intégration et réception
Campus → Plongée virtuelle → Cycle II, ou laboratoire des cours 9 à 16. Trois stations par mission. Dans les abysses, régler colonne, profondeur et projecteurs avant chaque lecture. L’hypothèse, les stations, le calcul, le choix et la conclusion sont sauvegardés dans diveReports et inclus dans la sauvegarde globale. Le calcul et le choix sont vérifiés automatiquement. Le texte libre est confronté au modèle par l’étudiant. Aucun effet sur les notes.

Contrôles du 21 décembre 2026
- npm run test:static réussi, 61/61 avec rejet des relevés incomplets marqués comme terminés.
- Tests navigateur ciblés réussis sous Chromium avec les filtres missions-marines, plongee, ecosystemes, marine-tools et backup-folder. Le dernier a été relancé avec PLAYWRIGHT_BROWSERS_PATH pointant vers le Chromium disponible. Les 24 relevés, les commandes, les erreurs corrigées et le retour hors ligne après rechargement ont été testés à 320 px.
- npm run release:check et git diff --check réussis. Copie autonome Plongee-Cycle-II.html livrée séparément, testée en mode fichier à 320 px avec reprise du premier relevé abyssal. Son stockage reste indépendant.

Reprise sur la PR 159 en brouillon. Vérifier la CI et le parcours de mise à jour depuis la V1.14.0 sur la version finale avant fusion. Sur Android physique, contrôler la précision de la commande de profondeur et le retour à la mission depuis le laboratoire du cours 16. Attendre la validation de la fusion.
