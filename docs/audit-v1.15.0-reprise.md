# Réception du cycle II de biologie marine · 21 décembre 2026

PR 159 sur v1.15.0-ecosystemes. Audit du contenu applicatif 01ed4c6. Contrôles de structure de complexité faible (mini, faible), parcours et reprise hors connexion de complexité moyenne (mini, moyen), examen des migrations et de l’isolation des copies de complexité haute (modèle général, élevé).

## Résultats locaux

- Version 1.15.0, 198 ressources critiques et 51 facultatives. Contrôle du manifeste et compilation du contrôleur C++ réussis. 61 suites statiques réussies.
- Chromium, six suites ciblées réussies avec les filtres pwa-precache, missions-marines, ecosystemes, videos, microscope et atlas-milieux. Contrôles des deux cycles, des 40 réponses du cycle II, des 24 liens, des 14 lames, des 24 vues du cycle II, des huit missions et de la séparation des copies et des notes.
- Première simulation depuis la V1.14.0 arrêtée par une assertion obsolète sur six lames. Le test vérifie maintenant les six lames historiques et les huit nouvelles, leur ordre et les identifiants des cours. Après correction, passage V1.14.0 vers V1.15.0 réussi, y compris les données précédentes, le manifeste et la reprise hors ligne. Base locale 0430e59 de même arbre que fb4532c sur GitHub.
- Les contrôles automatisés ne constituent pas une prise en main sur téléphone Android physique. Les lectures vidéo externes restent tributaires du réseau et des diffuseurs.

## Point de reprise

Vérifier sur GitHub les jobs de la dernière révision de la PR 159, dont les migrations historiques, avant de fusionner. En cas d’échec, consulter le premier test en défaut sur cette révision, corriger puis contrôler de nouveau. Après fusion, vérifier que main contient la V1.15.0 et que la publication sert le nouveau manifeste de version et le bon cache. Prochain contrôle manuel possible sur Android, ouvrir le cours 16 hors ligne et reprendre le journal de mission.
