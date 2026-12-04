# Informatique · 24 leçons · Triple relecture

Base V0.63.4. Les cas sont originaux, fictifs, résolus sur papier ou en simulation non exécutante. Le regard « examinateur » est une relecture éditoriale ; aucune copie étudiante ni validation externe. On garde le programme, ses dix laboratoires, les réponses enregistrées et les évaluations existantes.

| Leçon | Professeur : notion à mieux expliquer | Débutant : difficulté probable | Examinateur : épreuve ajoutée et preuve attendue |
|---|---|---|---|
| python | Sous-ensemble de valeurs à sommer et à compter. | Assimiler vide à zéro. | Relevé avec zéros valides et absences ; obtenir le bon dénominateur, y compris si tout manque. |
| modules-purs | Contrat du calcul indépendant du rendu. | Imaginer qu’un fichier est nécessaire à tout test. | Partager un classement entre deux rendus et éprouver les ex æquo. |
| exceptions-contrats | Distinguer présence, conversion et domaine. | Traiter toutes les erreurs comme la même faute. | Expliquer des politiques différentes pour un fichier absent et un champ rejeté. |
| structures-index | L’ordre des événements n’est pas l’index du dernier état. | Supprimer des événements en remplaçant une clé. | Conservation des prêts et lecteurs uniques, sur les mêmes entrées. |
| python-journal | Identité d’événement vs égalité de sa valeur. | Dédupliquer deux valeurs égales. | Relance d’un import de prêts : ni événement perdu ni doublon créé. |
| fichiers-csv | Séparer syntaxe, schéma et unité. | Découper directement une virgule citée. | Comparer des températures déjà déclarées dans deux conventions. |
| cout-algorithmes | Coût de préparation, de requête et de mise à jour. | Ne regarder que le nombre d’éléments. | Défendre une stratégie pour une liste changeante et un catalogue stable. |
| tests | Cas frontière discriminant. | Choisir surtout trois cas faciles. | Distinguer le cinquième élément accepté du sixième refusé. |
| tests-contrat | Un bon test doit discriminer l’erreur ancienne. | Confondre test vert et comportement entièrement couvert. | Ex æquo dont l’ordre d’arrivée contredit la clé secondaire. |
| recherche-dichotomique | Intervalle de candidats et précondition de tri. | Arrêter à la première égalité rencontrée. | Détecter que l’ordre des réservations ne permet pas la recherche demandée. |
| tris-invariants | Ordre, permutation et stabilité. | Croire que toutes les listes ordonnées sont équivalentes. | Conserver l’ancienneté à clé de service égale. |
| piles-files | Distinguer FIFO et LIFO par une trace. | Appeler « premier » l’élément visible dans la liste. | Choisir deux politiques pour impression et commandes après modification. |
| graphes-bfs | Topologie orientée et coût des chemins. | Assimiler moins de sauts à moins de minutes. | Modifier le modèle lorsque l’accessibilité et la durée comptent. |
| sql-integrite | Clés, référence et transaction : trois garanties. | Croire que la base valide un fait du monde réel. | Jeu synthétique sur référence absente et lot interrompu. |
| projet-reproductible | Identifier données, code, configuration et filtres. | Prendre une capture pour une preuve. | Isoler l’origine de la variation en changeant une seule version à la fois. |
| octets-formats | Distinguer taille, ordre, signe et unité. | Lire les octets sans convention. | Éprouver l’inversion avec des octets différents et des résultats attendus. |
| embarque | Niveau et transition dans une interface fictive. | Compter les lectures plutôt que les gestes. | Vérifier une commande unique à côté d’un défilement continu. |
| c-types-echantillons | Accumulateur dimensionné pour la somme maximale. | Choisir le type des entrées pour toutes les étapes. | Borne de 8 184 pour huit entiers de 10 bits et règle de division. |
| c-memoire | Adresse, longueur d’une vue et capacité. | Croire que la vue connaît la longueur de sa collection. | Deux fenêtres de tailles différentes et contrat d’égalité explicite. |
| automates-evenements | État, événement, action et cas refusé. | Laisser un événement tardif recréer un état clos. | Trace d’une réservation annulée ; traiter l’événement sans état incohérent. |
| temps-sans-blocage | Échéance vs attente et temps de réponse. | Prendre une cadence affichée pour une garantie. | Injecter un événement au milieu d’un rafraîchissement et mesurer le retard. |
| cpp-boucle-embarquee | Durée de chaque étape et délai maximal. | Confondre moyenne et absence de blocage. | Mesurer le délai en faisant varier le rendu, puis la longueur d’un lot. |
| trames-telemetrie | Vérifier la version, la forme et l’unité. | Donner du sens à un message parce qu’il a la bonne taille. | Convertir deux contrats déclarés et refuser le format inconnu. |
| integration-relecture | Contrôler les conventions aux frontières des modules. | Chercher seulement dans chaque module isolé. | Suivre les identifiants de part et d’autre d’une reprise d’import. |

Références : [documentation Python, module CSV](https://docs.python.org/fr/3/library/csv.html), [MIT OCW 6.006, algorithmes et structures](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/), [clé étrangère SQLite](https://www.sqlite.org/foreignkeys.html), [projet public C11 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) et [exemple d’ordonnancement Arduino](https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/). Repères de comportement ; les nouvelles consignes sont rédigées pour Academia. Les résultats d’exercices ne sont pas des mesures sur matériel.
