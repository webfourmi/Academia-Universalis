# Cycle IV · L’avenir de l’océan · V1.17.0

## 1 · Programme et sources

Branche v1.17.0-avenir-ocean depuis main dddf2ec3. Test de référence strategies-marines.cjs réussi. Inventaire de complexité faible (mini, raisonnement faible), rapprochement scientifique et exercices de complexité haute (modèle général, raisonnement élevé), intégration et tests de complexité moyenne (mini, raisonnement moyen). Notices, descriptions et résumés consultés le 21 décembre 2026. Aucune durée supposée. Les vidéos n’ont pas été visionnées intégralement. Les mesures sont fictives.

25. [NOAA](https://psl.noaa.gov/marine-heatwaves/) · [Marine Heatwaves](https://www.marineheatwaves.org/mhw-overview.html) · [Hobday et al.](https://www.sciencedirect.com/science/article/pii/S0079661116000057) · [Vidéo de Le Blob](https://www.youtube.com/watch?v=MQkTxmK1gMc)
26. [NOAA](https://oceanacidification.noaa.gov/What-is-ocean-acidification/) · [AIEA](https://www.iaea.org/sites/default/files/18/06/oa-faqs-fr.pdf#page=1) · [Kroeker et al.](https://pubmed.ncbi.nlm.nih.gov/20958904/) · [Vidéo de Pêches et Océans Canada](https://www.youtube.com/watch?v=WkXp-6Yt_70)
27. [NOAA](https://oceanservice.noaa.gov/facts/microplastics.html) · [Archimer · Ifremer](https://archimer.ifremer.fr/doc/00906/101758/112701.pdf#page=7) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41187623/) · [Vidéo de Ifremer](https://www.youtube.com/watch?v=yRvJd2Rg6Dc)
28. [FAO](https://www.fao.org/faoterm/viewentry/ar/?entryId=182534) · [Ifremer](https://peche.ifremer.fr/content/download/72868/file/Le%20RMD-V3-2.pdf#page=1) · [Rose et Kulka](https://people.uncw.edu/scharff/courses/458/Discussion%20articles/Rose%20and%20Kulka%201999%20-%20cod%20hyperaggregation.pdf#page=1) · [Vidéo de UVED](https://www.youtube.com/watch?v=PuQpNWp7AE0)
29. [OFB](https://ofb.gouv.fr/les-milieux-marins-et-littoraux) · [NOAA](https://marineprotectedareas.noaa.gov/nationalsystem/effectiveness/) · [Edgar et al.](https://www.nature.com/articles/nature13022) · [Vidéo de Humanité et Biodiversité](https://www.youtube.com/watch?v=f3H9r7QwX0w)
30. [Archimer · Ifremer](https://archimer.ifremer.fr/doc/00099/20987/18613.pdf#page=3) · [FAO](https://www.fao.org/4/y4765e/y4765e07.htm) · [Lee et Mooney](https://pubmed.ncbi.nlm.nih.gov/22125349/) · [Vidéo de CNRS](https://www.youtube.com/watch?v=nZM8JGWbDwk)
31. [NOAA](https://oceanexplorer.noaa.gov/ocean-fact/rov/) · [NOAA](https://oceanexplorer.noaa.gov/technology/sonar-multibeam/) · [MBARI](https://www.mbari.org/technology/laser-measure/) · [Vidéo de Ifremer](https://www.youtube.com/watch?v=cnAbKZimNf4)
32. [Planète Mer](https://www.planetemer.org/nos-actions/biolit/) · [OBIS](https://manual.obis.org/contribute.html) · [MacKenzie et al.](https://www.usgs.gov/publications/estimating-site-occupancy-rates-when-detection-probabilities-are-less-one) · [Vidéo de Planète Mer](https://www.youtube.com/watch?v=KKe-fzy_dyM)

Reprise — établir les huit séquences dans l’ordre du programme, vérifier les calculs des deux relevés, les quiz et l’examen avant le raccordement des outils.

## 2 · Cours et évaluation

Tests Node avenir-ocean.cjs et strategies-marines.cjs réussis. Huit études, huit calculs principaux, quarante questions, séminaires et examen. Les exercices distinguent unités physiques et pourcentages. Le cas final compare les changements dans deux baies et interroge le rôle de la visibilité.

Reprise — préparer les schémas A et B, les trois relevés de chaque mission et les guides vidéo. Relier ensuite les quatre cycles dans les menus, les notes et les tests hors ligne.

## 3 · Outils, publication candidate et tests

La V1.17.0 ajoute les quatre outils aux cours 25 à 32. Les 8 observations de ce cycle et leurs 16 repères sont schématiques. Les simulations ne sont pas des données de terrain. Le journal de mission est local et les vidéos nécessitent une connexion. La version HTML autonome est indépendante du carnet de la PWA.

Le premier test de navigation a révélé un décalage entre résumé d’étude et dernier relevé. Il est corrigé pour le cycle IV et le renvoi aux études du cycle III. Des assertions explicites couvrent les huit résultats B. Le test de saisie en français accepte maintenant le cas décimal 0,5. Les contrôles ayant dépassé le délai pendant les essais simultanés ont été rejoués séparément.

Contrôles locaux réussis — 63/63 suites statiques, navigation à 320 pixels pour atlas-avenir, avenir-ocean, missions-marines, microscope, videos, document-levels, marine-reading, methodes-marines, strategies-marines, ecosystemes et atlas-strategies. Les 24 missions totalisent 72 relevés. Deux notes d’examen conservées après rechargement. Migration depuis V1.16.0 sur la copie 6e18c15 de même arbre que la base distante. release:check et git diff --check réussis. Livret autonome de 37 pages contrôlé par rendu et extraction. HTML autonome testé hors ligne sur 48 accès, 40 réponses et 8 reprises de mission.

Reprise — consulter les vérifications GitHub de la branche v1.17.0-avenir-ocean. Sur Android physique, ouvrir le cours 31, tester Atlas → Mission, saisir 0,5 et rouvrir le compte rendu. Contrôler la lecture des vidéos sur l’appareil cible et attendre la décision de fusion.
