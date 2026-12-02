# AU-01 — Cahier des charges fonctionnel, révision B

Statut : proposition de conception, non réceptionnée. Les seuils ci-dessous sont des choix pédagogiques, pas des performances mesurées ni des normes de sécurité.

Mission : robot mobile différentiel à deux roues motrices et un appui passif, évoluant sur sol intérieur plan, sec, dégagé, sous surveillance. Détection frontale et arrêt devant une cible fixe. Pas d'autonomie sans surveillance, d'escalier, de circulation publique ni de transport de personne.

| ID | Priorité | Exigence cible | Vérification |
|---|---|---|---|
| F01 | Obligatoire | Encombrement total ≤ 250 × 220 × 150 mm | Mesurer assemblage complet |
| F02 | Obligatoire | Masse totale ≤ 2 kg | Pesée avec alimentation |
| F03 | Obligatoire | Vitesse commandée ≤ 0,20 m/s | Chronométrage sur distance mesurée |
| F04 | Obligatoire | Arrêt commandé sur mesure invalide ou périmée (>100 ms), sans redémarrage automatique | Injection de défaut, journal horodaté, roues levées |
| F05 | Obligatoire | Coupure physique accessible indépendante du logiciel, alimentation basse tension nominale ≤12 V CC | Inspection, essai roues levées ; dimensionnement électrique ultérieur |
| F06 | Obligatoire | Sur cible plane opaque fixe de largeur ≥200 mm et hauteur couvrant le faisceau, arrêt sans contact et distance finale ≥50 mm, à 0,20 m/s au plus | 10 essais supervisés en zone dégagée, mesure indépendante ; seuil de détection calculé après mesure des délais et freinage |
| F07 | Souhaitable | Parcours rectiligne de 1 m, écart latéral ≤100 mm | 5 essais, relever tous les écarts |
| F08 | Souhaitable | Rotation sur place de 90°, erreur ≤15° | 5 essais, mesure indépendante |
| F09 | Souhaitable | 20 min de fonctionnement sur cycle défini : 30 s marche / 30 s arrêt | Chronométrage, tension et anomalies ; arrêt selon limites du fabricant |
| F10 | Obligatoire | Châssis imprimable en pièces de taille ≤230 × 200 mm, accès aux fixations et à la coupure | Contrôle CAO, coupon, assemblage |
| F11 | Souhaitable | Budget composants ≤200 € TTC, hors imprimante, outils et livraison | Nomenclature chiffrée, prix datés, aucun achat automatique |
| F12 | Obligatoire | Documentation reproductible : plans, nomenclature, schéma, code versionné et résultats | Revue du dossier |

Le plafond F11 a été relevé de 100 € à 200 € TTC le 2 décembre 2026 avec l’accord de l’utilisateur. Les autres critères et le périmètre de calcul de F11 sont conservés. Le chargeur externe figure à part comme outillage, avec un total complémentaire qui l’inclut.

## Contraintes et sécurité
Alimentation protégée adaptée aux composants, pas de câblage sous tension, pas de charge de batterie improvisée. Choisir les protections après lecture des fiches techniques. Essais initiaux roues levées, puis vitesse réduite en zone sans personne sur la trajectoire. Ne pas utiliser un capteur frontal unique comme dispositif de sécurité certifié. Aucun résultat simulé ne constitue une réception physique.

## Traçabilité
Chaque exigence conserve son ID, sa méthode, son seuil, la configuration, les résultats bruts et la décision conforme/écart/non testé. Toute modification du seuil doit être motivée avant un nouvel essai. Les 10 essais F06 ne démontrent pas une fiabilité statistique générale.

## Évolutions hors périmètre
Cartographie, SLAM, navigation autonome complexe, vision, bras robotique, franchissement de pente : projets ultérieurs. Les composants et dimensions restent à confirmer en phases 6.2–6.5.
