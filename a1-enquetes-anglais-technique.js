/* Fragments anglais originaux ; tableaux et lectures d’essai synthétiques. */
registerA1Inquiry({'anglais-technique':{
 datasheet:[
  'Un collègue met la valeur en colonne « typical » et une valeur dans « absolute maximum ratings » en surbrillance. Laquelle, si l’une convient, autorise la phrase « this operating point meets the specification » ?',
  'Identifie ce que tu vérifierais avant de rédiger la phrase. Note modèle, révision, nature de la valeur, unité et conditions sans supposer que deux tableaux décrivent le même statut.',
  'Extrait anglais fictif, indicateur de salle LM-P, Rev B, tableau A : « Recommended supply voltage: 2.7–3.3 V » ; tableau B : « Absolute maximum supply voltage: 3.6 V » ; tableau C : « Typical reading error at 25 °C: 0.2 °C ». La lecture documentaire prend une alimentation envisagée de 3.4 V ; aucun appareil à brancher.',
  '« 3.4 V is outside the recommended operating range in Rev B, table A. » La valeur est sous la limite absolue 3.6 V mais hors de la plage de fonctionnement recommandée ; la marge avant la limite absolue ne constitue pas un domaine garanti. « Typical reading error » décrit une valeur typique sous condition, pas un maximum à toutes températures. Conserver le modèle, la révision, la ligne et l’unité : une traduction comme « limite maximale normale » mélangerait deux catégories.',
  'Sur une fiche fictive différente, le modèle R3 Rev C donne « accuracy ±0.5 °C over 20–30 °C » et une ligne « resolution 0.1 °C ». Le rapport prétend une exactitude de ±0.1 °C à 35 °C. Reformule en anglais ce qui est indiqué et ce qu’il faut encore vérifier.',
  'Par exemple : « The stated accuracy is ±0.5 °C over 20–30 °C (R3, Rev C). The 0.1 °C entry is the displayed resolution, not the accuracy. Accuracy at 35 °C is not specified in the supplied excerpt. » Le cas distingue résolution, exactitude annoncée, domaine et absence d’information ; on cherche la ligne pertinente au lieu de choisir la valeur la plus petite.',
  'J+7, sans fiche : traduis « recommended operating conditions » et « absolute maximum ratings », puis explique en une phrase en anglais pourquoi ils ne se remplacent pas.',
  '« Conditions de fonctionnement recommandées » et « limites absolues ». Exemple : « Absolute limits are not recommended operating conditions. »',
  "Fiche fictive du modèle LM‑P, révision B. L’alimentation envisagée vaut 3,4 V. Tableau A : « Recommended supply voltage: 2.7–3.3 V » (tension d’alimentation recommandée). Tableau B : « Absolute maximum supply voltage: 3.6 V » (limite absolue). Tableau C : « Typical reading error at 25 °C: 0.2 °C » (erreur typique de l’indication à 25 °C). Seules ces trois lignes sont disponibles ; il s’agit de lire une fiche, pas de réaliser un montage."
 ],
 'rapport-laboratoire':[
  'Un rapport écrit « the marker was short because the room was warm ». Le seul tableau contient longueur cible, longueur mesurée et température. Le lien formulé en anglais est-il une observation ou une cause démontrée ?',
  'Avant de corriger, sépare la cible, la lecture, le contrôle réalisé et l’hypothèse. Quel calcul peux-tu refaire sans connaître la cause ?',
  'Tableau synthétique, sans instrument réel : longueur cible 50.0 mm, lecture 49.4 mm, air à 26 °C ; aucune série à une autre température. Critère annoncé pour ce scénario : écart absolu au plus 0.5 mm. Complète « Expected », « Observed » et « Next test » avec leurs unités.',
  '« The measured length was 49.4 mm at 26 °C, 0.6 mm below the target of 50.0 mm. The reading fell outside the ±0.5 mm acceptance interval under the stated rule. Temperature may have contributed; the cause was not established. » Le signe de 49.4 − 50.0 est négatif ; comparer 0.6 mm en valeur absolue à 0.5 mm. Répéter à une autre température en contrôlant lecture et protocole pourrait tester l’hypothèse. Sans une incertitude indiquée, la conclusion vise cette règle de lecture fictive, pas un verdict métrologique général.',
  'Pour un rapport différent sur un essai d’affichage, la cible était 1.50 s, le résultat 1.67 s, et le test a eu lieu hors connexion. Un brouillon dit « the Wi-Fi caused a severe delay ». Propose trois phrases anglaises qui séparent l’écart, la limite et la prochaine vérification.',
  'Par exemple : « The offline test returned a response time of 1.67 s, which was 0.17 s above the 1.50 s target. No network effect can be established from this offline test alone. We will compare online and offline results under otherwise matched conditions. » Aucune tolérance ni mesure de gravité n’étant donnée, ne pas qualifier l’écart de severe ni annoncer failure par défaut.',
  'J+7, sans exemple : quelle différence entre « was measured at » et « may be due to », et où places-tu un essai non encore réalisé ?',
  'La première formule présente une mesure, la seconde une cause possible. Écrire un contrôle futur sous « Next test », avec « we will… », et ne pas lui attribuer un résultat avant exécution.',
  "Données fictives : longueur cible 50,0 mm ; lecture unique 49,4 mm ; température de l’air 26 °C. Le critère de cet exercice est un écart absolu de 0,5 mm au plus entre la lecture et la cible. Aucune mesure à une autre température ni incertitude n’est fournie. Pour rédiger, Expected désigne la cible, Observed le constat, Next test le contrôle à effectuer."
 ],
 'revue-bilingue':[
  'Une relectrice anglophone demande « Did all trials pass? ». Dans ton tableau, tu vois deux lectures correctes et une ligne « no reading ». Quelle réponse bilingue donne les mêmes limites sans transformer une absence en réussite ?',
  'Propose une phrase en anglais avant de lire le corrigé, puis note deux mots ou nombres que la version française devra conserver exactement.',
  'Jeu synthétique : version X2 d’un lecteur de repères papier, trois essais au même niveau d’éclairage, deux lectures dans la plage annoncée, une lecture absente. La question de relecture est un jeu de rôle écrit et non un audio authentique ; aucune conclusion n’est testée sur matériel réel.',
  '« Two of three trials yielded readings within the stated range; one produced no reading. These results do not demonstrate that all trials met the criterion under these conditions. » En français : « Sur trois essais, deux lectures sont dans la plage annoncée ; une lecture est absente. La conformité des trois essais n’est pas démontrée dans cette configuration. » Un manque n’est ni une mesure nulle ni forcément un résultat en dehors de la plage ; préserver le dénominateur et limiter la conclusion à la version et aux conditions.',
  'Une autre relecture cite tes résultats d’un test de contraste sur écran : quatre lectures en salle sombre, zéro vérification en plein jour. Rédige une réponse courte en anglais puis résume-la en français à une équipe qui s’apprête à afficher « works in all lighting conditions ».',
  'Par exemple : « We observed four usable readings in a dark room. Daylight conditions were not tested. We will run a separate test before making a wider claim. » En français, mentionner quatre lectures utilisables en salle sombre, l’absence d’essai en lumière du jour et le contrôle futur, sans supposer une panne prévue. Un partenaire peut juger la clarté d’une version orale ; l’échange écrit ne valide pas à lui seul l’intelligibilité.',
  'J+7, sans notes : quelle formulation anglaise permet d’accueillir la remarque tout en conservant la portée du résultat, et quelle information ne dois-tu jamais omettre en traduction ?',
  'Par exemple « Thank you for the comment. We have limited the claim to the conditions tested. » Conserver effectifs, résultats non disponibles et conditions, ainsi que l’incertitude éventuelle.',
  "Dossier fictif, version X2 d’un lecteur de repères papier. Trois essais ont été tentés sous le même éclairage. La règle compare chaque lecture obtenue à la plage de l’essai : essais 1 et 2, lecture dans la plage ; essai 3, « no reading » (aucune lecture obtenue). Le dossier ne donne aucune valeur pour l’essai 3 et ne définit pas de réussite globale sur le lot."
 ]
}});

registerA1CharterCases({'anglais-technique':{
 datasheet:['Fiche constructeur, Texas Instruments, SCLS085L, rév. L (février 2025), p. 4, §5.1 et §5.3 ; consultée le 04/12/2026.',
 'SNx4HC14 Hex Inverters with Schmitt-Trigger Inputs','https://www.ti.com/lit/ds/symlink/sn74hc14.pdf#page=4',
 'Lecture documentaire uniquement : la ligne VCC indique 2–6 V en fonctionnement recommandé et 7 V comme maximum absolu. Traduis puis commente « A supply voltage of 6.5 V is within specification ». Corrigé : « 6.5 V is above the recommended range; 7 V is an absolute limit, not a functional specification. » Ne pas tester ce point en pratique.',
 'Document primaire du fabricant pour les références concernées uniquement. Résumé original des valeurs et des conditions ; tableaux sous copyright non reproduits.'],
 'rapport-laboratoire':['Référence institutionnelle originale, B. N. Taylor et C. E. Kuyatt, NIST Technical Note 1297, éd. 1994, §7 ; consultée le 04/12/2026.',
 'Reporting Uncertainty','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-7-reporting-uncertainty',
 'La note distingue incertitude-type composée et incertitude élargie. Dans un exemple fictif où uc = 0.3 mm et k = 2, complète : « The expanded uncertainty was … ». Corrigé : « The expanded uncertainty was 0.6 mm (k = 2). » Justifier au besoin l’interprétation du facteur de couverture ; ne pas lui attribuer automatiquement exactement 95 %.',
 'Recommandations de rapport, pas preuve de l’étalonnage d’un instrument. Exemple inventé ; lien vers la note, pas de tableau repris.']
}});

registerA1CharterInstaller(()=>{
 const lessons=engineeringDisciplines.find(course=>course.key==='anglais-technique').lessons;
 const details={
  datasheet:[2,'Lecture et unités : 300 mm est une valeur, mm son unité. Une valeur « typical » n’est pas une borne garantie ; associe chaque valeur au tableau, au modèle et à ses conditions.',
   'Lire une fiche, c’est publier une valeur avec son unité, son statut et ses conditions. Une limite absolue n’établit pas le fonctionnement normal.'],
  'rapport-laboratoire':[3,'Rappel : expected est la cible, measured le résultat mesuré ; l’écart signé est la mesure moins la cible. Écris les deux dans la même unité.',
   'Le rapport distingue une mesure, un critère, la décision selon ce critère et une hypothèse non testée. Indiquer l’instrument, les conditions, l’unité et les incertitudes utiles.'],
  'revue-bilingue':[0,'Rappel : une lecture, son unité et les conditions du test sont à conserver dans les deux langues. Un essai sans donnée n’est ni un succès ni un échec mesuré.',
   'Une synthèse bilingue garde le même dénominateur, les mêmes cas manquants et les mêmes limites. La relecture peut demander une preuve nouvelle, non une certitude artificielle.']
 };
 for(const lesson of lessons){
  const [quiz,prerequisite,summary]=details[lesson.id];
  lesson.prerequisite=prerequisite;
  lesson.learningSummary=summary;
  lesson.assessmentGuide={...lesson.assessmentGuide,quiz,rubric:['Valeurs, unités et conditions · 6 points','Formulations anglaises exactes et cohérentes · 8 points','Conclusion proportionnée et vérification suivante · 6 points']};
  lesson.plan=lesson.sections.map(([title],index)=>[index,title]);
 }
 const data=lessons.find(item=>item.id==='datasheet');
 data.dossier='Cas intégré : un fabricant annonce une plage recommandée et une limite absolue distinctes. Sur la fiche SN74HC14, la tension recommandée est de 2 à 6 V, alors que le maximum absolu est de 7 V. Cette dernière valeur ne promet pas le fonctionnement. Voir la fiche commentée ; les autres liens constructeur sont facultatifs.';
 const report=lessons.find(item=>item.id==='rapport-laboratoire');
 report.sections[0][1]+=' Calcul : 100,0 − 0,8 = 99,2 mm et 100,0 + 0,8 = 100,8 mm. L’intervalle [99,2 ; 100,8] dépasse la plage admissible des deux côtés. Le résultat ne démontre ni la conformité ni à lui seul la non-conformité de la pièce ; la règle annonce seulement quand la conformité est démontrée.';
 const review=lessons.find(item=>item.id==='revue-bilingue');
 review.sections[0][1]+=' Si trois essais ont été tentés mais seulement deux lectures obtenues, écrire « Two readings met the stated range; one trial produced no reading. » « Two out of three trials passed » classerait la troisième tentative sans observation pertinente.';
 review.practice=[...(review.practice||[]),['TD · Donnée manquante','Un dossier indique deux lectures dans la plage et une tentative sans lecture. Donne le résultat en français puis en anglais.','Deux lectures sont dans la plage ; un essai n’a donné aucune lecture. « Two readings fell within the stated range; one trial produced no reading. » La tentative manquante n’est ni un succès ni un échec mesuré.']];
});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "anglais-technique": {
    "datasheet": [
      "Traduire une résolution sans promettre une exactitude",
      "Fiche fictive d’un minuteur : « Display resolution: 0.01 s. Specified error: ±0.08 s for intervals from 1 to 5 s. » Quelqu’un écrit : « accurate to 0.01 s at 10 s ».",
      "Proposition : « The display changes in steps of 0.01 s. The stated error is ±0.08 s for intervals from 1 to 5 s. No error specification at 10 s is provided in this excerpt. » Le premier nombre décrit les graduations de l’affichage, le deuxième une tolérance annoncée et limitée. L’écart d’un appareil précis n’a pas été mesuré ici.",
      "NIST, caractérisation des systèmes de mesure",
      "https://www.nist.gov/publications/traceability-considerations-characterization-and-use-measuring-systems"
    ]
  }
});

// Approfondissement : les exemples complètent les passages sans déplacer leurs annotations.
const anglaisTechniqueA1WorkedCases={
 "datasheet": [
  "Lire les colonnes",
  "Exemple guidé. Fiche fictive d’un transmetteur, modèle F8, révision C : courant absorbé de 12 mA typique et de 19 mA maximum à 25 °C, alimentation de 3,0 V et mode actif stabilisé. Un budget de 15 mA est-il suffisant dans ces conditions ? « The typical supply current is 12 mA, but the specified maximum is 19 mA under the stated conditions. A 15 mA budget is therefore not guaranteed to be sufficient. » En français : un budget de 15 mA dépasse la valeur typique, mais reste 4 mA sous la borne annoncée. On ne dit pas que tous les exemplaires absorbent 19 mA. Cet extrait ne renseigne ni le courant au démarrage ni le courant à une autre température."
 ],
 "rapport-laboratoire": [
  "Rédiger une anomalie",
  "Exemple guidé. À 22 °C, un essai fictif d’une minuterie donne 5,18 s pour une cible de 5,00 s. La règle compare l’unique lecture à la cible et accepte un écart absolu d’au plus 0,20 s. « At 22 °C, the measured interval was 5.18 s, 0.18 s above the 5.00 s target. This reading met the stated ±0.20 s criterion. We will repeat the test at 30 °C using the same procedure. » En français : la lecture dépasse la cible de 0,18 s, mais l’écart reste admissible pour cet essai. Above the target ne veut pas dire outside the acceptance limits. Le second essai est prévu, pas réalisé ; on ne connaît ni la répétabilité ni l’effet de la température. La règle fictive ne tient pas compte d’une incertitude de mesure."
 ],
 "revue-bilingue": [
  "Faire une courte restitution",
  "Exemple guidé. Une relectrice demande « Were all readings in range? » Critère fictif : chaque lecture entre 7,9 et 8,1 mm inclus ; quatre essais au même niveau d’éclairage donnent 8,00 mm, 8,15 mm, 7,95 mm et aucune lecture. Réponse : « Four trials were attempted. Of the three trials that produced a reading, two were within the stated range and one was above it. The fourth trial produced no reading. » En français : quatre essais ont été tentés ; parmi les trois qui ont donné une lecture, deux sont dans la plage et une est au-dessus. Le quatrième n’a donné aucune lecture. On peut écrire « two of three readings », mais pas « the fourth reading was out of range » : 8,15 mm est une valeur hors plage, tandis que le quatrième essai n’a fourni aucune valeur. Rien n’établit ici un taux de réussite en général."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==="anglais-technique")?.lessons||[];
 for(const lesson of lessons){
  const example=anglaisTechniqueA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre de cours indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
