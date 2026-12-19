# Forces et moments sur un châssis

Physique · Mécatronique · Première année

**Essentiel** · 1 à 5 et 7, environ 34 minutes. **Universitaire** · les huit séquences. **Recherche** · ajouter les questions expérimentales.

Les valeurs sont des exemples calculés. Dans les dessins, les distances horizontales sont proportionnelles aux positions indiquées.

<details open><summary><strong>1. Une batterie change de place</strong> · 5 min</summary>

Un petit robot porte une batterie que l’on peut faire coulisser entre les roues arrière et les roues avant. On glisse une balance sous chaque essieu. Quand on avance la batterie, la balance avant indique davantage et la balance arrière indique moins. Pourtant, personne n’a ajouté ni retiré de pièce. Quelle grandeur la batterie a-t-elle modifiée pour que les deux instruments s’en aperçoivent ?

> **Même poids, appuis différents**
>
> La somme des lectures reste constante sur sol horizontal, au repos.

![Charge centrée](moments/appuis-0.svg)

*Les deux balances reçoivent la même charge lorsque le centre de masse est au milieu. Les longueurs des flèches sont indicatives.*

Avant tout calcul, imagine une planche que deux personnes tiennent par les extrémités. Une troisième dépose un sac au milieu. Par symétrie, chacune des deux premières personnes supporte la moitié du poids ajouté. Déplace maintenant le sac jusqu’à une main. La personne de ce côté sent presque toute la charge. L’autre main reste en place, mais son effort diminue. La position du sac a changé la façon dont le poids tend à faire tourner la planche autour de chaque main.

<details><summary>Interpréter une balance</summary>

Remplaçons les mains par deux appuis et le sac par une batterie. Les balances mesurent chacune une force de contact. Sur une balance graduée en kilogrammes, l’affichage habituel représente une masse équivalente. Pour travailler en newtons, multiplie cette indication par l’accélération locale de la pesanteur, environ 9,81 m/s². Dans les exemples qui suivent, les forces sont déjà données en newtons.

</details>

Nous chercherons d’abord à prévoir les lectures des balances. Nous ferons ensuite le chemin inverse pour localiser le centre de masse sans démonter le robot. À la fin du cours, tu pourras expliquer pourquoi une roue motrice peut perdre de l’adhérence alors même que la masse totale du véhicule reste identique.

**À retenir** — La position de la charge modifie les efforts.

**Erreur fréquente** — Comparer directement des kilogrammes et des newtons.

**Recherche** — Comment distinguer un déplacement de batterie d’un ajout de masse ?

</details>

<details><summary><strong>2. Dessiner les actions extérieures</strong> · 5 min</summary>

Regarde le châssis de profil, l’arrière à gauche. Appelons A le contact arrière et B le contact avant. La distance horizontale entre les deux vaut L. Une verticale passant par le centre de masse G coupe la ligne AB à la distance x de A. Ce choix d’origine doit accompagner chaque valeur de position. Dire « à cinq centimètres » ne permet aucun calcul tant que l’on ignore depuis quel appui on mesure.

> **Rₐ + Rᵦ = P**
>
> Les réactions verticales équilibrent le poids P.

![Vue de profil](moments/appuis-1.svg)

*Les appuis poussent vers le haut et le poids agit vers le bas. Les flèches indiquent les directions. Les longueurs des flèches sont indicatives.*

Isole le robot entier, batterie et roues comprises. Dans un champ de pesanteur pratiquement uniforme, les poids des pièces ont le même effet global qu’une force unique P dirigée vers le bas et appliquée en G. L’action de la batterie sur son support appartient aux interactions internes du système choisi. Si tu ajoutes cette action au poids total, tu comptes deux fois sa contribution.

Le sol pousse le robot vers le haut en A et en B. Nous notons ces réactions normales Rₐ et Rᵦ. Sur le dessin du robot isolé, les deux flèches montent. Les forces vers le bas exercées par les roues sur les balances figureraient sur un dessin des balances elles-mêmes. Cette distinction permet d’éviter une erreur classique qui consisterait à annuler chaque réaction par son action réciproque. [3]

<details><summary>Limites de la vue de profil</summary>

Nous supposons un sol horizontal, un châssis rigide, deux contacts actifs et aucune autre action extérieure que le poids et ces réactions. Chaque appui représente ici un essieu entier. Le dessin de profil ne fournit aucune information sur la répartition entre roues gauche et droite. Pour la déterminer, il faudrait notamment connaître la position latérale du centre de masse et la façon dont la suspension se déforme.

</details>

**À retenir** — Dessine les actions reçues par le système.

**Erreur fréquente** — Compter deux fois la batterie.

**Recherche** — Pourquoi deux balances ne permettent-elles pas de connaître la charge de chaque roue ?

</details>

<details><summary><strong>3. Trouver le vrai bras de levier</strong> · 6 min</summary>

Imagine une clé qui serre un écrou. Pousse son extrémité dans le prolongement du manche. Même avec un effort important, tu tournes difficilement l’écrou. Sans déplacer ta main, pousse maintenant perpendiculairement au manche. L’effet de rotation devient maximal pour cette même intensité de force. La distance entre la main et l’écrou est restée constante. La direction de la poussée a changé.

> **|M| = F × d**
>
> d est la distance perpendiculaire à la ligne d’action.

Trace la droite qui prolonge la flèche de la force dans les deux sens. C’est sa ligne d’action. Depuis le centre O de l’écrou, trace la plus courte distance jusqu’à cette droite. Ce segment lui est perpendiculaire. Sa longueur d constitue le bras de levier. La valeur absolue du moment est le produit de la force F par cette distance. Une droite qui traverse O donne d = 0, même si la main est loin de O. [1]

Avec une clé de 20 cm et une force de 15 N perpendiculaire, le moment a pour norme 15 × 0,20 = 3 N·m. Si l’angle entre le manche et la force vaut 30°, le bras de levier devient 0,20 × sin 30° = 0,10 m. Le moment tombe à 1,5 N·m. La composante parallèle au manche ne contribue pas à la rotation autour de l’écrou.

![Clé de 20 cm et force inclinée à 30 degrés](moments/cle.svg)

*Le segment oblique vert mesure 10 cm. Il rejoint à angle droit la ligne de la force. Le manche mesure 20 cm.*

<details><summary>Retrouver le sinus</summary>

Pour retrouver le sinus, considère le triangle rectangle formé par O, la main et le pied de la perpendiculaire. La distance r de O à la main constitue l’hypoténuse. Le côté opposé à l’angle aigu vaut r sin θ. Pour un angle obtus, son supplémentaire donne le même sinus. On retrouve ainsi d = r sin θ pour un angle compris entre 0° et 180°. Le signe du moment se détermine séparément.

</details>

Au laboratoire « Forces et moments », règle la force sur 12 N et la distance sur 0,05 m. Prédis ce qui se passe quand l’angle signé passe de −90° à −30°, puis à 0°. Le sinus vaut successivement −1, −0,5 et 0. Le moment passe donc de −0,60 à −0,30 N·m puis s’annule. Cette fois l’angle signé encode directement le sens de rotation.

**À retenir** — Une force passant par le pivot a un moment nul.

**Erreur fréquente** — Employer toute la longueur de la clé pour une force oblique.

**Recherche** — Quelle direction maximise le moment à force donnée ?

</details>

<details><summary><strong>4. Donner un signe à chaque rotation</strong> · 5 min</summary>

Fixons une convention pour toute la page. Une rotation dans le sens inverse des aiguilles d’une montre reçoit le signe positif. Une rotation dans le sens horaire reçoit le signe négatif. Pour attribuer un signe, imagine que la pièce puisse tourner autour du point choisi et que seule la force étudiée subsiste. Dans quel sens partirait-elle ?

> **ΣF⃗ = 0 et ΣMₐ = 0**
>
> Les deux bilans doivent être satisfaits simultanément.

Une force de 10 N vers le bas située à 0,30 m à droite de A ferait descendre le côté droit. Son moment autour de A vaut donc −3,0 N·m. Une réaction vers le haut appliquée au même endroit fait l’inverse. À gauche de A, la même force descendante donnerait un moment positif. Le mot « vers le bas » ne détermine donc pas à lui seul le signe du moment.

Pour un corps au repos dans un référentiel supposé galiléen, les composantes horizontales et verticales de la résultante doivent être nulles. Il faut également que la somme des moments autour d’un même point soit nulle. Dans notre problème plan, ces conditions maintiennent le repos initial tant que le modèle reste valable. [3]

<details><summary>Pourquoi les deux bilans sont nécessaires</summary>

Pourquoi deux vérifications ? Pose mentalement deux forces de 5 N sur une barre horizontale, l’une vers le bas à gauche et l’autre vers le haut à droite. La somme vectorielle vaut zéro. Si les lignes d’action sont distantes de 0,40 m, le moment total autour du point gauche vaut pourtant +2 N·m. Ce couple peut mettre la barre en rotation. À l’inverse, une poussée unique passant par le centre de masse peut accélérer la translation sans produire de moment autour de ce centre.

</details>

**À retenir** — Choisis un sens positif et conserve-le.

**Erreur fréquente** — Changer de point au milieu du bilan.

**Recherche** — Comment vérifier le résultat en inversant toute la convention de signe ?

</details>

<details><summary><strong>5. Résoudre le problème des deux balances</strong> · 7 min</summary>

Le robot pèse 12 N. L’empattement, c’est-à-dire la distance entre les deux essieux, vaut 20 cm. Le centre de masse se projette 5 cm devant A. Avant d’écrire les équations, prédis quel appui porte le plus. Le poids agit près de A. Nous attendons donc une réaction arrière supérieure à la réaction avant.

> **Rᵦ = P × x / L**
>
> x se mesure depuis A et L sépare les appuis.

Le bilan vertical donne Rₐ + Rᵦ = 12 N. Les couples de valeurs 6 et 6, 8 et 4 ou encore 9 et 3 satisfont tous cette égalité. Pour trancher, prenons les moments autour de A. La réaction arrière passe par A et son bras de levier est nul. Elle disparaît de cette équation, tout en restant présente dans le bilan vertical. C’est précisément l’intérêt de ce choix de pivot. [4]

La réaction avant donne un moment positif de 0,20 Rᵦ. Le poids donne un moment négatif de −0,05 × 12 = −0,60 N·m. À l’équilibre, 0,20 Rᵦ − 0,60 = 0. En divisant 0,60 N·m par 0,20 m, on obtient Rᵦ = 3 N. Il reste Rₐ = 12 − 3 = 9 N à l’arrière. La prédiction est confirmée et les deux appuis poussent effectivement vers le haut.

![5 cm sur 20 cm](moments/appuis-4.svg)

*Le poids est au quart de la portée. L’avant porte un quart de la charge. Les longueurs des flèches sont indicatives.*

<details><summary>Vérification autour de B</summary>

Vérifie maintenant le même résultat autour de B. Le poids se situe 0,15 m à sa gauche. Son moment vaut +1,80 N·m. La réaction arrière donne −0,20 × 9 = −1,80 N·m. La somme vaut zéro. Si tu trouves une valeur différente en changeant de pivot, vérifie d’abord les distances et les signes avant de recommencer les divisions.

</details>

**À retenir** — Choisir A élimine le moment de sa réaction.

**Erreur fréquente** — Répartir automatiquement la charge à parts égales.

**Recherche** — Quel choix de pivot permet de calculer directement la réaction arrière ?

</details>

<details><summary><strong>6. Déplacer la charge et vérifier les limites</strong> · 6 min</summary>

En remplaçant les nombres par leurs symboles, le bilan autour de A devient L Rᵦ = x P. Divise par L. La fraction du poids portée à l’avant vaut x/L. La part arrière vaut ce qui reste, soit (L − x)/L. Ces rapports sans dimension permettent une vérification immédiate. Au milieu, x/L vaut un demi. À la verticale de A, il vaut zéro. À la verticale de B, il vaut un.

> **Rₐ = P × (L − x) / L**
>
> Ce modèle suppose les deux contacts actifs.

Reviens à la tablette de l’enquête. Deux appuis sont espacés de 0,50 m. Un poids supplémentaire de 10 N est posé à 0,10 m du gauche. La réaction droite augmente de 10 × 0,10 / 0,50 = 2 N et la gauche de 8 N. Il s’agit des variations dues au poids ajouté. Pour obtenir les lectures totales, il faut aussi connaître les réactions dues à la tablette vide.

Déplace ce poids à 0,30 m de gauche. La droite reçoit maintenant 6 N supplémentaires. Pour vérifier la gauche, choisis B. Le bras du poids vaut 0,20 m et son moment a pour norme 2,0 N·m. La réaction supplémentaire gauche vaut 2,0 ÷ 0,50 = 4,0 N. Le déplacement a transféré 4 N d’un appui à l’autre sans changer la somme.

![30 cm sur 50 cm](moments/appuis-5.svg)

*Les flèches représentent uniquement les forces supplémentaires dues au poids ajouté. Les longueurs des flèches sont indicatives.*

<details><summary>Perte de contact</summary>

Que prédirait la formule si le centre de masse de l’ensemble se projetait au-delà de B ? Avec L = 0,20 m et x = 0,22 m, le modèle donne Rᵦ = 13,2 N et Rₐ = −1,2 N pour un poids de 12 N. Un appui simple peut pousser, mais ne retient pas le châssis vers le bas. Cette solution signale que l’équilibre supposé avec deux contacts est impossible. À la limite x = L, la réaction arrière s’annule. Une fixation capable de tirer conduirait à un autre modèle.

</details>

**À retenir** — Vérifie que chaque réaction est possible.

**Erreur fréquente** — Confondre charge ajoutée et poids total.

**Recherche** — Comment une fixation modifierait-elle la condition de basculement ?

</details>

<details><summary><strong>7. Relier répartition du poids et adhérence</strong> · 6 min</summary>

Le moteur entraîne les roues arrière. Sur sol horizontal, quel effort longitudinal pourraient-elles transmettre sans glisser ? Dans le modèle simple de frottement sec, la valeur absolue de la force tangentielle statique est au plus égale au coefficient de frottement statique μₛ multiplié par la réaction normale N. Cette limite dépend des surfaces en contact et de la charge normale. [2]

> **|fₛ| ≤ μₛ N**
>
> N désigne ici la réaction normale au contact.

Choisissons μₛ = 0,60 pour un exemple fictif. Lorsque l’arrière porte 9 N, sa borne d’adhérence vaut 0,60 × 9 = 5,4 N. Si une résistance extérieure équilibrée exige une traction de 2 N et que les réactions restent inchangées, le frottement mobilisé vaut 2 N. Il reste une marge de 3,4 N. En l’absence de sollicitation tangentielle, le frottement peut être nul.

Si la projection du centre de masse avance jusqu’à 0,18 m de A, l’avant porte 12 × 0,18 / 0,20 = 10,8 N. L’arrière ne porte plus que 1,2 N. Sa borne tombe à 0,72 N. Une demande de 2 N dépasse maintenant cette valeur. Le modèle permet de détecter la perte possible d’adhérence. Il ne donne ni la vitesse de glissement ni le comportement précis du pneu.

![Bornes de traction arrière pour deux positions de la batterie](moments/adherence.svg)

*La seconde borne ne représente que 13,3 % de la première. Une demande de 2 N la dépasse.*

<details><summary>Limites du modèle statique</summary>

Ce raisonnement compare deux états à répartition verticale supposée connue. Une force horizontale appliquée en hauteur peut aussi modifier les réactions par son moment. Un démarrage rapide introduit des accélérations. Une pente modifie les composantes du poids. Dans chacune de ces situations, il faut redessiner les actions et reprendre les équations avant d’utiliser la borne de frottement.

</details>

**À retenir** — Le frottement s’adapte à la demande dans sa limite.

**Erreur fréquente** — Remplacer systématiquement une inégalité par une égalité.

**Recherche** — Quelles données manquent pour étudier un démarrage en pente ?

</details>

<details><summary><strong>8. Retrouver le centre de masse par la mesure</strong> · 7 min</summary>

Deux balances indiquent 7,5 N à l’arrière et 4,5 N à l’avant. Les appuis sont espacés de 20 cm. Où passe la verticale du centre de masse ? La somme donne le poids de 12 N. La balance avant porte 4,5 / 12 = 0,375 du total. La projection se trouve donc à 0,375 × 20 = 7,5 cm de A. Le modèle fournit une position horizontale. Il ne révèle pas à quelle hauteur la batterie est installée.

> **x = L × Rᵦ / (Rₐ + Rᵦ)**
>
> Les deux indications doivent utiliser la même unité.

![7,5 cm sur 20 cm](moments/appuis-7.svg)

*La position se déduit de la part de charge mesurée à droite. Les longueurs des flèches sont indicatives.*

Pour contrôler l’expérience, place les deux surfaces d’appui au même niveau et vérifie leur zéro. Relève les deux indications ensemble, puis permute les instruments en conservant le même sens du châssis. Une différence qui suit la balance suggère un décalage instrumental. Une différence qui reste liée à la position peut être due à la répartition de la masse ou à la géométrie des appuis. Répéter une mesure permet d’en observer la dispersion.

<details><summary>Sensibilité de la mesure</summary>

Avec un poids total supposé connu exactement, une variation de 0,1 N sur l’indication avant déplace la position calculée de 20 × 0,1 / 12 cm, soit environ 1,7 mm. Lorsque le poids total provient lui aussi des deux balances, la même lecture intervient au numérateur et au dénominateur. Il faut alors recalculer la fraction avec les deux mesures modifiées de façon cohérente.

</details>

Pour finir, cache les calculs et décris la démarche à quelqu’un qui n’a pas vu le dessin. Nomme les actions extérieures. Indique l’origine des distances et le sens des rotations. Choisis le point qui élimine une inconnue, résous les deux bilans puis teste les signes des réactions. La meilleure vérification consiste à prévoir ce qui doit se produire quand on déplace la charge, avant de regarder les balances.

**À retenir** — Vérifie le résultat en changeant de pivot.

**Erreur fréquente** — Déduire la hauteur du centre de masse des deux seules lectures.

**Recherche** — Comment distinguer un défaut de zéro et un déséquilibre de charge en permutant les instruments ?

</details>

## Exercice

Un châssis immobile repose sur deux lignes d’appui horizontales espacées de 0,20 m. Son poids de 12 N agit verticalement, à 0,05 m de l’appui arrière vers l’avant. Les appuis ne fournissent que des réactions verticales et aucune autre charge n’agit. Trouve les deux réactions.

<details><summary>Correction</summary>

1. Pivot arrière, sens antihoraire positif : +0,20 R_av − 0,05 × 12 = 0. 2. R_av = 3 N. 3. La somme verticale impose R_ar = 12 − 3 = 9 N. 4. Les deux valeurs sont positives et l’appui proche du centre de masse porte davantage. L’accélération et les charges latérales sont exclues.

</details>

## Quiz

**Quel est le moment d’une force dont la ligne d’action traverse le pivot ?**

- F × r
- 0 N·m
- F/r

<details><summary>Réponse</summary>

0 N·m — Le bras de levier perpendiculaire est nul.

</details>

**Une force verticale de 10 N dirigée vers le bas agit à 0,30 m à droite d’un pivot. Quel moment donne-t-elle si le sens antihoraire est positif ?**

- −3,0 N·m
- +3,0 N·m
- −30 N·m

<details><summary>Réponse</summary>

−3,0 N·m — La force fait tourner dans le sens horaire et la norme vaut 10×0,30.

</details>

**Un poids de 12 N agit à 0,05 m devant un appui arrière. L’appui avant est à 0,20 m de l’arrière. Quelle réaction porte l’avant ?**

- 9 N
- 3 N
- 12 N

<details><summary>Réponse</summary>

3 N — L’équilibre des moments autour de l’arrière donne 0,20Rᵥ=0,05×12.

</details>

**À coefficient μₛ identique, que devient la borne d’adhérence si la réaction N est divisée par trois ?**

- Elle ne change pas.
- Elle est multipliée par trois.
- Elle est divisée par trois.

<details><summary>Réponse</summary>

Elle est divisée par trois. — La valeur maximale dans ce modèle vaut μₛN et est proportionnelle à N.

</details>

**Deux appuis espacés de 0,50 m portent un poids ajouté de 10 N à 0,30 m du gauche. Quelle part du poids ajoute-t-on à la réaction gauche ?**

- 4,0 N
- 6,0 N
- 10 N

<details><summary>Réponse</summary>

4,0 N — La droite porte 6,0 N d’après le bilan des moments. Le reste vaut 10−6,0=4,0 N.

</details>

## Recherche

Les balances indiquent 7,5 N et 4,5 N. Propose deux explications concurrentes à cet écart. Construis un tableau de mesures après permutation des appareils, prédis les résultats selon chaque hypothèse et précise ce que le protocole ne permet pas de trancher. Justifie ton modèle à partir des bilans du chapitre et de la référence [4].

## Séminaire

Un châssis de poids 12 N repose à l’équilibre sur deux appuis espacés de 0,20 m. Son centre de masse se situe à 0,18 m de l’appui arrière vers l’avant, sans autre charge. Calcule les deux réactions verticales et compare l’adhérence arrière à celle du même châssis avec le centre à 0,05 m de l’appui arrière, pour un même coefficient de frottement statique.

- Modélisation et hypothèses · 6 points
- Raisonnement, calculs ou protocole justifiés · 8 points
- Interprétation et limites · 6 points

<details><summary>Résultat attendu</summary>

On trouve 10,8 N à l’avant et 1,2 N à l’arrière. À coefficient statique égal, l’effort longitudinal transmissible par l’essieu arrière diminue.

</details>

## Glossaire

- **Moment** — Effet de rotation d’une force par rapport à un point ou un axe.
- **Bras de levier** — Distance perpendiculaire du pivot à la ligne d’action.
- **Réaction normale** — Force exercée perpendiculairement à la surface de contact.
- **Empattement** — Distance longitudinale entre les essieux.
- **Couple de forces** — Deux forces opposées, de même intensité et de lignes distinctes.
- **Adhérence** — Contact sans glissement relatif.
- **Ligne d’action** — Droite passant par le point d’application et parallèle à la force.

## Références

1. OpenStax · Rice University · [Torque](https://openstax.org/books/university-physics-volume-1/pages/10-6-torque), 2016.
2. OpenStax · Rice University · [Friction](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction), 2016.
3. OpenStax · Rice University · [12.1 Conditions for Static Equilibrium](https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium), 2016.
4. OpenStax · Rice University · [12.2 Examples of Static Equilibrium](https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium), 2016.
