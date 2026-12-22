# Biologie marine · Contrôle de fin d’année · 22 décembre 2026

## 1 · Déplacement tactile

Le contrôle GitHub de la PR 161 échouait dans microscope-browser.cjs, ligne 24. Les 107 autres suites navigateur avaient réussi. L’ancien test comparait uniquement le début de deux PNG encodés, sans garantir que le doigt atteignait la zone visible ni que le rendu avait eu lieu. L’échec distant n’a pas été reproduit localement sur la version initiale. La cause exacte reste incertaine.

Le nouveau contrôle centre le champ, vérifie la cible du toucher, déplace le doigt en deux temps, attend un changement réel des pixels centraux, vérifie le zoom et contrôle le retour à l’image initiale après recentrage au même zoom. Aucun changement de geste requis dans l’application. Test Chromium hors ligne réussi à 320 pixels sur 30 observations. Contre-épreuve locale sans mouvement du doigt rejetée comme prévu, sans modification de la suite publiée.

Reprise — contrôler les méthodes, les tableaux et les calculs des 32 cours, en commençant par les huit relevés B du cycle II. Complexité moyenne pour le diagnostic tactile (mini, raisonnement moyen), haute pour la comparaison pédagogique (général, raisonnement élevé), faible pour le suivi des résultats (mini, raisonnement faible).
