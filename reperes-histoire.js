const evolutionPeriodLesson = civilisations.find(lesson=>lesson.id==='evolution-humaine');
const firstPeriodReference = evolutionPeriodLesson.sources.length+1;
evolutionPeriodLesson.sources.push(
  ['Commission internationale de stratigraphie (ICS)', 'Tableaux chronostratigraphiques du Quaternaire', 's. d.', 'https://quaternary.stratigraphy.org/charts', 'Lire les bornes du Pléistocène et la transition à l’Holocène.', 'anglais', '06/12/2026'],
  ['Smithsonian Institution · Human Origins Program', 'Homo sapiens', 's. d.', 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens', 'Situer les fossiles de Sapiens vers 300 000 ans dans cette frise.', 'anglais', '06/12/2026']
);

evolutionPeriodLesson.periodOverview = `<details class="history-overview">
  <summary id="pleistocene-title">Qu’est-ce que le Pléistocène ?</summary>
  <p>Le Pléistocène est l’époque géologique qui s’étend d’environ 2,58 millions d’années à 11 700 ans avant le présent. L’Holocène commence à sa suite. Le Pléistocène couvre ainsi une durée bien plus longue que l’histoire connue de notre espèce. [${firstPeriodReference}, ${firstPeriodReference+1}]</p>
  <figure>
    <div class="study-timeline" aria-label="Frise schématique du Pléistocène à aujourd’hui">
      <div><strong>2,58 millions d’années</strong><span>Début du Pléistocène</span></div>
      <div><strong>≈ 300 000 ans</strong><span>Premiers fossiles attribués à Sapiens</span></div>
      <div><strong>≈ 11 700 ans</strong><span>Début de l’Holocène</span></div>
      <div><strong>Aujourd’hui</strong><span>Holocène</span></div>
    </div>
    <figcaption>Schéma original sans échelle. Bornes géologiques d’après l’ICS [${firstPeriodReference}] et repère fossile d’après le Smithsonian [${firstPeriodReference+1}].</figcaption>
  </figure>
  <div class="lesson-table" tabindex="0" role="region" aria-label="Comparer les repères chronologiques">
    <table><caption>Repères chronologiques et sens des dates</caption>
      <thead><tr><th scope="col">Repère</th><th scope="col">Ce que la date situe</th></tr></thead>
      <tbody>
        <tr><th scope="row">Début du Pléistocène</th><td>Une limite d’époque définie en géologie.</td></tr>
        <tr><th scope="row">Sapiens vers 300 000 ans</th><td>Un âge arrondi donné par des preuves fossiles.</td></tr>
        <tr><th scope="row">Début de l’Holocène</th><td>La limite récente du Pléistocène, dans le calendrier géologique.</td></tr>
      </tbody>
    </table>
  </div>
</details>`;
