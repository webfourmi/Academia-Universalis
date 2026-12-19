const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function verifyCatalog(browser, width) {
  const context = await browser.newContext({
    viewport: { width, height: 850 }, isMobile: width < 500, hasTouch: width < 500
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(process.env.CAMPUS_URL || 'http://localhost:8765/');
    const results = await page.evaluate(() => {
      const lessons = studyItems();
      const failures = [];
      const measure = (key, preset) => {
        if (v.querySelectorAll('[data-lesson-tutor]').length !== 1) failures.push(key + ' · tuteur');
        if (v.querySelectorAll('[data-learning-path]').length !== 1) failures.push(key + ' · parcours');
        const bars=v.querySelectorAll('.quick-path');
        if(bars.length!==1||bars[0].querySelectorAll('button').length!==3||bars[0].querySelectorAll('[aria-pressed=true]').length!==1)failures.push(key+' · sélecteur');
        for (const section of v.querySelectorAll('details.lesson-group')) {
          if (!section.querySelector(':scope > summary')?.textContent.trim()) failures.push(key + ' · titre de section');
          if (preset === 'ouvert') section.open = true;
        }
        const viewport = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > viewport + 1) {
          const offender = Array.from(v.querySelectorAll('*')).find(el => el.getBoundingClientRect().right > viewport + 1
            && getComputedStyle(el).position !== 'absolute' && !el.closest('.lesson-table, pre'));
          failures.push(key + ' · ' + preset + ' · ' + (offender?.className?.baseVal || offender?.className || offender?.tagName || 'page'));
        }
      };
      restoringCampusRoute = true;
      for (const { course, lesson, index } of lessons) {
        showLesson(course, index);
        measure(course.key + ':' + lesson.id, 'initial');
      }
      for (const lesson of mathFoundationLessons) {
        showMath(lesson.id);
        measure('math:' + lesson.id, 'ouvert');
      }
      for (const { course, lesson, index } of lessons.filter(({course,index})=>index===0 || course.key==='histoire')) {
        showLesson(course, index);
        measure(course.key + ':' + lesson.id, 'ouvert');
      }
      restoringCampusRoute = false;
      return { courses: new Set(lessons.map(item => item.course.key)).size, total: lessons.length + mathFoundationLessons.length, failures };
    });
    assert.ok(results.courses >= 25);
    assert.deepEqual(results.failures, []);
    const section = page.locator('[data-learning-section=cours] > summary');
    await section.focus();
    await page.keyboard.press('Space');
    assert.equal(await section.locator('..').getAttribute('open'), null);
    await page.keyboard.press('Enter');
    assert.notEqual(await section.locator('..').getAttribute('open'), null);
    await page.getByText('Outils de lecture', { exact: true }).click();
    await page.locator('select[data-theme]').selectOption('dark');
    await page.locator('select[data-size]').selectOption('130');
    assert.ok(await page.locator('[data-learning-theme=dark]').count() > 2);
    await page.locator('[data-focus]').click();
    assert.equal(await page.locator('[data-learning-section=objectifs]').isVisible(), false);
    await page.locator('[data-focus]').click();
    assert.equal(await page.locator('[data-learning-section=objectifs]').isVisible(), true);
    await page.evaluate(() => showMath(mathFoundationLessons[0].id));
    assert.ok(await page.locator('[data-learning-theme=dark]').count() > 2);
    assert.deepEqual(errors, []);
    console.log(`Catalogue ${width} px · ${results.total} leçons, ${results.courses} matières ou cours de catalogue, clavier et préférences.`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const width of [320, 390, 1366]) await verifyCatalog(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
