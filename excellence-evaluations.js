/* Nouveaux dossiers de transfert : distincts des épreuves archivées. Données fictives sauf mention contraire. */
const excellenceTransfers=[
 ['histoire','Histoire · Un atelier en activité ?',[
  ['Lettre du 3 mai','Le magistrat écrit à la capitale : « L’atelier public sera ouvert dès le 1er juin. »'],
  ['Inventaire local du 12 juillet','Trois fours sont notés sur l’inventaire d’un atelier du même quartier. Le document ne liste ni livraisons ni ouvriers.'],
  ['Reçus d’août','Deux reçus du même quartier enregistrent des livraisons d’objets en argile et portent une marque d’atelier, absente des deux autres documents.']
 ],'Construis la conclusion la plus solide sur l’ouverture, l’équipement et la production. Donne un contrôle pour relier les reçus à cet atelier précis.',
 [['Nature, date et lecture des documents',6],['Conclusion et limites',9],['Contrôle proposé',5]],
 ['La lettre annonce une intention et une date, non leur réalisation. L’inventaire soutient l’existence d’un équipement en juillet, si le lieu est correctement identifié ; il ne montre pas que les fours tournaient.', 'Les reçus attestent deux mouvements d’objets dans les conditions de rédaction, pas l’origine exacte de ces objets. Un registre local qui rattache la marque à cet atelier précis renforcerait le lien. Des rebuts de cuisson marqués dans un four seraient plus probants qu’un vase marqué trouvé sur place : un vase fini a pu être apporté.'], 'Ne pas traiter le quartier comme un producteur unique, ni la date annoncée comme une date observée.'],
 ['philosophie','Philosophie · Une règle sans exception ?',[
  ['Règle défendue','Tout usager doit exposer son motif nominativement avant de pouvoir contester une décision. La direction justifie la règle par le traitement égal de toutes les demandes.'],
  ['Dossier fictif','Une personne craint une représaille crédible. Un canal confidentiel pourrait vérifier son identité tout en évitant sa divulgation aux décideurs.']
 ],'Reconstruis la thèse et ses raisons. Formule l’objection la plus forte. Défends une règle révisée qui précise quel sens tu donnes à l’égalité.',
 [['Thèse et prémisses distinguées',6],['Objection argumentée',7],['Révision et limite',7]],
 ['La direction défend la divulgation du nom. Son argument suppose qu’une même procédure garantit l’égalité, et que rendre le nom visible est nécessaire pour vérifier les demandes. Or une personne exposée à des représailles risque de renoncer alors qu’une autre peut contester sans risque comparable. Vérifier une identité et la divulguer sont deux actes distincts.', 'Une procédure séparée peut vérifier sans divulguer. Elle garde des exigences identiques pour le dossier, réduit un obstacle, mais exige une gouvernance et un contrôle de la confidentialité. Une autre solution cohérente peut être défendue en examinant les mêmes tensions.'], 'Ne pas attribuer une doctrine à la direction fictive ni remplacer un argument par une préférence.'],
 ['litterature','Littérature · Qui a peur, et que sait le lecteur ?',[
  ['Texte original pour l’exercice','Évidemment, personne ne prendrait le dernier train par ce brouillard. Claire replia pourtant son billet avec soin. De l’autre côté du quai, son frère levait la main. Il crut qu’elle avait souri.']
 ],'Montre, par deux indices précis, comment le texte change l’accès aux pensées. Propose deux interprétations du geste de Claire et dis ce que les mots n’autorisent pas à trancher.',
 [['Indices textuels',7],['Voix et perception',8],['Interprétations et limite',5]],
 ['« Évidemment » peut être lu comme une modalité du point de vue de Claire, sans attribution certaine. « Il crut » attribue explicitement une perception incertaine au frère. Le texte ne donne pas une vérité omnisciente sur le sourire.', 'Replier le billet avec soin peut signaler sa détermination ou une hésitation qu’elle maîtrise ; « pourtant » résiste à la généralisation sur le brouillard. Le billet replié est un geste rapporté ; l’intention prêtée à Claire reste une hypothèse. Une autre lecture peut montrer que « Évidemment » vient du narrateur plutôt que de Claire.'], 'Ne pas dire que Claire sourit ou qu’elle a peur comme si le texte l’affirmait.'],
 ['math','Mathématiques · Deux modèles, une garantie',[
  ['Dossier fictif','Un modèle prévoit f(x)=x²−7 sur l’intervalle [2 ; 3]. Un autre vaut −3 pour x<2,5 et +2 pour x≥2,5 sur le même intervalle.']
 ],'Compare les signes des deux modèles en 2 et en 3. Décide pour lequel un zéro est garanti et donne un encadrement plus précis en utilisant seulement des évaluations simples.',
 [['Hypothèses et différence des modèles',8],['Calcul et encadrement',8],['Portée de l’argument',4]],
 ['La fonction polynomiale continue vaut −3 en 2 et +2 en 3, donc elle s’annule entre les deux. En 2,5 elle vaut −0,75 ; en 2,75 elle vaut 0,5625. La racine est donc entre 2,5 et 2,75.', 'Le modèle discontinu saute de −3 à +2 et n’atteint jamais zéro. Un changement de signe aux seules bornes ne suffit pas sans hypothèse adaptée.'], 'Ne pas imposer une méthode numérique à un modèle qui ne satisfait pas ses conditions.'],
 ['physique','Physique · Un rail horizontal à vérifier',[
  ['Position relevée dans le repère du sol','0,0 m à 0 s ; 0,9 m à 1 s ; 1,8 m à 2 s ; 2,7 m à 3 s. Chariot guidé en ligne droite, masse constante, relevés supposés exacts dans l’exercice.'],
  ['Capteurs','La traction lue vaut +2,0 N, sens du déplacement. La lecture de traction est supposée fiable et le sol assimilé à un référentiel inertiel. Un instrument indépendant pourrait mesurer la résultante horizontale, à ±0,1 N près.']
 ],'Choisis ce qu’il faut vérifier pour distinguer « aucune force » et « des forces se compensent ». Calcule ce que les positions prouvent et ce qu’elles ne prouvent pas. Propose le résultat attendu si la vitesse est constante à tout instant.',
 [['Calcul sur les relevés',6],['Bilan et portée',9],['Contrôle proposé',5]],
 ['Chaque intervalle donne +0,9 m/s en moyenne. Quatre positions ne garantissent pas la constance instantanée entre relevés. Un suivi temporel plus fin ou une mesure indépendante d’accélération aide à tester cette hypothèse.', 'Si la vitesse est réellement constante, la résultante horizontale vaut zéro dans le référentiel du sol supposé inertiel. La traction non nulle exclut l’absence de toutes forces ; le total horizontal mesuré doit être compatible avec zéro. À l’instant où la traction vaut +2,0 N, la somme des autres forces horizontales doit donc être −2,0 N. Le bilan ne dit pas combien il y en a ni de quelle nature elles sont.'], 'Ne pas assimiler vitesse non nulle, accélération non nulle et force de traction.'],
 ['psychologie','Psychologie · Résultats au rappel, deux explications',[
  ['Dossier fictif','Vingt volontaires font la même tâche et choisissent de prendre ou non une pause. Test réalisé soit à 9 h soit à 18 h. Avec pause : 8/10 réponses correctes en moyenne ; sans pause : 6/10. Neuf des dix volontaires du groupe pause viennent le matin contre deux sur dix sans pause.']
 ],'Dis ce qu’on peut conclure des scores. Propose un plan qui départage effet de la pause et effet de l’heure, puis indique ce que ce petit test ne pourrait pas généraliser.',
 [['Observation sans causalité abusive',6],['Comparaison proposée',10],['Limites',4]],
 ['L’écart descriptif est de deux réponses, mais heure et pause sont associées dans ce groupe, et le choix peut sélectionner d’autres différences.', 'Attribuer la pause au hasard parmi les volontaires de chaque horaire. Fixer tâche, durée totale, durée et moment de la pause et consignes. Comparer pause et absence de pause séparément à 9 h et à 18 h. Pour estimer aussi un effet causal de l’heure, attribuer également l’horaire au hasard chez les volontaires disponibles aux deux heures. Un petit échantillon de volontaires limite la précision et la généralisation.'], 'Ne pas diagnostiquer une personne ni tirer une loi générale du résultat moyen.'],
 ['economie','Économie · Deux façons de raconter un prix',[
  ['Indices trimestriels fictifs','Même panier et même base : premier trimestre année A = 96 ; premier trimestre année B = 108 ; quatrième trimestre de l’année A = 112.']
 ],'Deux articles annoncent respectivement une hausse et une baisse au premier trimestre B. Calcule les deux variations pertinentes et explique quand chacune est vraie. Les données suffisent-elles à établir une déflation durable ?',
 [['Choix des comparaisons',6],['Calculs et unités',8],['Interprétation et portée',6]],
 ['Sur un an : (108−96)/96 = +12,5 %. Par rapport au trimestre précédent : (108−112)/112 ≈ −3,57 %. Les articles peuvent être exacts s’ils annoncent leurs périodes.', 'La baisse isolée du panier d’un trimestre ne suffit pas à établir une baisse générale durable. Demander une série plus longue et préciser sa couverture.'], 'Ne pas soustraire les indices pour donner un pourcentage ; annoncer le dénominateur.'],
 ['logique','Logique · Ressources dans deux salles',[
  ['Formalisation proposée','Dans l’univers {salle A, salle B}, P(x) signifie « x a un écran », Q(x) « x a un projecteur ». A a un écran mais pas de projecteur ; B a un projecteur mais pas d’écran.']
 ],'En prenant « ou » au sens inclusif, un responsable affirme que « chaque salle a un écran ou un projecteur » entraîne « toutes ont un écran ou toutes ont un projecteur ». Formalise les deux versions, et utilise ou adapte la situation pour juger l’inférence.',
 [['Formalisation et portée',8],['Vérification du modèle',8],['Conclusion sur l’inférence',4]],
 ['∀x(P(x)∨Q(x)) est vraie, car au moins un équipement est présent dans chacune. (∀x P(x))∨(∀x Q(x)) est fausse : B n’a pas d’écran et A n’a pas de projecteur.', 'Ce contre-modèle invalide l’inférence. L’inférence inverse, d’une propriété commune à la disjonction pour chacune, est en revanche valide.'], 'Ne pas déplacer le quantificateur dans la disjonction sans justification.'],
 ['chinois','Chinois · Modifier un rendez-vous par écrit',[
  ['Messages fictifs','小王：星期六下午三点，你有空吗？　小李：下午没空。上午十点可以。　小王：好，星期六上午十点见！'],
  ['Aides lexicales','星期六 : samedi ; 上午 : matin ; 下午 : après-midi ; 有空 : être libre ; 没空 : ne pas être libre ; 可以 : possible ; 见 : se voir.']
 ],'Identifie le créneau refusé et celui qui est convenu. Rédige une réponse courte en mandarin pour proposer le même matin à 11 h au lieu de 10 h. Le pinyin est accepté pour la rédaction.',
 [['Refus et accord compris',8],['Proposition compréhensible',8],['Repères de jour et d’heure',4]],
 ['Samedi 15 h est refusé. Le message final confirme samedi 10 h. Exemple de contre-proposition : 星期六上午十一点可以吗？ Xīngqīliù shàngwǔ shíyī diǎn kěyǐ ma ?', 'Une formulation équivalente est recevable si elle garde samedi matin, indique 11 h et présente le nouvel horaire comme une proposition.'], 'Ne pas prendre la première proposition pour l’accord final ou confondre 上午 et 下午.'],
 ['methode','Méthodologie · Une affirmation à retracer',[
  ['Message public fictif','« La nouvelle organisation réduit l’attente de moitié », d’après une capture sans date.'],
  ['Tableau disponible','Un fichier daté compare un lundi avant (médiane 18 min, 14 observations) à un vendredi après (9 min, 9 observations). Il documente un seul guichet et ne donne ni affluence ni heure.']
 ],'Construis une note de vérification : que peut-on reproduire, quelle affirmation faut-il reformuler, et de quelles traces supplémentaires as-tu besoin ?',
 [['Reproductibilité du calcul et périmètre',7],['Réécriture de l’affirmation',7],['Informations supplémentaires',6]],
 ['On peut vérifier que 9 / 18 = 0,5, soit une baisse descriptive de 50 %. Pour recalculer les médianes, il faut au moins connaître les valeurs centrales une fois les mesures triées : la 7e et la 8e sur 14 pour lundi, la 5e sur 9 pour vendredi. Elles ne sont pas fournies. Ni l’effet causal ni la généralisation à tous les guichets ne sont établis.', 'Écrire par exemple : dans ces deux créneaux, la médiane relevée est passée de 18 à 9 minutes. Demander données brutes horodatées, définition de l’attente, protocole, comparaison de mêmes jours et heures, et comptage de l’affluence.'], 'Ne pas compléter de mémoire l’origine, la date ou le domaine de validité de la capture.'],
 ['informatique','Informatique · Reconstruire un test qui distingue deux programmes',[
  ['Règle à vérifier','La fonction retourne le nombre d’identifiants distincts non vides dans une liste. Une chaîne vide contient zéro caractère, notée "". Les comparaisons sont exactes (pas de suppression d’espaces ni de changement de casse).'],
  ['Deux propositions','A compte tous les éléments non vides, sans retirer les doublons. B élimine les doublons, mais conserve un exemplaire de la chaîne vide si elle figure dans la liste.']
 ],'Donne un jeu de données et la sortie correcte qui permettent de démasquer les deux propositions. Explique pourquoi chacune échoue et ajoute un cas limite utile.',
 [['Test avec sortie attendue',8],['Prédictions de A et B',8],['Cas limite distinct',4]],
 ['Avec [x, x, y, chaîne vide], la sortie correcte est 2 : x et y. A renvoie 3 car il recompte x ; B renvoie 3 car l’ensemble contient aussi la chaîne vide.', 'Le test [chaîne vide] doit donner 0 et distingue notamment B. On peut aussi tester une liste vide, résultat attendu 0. Une implémentation correcte élimine à la fois vides et doublons.'], 'Ne pas prendre deux sorties égales comme signe d’exactitude : elles peuvent avoir des raisons différentes d’être fausses.'],
 ['ingenierie','Mécatronique · Quelle preuve pour quel énoncé ?',[
  ['Cas de simulation fictif','Exigence pédagogique : le témoin virtuel doit s’allumer en moins de 200 ms après une commande. Sur la même horloge : commande à 1 000 ms, demande logicielle d’allumage à 1 130 ms. L’unique capture, à 1 220 ms, montre le témoin allumé.']
 ],'Indique quelle durée est démontrée et si l’exigence est établie. Propose la trace qui manque et sépare dans ton verdict simulation et réception physique.',
 [['Chronologie et calcul',6],['Force de preuve et limite',8],['Trace manquante et distinction des supports',6]],
 ['Le logiciel demande l’allumage après 130 ms. La capture prouve seulement que le témoin est visible à 220 ms. Si le témoin est initialement éteint et ne peut s’allumer qu’après la demande logicielle, le délai visuel est compris entre 130 et 220 ms. Un allumage à 170 ms satisfait le critère ; à 210 ms il ne le satisfait pas. À exactement 200 ms, le critère « moins de 200 ms » n’est pas satisfait. Aucun de ces instants ne peut être retenu à partir de la seule capture.', 'Horodater le changement visuel sur la même échelle de temps permettrait de contrôler le seuil, en annonçant la précision de la mesure. Aucun de ces relevés simulés ne valide une réalisation physique.'], 'Ne pas traiter la commande et l’état visible comme le même événement.']
];

// Critères visibles après la copie afin de ne pas donner les résultats dans l’énoncé.
const excellenceTransferBreakdowns={
 histoire:[[[2,'Nommer la nature et l’ordre des trois pièces'],[4,'Lire précisément les pièces et identifier l’information manquante']],[[3,'Distinguer intention et ouverture effective'],[3,'Distinguer équipement et fonctionnement'],[3,'Distinguer circulation et lieu de production']],[[3,'Proposer une trace qui relie la marque au lieu'],[2,'Expliquer ce qu’elle prouverait et ce qu’elle laisserait ouvert']]],
 philosophie:[[[2,'Reformuler la règle'],[4,'Distinguer le but et les prémisses']],[[4,'Montrer le mécanisme de dissuasion'],[3,'Distinguer égalité de traitement et accès réel']],[[4,'Défendre une révision cohérente, ou l’absence de révision avec protection équivalente'],[3,'Traiter une limite concrète de la solution']]],
 litterature:[[[3,'Citer un premier indice'],[4,'Citer un second indice et le commenter']],[[4,'Identifier la perception explicitement attribuée au frère'],[4,'Argumenter une lecture du début sans la présenter comme certaine']],[[2,'Proposer deux interprétations du geste'],[3,'Délimiter ce que le texte ne tranche pas']]],
 math:[[[4,'Utiliser la continuité sur l’intervalle'],[4,'Montrer ce qui se passe au saut du second modèle']],[[4,'Évaluer les bornes avec les bons signes'],[4,'Justifier un intervalle plus étroit par des calculs']],[[2,'Distinguer changement de signe et existence'],[2,'Limiter la conclusion à ce que l’argument démontre']]],
 physique:[[[3,'Calculer les déplacements et durées'],[3,'Donner les vitesses moyennes signées avec unité']],[[3,'Distinguer moyenne et instantané'],[4,'Appliquer le bilan horizontal sous l’hypothèse de vitesse constante'],[2,'Distinguer traction et résultante sans inventer une autre force']],[[3,'Proposer un contrôle mesurable'],[2,'Dire quel résultat serait compatible avec l’hypothèse']]],
 psychologie:[[[2,'Quantifier l’écart descriptif'],[4,'Identifier le déséquilibre d’horaires et l’autosélection']],[[4,'Rendre pause et absence de pause comparables à chaque heure'],[3,'Fixer le protocole et annoncer les comparaisons'],[3,'Expliquer comment isoler aussi l’heure, ou pourquoi le plan proposé ne le permet pas']],[[2,'Expliquer la faible précision'],[2,'Limiter la généralisation des résultats']]],
 economie:[[[3,'Nommer la base de comparaison sur un an'],[3,'Nommer la base de comparaison sur un trimestre']],[[4,'Calculer la variation annuelle relative'],[4,'Calculer la variation trimestrielle relative']],[[3,'Rendre compatibles les deux affirmations en donnant leur période'],[3,'Préciser pourquoi la déflation durable n’est pas établie']]],
 logique:[[[4,'Formaliser la première proposition'],[4,'Formaliser la seconde avec la bonne portée']],[[4,'Vérifier la première dans les deux salles'],[4,'Invalider chacune des deux branches de la seconde']],[[3,'Conclure par contre-modèle'],[1,'Ne pas confondre l’inférence contestée avec sa réciproque']]],
 chinois:[[[4,'Identifier le refus'],[4,'Identifier l’accord final']],[[5,'Exprimer une contre-proposition compréhensible'],[3,'La formuler comme une demande ou une proposition']],[[2,'Conserver samedi matin'],[2,'Indiquer 11 h sans ambiguïté']]],
 methode:[[[4,'Vérifier la variation arithmétique publiée'],[3,'Dire pourquoi les médianes ne sont pas recalculables']],[[4,'Restreindre la phrase aux observations disponibles'],[3,'Écarter l’attribution causale injustifiée']],[[3,'Demander les données et le protocole'],[3,'Demander les informations ou comparaisons qui testent les autres explications']]],
 informatique:[[[4,'Choisir une liste discriminante'],[4,'Justifier la sortie attendue']],[[4,'Calculer et expliquer la sortie de A'],[4,'Calculer et expliquer la sortie de B']],[[2,'Ajouter un cas limite distinct'],[2,'Justifier sa sortie correcte ou le comportement qu’il isole']]],
 ingenierie:[[[3,'Calculer le délai logiciel'],[3,'Calculer le délai de la capture']],[[4,'Distinguer ce que prouvent la capture et le journal'],[4,'Expliquer pourquoi le seuil strict n’est pas décidé']],[[4,'Demander une transition visuelle horodatée et sa précision'],[2,'Ne pas conclure sur un dispositif physique']]],
};

function excellenceTransferCards(){
 return '<section aria-label="Dossiers inédits de transfert"><h3>Dossiers inédits de transfert · Année 1</h3><p>Essaie sans relire d’abord. Ces dossiers complètent les épreuves antérieures sans remplacer tes brouillons ni tes notes. Aucun calcul de note automatique.</p>'+
 excellenceTransfers.map(([id,title,items,task,rubric,correction,errors])=>{
  const key='synthese:v064-transfert-'+id;
  return `<details class="card" data-excellence-transfer="${e(id)}"><summary>${e(title)}</summary>
  <p>Matériel pédagogique original : situation, textes ou données créés pour cet exercice.</p>
  <dl>${items.map(([t,s])=>`<dt><strong>${e(t)}</strong></dt><dd>${e(s)}</dd>`).join('')}</dl>
  <h4>Consigne</h4><p>${e(task)}</p><h4>Barème sur 20</h4><ul>${rubric.map(([t,n])=>`<li>${e(t)} · ${n} points</li>`).join('')}</ul>
  <label for="excellence-copy-${e(id)}">Mon brouillon</label><textarea rows="7" maxlength="12000" data-excellence-draft id="excellence-copy-${e(id)}">${e(S.notes[key])}</textarea>
  <button type="button" data-excellence-submit>Enregistrer ma tentative</button><p role="status" data-excellence-status></p>
  <div data-excellence-feedback>${S.notes[key+':tentative']?excellenceTransferFeedback(id, rubric, correction, errors, S.notes[key+':tentative']):''}</div></details>`;
 }).join('')+'</section>';
}
function excellenceTransferFeedback(id,rubric,correction,errors,first){
 const breakdown=excellenceTransferBreakdowns[id].map((group,i)=>`<li><strong>${e(rubric[i][0])}</strong><ul>${group.map(([n,t])=>`<li>${e(t)} · ${n} pt${n>1?'s':''}</li>`).join('')}</ul></li>`).join('');
 return `<details><summary>Corrigé argumenté</summary><ol>${correction.map(s=>`<li>${e(s)}</li>`).join('')}</ol><p><strong>Erreur fréquente :</strong> ${e(errors)}</p><h5>Détail des points</h5><ul data-excellence-breakdown>${breakdown}</ul><p>Une démarche équivalente correctement justifiée peut obtenir les mêmes points. Il n’y a pas de note automatique.</p></details><details><summary>Relire mon premier essai</summary><p data-excellence-first-copy style="white-space:pre-wrap;overflow-wrap:anywhere">${e(first)}</p></details>`;
}
function bindExcellenceTransfers(view){
 view.querySelectorAll('[data-excellence-transfer]').forEach(card=>{
  const row=excellenceTransfers.find(r=>r[0]===card.dataset.excellenceTransfer);
  const key='synthese:v064-transfert-'+row[0], savedKey=key+':tentative';
  const draft=card.querySelector('[data-excellence-draft]'),status=card.querySelector('[data-excellence-status]'),feedback=card.querySelector('[data-excellence-feedback]');
  card.querySelector('[data-excellence-submit]').onclick=()=>{
   if(!draft.value.trim()){status.textContent='Écris ton raisonnement avant de comparer.';return;}
   const first=S.notes[savedKey];
   const dates=updatedNoteDates(key);
   if(!first)dates[savedKey]=updatedNoteDates(savedKey)[savedKey];
   if(!auditSave({notes:{...S.notes,[key]:draft.value,[savedKey]:first||draft.value.trim()},noteDates:dates})){status.textContent='Tentative non enregistrée.';return;}
   if(!feedback.firstElementChild)feedback.innerHTML=excellenceTransferFeedback(row[0],row[4],row[5],row[6],S.notes[savedKey]);
   status.textContent=first?'Brouillon enregistré. Ton premier essai est conservé.':'Première tentative conservée. Le corrigé est disponible.';
   feedback.querySelector('summary').focus();
  };
 });
}
