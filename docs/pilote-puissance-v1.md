# Travail et puissance — cours pilote

Physique · Academia Universalis · version de travail (non publiée)

Ouvre les séquences à ton rythme. En parcours Essentiel, suis les étapes 1, 2, 3, 4, 6 et 10 (environ 36 min). Le parcours Universitaire comprend les dix séquences et les démonstrations. En Recherche, mène aussi l’enquête de la séquence 8.

## Objectifs

Calculer et interpréter puissance moyenne et instantanée, lire un bilan énergétique, distinguer énergie, travail et puissance, puis appliquer les modèles de translation, de rotation et de conversion.

## Cours

<details open><summary><strong>1. Que change la durée du trajet ?</strong> · 5 min</summary>

### Monter le même escalier : pourquoi le temps compte

Imaginons deux monte-charges qui transportent chacun une caisse de 20 kg jusqu'à une plateforme située trois mètres plus haut. La première installation réalise l'opération en six secondes ; la seconde en douze.

Les deux caisses gagnent la même énergie potentielle de pesanteur. Pourtant, le premier appareil doit délivrer cette énergie deux fois plus rapidement.

Cette distinction entre le montant d'un transfert et sa rapidité fonde la notion de puissance. Elle intervient aussi bien dans la mécanique d'un véhicule que dans le dimensionnement d'un moteur ou la lecture d'un compteur électrique.

> **Même charge · même hauteur**
>
> Les deux caisses gagnent autant d’énergie potentielle. La plus rapide la reçoit en deux fois moins de temps.

![Deux caisses de 20 kg élevées de 3 m en 6 et 12 secondes](puissance/levage.svg)

*Le même travail en deux fois moins de temps demande deux fois plus de puissance moyenne.*

Pour étudier correctement une situation, commence par définir ton système. Si le système est la caisse, le monte-charge lui transmet une énergie mécanique.

Si le système comprend le moteur, il faut également expliquer l'énergie électrique reçue et la chaleur dissipée. Si l'on considère la caisse et la Terre ensemble, la montée correspond à une augmentation de leur énergie potentielle de pesanteur.

Ces descriptions sont compatibles, mais elles ne mesurent pas la même grandeur. La même opération peut donc conduire à plusieurs valeurs de puissance, selon le transfert observé et la frontière adoptée.

<details><summary>Organisation du chapitre</summary>

Cette leçon suppose que tu sais lire une durée, calculer une vitesse moyenne et reconnaître une force. Nous reconstruirons le travail et son unité avant d'aborder la notion de dérivée.

Au terme du chapitre, tu devras savoir distinguer une puissance instantanée d'une moyenne, retrouver un travail à partir d'une courbe, interpréter les signes et dresser un bilan simple de conversion. Pour le parcours essentiel, étudie les quatre premières sections, la rotation et la synthèse, puis effectue les exercices et le quiz ; le parcours universitaire ajoute le rendement, l'électricité, le dossier documentaire et la démarche de mesure.

La recherche prolonge facultativement le dossier à l'aide du rapport original. [1]

</details>

**À retenir** — Choisis le système avant de comparer deux puissances.

**Erreur fréquente** — Confondre la consommation du moteur avec l’énergie reçue par la caisse.

</details>

<details><summary><strong>2. Calculer une puissance moyenne</strong> · 7 min</summary>

### Travail, énergie et puissance moyenne : construire les relations

Lorsqu'une force constante agit sur un objet qui se déplace, elle peut lui transférer de l'énergie. On note W le travail de cette force, F sa norme, d la longueur du déplacement, et θ l'angle entre force et déplacement.

La relation est W = F d cos θ. La projection F cos θ sélectionne la composante parallèle au déplacement.

Si la force est orientée dans le sens du mouvement, le travail est positif ; si elle s'y oppose, il est négatif. Une force perpendiculaire au déplacement ne réalise aucun travail sur le point considéré. [6]

> **Pₘₒᵧ = W / Δt**
>
> W désigne le travail en joules et Δt la durée en secondes. Le résultat est une puissance en watts.

Dans le Système international (SI), une force est mesurée en newtons (N), une distance en mètres (m) et un travail en joules (J). Un joule correspond au travail d'une force de un newton déplacée d'un mètre dans sa propre direction.

La puissance moyenne P_moy sur une durée Δt strictement positive est le quotient W/Δt, où la lettre W dans la formule représente ici un travail, et non le symbole d'unité watt. Le watt (W) vaut un joule par seconde : 1 W = 1 J/s = 1 kg·m²·s⁻³.

Ainsi, transmettre 600 J en vingt secondes représente 30 W. [1,3]

1. **Calculer le travail de levage** — 20 × 9,81 × 3 = 588,6 J
2. **Comparer les deux durées** — 588,6 ÷ 6 = 98,1 W et 588,6 ÷ 12 = 49,05 W

<details><summary>Lire le raisonnement complet</summary>

Reprenons le monte-charge. Dans le modèle idéal, au début et à la fin les vitesses sont égales, et l'on néglige les frottements.

La variation de l'énergie potentielle vaut mgh = 20 × 9,81 × 3 = 588,6 J. Pour gagner cette hauteur en 6 s, la puissance utile moyenne est 588,6/6 = 98,1 W.

Pour 12 s elle vaut 49,05 W. Doubler la durée, à travail identique, divise la puissance moyenne par deux.

Le travail de la pesanteur pendant la montée vaut −588,6 J ; le travail de la traction est positif. Attention : le travail total des forces sur la caisse mesure sa variation d'énergie cinétique, et vaut zéro entre ces deux états de même vitesse.

Ne confonds pas le travail utile de levage avec le travail résultant. [7]

</details>

Le laboratoire interactif du chapitre conserve un transfert utile de 600 J et permet de varier la durée de 5 à 60 s. Prédis la puissance à 10, 20 puis 40 s, compare le calcul et observe la courbe : le produit puissance × durée reste constant.

Cette manipulation ne prétend pas simuler un moteur particulier.

<details><summary>Limites de la puissance nominale</summary>

Une machine de 100 W n'est pas nécessairement capable de fournir n'importe quelle quantité d'énergie dans un délai arbitrairement court. Si elle fournit effectivement 100 W de façon constante pendant 15 s, elle transmet 1 500 J.

Si la puissance indiquée est seulement sa valeur nominale, il faut connaître la puissance réellement délivrée au cours de l'opération. Dans tous les calculs, indique d'abord quel transfert est étudié, puis la durée et les unités.

</details>

**À retenir** — À travail égal, doubler la durée divise la puissance moyenne par deux.

**Erreur fréquente** — Lire le W du travail comme une unité. Dans 30 W, le W désigne le watt.

</details>

<details><summary><strong>3. Pourquoi la direction compte-t-elle ?</strong> · 6 min</summary>

### Puissance instantanée : relier la force au mouvement

Une moyenne masque les variations au cours du temps. Avec une masse de 60 kg et un gain de hauteur de 3 m, on obtient mgh = 1 765,8 J.

En douze secondes, la moyenne de puissance utile sur le trajet entier vaut environ 147 W. Si ces douze secondes comportent une interruption de quatre secondes, il ne reste que 8 s de montée ; la moyenne pendant ces huit secondes vaut environ 221 W.

Les deux résultats sont corrects. Aucun ne donne la puissance maximale, car le mouvement pendant les phases actives peut être irrégulier.

> **P = F × v × cos θ**
>
> F est la force en newtons, v la vitesse en m/s et θ l’angle entre les deux vecteurs.

<details><summary>Démontrer la formule instantanée</summary>

On peut découper le mouvement en intervalles de plus en plus courts. Entre t et t + Δt, la puissance moyenne s'écrit ΔW/Δt.

Lorsque cette durée tend vers zéro et que le transfert est dérivable, le quotient tend vers P(t) = dW/dt. C'est la puissance instantanée.

Pour une force appliquée à un point matériel, son travail élémentaire est le produit scalaire de la force et du déplacement élémentaire : dW = F⃗ · dr⃗. En divisant par dt, on obtient P = F⃗ · v⃗, car v⃗ = dr⃗/dt.

Cette relation vaut dans un référentiel choisi, pour la vitesse du point où la force s'applique. [1,6]

</details>

Le produit scalaire se développe sous la forme P = F v cos θ. Une traction de 50 N appliquée à un chariot avançant à 2 m/s délivre 100 W lorsqu'elle est parallèle et de même sens.

À 60° par rapport à la vitesse, elle ne délivre que 50 W : seul le déplacement dans la direction de la force contribue. Si elle est perpendiculaire, P = 0.

Si elle est opposée, P = −100 W. Le signe négatif signifie que cette force retire de l'énergie mécanique au mobile ; il ne signifie pas que l'énergie ou la vitesse de l'objet sont négatives.

![Traction de 50 N à 60 degrés par rapport au mouvement horizontal](puissance/traction.svg)

*La flèche verte représente la projection de la traction sur la direction du mouvement. À 60°, seule la moitié des 50 N contribue à la puissance.*

Prenons un cycle idéal sur une route horizontale à vitesse constante de 5 m/s. La traction vers l'avant vaut 30 N, les résistances vers l'arrière 30 N.

La première fournit 150 W et les secondes −150 W. La puissance résultante des forces vaut zéro : l'énergie cinétique du modèle ponctuel ne varie pas.

Pourtant, le moteur doit bien délivrer une puissance mécanique pour compenser les résistances. C'est pourquoi « vitesse constante » n'est pas synonyme de « pas de transfert énergétique ».

**À retenir** — La composante parallèle à la vitesse détermine le signe de la puissance.

**Erreur fréquente** — Déduire la puissance maximale à partir de la seule moyenne.

</details>

<details><summary><strong>4. Lire une énergie sur une courbe</strong> · 6 min</summary>

### Lire une courbe et retrouver une énergie

La puissance peut être visualisée de deux manières complémentaires. Si l'on représente le travail cumulé W(t) sur un graphique dont l'abscisse est le temps, sa pente locale est la puissance instantanée.

Une droite ascendante correspond à une puissance positive constante. Une courbe horizontale signifie qu'aucun travail supplémentaire n'est transféré par la force considérée.

Une pente plus forte correspond à un transfert plus rapide. Une portion décroissante traduit un travail négatif : le transfert énergétique est orienté dans l'autre sens.

> **W = Σ Pᵢ × Δtᵢ**
>
> Pour des paliers, multiplie chaque puissance Pᵢ par sa durée Δtᵢ, puis additionne les travaux signés.

Si l'on représente directement P(t), le travail entre t₁ et t₂ est l'aire algébrique comprise entre la courbe et l'axe du temps. En notation mathématique, W = ∫ de t₁ à t₂ P(t) dt.

Même si tu ne maîtrises pas encore les intégrales, tu peux commencer avec des rectangles et des triangles : la largeur est exprimée en secondes, la hauteur en watts ; leur produit est donc en joules. Les portions situées sous l'axe sont soustraites, et non additionnées en valeur absolue.

Cette propriété découle du fait que P est le taux de variation du travail. [1]

1. **Additionner les aires** — 120 × 4 + 0 × 2 + 60 × 4 = 720 J
2. **Diviser par la durée totale** — 720 ÷ 10 = 72 W

<details><summary>Lire le raisonnement complet</summary>

Exemple simulé : un actionneur délivre 120 W pendant les quatre premières secondes, puis 0 W pendant deux secondes, puis 60 W pendant quatre secondes. Les trois transferts sont 480 J, 0 J et 240 J.

Le travail total vaut 720 J ; la durée totale, dix secondes ; la puissance moyenne vaut 72 W, alors que le maximum du profil proposé est 120 W. La moyenne arithmétique des trois niveaux serait 60 W : elle est incorrecte parce que ces niveaux ne durent pas aussi longtemps.

Il faut pondérer chaque niveau par sa durée. Les deux nombres 720 J et 72 W répondent à des questions différentes.

</details>

![Puissance en fonction du temps, avec deux rectangles de 480 et 240 joules](puissance/aire.svg)

*De 4 à 6 s, la puissance est nulle. Ces deux secondes comptent dans la durée totale. Les aires colorées donnent 480 + 240 = 720 J, soit 72 W en moyenne.*

<details><summary>Intégrer une rampe de puissance</summary>

Dans un second scénario simulé, la puissance augmente linéairement de 0 à 100 W en cinq secondes, puis reste à 100 W durant trois secondes. La première aire est un triangle de 5 × 100/2 = 250 J ; la seconde est un rectangle de 3 × 100 = 300 J.

Le transfert total vaut 550 J et sa moyenne 68,75 W. Pour une courbe mesurée et irrégulière, on peut approcher l'aire en additionnant des trapèzes entre points consécutifs.

Plus la cadence d'échantillonnage est faible, plus on risque d'ignorer des pics étroits. Le calcul numérique ne remplace donc pas une réflexion sur la qualité des mesures.

</details>

**À retenir** — Sur une courbe de puissance, les aires représentent des énergies.

**Erreur fréquente** — Oublier les pauses dans la durée totale ou donner le même poids à des durées différentes.

</details>

<details><summary><strong>5. Où passe l’énergie du moteur ?</strong> · 6 min · complément</summary>

### Bilans de conversion : puissance absorbée, utile et rendement

Une machine réelle échange plusieurs formes d'énergie avec son environnement. Supposons qu'un moteur reçoit une puissance électrique P_entrée, livre une puissance mécanique P_utile à son arbre et dissipe de l'énergie sous forme de chaleur et d'autres transferts non recherchés.

En régime stationnaire, lorsque son stockage interne d'énergie ne varie pas, P_entrée = P_utile + P_pertes. Si la température ou la vitesse de rotation change, une partie de l'énergie peut momentanément s'accumuler dans le système ; il faut ajouter le taux de variation de cette énergie stockée au bilan.

> **η = Énergie utile / Énergie reçue**
>
> Le rendement η compare deux énergies mesurées sur le même intervalle. Il est sans unité.

Le rendement énergétique η, lettre grecque êta, rapporte ce que l'on souhaite obtenir à ce que l'on a fourni. Sur un intervalle donné, η = E_utile/E_entrée.

En régime stable, ou pour des puissances moyennes calculées sur le même intervalle et représentant ces mêmes transferts, on peut écrire η = P_utile/P_entrée. Il s'agit d'un rapport sans unité, souvent exprimé en pourcentage.

Il est indispensable de définir le service attendu : l'énergie dissipée sous forme de chaleur constitue une perte pour un moteur de traction, mais peut être le résultat utile d'un chauffage électrique.

Imaginons un treuil qui absorbe 250 W et transmet 200 W à la charge en régime stable. Les pertes sont 50 W et le rendement vaut 200/250 = 0,80, soit 80 %.

Pendant trente secondes, le transfert utile est 6 000 J, l'énergie reçue 7 500 J et la différence 1 500 J. Si l'on connaît au contraire la puissance utile demandée et le rendement de 80 %, on trouve la puissance absorbée en divisant par 0,80 : pour 200 W utiles, 250 W doivent entrer.

Multiplier 200 W par 0,80 conduirait à une puissance d'entrée inférieure à la sortie, ce qui contredirait le modèle sans déstockage.

![Répartition des 250 W reçus par le treuil entre 200 W utiles et 50 W de pertes](puissance/rendement.svg)

*Chaque cinquième de la barre représente 50 W. Quatre cinquièmes servent au levage. Le dernier correspond aux pertes en régime stationnaire.*

<details><summary>Comparer deux moteurs</summary>

Le rendement ne dit pas tout de la performance. Un moteur efficace peut délivrer peu de puissance ; un moteur plus puissant peut gaspiller davantage d'énergie.

Un rendement indiqué à une charge donnée ne s'applique pas nécessairement à toutes les vitesses. Au démarrage, à l'arrêt ou en récupération, les flux et les conventions de signe peuvent changer.

Une comparaison honnête impose les mêmes conditions d'utilisation et la même définition de l'énergie utile.

</details>

**À retenir** — À régime stable, 250 W reçus et 200 W utiles laissent 50 W de pertes.

**Erreur fréquente** — Multiplier la puissance utile par le rendement pour retrouver la puissance absorbée. Il faut diviser.

</details>

<details><summary><strong>6. Passer de la force au couple</strong> · 7 min</summary>

### Rotation : couple, vitesse angulaire et puissance à l’arbre

Pour décrire une action tournante, on utilise le moment d'une force, appelé couple lorsqu'il s'agit notamment de caractériser la transmission de rotation. Autour d'un axe fixe, notons τ le couple signé selon l'orientation de cet axe, et ω la vitesse angulaire signée.

Le travail élémentaire vaut dW = τ dθ, où θ représente cette fois un angle de rotation exprimé en radians. En divisant par le temps, on obtient P = τω.

Le résultat est une puissance, et non un couple : τ se mesure en N·m et ω en rad/s. Le radian est un rapport de longueurs, sans dimension physique. [2]

> **P = τ × ω**
>
> Le couple τ est exprimé en N·m et la vitesse angulaire ω en rad/s.

<details><summary>Démontrer la relation de rotation</summary>

On peut retrouver cette formule à partir de la translation. Imagine une force tangentielle appliquée à la périphérie d'un disque de rayon r.

Pour une rotation élémentaire dθ, son point d'application parcourt une longueur r dθ. Avec une force tangentielle F_t, le travail vaut F_t r dθ.

Or le produit F_t r est précisément le moment autour de l'axe ; lorsque la vitesse tangentielle vaut rω, la puissance est F_t rω = τω. Une composante radiale ne fournit pas de travail instantané dans ce modèle à axe fixe.

</details>

![Force tangentielle au bord d’un disque et rayon perpendiculaire](puissance/rotation.svg)

*Au sommet du disque, la force est perpendiculaire au rayon. En un petit angle dθ, son point d’application parcourt r dθ. Cela explique le facteur r dans le couple.*

1. **Convertir la vitesse** — 120 ÷ 60 = 2 tr/s, soit 4π rad/s
2. **Appliquer le couple** — 3 × 4π ≈ 37,7 W

<details><summary>Lire le raisonnement complet</summary>

Exemple : un arbre tourne à 120 tours par minute et reçoit un couple de 3 N·m dans son sens de rotation. Convertis d'abord 120 tr/min en 2 tr/s, puis multiplie par 2π radians par tour : ω = 4π ≈ 12,57 rad/s.

On obtient P = 3 × 12,57 ≈ 37,7 W. Utiliser directement 120 dans le produit donnerait 360, un résultat erroné dont les unités ne conviendraient pas.

Un arbre qui ne tourne pas peut exercer un couple, mais la puissance mécanique délivrée à cet arbre vaut zéro à cet instant.

</details>

Un réducteur idéal divise la vitesse de sortie par quatre et multiplie le couple par quatre : il conserve la puissance. Avec 3 N·m et 12,57 rad/s à l'entrée, on obtiendrait 12 N·m et 3,14 rad/s en sortie.

Un réducteur réel dissipe une partie de la puissance et ne peut pas dans ces conditions conserver les 37,7 W utiles. Les couples et les vitesses doivent toujours appartenir au même axe ou à la même interface mécanique ; les mélanger entre entrée et sortie donnerait un bilan fictif.

Cette règle est fondamentale lorsqu'on dimensionne une transmission.

**À retenir** — Mesure le couple et la vitesse sur le même arbre.

**Erreur fréquente** — Utiliser directement des tours par minute. Multiplie par 2π puis divise par 60.

</details>

<details><summary><strong>7. Distinguer watts et wattheures</strong> · 5 min · complément</summary>

### Électricité : distinguer watts, wattheures et énergie

Dans un circuit continu, une différence de potentiel U mesurée aux bornes d'un récepteur représente l'énergie transférée par unité de charge. Le courant I représente la charge qui traverse une section par unité de temps.

Dans la convention récepteur, lorsque le courant entre par la borne de potentiel supérieur, le produit P = UI donne une puissance électrique reçue positive. Le volt multiplié par l'ampère donne un watt.

Une alimentation de 12 V délivrant 2 A à un récepteur fournit donc 24 W dans ce modèle. Pour un moteur en particulier, cette puissance électrique n'est pas la puissance mécanique à l'arbre. [5]

> **P = U × I**
>
> En courant continu, la tension U en volts multipliée par le courant I en ampères donne la puissance en watts.

Les mesures peuvent varier au cours d'une utilisation. Si un appareil électrique absorbe 24 W pendant une demi-heure à puissance constante, il reçoit 24 × 1 800 = 43 200 J.

On peut exprimer la même énergie en wattheures : 12 Wh. Par définition 1 Wh = 3 600 J ; 1 kWh = 3,6 MJ.

Un kilowatt est en revanche une puissance de 1 000 W, pas une énergie. Un compteur facturant une énergie au kWh cumule les transferts de puissance dans le temps.

Un radiateur idéal de 1 000 W utilisé deux heures reçoit 2 kWh, tandis qu'un appareil idéal de 2 000 W utilisé une demi-heure reçoit 1 kWh.

<details><summary>Cas du courant alternatif</summary>

Il faut éviter de multiplier des moyennes indépendantes lorsqu'une tension et un courant varient conjointement. Le transfert sur une durée se déduit de l'intégrale du produit instantané u(t)i(t).

En courant alternatif sinusoïdal, le produit des valeurs efficaces de tension et de courant exprime une puissance apparente ; la puissance active dépend également du déphasage pour une charge linéaire. Les circuits alternatifs seront étudiés ultérieurement : la formule continue UI ne doit pas être transposée sans établir les conditions.

</details>

Un appareil portant l'indication de 24 W n'est pas forcément en train de recevoir 24 W. La valeur peut caractériser un fonctionnement nominal, une limite ou un point de service.

Pour estimer une énergie effectivement utilisée, on a besoin de la puissance observée, du temps et, éventuellement, des phases de veille. On doit également préciser si l'on raisonne sur l'entrée électrique, la sortie mécanique ou les deux.

Toutes ces grandeurs peuvent être exprimées en watts mais ne représentent pas le même transfert.

**À retenir** — Un appareil de 24 W alimenté pendant une demi-heure à cette puissance reçoit 12 Wh.

**Erreur fréquente** — Prendre la puissance nominale pour une mesure permanente.

</details>

<details><summary><strong>8. Interpréter les données d’une éolienne</strong> · 9 min · complément</summary>

### Document de recherche : une éolienne de référence de 5 MW

Nous allons appliquer le cours à un rapport technique publié en 2009 par Jason Jonkman, Sandy Butterfield, Walt Musial et George Scott au National Renewable Energy Laboratory (NREL). Le rapport propose un modèle de référence d'éolienne offshore afin que différentes équipes puissent comparer leurs simulations.

Les chercheurs ne décrivent pas une mesure de production électrique réalisée sur une machine particulière ; ils définissent des paramètres communs pour des études numériques. Le tableau 5-1 donne une vitesse nominale du rotor de 12,1 tr/min, une vitesse nominale de la génératrice de 1 173,7 tr/min, un rapport de multiplication de vitesse de 97 et un rendement de génératrice de 94,4 %.

Dans l'analyse de commande, chapitre 7, figure aussi une puissance mécanique nominale de 5,296610 MW. [4]

> **5,30 MW × 0,944 ≈ 5,00 MW**
>
> Au point nominal du modèle, la génératrice convertit 94,4 % de la puissance mécanique reçue en puissance électrique.

Reconstituons le bilan. Arrondissons cette entrée mécanique à 5,30 MW.

En appliquant le rendement de 0,944 au point nominal, la puissance électrique obtenue est voisine de 5,00 MW. La différence est proche de 0,30 MW.

Ce calcul ne donne pas les pertes de toute l'installation offshore : il concerne le modèle de conversion décrit, avec une transmission supposée sans pertes de frottement dans le rapport. Il ne faut donc pas interpréter ce rendement comme une proportion de toute l'énergie cinétique traversant la surface balayée par le rotor.

Pour la vitesse de l'arbre lent, ω = 12,1 × 2π/60 ≈ 1,267 rad/s. Avec une puissance mécanique voisine de 5,30 millions de watts, le couple équivalent vaut environ 4,18 millions de N·m, ce qui illustre l'importance de la rotation lente et du couple élevé.

L'arbre rapide tourne environ 97 fois plus vite et, en négligeant les pertes de transmission, le couple y est environ 97 fois plus faible. La puissance reste la même dans cette transmission idéale.

Il s'agit de valeurs calculées à partir de paramètres publiés, non de mesures indépendantes.

![Éolienne de référence, de la rotation lente du rotor à la génératrice](puissance/eolienne.svg)

*Le multiplicateur augmente la vitesse de rotation dans un rapport de 97. La génératrice reçoit environ 5,30 MW mécaniques et livre 5 MW électriques au régime nominal du modèle [4].*

<details><summary>Du modèle à la production réelle</summary>

La valeur de 5 MW est une puissance nominale. Si le modèle fournissait effectivement cette puissance pendant une heure entière, il produirait 5 MWh d'énergie.

Une estimation annuelle exigerait les vitesses du vent, les limites de fonctionnement, la commande, les indisponibilités et des données temporelles. Le rapport emploie notamment des simulations avec vent uniforme et stationnaire pour une partie de l'analyse ; un site réel présente des variations et turbulences.

Cette différence entre un point nominal, un modèle et une observation réelle est essentielle pour interpréter une étude scientifique. Tu disposes ici de toutes les données nécessaires aux calculs ; la consultation du rapport est réservée à l'approfondissement.

</details>

**Recherche** — Retrouve dans le tableau 5-1 deux données de conception. Quel relevé faudrait-il ajouter pour estimer la production d’un mois ? Explique comment tu traiterais les périodes d’arrêt.

**À retenir** — Une puissance nominale décrit un point de fonctionnement.

**Erreur fréquente** — Extrapoler une production annuelle sans données sur le vent et les arrêts.

</details>

<details><summary><strong>9. Quelle précision peut-on annoncer ?</strong> · 6 min · complément</summary>

### Mesurer, comparer et critiquer une puissance

Pour déterminer une puissance mécanique de levage moyenne, on peut estimer la masse déplacée, le gain de hauteur et la durée. L'expérience doit être pensée avant le calcul : que désigne le système, le démarrage et le ralentissement font-ils partie de la mesure, mesure-t-on une différence de hauteur ou une longueur de trajet ?

Une hauteur de trois mètres sur une rampe de six mètres ne signifie pas qu'il faut multiplier le poids par six. Pour le travail contre la pesanteur, seul le gain d'altitude importe.

Pour le travail des résistances au mouvement, c'est une autre histoire. Avec des frottements, leur travail dépend notamment de la force de résistance et du trajet.

> **Pₘₒᵧ = m × g × h / Δt**
>
> Pour un levage, m est la masse, g l’accélération de la pesanteur, h le gain de hauteur et Δt la durée.

Supposons une petite charge de 2,00 kg élevée de 0,80 m en 4,00 s. La puissance utile moyenne vaut environ 3,92 W.

Les valeurs sont fictives. Si le temps est seulement connu entre 3,90 et 4,10 s, tandis que masse et hauteur sont supposées exactes pour isoler l'effet du chronométrage, le résultat est compris approximativement entre 3,83 et 4,02 W.

La mesure la plus courte donne la puissance la plus grande. Dans une expérience réelle, il faudrait également évaluer les erreurs de masse, de hauteur et la validité de l'hypothèse de vitesse initiale et finale comparable.

<details><summary>Synchroniser les capteurs</summary>

Pour obtenir une puissance instantanée, il faut des mesures synchronisées de force et de vitesse, ou, sur un arbre, de couple et de vitesse angulaire. Le produit de deux signaux décalés temporellement peut fabriquer un résultat qui ne représente aucun instant réel.

Le calcul d'une moyenne à partir d'un graphique dépend aussi de la fréquence des acquisitions ; un capteur lent peut manquer une pointe de puissance. On ne doit pas déduire une valeur maximale d'un simple travail total et de la durée sans information supplémentaire.

Une méthode expérimentale explique où, quand et comment les grandeurs sont mesurées.

</details>

Enfin, confronte les unités et les ordres de grandeur. Une force de cinq newtons appliquée à une vitesse de deux mètres par seconde ne devrait pas donner des kilowatts.

Un résultat annoncé de 120 % de rendement invite à vérifier le système, les signes et un éventuel déstockage d'énergie. L'erreur n'est pas nécessairement dans l'arithmétique : elle peut se situer dans la définition du problème.

Cette vigilance distingue une application mécanique d'une véritable démarche de physicien.

**À retenir** — Teste les deux bornes de la durée pour encadrer la puissance utile.

**Erreur fréquente** — Remplacer le gain de hauteur par la longueur de la rampe.

</details>

<details><summary><strong>10. Choisir sa méthode</strong> · 5 min</summary>

### Synthèse : choisir le bon modèle

Pour résoudre un problème de puissance, commence par écrire le système et le transfert qui t'intéressent. Si l'énoncé fournit un travail et une durée, choisis P_moy = W/Δt.

Si le mouvement et la force à un instant sont connus, choisis P = F⃗ · v⃗. Si l'action se fait autour d'un axe, utilise le couple et la vitesse angulaire de cet axe : P = τω.

Pour un récepteur électrique en courant continu, P = UI. Si une puissance est constante et que tu cherches une énergie, multiplie par le temps ; si elle varie, cherche l'aire algébrique sous la courbe.

> **1 W = 1 J/s**
>
> Le watt mesure la rapidité du transfert. Le joule en mesure la quantité.

![Choix de la formule selon les données disponibles](puissance/synthese.svg)

*La première ligne donne une moyenne. Les trois suivantes relient des grandeurs prises au même instant. Dans chaque cas, vérifie que le résultat est en watts.*

Vérifie ensuite que toutes les grandeurs utilisent des unités compatibles. Un tour n'est pas un radian, une minute n'est pas une seconde et un watt n'est pas un wattheure.

Analyse le signe de chaque transfert avant de faire le bilan. Une force perpendiculaire à la vitesse ne travaille pas ; le travail net d'une force résultante renseigne sur la variation de l'énergie cinétique, pas sur tous les transferts individuels.

Pour comparer une puissance d'entrée et une puissance utile, prends le même intervalle, délimite les frontières et vérifie si le stockage interne d'énergie change.

<details><summary>Préparer le séminaire</summary>

Tu peux maintenant interpréter un cas de fonctionnement plus complexe sans mémoriser une nouvelle formule pour chaque machine. Ce que nous avons construit est un principe commun : la puissance décrit la rapidité d'un transfert énergétique.

Les méthodes de calcul dépendent de la nature du transfert et des informations disponibles. Entraîne-toi à expliquer avec tes propres mots pourquoi deux processus de même énergie peuvent avoir des durées et des pics de puissance différents, puis à justifier le choix de tes relations dans l'exercice et le séminaire. [1,2,5]

</details>

**À retenir** — Nomme le système, précise la durée et vérifie les unités avant de conclure.

**Erreur fréquente** — Assimiler un travail total nul à une absence de transferts individuels.

</details>

## Laboratoire

Faire varier la durée de transfert de 600 J entre 5 et 60 s. Prévoir la puissance avant de comparer au modèle. Le graphique dans l’application représente P = 600/t.

## Exercice existant

Deux monte-charges idéaux soulèvent chacun 20 kg de 3 m à vitesse constante. L’un y met 6 s et l’autre 12 s. Avec g = 9,81 m/s², calculez travail utile et puissance moyenne.

<details><summary>Corrigé</summary>

Le travail utile vaut mgh = 588,6 J pour les deux. Les puissances moyennes valent environ 98 W et 49 W. Sans pertes, ces nombres se rapportent au transfert mécanique utile; ils ne donnent pas la consommation électrique d’un appareil réel.

</details>

## Quiz (5 questions)

### 1. Pour le même travail, que se passe-t-il si le temps double ?

- A. La puissance moyenne est multipliée par deux.
- B. La puissance moyenne est divisée par deux.
- C. Le travail est multiplié par quatre.

<details><summary>Correction</summary>

B. La puissance moyenne est le quotient du travail par la durée.

</details>

### 2. Pendant 20 s, un appareil fournit 600 J de travail utile. Quelle est sa puissance moyenne ?

- A. 30 W
- B. 12 W
- C. 600 W

<details><summary>Correction</summary>

A. On divise le travail en joules par la durée en secondes.

</details>

### 3. Un arbre reçoit un couple de 0,08 N·m et tourne à 15 rad/s dans le même sens. Quelle puissance mécanique obtient-on ?

- A. 0,12 W
- B. 1,20 W
- C. 18,75 W

<details><summary>Correction</summary>

B. La puissance de rotation vaut τω=0,08×15.

</details>

### 4. Un véhicule avance à vitesse constante en ligne droite malgré des forces résistantes. Que peut-on affirmer ?

- A. La traction fournit nécessairement un travail nul.
- B. Les résistances fournissent un travail positif.
- C. Le travail de traction peut être positif alors que le travail total est nul.

<details><summary>Correction</summary>

C. L’énergie cinétique est constante. Les travaux positifs et négatifs peuvent se compenser.

</details>

### 5. Dans une montée de 3 m, 1 766 J de travail utile sont comptés sur 12 s dont 4 s de pause. Quelle puissance moyenne obtient-on sur la seule montée ?

- A. Environ 221 W
- B. Environ 147 W
- C. Environ 442 W

<details><summary>Correction</summary>

A. La durée active vaut 12−4=8 s, d’où 1 766/8≈221 W.

</details>

## Glossaire

- **Puissance moyenne** : Travail ou énergie transférée divisé par la durée considérée.
- **Puissance instantanée** : Taux de transfert énergétique à un instant.
- **Watt** : Unité SI de puissance, joule par seconde.
- **Wattheure** : Unité d’énergie égale à 3 600 joules.
- **Rendement** : Rapport entre énergie utile et énergie reçue sur un même intervalle.
- **Couple** : Action mécanique de rotation ; le couple autour d’un axe est exprimé en N·m.
- **Vitesse angulaire** : Variation de l’angle par unité de temps, généralement en rad/s.
- **Puissance nominale** : Puissance spécifiée pour certaines conditions de fonctionnement.

## Sources

1. OpenStax — [University Physics Volume 1 · Power](https://openstax.org/books/university-physics-volume-1/pages/7-4-power), 2016. Travail, durée et puissance moyenne.

2. OpenStax · Rice University — [Work and Power for Rotational Motion](https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion), 2016. Puissance mécanique de rotation. Manuel ouvert. Voir les droits propres à l’édition et aux illustrations.

3. BIPM — [Le Système international d’unités, 9e édition, tableau des unités dérivées](https://www.bipm.org/fr/publications/si-brochure/), 2019, mise à jour 2026. Définitions du joule et du watt, brochure en accès libre, CC BY 4.0.

4. J. Jonkman, S. Butterfield, W. Musial et G. Scott · NREL — [Definition of a 5-MW Reference Wind Turbine for Offshore System Development · NREL/TP-500-38060](https://docs.nlr.gov/docs/fy09osti/38060.pdf), 2009. Tableau 5-1 et chapitre 7 : paramètres nominaux et rendement du modèle. DOI 10.2172/947422. Rapport public, aucune figure reproduite.

5. OpenStax · Rice University — [University Physics Volume 2 · 9.5 Electrical Energy and Power](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power), 2016. Puissance électrique et énergie, manuel ouvert.

6. OpenStax · Rice University — [University Physics Volume 1 · 7.1 Work](https://openstax.org/books/university-physics-volume-1/pages/7-1-work), 2016. Travail, produit scalaire et signe. Manuel ouvert.

7. OpenStax · Rice University — [University Physics Volume 1 · 7.3 Work-Energy Theorem](https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem), 2016. Lien entre travail total des forces et variation d’énergie cinétique. Manuel ouvert.
