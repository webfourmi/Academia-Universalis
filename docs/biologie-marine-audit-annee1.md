# Biologie marine · Contrôle de fin d’année · 22 décembre 2026

## 1 · Déplacement tactile

Le contrôle GitHub de la PR 161 échouait dans microscope-browser.cjs, ligne 24. Les 107 autres suites navigateur avaient réussi. L’ancien test comparait uniquement le début de deux PNG encodés, sans garantir que le doigt atteignait la zone visible ni que le rendu avait eu lieu. L’échec distant n’a pas été reproduit localement sur la version initiale. La cause exacte reste incertaine.

Le nouveau contrôle centre le champ, vérifie la cible du toucher, déplace le doigt en deux temps, attend un changement réel des pixels centraux, vérifie le zoom et contrôle le retour à l’image initiale après recentrage au même zoom. Aucun changement de geste requis dans l’application. Test Chromium hors ligne réussi à 320 pixels sur 30 observations. Contre-épreuve locale sans mouvement du doigt rejetée comme prévu, sans modification de la suite publiée.

Reprise — contrôler les méthodes, les tableaux et les calculs des 32 cours, en commençant par les huit relevés B du cycle II. Complexité moyenne pour le diagnostic tactile (mini, raisonnement moyen), haute pour la comparaison pédagogique (général, raisonnement élevé), faible pour le suivi des résultats (mini, raisonnement faible).

## 2 · Autonomie dans les exercices de première année

Périmètre — application V1.17.0, exercices d’application, méthodes, corrigés, simulations. Les résultats ci-dessous sont ceux des modèles et données du cours. Les contrôles portent sur la cohérence interne. Ils ne constituent ni une nouvelle expertise des publications scientifiques, ni un essai des vidéos externes ou des anciens PDF.

Dans les huit tableaux du cycle II, le second relevé reprenait les nombres d’un exemple. Pour les herbiers, la méthode conserve l’exemple 42/60, tandis que le tableau, la consigne et le corrigé de l’exercice utilisent désormais 35/70. Le curseur permet de doubler 80. Les exemples des cycles II à IV suivent désormais le sens demandé dans la consigne, A moins B. Huit corrigés précisent l’interprétation des mesures.

### Cycle I

| Cours | Résultats repères | Point de méthode |
|---|---|---|
| 1 · L’océan, un monde vivant | A, B, C donnent 20, 30, 70 puis 20, 60, 70. Pressions ≈ 2, 11 et 101 bars. | Plafonner la lumière à 100 avant le minimum. Ajouter la pression atmosphérique. |
| 2 · La cellule marine : de la bactérie à la baleine | S/V vaut 6, 3 et 1,5 µm⁻¹. | Distinguer le sens du flux d’eau de la variation du volume. |
| 3 · L’origine et l’évolution de la vie marine | 66,7 %, 88,9 %, 97,0 %. | Recalculer le total à chaque génération. |
| 4 · Le plancton : l’univers invisible qui nourrit les océans | 400 m à l’aller, 800 m aller-retour. 200 → 80 → 32 → 12,8. | Rapporter le dernier flux aux 1 000 unités initiales pour obtenir 1,28 %. |
| 5 · Les algues et les plantes marines | 36,8 % et 13,5 %. Seuil à 23 m et 11,5 m. | Convertir 10 % en 0,10 avant le logarithme. |
| 6 · Les invertébrés marins | 120 puis 240 particules par heure, soit 480 puis 960 en quatre heures. | Distinguer particules filtrées et capturées. |
| 7 · Les poissons et les vertébrés marins | 200 puis 100 individus. | Sans retrouvaille, cet estimateur est indéfini. |
| 8 · Les réseaux trophiques marins | 1 000 → 100 → 10 kJ/m²/an. Position trophique de 3,3. | Un écart de 0,1 entre moyennes ne suffit pas pour conclure. |

### Cycle II

| Cours | Relevé A | Relevé B | A moins B | Interprétation ou limite |
|---|---|---|---|---|
| 9 · Méditerranée · Lire un herbier de posidonie | 36/60 → 60 % | 35/70 → 50 % | 10 points de pourcentage | A est plus couvert que B. |
| 10 · Récifs · Quand le corail pâlit | 18/72 → 25 % | 12/60 → 20 % | 5 points de pourcentage | La baisse peut résulter de la disparition de colonies blanchies du groupe des survivantes. |
| 11 · Mangroves · Quand les racines modifient le rivage | 48/4 → 12 g/m² | 55/5 → 11 g/m² | 1 g/m² | Le devenir du dépôt lors de la marée suivante reste inconnu. |
| 12 · Littoral · Pourquoi les espèces forment-elles des étages ? | 90/360 → 25 % | 120/300 → 40 % | -15 points de pourcentage | Le résultat ne décrit pas toutes les marées et ne mesure pas directement le dessèchement. |
| 13 · Forêts de kelp · Que reste-t-il quand la canopée disparaît ? | 84/12 → 7 individus/m² | 48/8 → 6 individus/m² | 1 individu/m² | La densité ne mesure pas la quantité consommée par individu. |
| 14 · Régions polaires · Le calendrier de la banquise | 12/30 → 40 % | 21/35 → 60 % | -20 points de pourcentage | Ce résultat ne donne ni la ration ni la survie du krill. |
| 15 · Haute mer · Que voit le satellite ? | 3/2 → 1,5 | 9/3 → 3 | -1,5 | Le rapport entre les stations double entre le premier relevé et le second. |
| 16 · Abysses · D’où vient la nourriture ? | 12/80 → 15 % | 8/100 → 8 % | 7 points de pourcentage | Dans le relevé A, la différence de flux vaut 80 − 12 = 68 mg C/m²/j. |

### Cycle III

| Cours | Relevé A | Relevé B | A moins B | Interprétation ou limite |
|---|---|---|---|---|
| 17 · Pourquoi les coraux pondent-ils ensemble ? | 72/90 → 80 % | 54/90 → 60 % | 20 points de pourcentage | Le courant pourrait différer entre sites. |
| 18 · Comment disparaître sur un damier ? | 12/60 → 20 % | 36/60 → 60 % | -40 points de pourcentage | Un observateur entraîné peut détecter plus de cibles. |
| 19 · Produire de la lumière pour se cacher | 42/60 → 70 % | 15/50 → 30 % | 40 points de pourcentage | La couleur et l’angle peuvent trahir la silhouette. |
| 20 · Une seiche peut-elle attendre ? | 18/24 → 75 % | 9/20 → 45 % | 30 points de pourcentage | L’ordre des essais peut modifier la satiété. |
| 21 · La tortue a-t-elle une carte ? | 24/40 → 60 % | 12/50 → 24 % | 36 points de pourcentage | Un cap différent peut être adapté à une autre région. |
| 22 · Que partage le corail avec ses algues ? | 36/60 → 60 % | 45/100 → 45 % | 15 points de pourcentage | B fournit la masse la plus élevée, 45 mg contre 36 mg en A, soit 9 mg de plus malgré une fraction transférée plus faible. |
| 23 · Le prix d’une protection contre le gel | 32/40 → 80 % | 10/50 → 20 % | 60 points de pourcentage | Les cristaux initiaux peuvent être plus gros en A. |
| 24 · Reconnaître un dauphin à son sifflement | 21/30 → 70 % | 12/40 → 30 % | 40 points de pourcentage | La familiarité peut agir sur la réponse. |

### Cycle IV

| Cours | Relevé A | Relevé B | A moins B | Interprétation ou limite |
|---|---|---|---|---|
| 25 · Quand la mer connaît une canicule | 12/30 → 40 % | 6/30 → 20 % | 20 points de pourcentage | Les totaux ne révèlent pas les jours consécutifs. |
| 26 · Pourquoi le pH baisse-t-il ? | 18/60 → 30 % | 6/60 → 10 % | 20 points de pourcentage | La température diffère aussi. |
| 27 · Une fibre bleue est-elle un plastique ? | 36/12 → 3 suspects/L | 30/15 → 2 suspects/L | 1 suspect/L | Une fibre visuelle reste à identifier. |
| 28 · Quand de bonnes prises cachent un déclin | 90/6 → 15 kg/h | 96/8 → 12 kg/h | 3 kg/h | Les bateaux ont changé leur équipement. |
| 29 · Une réserve protège-t-elle vraiment ? | 28/40 → 70 % | 20/40 → 50 % | 20 points de pourcentage | La situation initiale est inconnue. |
| 30 · De l’algue brune au matériau | 15/60 → 25 % | 18/90 → 20 % | 5 points de pourcentage | A présente le meilleur rendement, mais B fournit 18 kg contre 15 kg en A. |
| 31 · Explorer un canyon sans tout voir | 18/60 → 0,3 ind./m² | 20/100 → 0,2 ind./m² | 0,1 ind./m² | A montre la densité observée la plus élevée, même si B compte deux éponges de plus. |
| 32 · Une absence dans le carnet est-elle une disparition ? | 9/12 → 75 % | 8/16 → 50 % | 25 points de pourcentage | Les visites positives sont plus fréquentes en A. |

## 3 · Résultats locaux et reprise

- 64 suites statiques sur 64 réussies, dont audit-marin.cjs. Le nouveau test échoue sur la version antérieure. Il vérifie la présence des méthodes et des glossaires, la structure des 160 questions corrigées et des quatre examens (8 + 6 + 6), et recalcule les 48 relevés des cycles II à IV. Pour le cycle I, methodes-marines.cjs vérifie les huit modèles et leurs cas limites.
- Cinq suites Chromium ciblées sur cinq réussies avec test:browser et les filtres microscope, methodes-marines, ecosystemes, strategies-marines et avenir-ocean. Les méthodes sont accessibles dans les 32 cours sur les trois parcours hors ligne à 320 pixels. Ce test inclut la conservation d’une réponse après rechargement.
- npm run release:check et git diff --check réussis.

Reprise — sur la PR 161, vérifier les contrôles du dernier commit, en particulier microscope-browser.cjs dans le navigateur GitHub. Attendre la confirmation de fusion avant publication. Sur Android physique, ouvrir une lame, zoomer, déplacer au doigt et recentrer. Ce dernier essai reste distinct du test simulé.
