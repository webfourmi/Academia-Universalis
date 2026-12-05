# Informatique A1 : énoncés autonomes et cas limites

Les deux semestres (24 leçons, quatre blocs) ont été repris. Chaque enquête affiche maintenant son petit jeu de données et ses conventions avant la première tentative ; un exemple guidé est ajouté à une section existante. Les identifiants, les huit champs historiques des enquêtes et les indices des sections annotées sont conservés.

| Leçon | Regard professeur : notion | Regard débutant : repère | Regard examinateur : test ou résultat |
|---|---|---|---|
| Python | Séparer absence et valeur nulle | Tracer somme et nombre | [0, None, 6] : moyenne 3, pas 6. |
| Tests | Oracle fondé sur le contrat | Essayer les bornes et leurs voisins | 100 doit être conservé pour une borne inclusive. |
| Embarqué | Niveau ou transition | Suivre une touche sur plusieurs relevés | Un appui maintenu peut donner trois lectures et un seul événement. |
| Journal Python | Identité stable et conflit | Distinguer égalité de mesure et d’identifiant | Deux évènements à 20 restent deux ; conflit si une même clé change de contenu. |
| Types C | Borne de l’accumulation | Calculer séparément les plages | 8 × 255 = 2 040 ; au moins 11 bits non signés. |
| Boucle C++ | Blocage sur une tâche | Situer la touche après le début du rendu | Dans la trace fictive, t=21 à t=85 : retard de 64 ms, pas une garantie. |
| Modules purs | Calcul isolable | Fournir une liste sans fichier | Le contrat précise le résultat vide, indépendamment de l’affichage. |
| Exceptions | Conversion, validité et bornes | Comparer vide, texte, NaN, 0 et 4000 | NaN est convertible mais non fini ; zéro demeure valide. |
| Structures et index | Historique, ensemble et dernier état | Compter les arrivées et les clés séparément | Trois événements, deux appareils ; ne pas effacer l’historique. |
| CSV | Syntaxe distincte du schéma | Virgule dans un champ cité | Trois champs, zéro valide, unité déclarée en mètres. |
| Coût | Construction, consultations et mémoire | Compter des opérations typées | 10 000 lectures contre 200 et 50 recherches par clé ; pas une mesure de temps. |
| Tests de contrat | Jeu qui distingue la faute | Inverser les entrées d’un cas simple | [4,9] détecte un retour erroné du premier au lieu du dernier. |
| Dichotomie | Première position et intervalle semi-ouvert | Suivre les trois milieux avec doublons | Premier 5 à l’indice 1 ; cible 10 renvoie la borne 4, pas une case lisible. |
| Tri | Stabilité des ex æquo | Conserver les identifiants | Deux sorties triées peuvent différer par l’ordre relatif de Lina et Jo. |
| Piles et files | LIFO, FIFO et capacité | Tracer deux retraits à partir du même état | Restent A dans la pile et C dans la file. |
| Graphes | Nombre d’arêtes ou somme des poids | Dessiner le direct et le détour | Une arête en 9 min contre deux en 5 min ; le critère change la décision. |
| SQL | Références, transaction et agrégation | Partir de la liste des capteurs et compter les mesures | Zéro mesure et moyenne NULL pour B ; COUNT(*) sur une jointure n’est pas ce décompte. |
| Projet reproductible | Traiter et documenter les entrées | Rejouer une conversion cm→m | Retrouver 2,5 m ne valide pas les mesures d’origine ; ne pas exposer les données personnelles. |
| Octets | Boutisme, signe et échelle | Lire 02 10 dans les deux sens | 528 ou 4 098 selon le format. |
| Mémoire C | Taille logique distincte du tableau | Tracer les trois indices autorisés | L’indice 3 est refusé pour la vue, même si le tableau a cinq éléments. |
| Automates | Décision dépendant de l’état | Tracer fermé / ouvert / fermé | Une demande ne change pas l’état dans le modèle choisi. |
| Temps non bloquant | Horloge injectée et autres traitements | Simuler le clic entre deux images | 10 ms ou 600 ms dans les deux traces données ; rien de garanti sur un appareil. |
| Trames | Interprétation et contrôle séparés | Vérifier le contrat écrit avant le décodage | Une version inconnue avec une somme cohérente est rejetée. |
| Intégration | Contrats entre les modules | Suivre nombres et unités de bout en bout | 180 cm → 1,8 m → 3,6 m, et non 360 m. |

## Évaluations et sources

Les deux examens gardent leurs sujets, barèmes /20, identifiants et copies. Le corrigé annuel détaille désormais deux requêtes compatibles avec l’énoncé : agrégation paramétrée d’un capteur à la fois, ou jointure externe à partir de la table des capteurs. Vérification avec SQLite en mémoire : A a une mesure valide de 0 mm ; B n’en a aucune, avec une moyenne NULL. Avec la jointure, compter la clé de la mesure évite le faux effectif 1 de COUNT(*). Les cas d’horloge et de décodage existants sont contrôlés comme des modèles informatiques, pas comme essais matériels.

Références : [Python, module csv](https://docs.python.org/3/library/csv.html) pour séparer délimiteur et guillemets ; [Python, module bisect](https://docs.python.org/3/library/bisect.html) pour les bornes du point d’insertion ; [SQLite, agrégats](https://www.sqlite.org/lang_aggfunc.html) pour COUNT et AVG et [clés étrangères](https://www.sqlite.org/foreignkeys.html) pour l’activation et le rejet d’une référence orpheline.

## Réception

- `informatique-annee1.cjs` : exercices Python existants exécutés, exemples C compilés en C11 et exécutés, CSV avec champ cité, recherche avec doublons et absence, tri stable, octets, horloge, distinction NULL et zéro, transaction SQLite annulée après rejet.
- Chromium Pixel 7 émulé : `excellence-informatique-revision-browser.cjs` (24 leçons, copie et tentative hors connexion), `excellence-informatique-ingenierie-browser.cjs`, `informatique-annee1-browser.cjs`, `a1-enquetes-browser.cjs`, `a1-programmes-browser.cjs`.
- Autres vérifications : `a1-programmes.cjs`, `refonte-smoke.cjs`, inventaire de 342 leçons et 12 missions. Aucun test sur téléphone ou dispositif physique, aucune conclusion de validation indépendante.

Prochaine passe : les matières du parcours ingénieur A1, en séparant les calculs et essais simulés de l’éventuelle validation matérielle. Puis bilan par matière, contrôles de la branche et décision de fusion.

Correctif de réception : les listes numériques des exemples en prose apparaissent sous forme de suites séparées par des points-virgules, afin de ne pas être interprétées comme des références bibliographiques. Les données, extraits de code, vrais renvois et règles du contrôle de structure restent inchangés. Le contrôle cible vérifie expressément que l’ajout d’un exemple ne dégrade pas la structure de la leçon.
