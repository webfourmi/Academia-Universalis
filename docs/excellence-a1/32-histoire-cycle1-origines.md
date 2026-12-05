# Histoire A1 · Cycle I · Les origines

Six leçons : les pièces ou données de l’enquête figurent avant l’espace de réponse. Les observations réelles, les résumés originaux et les scénarios fictifs sont distingués. Les huit champs d’enquête historiques, sujets de TD, barèmes et indices de section ne sont pas modifiés. Les exemples de lecture, dont quatre ajoutés à ce lot, sont repris dans la copie hors connexion.

| Leçon | Regard professeur | Regard débutant | Regard examinateur |
|---|---|---|---|
| Évolution humaine | Une face proche des formes récentes et une boîte crânienne allongée soutiennent l’idée d’une mosaïque de traits, pas un arbre de filiation à elles seules. | Deux pièces clairement nommées ; comparaison avec le même groupe de référence. | Demander quel indice contredit l’apparition simultanée, puis ce qu’il faudrait pour tester une parenté. |
| Migrations | Pollen, sédiments et graines datent des matériaux associés ; ils n’établissent pas un itinéraire. | Les trois supports, la fourchette initiale et le lieu de trouvaille sont donnés. | Distinguer présence, traversée, sens de la traversée et descendance. |
| Mobilités | Saison de mort ou de prélèvement, dépôt et présence humaine ne sont pas interchangeables. | Automne et printemps appartiennent à deux couches du site fictif ; un silo ne date pas le séjour. | Chercher un indice hivernal indépendant et contrôler le décalage entre prélèvement et dépôt. |
| Néolithiques | Une part de bases d’épillets, un résidu sur outil et l’origine d’une domestication ne sont pas le même objet d’enquête. | Deux sites, deux types de traces ; les 27 % et 39 % désignent des parts parmi les bases comparées. | Expliquer pourquoi 12 points d’écart ne mesurent ni la production de riz ni la date d’une invention mondiale. |
| Villages | La coordination n’est pas à elle seule une preuve d’autorité unique. Additionner les phases n’est pas compter des habitants. | Le plan fictif distingue cinq maisons d’une phase et huit d’une autre, sans chevauchement. | Distinguer total de bâtiments, logements simultanés et estimation de population. |
| Méthodes | Une date de matière organique ne date pas automatiquement le sol ou le comblement. | Coupe fictive : A, sol ; B, terrier qui le coupe ; C, remplissage contenant la graine. | Justifier l’ordre des événements et proposer quel échantillon dater pour mieux situer le sol. |

## Sources consultées

- Hublin et al. (2017), [article et figure 3, manuscrit déposé au Max Planck Institute](https://www.eva.mpg.de/fileadmin/content_files/human_evolution/Homo_Sapiens_presskit/nature22336_Hublin.pdf#page=3) : les comparaisons de forme faciale et neurocrânienne sont distinctes. Les estimations de temps, quand elles apparaissent dans le cours, sont celles de l’étude de [Richter et al.](https://pubmed.ncbi.nlm.nih.gov/28593967/).
- Pigati et al. (2023), [notice et résumé des auteurs à l’USGS](https://pubs.usgs.gov/publication/70249447) : graines aquatiques, pollen terrestre des mêmes horizons et sédiments de la séquence portant les empreintes. La fourchette est attribuée aux premières estimations, corroborées par cette étude, pas présentée comme une date directe des empreintes.
- Fuller et al. (2009), [manuscrit déposé à University College London](https://discovery.ucl.ac.uk/id/eprint/108026/), et [Piperno et al. (2009), article intégral PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC2664021/) : critères comparés sur les bases d’épillets de riz et analyses du dossier méso-américain. L’étude du maïs combine plusieurs preuves ; un simple résidu végétal, pris seul, ne suffit pas à dater une domestication.
- Lieberman (1991), [étude publiée dans Paléorient sur la saisonnalité à Hayonim](https://www.persee.fr/doc/paleo_0153-9345_1991_num_17_1_4538?pageId=T1_48) : utilisation des bandes du cément dentaire des gazelles. Les deux couches et les silos du cours sont fictifs.
- Larsen et al. (2019), [article PNAS sur Çatalhöyük](https://pmc.ncbi.nlm.nih.gov/articles/PMC6601267/) : séquence stratifiée qui s’étend sur plusieurs périodes. Aucun chiffre d’habitat du cas fictif n’est attribué à cette publication.

## Tests et reprise

`tests/history-cycle.cjs` vérifie les éléments historiques des cycles, les TD et leurs barèmes ; `tests/a1-programmes.cjs`, `tests/refonte-smoke.cjs` et l’inventaire vérifient la structure et les identifiants. Le test Chromium sur Pixel 7 simulé contrôle les données avant réponse, l’absence de retour déjà dévoilé, l’empreinte des huit champs historiques, la présence des exemples dans la copie et la persistance des tentatives hors connexion. Pas de test sur téléphone réel, ni de revue indépendante de tous les éléments de ce cycle.

Reprise : Histoire A1, cycle II, Uruk, Nil, Nubie/Kerma, Indus, Chine ancienne et Amériques. Poursuivre sur la branche de travail ; ne pas fusionner dans `main` sans accord final.
