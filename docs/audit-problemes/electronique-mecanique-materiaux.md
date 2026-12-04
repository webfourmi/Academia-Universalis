# Audit des problèmes A1 · Électronique, Génie mécanique, Matériaux

Vérification éditoriale des énoncés et des résultats, sur des modèles et données fictifs. Périmètre : 13 leçons (5 + 4 + 4), leurs exercices d’application, TD et enquêtes numériques, et 14 modèles de simulateur associés. Physique générale et conception numérique sont traitées à part. Ce contrôle ne qualifie aucun appareil ni pièce et ne demande aucun montage.

| Matière | Énoncés repris | Vérifications caractéristiques |
| --- | ---: | --- |
| Électronique | 15 | 6 V, 100 Ω et 200 Ω : 20 mA / 0,12 W en série, 90 mA / 0,54 W en parallèle. RC 4,7 kΩ × 47 µF = 0,2209 s ; 3,16 V à τ et 1,06 mA immédiatement après l’échelon. Shunt : 0,60 A, 0,072 W, chute hors shunt 0,28 V. Source 5 V + 10 Ω ; deux branches de 180 Ω : 4,50 V, 25 mA chacune, 50 mA au total. |
| Génie mécanique | 17 | Réducteur 12/48 : 200 tr/min, sens opposé, 0,128 N·m et 2,68 W utiles. Appuis à 0 et 60 mm, 18 N à 80 mm : −6 et 24 N ; une cale ne peut tirer. Pente : 0,2 + 19,62 sin(5°) + 0,4 ≈ 2,31 N, soit 0,0462 N·m par roue si l’effort se partage également. Tablette, charge 12 N à 0,35 m : 3,6 et 8,4 N, moment maximal 1,26 N·m. |
| Matériaux | 13 | Flèches 0,7 et 1,1 mm sous 5 N : raideurs apparentes ≈ 7,1 et 4,5 N/mm. Budget fictif 6 V et 2 Ah : 12 Wh nominaux, 9 Wh utiles, 3 h à 3 W. Barre 100 mm et 10 mm², 15 N, E=3 GPa : 1,5 MPa, allongement 0,05 mm. Fluage : intervalles [0,25 ; 0,31] mm et [0,40 ; 0,46] mm ; seul le premier reste sous 0,35 mm à 10 min. |

Les 45 reprises comptent 12 applications, 31 TD et 2 séminaires ; pour ce comptage, chaque consigne est une unité même si elle demande plusieurs résultats. Les cartes et résultats non modifiés ne sont pas inclus dans ce chiffre. Les corrections existantes vérifiées concordent avec les nouveaux énoncés, à l’exception de la comparaison série/parallèle dont le corrigé visible a été étendu aux deux puissances et au bilan de dissipation.

Les défauts concrets étaient les données empruntées à une autre section ou à un autre TD, les grandeurs manquantes à l’énoncé et les conventions restées implicites. Les énoncés reprennent désormais selon le cas l’état initial ou final, le régime établi, le sens de référence, la portée, le poids propre négligé, la gravité et le partage d’effort, la traction élastique axiale ou le côté du rendement. Le TD de fluage ne transforme pas un essai interrompu en durée de vie ni la comparaison à 10 min en prédiction durable.

**Contrôle.** Chromium 390 px : rendu des 13 applications sans erreur JavaScript. Recalcul séparé et confrontation à 14 sorties des laboratoires virtuels : circuits, instrumentation, pont diviseur, RC, moteur CC, transmissions à un ou deux étages, réactions aux appuis, traction à roues, traction axiale, fluage, énergie, moments et rigidité d’axe. Les 14 valeurs contrôlées concordent. Vérification JavaScript et `git diff --check` réussies. Pas de test physique ni de validation métrologique.
