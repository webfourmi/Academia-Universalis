# Mécatronique et robotique · 12 leçons du socle ingénieur A1

Les cas ajoutés sont des traces de papier, des simulations bénignes ou des comparaisons conceptuelles. Aucun essai d’AU‑01 ni accès à des journaux réels. Les deux ouvertures du catalogue A3 ne font pas partie de cette recette.

| Leçon | Professeur : notion cible | Étudiant : confusion possible | Examinateur : épreuve et preuve attendue |
|---|---|---|---|
| Architecture et interfaces | Trois flux et preuve par interface. | Prendre un ordre pour un mouvement. | Distinguer une commande et la position indépendante d’un volet fictif. |
| Repères et odométrie | Origine et sens des axes. | Croire que la position physique suit le changement de coordonnée. | Comparer deux relevés dans des repères inversés. |
| Cycle de validation | Vérification formelle vs validation d’usage. | Croire qu’une cote valide tout le besoin. | Séparer dimensions et lisibilité dans le dossier d’une lampe. |
| Mobile différentiel | Condition de roulement et direction du mouvement. | Traiter l’odométrie comme une mesure de trajectoire au sol. | Choisir le relevé qui aiderait à comparer une trajectoire et les estimations. |
| Capteurs et obstacles | Valeur, statut, âge. | Lire une donnée manquante comme une valeur nulle. | Préserver l’information dans un export indépendant. |
| Étalonnage et transformations | Décalage, échelle et point de vérification. | Extrapoler à partir d’un seul point juste. | Distinguer facteur d’échelle et résidus structurés dans une règle virtuelle. |
| Actionneurs et intégration | Grandeur d’entrée vs grandeur observée. | Lire un pourcentage comme une mesure physique. | Isoler la différence entre deux comportements dans un modèle didactique. |
| Automate et latence | Ordre des événements vs intervalle mesuré. | Soustraire deux horloges non synchronisées. | Choisir une trace commune avant d’annoncer un délai. |
| Modèles et essais | Ajustement vs contrôle indépendant. | Dénommer « validation » la réutilisation des points d’ajustement. | Préparer une comparaison qui départage deux modèles sur un cas neuf. |
| Essais au banc et au sol | Portée propre des preuves simulées. | Traiter le journal d’un calcul comme un essai d’usage. | Dire quelles preuves manquent pour un portillon observé en service. |
| Diagnostic et itération | Référence, variable modifiée, coexistence d’effets. | Attribuer une amélioration à la dernière modification. | Isoler taille de police et contraste dans une maquette d’affichage. |
| Portfolio et réception | Verdict justifié par exigence et périmètre. | Accumuler des captures et les confondre avec une démonstration. | Restreindre un verdict d’accessibilité à la configuration effectivement testée. |

Repères : [NASA, principes de vérification](https://www.nasa.gov/reference/5-3-product-verification/) et [cadre de programmation non bloquante](https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/). La vérification logicielle et le raisonnement par trace ne constituent pas une réception physique ni une homologation.
