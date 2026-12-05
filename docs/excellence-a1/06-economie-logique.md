# V0.64.0 · Phase 6 — Économie et logique

## Économie

- **Regard professeur.** Dans `inflation-indices`, distinguer le signe du taux sur la période et une déflation durable, d’après la [définition Insee](https://www.insee.fr/fr/metadonnees/definition/c2023). Dans `emploi-activite`, le corrigé rapporte aux actifs les chômeurs au [sens du BIT](https://www.insee.fr/fr/metadonnees/definition/c1129), pas toutes les personnes dépourvues d’emploi.
- **Regard débutant.** `arbitrages` : distinguer coût d’opportunité (17 € abandonnés) et écart de gain (2 €). `emploi-activite` : faire les trois taux avant/après ; emploi constant à 60 %, activité 70→65 %, chômage 10/70≈14,3 % puis 5/65≈7,7 %. Les données de ces exemples sont fictives.
- **Regard examinateur.** Retrait des anciens libellés de critères chiffrés incompatibles avec la grille du cours (`arbitrages`, `institutions`, `monnaie`, `crises`, `elasticite` ; standardisation aussi d’`equilibre`). Une grille unique sur 20. Partie C de l’épreuve annuelle : nouveau dossier complet. Il faut choisir quelle grandeur vérifier pour chacune des trois affirmations ; une comparaison est indécidable avec les indices normalisés non comparables. Recalcul : −2,5 % mensuels dans A ; actifs 600, chômage 10 %, emploi 60 %, les 40 % sans emploi incluent des inactifs.

## Logique

- **Regard professeur.** `logique-portee-substitution` : le transfert implique deux quantificateurs, une cible libre à deux endroits et un modèle explicitement fourni. Vérifier `F(v) ∧ ∃z ∀w R(v,z,w)` avec `v=a,z=b`. `logique-satisfaisabilite` : la consigne parle de situations admissibles (implication), pas d’une permission normative prise pour un fait.
- **Regard débutant.** Dans `russell-ensembles`, compléter l’exercice guidé sans déplacer les sections annotables : expliquer pourquoi ∅ et {∅} ne se contiennent pas elles-mêmes, pourquoi Rₐ=A dans cet exemple et comment une inclusion n’est pas une appartenance. Ce calcul ne remplace pas la preuve par contradiction. [Texte de Russell, chap. XIII](https://courses.umass.edu/klement/imp/imp.html#page136), édition UMass : lecture d’appui historique, pas assimilation de la théorie des types à l’axiome moderne de séparation.
- **Regard examinateur.** Partie C de l’examen : cas inédit à quatre clauses. Après résolution, le cas initial est contradictoire ; après retrait d’une seule contrainte, la valuation E=faux, L=vrai, S=faux est un témoin concret. La procédure ne conclut jamais à la satisfaisabilité par simple absence de preuve courte.

## Vérification et reprise

`node tests/excellence-economie-logique.cjs`, `node tests/a1-programmes.cjs`, `node tests/logic-cycle2.cjs` et `node tests/refonte-smoke.cjs` réussis. Parcours des programmes A1 en Chromium gabarit Pixel 7 : navigation et sauvegarde des copies d’économie y compris hors connexion. Les nouveaux examens ont les clés `economie-annuel-examen-v0640` et `logique-annee1-examen-v0640` ; leurs prédécesseurs conservent leurs clés et sujets dans l’archive. Aucune clé existante, ancre de section ou exigence de connexion modifiée. Revue ciblée, pas de ré-audit expert intégral des 39 leçons ni d’observation sur copies d’étudiants. Reprendre en phase 7 les lots chinois/méthodologie séparés.
