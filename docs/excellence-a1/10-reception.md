# Phase 10 · Réception de la candidate V0.64.0

> Relevé historique des dix phases initiales. Le [bilan final après relecture de toutes les matières](57-reception-finale-v0640.md) actualise les effectifs révisés, les vérifications et les limites.

**Décision éditoriale : candidate à examiner, non publiée.** L’ensemble des matières A1 est représenté dans les lots. La matrice recense exactement 342 leçons et 12 missions AU-01 ; elle établit la structure, pas la qualité de chacune des notions. Les rapports chiffrent les relectures réellement effectuées. Le processus de réception distingue : ce qui a été réécrit, ce qui a été vérifié et ce qui reste à établir. Rien ne constitue une validation scientifique indépendante.

| Matière | Travail réalisé et preuve | Point encore ouvert |
| --- | --- | --- |
| Physique | Bilan des forces expliqué avec schéma et choix argumenté ; 26 nouveaux séminaires avec données, raisonnement et barème, anciens sujets conservés ; 40 ouvertures testées. | Reste du détail des leçons historiques, vérification à partir de copies, téléphone physique. |
| Mathématiques | Dix leçons prioritaires, six cycles, preuve de √2, tableaux d’appui, transfert et rappels différenciés ; [30 séminaires indépendants](11-mathematiques-seminaires.md) sur les 30 leçons avancées, anciennes copies et barèmes conservés. | Les sujets historiques restent accessibles ; poursuivre la relecture qualitative des explications et sources, distincte du contrôle des nouveaux séminaires. |
| Histoire | Six leçons améliorées lors du premier lot ; [36 enquêtes relues et huit exemples complémentaires](13-histoire-enquetes.md) ; PF 1321 corrigée sur l’édition de Hallock. | [Nouveau corpus annuel autonome](11-histoire-examen.md) ; l’ancienne épreuve de synthèse est conservée. L’accès aux preuves ne démontre pas à lui seul l’apprentissage. |
| Philosophie | Quatre leçons ciblées (Platon, Hume, Rawls, Beauvoir) ; exemples et objections plus explicites, sources primaires ciblées. | Vérifier les notions non couvertes par les passages actuels dans chaque leçon. |
| Littérature | Huit leçons retravaillées, 82 encadrés affichés en littérature et philosophie ensemble. Dossier Baudelaire autonome, ajout d'œuvres avec voix, référence, traduction et limites. | Ne pas généraliser à toutes les notions des 39 leçons ; droits et sources à contrôler au lot suivant. |
| Psychologie | Quatre leçons sur validité, détection, préenregistrement et réplication ; calculs et portée séparés. | Des variantes [S2 et annuelle distinctes](11-psychologie-examens.md) testent désormais le transfert ; vérifier les copies pour juger l’apprentissage. |
| Économie | Barèmes rendus cohérents, définitions Insee clarifiées, nouvel examen distinct de la version des anciennes copies. | Contrôle détaillé de tous les anciens cas et des interprétations des séries réelles. |
| Logique | Démarche du paradoxe de Russell explicitée et preuve/contre-modèle différenciés ; nouveau sujet annuel séparé. | Relecture de chaque banque historique, dont pertinence des distracteurs. |
| Chinois | Quiz de 了 réaligné, écoute inédite en synthèse locale pour le nouvel examen, copie et son ancien distincts. | Prononciation/intonation à relire avec locuteur compétent ; ne pas présenter cette piste comme authentique. |
| Méthodologie | Corpus fictif autonome, nouveau cas d’examen et preuve bornée ; anciens sujets et copies conservés. | Évaluer les dossiers de recherche produits, et refaire les vérifications documentaires sur échantillons inédits. |
| Informatique | 12 rappels non copiés du TD ; distinctions vérifiées pour agrégats SQL et retour de stockage en C. | Refaire les évaluations complètes et vérifier les variantes et cas limites non traités. |
| Ingénierie et robotique | Sept exemples appliqués, distinctions entre calcul, simulation, essai et validation AU-01 ; résultats ciblés recalculés. | Pas de réalisation, de contrôle matériel ou de réception sur robot ; audit complet des 42 leçons appliquées restant. |

Détail des [dossiers d’évaluation transversaux](09-evaluations-transfert.md) et des reprises correspondant à chaque lot dans ce dossier.

## Grille de réception technique

- Contrat d’identifiants : `node scripts/inventaire-excellence-a1.cjs --verify-identifiants`, 342 leçons et 12 références de mission conservées.
- Tests statiques : batteries de catalogue, référentiel, exemples scientifiques, sauvegarde, simulations et firmware pédagogique sur ordinateur, dont les assertions propres à l’économie, au chinois, aux maths et à la physique.
- Chromium : rendu A1, plans, rubriques, lecture mobile 320/390 px et Pixel 7 simulé, plan mathématique à 150 %, brouillons et grades, grands parcours, cochage indépendant des nouvelles productions, sauvegarde et chargement de dossiers, réouverture hors ligne.
- Migration V0.63.12 → V0.64.0 : version et cache, notes précédentes, grades, annotations/signets, ancien pilote de mesures et brouillon de cinématique, manifeste et reprise hors ligne vérifiés par le scénario automatisé de migration. La série historique complète relève du contrôle GitHub.
- Aucun test d’un téléphone physique, d’un robot physique ou d’une copie d’étudiant ; pas d’audit RGAA exhaustif ni de relecture indépendante. Aucune API payante et aucun achat.

## Condition avant demande de fusion

Vérifier la proposition par rapport à `main`, garder les contrôles verts, mais **ne pas fusionner**. Même avec les contrôles verts, cette candidate ne peut être décrite comme « tous les cours satisfont à la charte » : le contrôle détaillé par notion, les droits et sources non consultés, les copies et la relecture indépendante restent des pistes distinctes. La décision et les priorités sont consignées dans [le fichier de reprise](../v0.64.0-reprise.md).
