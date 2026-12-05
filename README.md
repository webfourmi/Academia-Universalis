# Academia Universalis

<!-- BEGIN GENERATED VERSION -->
**Version du dépôt : V0.64.10.**
<!-- END GENERATED VERSION -->

*Sapere aude : ose savoir.*

Université personnelle indépendante et cosmopolite, sans diplôme officiel. Le campus est une application web installable (PWA) en français, sans API payante. Le programme s’étend sur quatre années ; le cursus reste en construction.

## Accéder au campus

- [Ouvrir Academia Universalis](https://webfourmi.github.io/Academia-Universalis/).
- Pour vérifier la version en ligne et voir les nouveautés, ouvrir **Outils → Installation → Mises à jour**. Si une mise à jour est proposée, sélectionner **Installer la mise à jour**.
- Pour sauvegarder ou transférer sa progression, utiliser **Mes données**. Les données sont locales à l’appareil et au navigateur ; elles ne sont pas synchronisées entre appareils.

## État du cursus et suivi

| Jalon | Ce qui a changé | Documentation |
| --- | --- | --- |
| **V0.64.2 · Intégrité des données locales** | Validation au démarrage, conservation des données d’origine si un champ est illisible, et collage en texte dans les annotations. | Les copies de récupération sont dans **Mes données**. |
| **V0.64.1 · Hors connexion et sécurité** | Séparation du cache critique et des documents facultatifs ; politique de sécurité du contenu et sécurisation du chargement des scripts. | [Politique et maintenance](#hors-connexion-et-politique-de-sécurité) |
| **V0.64.0 · Excellence pédagogique** | Reprise de 342 leçons de première année, dont 42 du parcours ingénieur : les enquêtes présentent le dossier de départ avant la réponse ; des exercices de transfert proposent des situations inédites. | [Fusion dans main](https://github.com/webfourmi/Academia-Universalis/pull/91) · [Bilan par matière, tests et limites](docs/excellence-a1/57-reception-finale-v0640.md) |
| **V0.63 · Consolidation de la première année** | Renforcement des explications en physique, audit des données et solutions des problèmes scientifiques, enrichissement du glossaire et ajout d’exemples tirés d’œuvres en littérature et en philosophie. | [Audits des problèmes](docs/audit-problemes/) · [Journal des nouveautés dans le campus](https://webfourmi.github.io/Academia-Universalis/) |
| **V0.62 · Confort d’apprentissage** | Persistance des réponses, choix de parcours et améliorations de l’accessibilité des activités. | [Bilan ergonomique V0.62.2](docs/v0.62.2-reception.md) |
| **Historique V0.29–V0.30** | Les points de l’ancien audit restent consultables ; ils ne décrivent pas l’état actuel de l’application. | [Ancien tableau de suivi](https://github.com/webfourmi/Academia-Universalis/blob/20e313ee2dfa8a187790e4fb52511b424417c2c0/README.md#suivi-de-laudit-v0290) |

[Charte officielle](docs/CHARTE.md) · [Contrôle éditorial](docs/controle-editorial.html) · [Suivi de la charte](docs/suivi-charte.html) · [Programmes de première année](docs/programmes-premiere-annee.html)

Les tests logiciels et le contrôle de structure des cours ne constituent ni une certification scientifique indépendante ni une mesure de l’apprentissage sur des copies réelles.

## Architecture

Application statique HTML/CSS/JavaScript publiée avec GitHub Pages. `index.html` charge les contenus et l’interface ; `manifest.json`, `sw.js` et `pwa.js` gèrent l’installation, le cache hors connexion et les mises à jour. `campus-history.js` gère la navigation ; `notes.js` gère notamment les sauvegardes. Les données de travail sont conservées dans le navigateur, principalement dans `localStorage` (clé `au`).

## Hors connexion et politique de sécurité

Le service worker installe d’abord le socle indispensable au campus. Les ressources annexes sont mises en cache si elles sont joignables. Si une ressource annexe manque, elle reste disponible en ligne et peut être conservée au prochain téléchargement réussi. Les copies de cours déjà enregistrées sont indépendantes de ce cache.

La [CSP](https://www.w3.org/TR/CSP3/#meta-element) est déclarée dans le HTML des pages statiques : les scripts locaux et les blocs explicitement identifiés par leur empreinte SHA-256 sont autorisés, pas les gestionnaires HTML en ligne ni l’évaluation de chaînes JavaScript. Les attributs `data-campus-click` et `data-campus-change` transmettent des données à une liste d’actions définie dans le code. Les styles en ligne restent permis pour l’interface et les formules. La CSP complète l’échappement des données ; elle ne le remplace pas. Une balise meta ne permet pas notamment de configurer `frame-ancestors`.

Après modification d’un bloc `<script>` intégré, recalculer puis contrôler les empreintes avec `node scripts/update-csp-hashes.cjs` et `node scripts/update-csp-hashes.cjs --check`.

## Développement et tests

Depuis la racine du dépôt :

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Ouvrir <http://localhost:8765/>. Ne pas utiliser `file://` pour tester le service worker.

```sh
node tests/smoke.cjs
npm install --no-save playwright@1.58.2
npx playwright install chromium --only-shell
node tests/browser.cjs
```

Les suites et leur configuration de référence sont détaillées dans [Academia checks](.github/workflows/academia-checks.yml) et [Contrôles refonte](.github/workflows/refonte-smoke.yml). Certaines vérifications de migration nécessitent l’historique Git complet. Les scénarios Chromium à taille d’écran mobile ne remplacent pas un test sur un téléphone réel.

## Règles de contribution

- Travailler sur une branche dédiée et attendre l’autorisation avant de fusionner.
- Préserver les identifiants de leçons, les annotations, les copies, les notes, la progression et la compatibilité des sauvegardes.
- Tester la navigation, le retour mobile, les évaluations, les révisions, la restauration, le hors connexion et la mise à jour de la PWA.
- Lors d’une publication, synchroniser la version affichée, le nom du cache et le journal des nouveautés. Le tableau de suivi ci-dessus ne recense que les jalons durables.
- Vérifier les sources, les licences et les références. Documenter les anomalies restantes et ne déclarer réussis que les tests exécutés.
- Ne pas introduire d’abonnement ni d’API payante.

Voir [ARCHITECTURE.md](ARCHITECTURE.md) pour le chargement, le hors-ligne, les versions et les tests.
