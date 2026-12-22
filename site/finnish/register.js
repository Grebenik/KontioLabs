/* KONTIO LABS: Finnish course (Lozanov method). Lesson registry.
   Every lesson file calls FiCourse.addLesson(). It is loaded by:
     - finnish/*.html (the course pages), through FiCourse.load()
     - study/*.html, through study/topics/manifest.js, so each lesson's word
       list also appears as a flashcard deck in the "Finnish" group.
   This file must load before any lesson file. It has no other dependencies. */
(function () {
  'use strict';
  var C = window.FiCourse = window.FiCourse || {};
  C.lessons = C.lessons || [];

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  C.addLesson = function (L) {
    L.id = 'finnish-course-' + pad2(L.n);
    C.lessons.push(L);
    C.lessons.sort(function (a, b) { return a.n - b.n; });
    if (window.SRS && typeof window.SRS.registerTopic === 'function') {
      window.SRS.registerTopic({
        id: L.id,
        group: 'Finnish',
        name: 'Finnish course ' + L.n + ': ' + L.title + ' (' + L.titleEn + ')',
        description: 'Words and phrases from lesson ' + L.n + ' of the Lozanov-method Finnish course: ' + L.summary,
        /* The deck page links back to the lesson's Review step, where its button leads here. */
        back: { href: '../finnish/lesson.html?n=' + L.n + '#review', label: 'Back to Finnish lesson ' + L.n + ': ' + L.title },
        cards: L.vocab.map(function (v, i) {
          return { id: 'fc' + L.n + '-' + pad2(i + 1), front: v[0], back: v[1] };
        })
      });
    }
  };
})();
