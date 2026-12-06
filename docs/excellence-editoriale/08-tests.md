# Phase 8 · Recette technique V0.65.0

Base de départ V0.64.11 (`5f8a1b0`). Environnement local de développement, Node 24, Playwright et Chromium headless 158. Les tests emploient des dossiers et réponses fictifs dans des profils de navigateur isolés. Le CDN de Playwright était inaccessible depuis l’environnement, et le lanceur Chromium système ne trouvait pas son binaire. Les tests ont été exécutés avec Chromium fourni par un paquet libre temporaire, hors du dépôt.

## Contrôles effectués

| Domaine | Contrôles et preuves |
|---|---|
| Structure et générateurs | 31 suites statiques, empreinte du chapitre mathématique, cohérence des fichiers de version et de la CSP, schémas de sauvegarde. Recensement des identifiants : 342 clés de leçon et 12 missions AU-01 retrouvées. Test C++ hôte AU-01 exécuté. |
| Navigation et lecture | Bureau et campus, catalogue et cours sur ordinateur et mobile simulé. Accès aux pilotes par les matières, accès au dossier de vecteurs depuis l’ancienne route et la troisième entrée du parcours ingénieur. Contrôles de largeurs 320 et 390 px, lecture à 150 %, réglages et liens de section. Les figures en ligne et la fraction MathML figurent dans les vérifications. |
| Activités et corrections | Laboratoire de vitesse, frise interactive, activités du campus, TD, quiz, corrections, notes initiales/révisées et reprises. Vérification du maintien du quiz principal de logique et de la séparation des tentatives mathématiques selon leur empreinte. |
| Données et appareil | Persistances de brouillons, annotations, notes et copies. Export et import, choix d’un dossier, rechargement en mode hors connexion, carnet et planning. Le scénario de V0.64.11 vérifie le stockage brut avant et après mise à jour, les notes d’histoire et de logique, une annotation de section, un exercice de maths et l’historique de son quiz. |
| PWA | Manifeste standalone et contrôle d’installabilité Chromium, reprise hors réseau, remplacement du service worker, migration de profils historiques, présence de ressources mises en cache et de copies indépendantes. |

## Anomalies diagnostiquées pendant la recette

- Le repère Pléistocène remplaçait l’introduction d’histoire depuis un script chargé après les données. Il disposait aussi de renvois numériques vers d’autres études. Le repère a rejoint la chronologie en lecture facultative avec ses propres références, dans l’application et la copie de lecture.
- Le passage d’un glossaire à une prose suivie avait retiré la clé « Phylogénie » du glossaire transversal. La liste structurée rend les termes accessibles à nouveau avec le texte révisé en contexte.
- Les nouveaux corrigés différés de logique et d’histoire doivent rester masqués tant que le premier essai est absent. Le composant mémorise l’élément qu’il doit afficher, même si les outils de saisie scientifique ont ajouté un encadré dans le formulaire.
- Le test de la frise s’appuyait sur un nombre total de figures. Il contrôle maintenant l’identité et le contenu du graphique ainsi que la présence du nouvel arbre. Le test du séminaire continue de vérifier l’accès différé à son corrigé.

## Résultats finaux

- **31/31 suites statiques** sur la candidate corrigée, avec vérification des générateurs avant exécution.
- **49/49 suites navigateur** réussies au terme des exécutions et reprises. Le lot navigateur corrigé a été relancé par suites. Trois scénarios dépendant d’une variable d’URL propre au lanceur ont été repris individuellement avec le lanceur du dépôt et ont réussi.
- **43 scénarios de mise à jour PWA** exécutés pendant la recette, dont V0.64.11 avec des données des trois pilotes. Le scénario V0.64.11 a aussi été rejoué isolément sur l’arbre de code final après les corrections. Le manifeste ne signalait aucune erreur critique d’installabilité Chromium.
- **342 clés de cours et 12 missions AU-01** conservées selon l’inventaire automatisé. Le test du contrôleur C++ a réussi. Le PDF de lecture a été vérifié sur 25 pages, y compris les figures, la formule et le sommaire.
- Contrôles GitHub du [commit contenant les corrections](https://github.com/webfourmi/Academia-Universalis/commit/348785cd0cc0e4ca41cf8321892f6705e944c7dd) consultables dans l’[exécution de recette](https://github.com/webfourmi/Academia-Universalis/actions/runs/47614253735).

## Limites

Les essais web et PWA ont été réalisés sur Chromium en modes ordinateur et mobile émulé. L’installation par le système et le comportement tactile sur téléphone physique restent à essayer. Les simulations et validations logicielles AU-01 ne renseignent pas la réception d’un robot physique. Les tests ne valident pas l’efficacité réelle des chapitres auprès d’étudiants. L’édition PDF sert à relire le contenu et les illustrations. Les fonctions du campus se vérifient dans la branche et dans les scénarios navigateur.
