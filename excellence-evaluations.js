/* Nouveaux dossiers de transfert : distincts des épreuves archivées. Données fictives sauf mention contraire. */
const excellenceTransfers=[
 ['histoire','Histoire · Un atelier en activité ?',[
  ['Lettre du 3 mai','Le magistrat écrit à la capitale : « L’atelier public sera ouvert dès le 1er juin. » Traduction fictive.'],
  ['Inventaire local du 12 juillet','Trois fours sont notés sur l’inventaire d’un atelier du même quartier. Le document ne liste ni livraisons ni ouvriers.'],
  ['Reçus d’août','Deux reçus du même quartier enregistrent des livraisons d’objets en argile et portent une marque d’atelier, absente des deux autres documents.']
 ],'Construis la conclusion la plus solide sur l’ouverture, l’équipement et la production. Donne un contrôle pour relier les reçus à cet atelier précis.',
 [['Nature, date et lecture des documents',6],['Conclusion et limites',9],['Contrôle proposé',5]],
 ['La lettre annonce une intention et une date, non leur réalisation. L’inventaire soutient l’existence d’un équipement en juillet, si le lieu est correctement identifié ; il ne montre pas que les fours tournaient.', 'Les reçus attestent deux mouvements d’objets dans les conditions de rédaction, pas l’origine exacte de ces objets. Une même marque identifiée sur un vase issu d’un contexte de fouille dans l’atelier, ou un registre local rattachant la marque à l’atelier, renforcerait le lien.'], 'Ne pas traiter le quartier comme un producteur unique, ni la date annoncée comme une date observée.'],
 ['philosophie','Philosophie · Une règle sans exception ?',[
  ['Règle défendue','Tout usager doit exposer son motif nominativement avant de pouvoir contester une décision. La direction justifie la règle par le traitement égal de toutes les demandes.'],
  ['Dossier fictif','Une personne craint une représaille crédible. Un canal confidentiel pourrait vérifier son identité tout en évitant sa divulgation aux décideurs.']
 ],'Reconstruis la thèse et ses raisons. Formule l’objection la plus forte. Défends une règle révisée qui précise quel sens tu donnes à l’égalité.',
 [['Thèse et prémisses distinguées',6],['Objection argumentée',7],['Révision et limite',7]],
 ['Même procédure pour tout le monde ne signifie pas même capacité à faire valoir un recours : la divulgation peut décourager certaines contestations. Cela ne contredit pas l’objectif de vérifier les demandes.', 'Une procédure séparée peut vérifier sans divulguer. Elle garde des exigences identiques pour le dossier, réduit un obstacle, mais exige une gouvernance et un contrôle de la confidentialité. Une autre solution cohérente peut être défendue en examinant les mêmes tensions.'], 'Ne pas attribuer une doctrine à la direction fictive ni remplacer un argument par une préférence.'],
 ['litterature','Littérature · Qui a peur, et que sait le lecteur ?',[
  ['Texte original pour l’exercice','Évidemment, personne ne prendrait le dernier train par ce brouillard. Claire replia pourtant son billet avec soin. De l’autre côté du quai, son frère levait la main. Il crut qu’elle avait souri.']
 ],'Montre, par deux indices précis, comment le texte change l’accès aux pensées. Propose deux interprétations du geste de Claire et dis ce que les mots n’autorisent pas à trancher.',
 [['Indices textuels',7],['Voix et perception',8],['Interprétations et limite',5]],
 ['« Évidemment » peut être lu comme une modalité du point de vue de Claire, sans attribution certaine. « Il crut » attribue explicitement une perception incertaine au frère. Le texte ne donne pas une vérité omnisciente sur le sourire.', 'Replier le billet avec soin peut signaler sa détermination ou une hésitation qu’elle maîtrise ; « pourtant » résiste à la généralisation sur le brouillard. Ni l’intention du geste ni l’auteur réel ne se déduisent directement.'], 'Ne pas dire que Claire sourit ou qu’elle a peur comme si le texte l’affirmait.'],
 ['math','Mathématiques · Deux modèles, une garantie',[
  ['Dossier fictif','Un modèle prévoit f(x)=x²−7 sur l’intervalle [2 ; 3]. Un autre vaut −3 pour x<2,5 et +2 pour x≥2,5 sur le même intervalle.']
 ],'Les valeurs aux bornes ont le même signe d’un modèle à l’autre. Décide pour lequel un zéro est garanti et donne un encadrement plus précis en utilisant seulement des évaluations simples.',
 [['Hypothèses et différence des modèles',8],['Calcul et encadrement',8],['Portée de l’argument',4]],
 ['La fonction polynomiale continue vaut −3 en 2 et +2 en 3, donc elle s’annule entre les deux. En 2,5 elle vaut −0,75 ; en 2,75 elle vaut 0,5625. La racine est donc entre 2,5 et 2,75.', 'Le modèle discontinu saute de −3 à +2 et n’atteint jamais zéro. Un changement de signe aux seules bornes ne suffit pas sans hypothèse adaptée.'], 'Ne pas imposer une méthode numérique à un modèle qui ne satisfait pas ses conditions.'],
 ['physique','Physique · Un rail horizontal à vérifier',[
  ['Position relevée dans le repère du sol','0,0 m à 0 s ; 0,9 m à 1 s ; 1,8 m à 2 s ; 2,7 m à 3 s. Chariot guidé en ligne droite, masse constante, relevés supposés exacts dans l’exercice.'],
  ['Capteurs','La traction lue vaut +2,0 N, sens du déplacement. Un second capteur facultatif donnerait la force totale le long du rail, à ±0,1 N près.']
 ],'Choisis ce qu’il faut vérifier pour distinguer « aucune force » et « des forces se compensent ». Calcule ce que les positions prouvent et ce qu’elles ne prouvent pas. Propose le résultat attendu si la vitesse est constante à tout instant.',
 [['Calcul sur les relevés',6],['Bilan et portée',9],['Contrôle proposé',5]],
 ['Chaque intervalle donne +0,9 m/s en moyenne. Quatre positions ne garantissent pas la constance instantanée entre relevés. Un suivi temporel plus fin ou une mesure indépendante d’accélération aide à tester cette hypothèse.', 'Si la vitesse est réellement constante, la résultante horizontale vaut zéro dans le référentiel du sol supposé inertiel. La traction non nulle exclut l’absence de toutes forces ; le total horizontal mesuré doit être compatible avec zéro. Les autres forces horizontales se compensent avec cette traction ; leur identité ne se déduit pas de ce seul bilan.'], 'Ne pas assimiler vitesse non nulle, accélération non nulle et force de traction.'],
 ['psychologie','Psychologie · Résultats au rappel, deux explications',[
  ['Dossier fictif','Vingt volontaires choisissent la même méthode avec ou sans pause. Test réalisé soit à 9 h soit à 18 h. Avec pause : 8/10 réponses correctes en moyenne ; sans pause : 6/10. Neuf des dix volontaires du groupe pause viennent le matin contre deux sur dix sans pause.']
 ],'Dis ce qu’on peut conclure des scores. Propose un plan qui départage effet de la pause et effet de l’heure, puis indique ce que ce petit test ne pourrait pas généraliser.',
 [['Observation sans causalité abusive',6],['Comparaison proposée',10],['Limites',4]],
 ['L’écart descriptif est de deux réponses, mais heure et pause sont associées dans ce groupe, et le choix peut sélectionner d’autres différences.', 'Dans chaque horaire, répartir les volontaires entre pause et absence de pause au hasard, fixer tâche, durée et consigne, puis comparer les résultats pour chaque horaire. Un effectif faible et des volontaires limitent la précision et la généralisation.'], 'Ne pas diagnostiquer une personne ni tirer une loi générale du résultat moyen.'],
 ['economie','Économie · Deux façons de raconter un prix',[
  ['Indices trimestriels fictifs','Même panier et même base : premier trimestre année A = 96 ; premier trimestre année B = 108 ; quatrième trimestre de l’année A = 112.']
 ],'Deux articles annoncent respectivement une hausse et une baisse au premier trimestre B. Calcule les deux variations pertinentes et explique quand chacune est vraie. Les données suffisent-elles à établir une déflation durable ?',
 [['Choix des comparaisons',6],['Calculs et unités',8],['Interprétation et portée',6]],
 ['Sur un an : (108−96)/96 = +12,5 %. Par rapport au trimestre précédent : (108−112)/112 ≈ −3,57 %. Les articles peuvent être exacts s’ils annoncent leurs périodes.', 'La baisse isolée du panier d’un trimestre ne suffit pas à établir une baisse générale durable. Demander une série plus longue et préciser sa couverture.'], 'Ne pas soustraire les indices pour donner un pourcentage ; annoncer le dénominateur.'],
 ['logique','Logique · Ressources dans deux salles',[
  ['Formalisation proposée','Dans l’univers {salle A, salle B}, P(x) signifie « x a un écran », Q(x) « x a un projecteur ». A a un écran mais pas de projecteur ; B a un projecteur mais pas d’écran.']
 ],'Un responsable affirme que « chaque salle a un écran ou un projecteur » entraîne « toutes ont un écran ou toutes ont un projecteur ». Formalise les deux versions, et utilise ou adapte la situation pour juger l’inférence.',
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
 ['Les deux médianes observées sont bien dans un rapport de deux, mais on ne peut pas refaire le calcul de la médiane sans les valeurs brutes. Ni l’effet causal ni la généralisation à tous les guichets ne sont établis.', 'Écrire par exemple : dans ces deux créneaux, la médiane relevée est passée de 18 à 9 minutes. Demander données brutes horodatées, définition de l’attente, protocole, comparaison de mêmes jours et heures, et comptage de l’affluence.'], 'Ne pas compléter de mémoire l’origine, la date ou le domaine de validité de la capture.'],
 ['informatique','Informatique · Reconstruire un test qui distingue deux programmes',[
  ['Règle à vérifier','La fonction retourne le nombre d’identifiants distincts non vides dans une liste. Une chaîne vide est exactement « » ; les autres chaînes sont des identifiants.'],
  ['Deux propositions','A compte tous les éléments d’une liste non vides. B transforme la liste en ensemble, puis compte tous les éléments de l’ensemble.']
 ],'Donne un jeu de données et la sortie correcte qui permettent de démasquer les deux propositions. Explique pourquoi chacune échoue et ajoute un cas limite utile.',
 [['Test avec sortie attendue',8],['Prédictions de A et B',8],['Cas limite distinct',4]],
 ['Avec [x, x, y, chaîne vide], la sortie correcte est 2 : x et y. A renvoie 3 car il recompte x ; B renvoie 3 car l’ensemble contient aussi la chaîne vide.', 'Le test [chaîne vide] doit donner 0 et distingue notamment B. On peut aussi tester une liste vide, résultat attendu 0. Une implémentation correcte élimine à la fois vides et doublons.'], 'Ne pas prendre deux sorties égales comme signe d’exactitude : elles peuvent avoir des raisons différentes d’être fausses.'],
 ['ingenierie','Mécatronique · Quelle preuve pour quel énoncé ?',[
  ['Cas de simulation fictif','Exigence pédagogique : le témoin virtuel doit s’allumer en moins de 200 ms après une commande. Journal : commande à 1 000 ms, état logiciel demandé à 1 130 ms. Une capture de l’affichage est faite à 1 220 ms et montre le témoin allumé.']
 ],'Indique quelle durée est démontrée et si l’exigence est établie. Propose la trace qui manque et sépare dans ton verdict simulation et réception physique.',
 [['Chronologie et calcul',6],['Force de preuve et limite',8],['Trace manquante et distinction des supports',6]],
 ['Le logiciel demande l’allumage après 130 ms. La capture montre la lampe virtuelle allumée à 220 ms ; l’allumage pourrait avoir eu lieu entre les deux observations et on ne peut pas trancher le critère strict de 200 ms.', 'Horodater le changement visuel sur la même échelle de temps permettrait de contrôler le seuil, en annonçant la précision de la mesure. Aucun de ces relevés simulés ne valide une réalisation physique.'], 'Ne pas traiter la commande et l’état visible comme le même événement.']
];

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
  <div data-excellence-feedback>${S.notes[key+':tentative']?excellenceTransferFeedback(correction,errors):''}</div></details>`;
 }).join('')+'</section>';
}
function excellenceTransferFeedback(correction,errors){
 return `<details><summary>Corrigé argumenté</summary><ol>${correction.map(s=>`<li>${e(s)}</li>`).join('')}</ol><p><strong>Erreur fréquente :</strong> ${e(errors)}</p></details>`;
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
   if(!feedback.firstElementChild)feedback.innerHTML=excellenceTransferFeedback(row[5],row[6]);
   status.textContent=first?'Brouillon enregistré. Ton premier essai est conservé.':'Première tentative conservée. Le corrigé est disponible.';
   feedback.querySelector('summary').focus();
  };
 });
}
