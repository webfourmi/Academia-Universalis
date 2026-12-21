# Vidéothèque · Biologie marine II · 21 décembre 2026

## Phase 1 · Sélection

PR 159 sur v1.15.0-ecosystemes. Repérage et rapprochement avec les notions des huit cours de complexité moyenne (mini, raisonnement moyen). Pour les contrôles répétitifs, complexité faible (mini, faible). Vérifier les limites des inférences scientifiques avec un modèle général en raisonnement élevé.

Pour chaque fiche, requête sur la page publique YouTube et vérification de l’identifiant, de la chaîne, du titre, de la description, de la durée et du statut du lecteur. Année de mise en ligne sur la chaîne, qui peut différer de la première diffusion. Durée en secondes selon le lecteur. Les vidéos sont facultatives et restent sur leurs chaînes. Ni visionnage intégral ni essai de lecture depuis un téléphone en France. Aucun chapitrage précis supposé pour la conférence du CNES.


### Cours 9 · herbier-mediterraneen

- [Qu'elle était verte ma Posidonie](https://www.youtube.com/watch?v=nc1zw7_xXRY) · Le Blob · 2018-03-08 · 5 min 40 s
- [Des ailes pour la science | Sur les traces de la posidonie](https://www.youtube.com/watch?v=Z10bvQ9XhgM) · Le Blob · 2014-03-05 · 8 min 49 s

### Cours 10 · recifs-coralliens

- [CORAIL - Le blanchissement](https://www.youtube.com/watch?v=lzRT8NAG8Fs) · Musée océanographique de Monaco · 2020-02-21 · 57 s
- [Des algues entraînées au labo pour sauver le corail | Actu de science](https://www.youtube.com/watch?v=wr5gxjaebZU) · Le Blob · 2020-05-14 · 1 min 49 s

### Cours 11 · mangroves

- [Les mangroves de Martinique : un rempart naturel menacé par la montée des eaux | Reportage](https://www.youtube.com/watch?v=XLWDif_4vd8) · Le Blob · 2026-07-21 · 8 min 2 s
- [La mangrove, un trésor de biodiversité à protéger (version longue)](https://www.youtube.com/watch?v=RN0ZFkPl2Jg) · Comité français de l'UICN · 2018-10-15 · 9 min 28 s

### Cours 12 · estran-rocheux

- [Le stress du bigorneau](https://www.youtube.com/watch?v=uqfk6mBiHmk) · Le Blob · 2018-11-14 · 5 min 49 s
- [Littoral: le petit monde de l'estran, les steppes](https://www.youtube.com/watch?v=GgxNh_SdDos) · France TV - ICI Bretagne · 2025-03-24 · 5 min 14 s

### Cours 13 · forets-kelp

- [Littoral foret de laminaire 1](https://www.youtube.com/watch?v=tG_1JhyhAxc) · France TV - ICI Bretagne · 2025-03-24 · 4 min 41 s
- [Blog #7 : Des forêts d'algues en profondeur : Les laminaires de Méditerranée](https://www.youtube.com/watch?v=w-RBZGhxFsM) · Prince Albert II of Monaco Foundation · 2020-12-02 · 3 min 24 s

### Cours 14 · banquise-australe

- [La banquise Antarctique mal en point au sortir de l'hiver • RFI](https://www.youtube.com/watch?v=hHsFH74F-Go) · RFI · 2023-09-30 · 3 min 55 s
- [Krill antarctique : le convoyeur de carbone de l'océan Austral](https://www.youtube.com/watch?v=c_3Sw0u1yiQ) · Pew · 2020-05-08 · 1 min 58 s

### Cours 15 · haute-mer

- [À Brest : l'Ifremer observe le plancton grâce à des satellites depuis 20 ans](https://www.youtube.com/watch?v=Olgac0nAxfI) · France TV - ICI Bretagne · 2019-10-18 · 1 min 56 s
- [[Conférence] Océans : la couleur de l'eau vue de l'espace](https://www.youtube.com/watch?v=3mEl6DIYPy8) · CNES · 2024-12-10 · 1 h 52 min 38 s

### Cours 16 · plaines-abyssales

- [Qu’est-ce que la neige marine ?](https://www.youtube.com/watch?v=EEUmUuu-9mA) · Fondation Tara Océan · 2023-12-20 · 50 s
- [Quand on arrive sur une cheminée hydrothermale... 👀 #Nautile #Genavir](https://www.youtube.com/watch?v=ZM0SabwngFc) · Ifremer · 2024-01-16 · 23 s

Résultat du contrôle initial, 16 réponses HTTP 200, 16 statuts OK et 16 identifiants distincts. Reprise dans campusVideos, lessonVideos et showVideoLibrary. Ajouter les consignes, filtres et tests de navigation hors connexion avant de mettre à jour le brouillon.

## Phase 2 · Intégration et réception

Complexité moyenne pour les filtres et la navigation (mini, raisonnement moyen). Chaque cours du cycle II reçoit deux fiches à des étapes différentes. Le premier test a révélé une ambiguïté quand deux étapes étaient ouvertes. Le lien du Campus cible désormais directement le résumé de la fiche choisie. Le filtre de cycle écarte les chapitres incompatibles. Les 16 questions distinguent les indices du film des raisonnements à mener avec le cours.

Tests réussis le 21 décembre 2026
- npm run test:static, 59 suites sur 59, dont 24 liens distincts, deux fiches pour chacun des huit nouveaux cours.
- npm run test:browser sous Chromium à 320 px avec les filtres videos, ecosystemes et marine-tools, trois suites sur trois. Les 24 allers-retours atteignent le bon lien, les corrigés fonctionnent sans réseau et la copie autonome conserve les 24 fiches sans lecteur embarqué.
- npm run release:check et git diff --check.

Reprise sur la PR 159 en brouillon. Dans Campus → Vidéothèque, filtrer sur Cycle II, puis sur un chapitre et ouvrir la seconde fiche. Pour un contrôle physique Android, lancer la lecture en ligne et revenir au cours. Prochaine phase proposée après validation, inventorier les espèces de l’atlas pour les cours 9 à 16 dans atlas-marin.js. Pas de fusion.
