# Microscope virtuel · Cycle II · 21 décembre 2026

## Phase 1 · Iconographie
Complexité haute pour la vérification des légendes et des droits (modèle général, raisonnement élevé), faible pour la conversion et le contrôle des fichiers (mini, faible). Images complètes issues des notices ci-dessous, converties en WebP et réduites si nécessaire. Licence de chaque image conservée.

- [Electron microscopic analysis of seagrass biofilms.jpg](https://commons.wikimedia.org/wiki/File:Electron_microscopic_analysis_of_seagrass_biofilms.jpg) · Timo Kohn et coll. · Frontiers in Microbiology, 2020 · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · 1075 × 1080
- [Zooxanthellae.jpg](https://commons.wikimedia.org/wiki/File:Zooxanthellae.jpg) · Todd C. LaJeunesse · Oregon State University · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) · 750 × 594
- [Marine diatoms SEM2.jpg](https://commons.wikimedia.org/wiki/File:Marine_diatoms_SEM2.jpg) · Mogana Das Murtey et Patchamuthu Ramasamy · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · 960 × 618
- [Balanus improvisus, cypris.jpg](https://commons.wikimedia.org/wiki/File:Balanus_improvisus,_cypris.jpg) · Minami Himemiya · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · 330 × 249
- [Saccharina latissima · fig. 2](https://link.springer.com/article/10.1007/s10126-022-10137-9/figures/2) · Franz Goecke et coll. · Marine Biotechnology, 2022 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 960 × 1080
- [Fragi Cylind3.png](https://commons.wikimedia.org/wiki/File:Fragi_Cylind3.png) · Mock et coll. · attribution de la notice Fragi Cylind3 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 250 × 248
- [Emiliania huxleyi coccosphere and coccolith.jpg](https://commons.wikimedia.org/wiki/File:Emiliania_huxleyi_coccosphere_and_coccolith.jpg) · Griet Neukermans et Georges Fournier · cliché Jeremy Young, UCL · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · 680 × 335
- [Benthic foraminifera.jpg](https://commons.wikimedia.org/wiki/File:Benthic_foraminifera.jpg) · US Geological Survey · Domaine public · 427 × 414

Les diatomées marines sont un support de comparaison sans attribution géographique à une mangrove. Les foraminifères benthiques ne documentent pas une profondeur précise. Contrôle visuel sur planche contact et décodage des huit fichiers réussis. Test du cycle I réussi avec node tests/microscope.cjs. Reprise dans microscope.js et mountMarineAdditionalLabs pour les huit liens directs et les scores séparés.

## Phase 2 · Lecteur et accès depuis les cours
Complexité moyenne pour la navigation et les tests (mini, moyen), haute pour le choix des indices scientifiques (général, élevé). Dans Campus → Microscope virtuel, choisir le cycle. Depuis les cours 9 à 16, ouvrir Laboratoire puis le bouton Microscope virtuel pour accéder directement à la lame. Les deux scores restent temporaires et indépendants. Les liens externes nécessitent une connexion. Le cycle I retrouve des liens de référence valides après correction de l’ordre des paramètres.

Vérifications du 21 décembre 2026 réussies
- npm run test:static, 59/59.
- npm run test:browser -- --match=microscope sous Chromium, 320 px, hors ligne, 14 images décodées, 28 repères, navigation aller-retour, scores indépendants et remise à zéro.
- npm run test:browser -- --match=ecosystemes, 16 accès, 40 réponses, 8 modèles et deux rendus.
- npm run release:check et git diff --check.

Compléments de lecture pour les [foraminifères](https://www.bgs.ac.uk/discovering-geology/fossils-and-geological-time/foraminifera/) et la [fixation des balanes](https://pmc.ncbi.nlm.nih.gov/articles/PMC6377941/).

Reprise sur la PR 159 en brouillon. Test Android physique non réalisé. Prochaine phase proposée après validation, contrôler les vidéos pour les huit identifiants de marineCycleTwoIds et compléter campusVideoCatalog et tests/videos.cjs. Aucune fusion à ce stade.
