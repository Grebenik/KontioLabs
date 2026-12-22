/* =============================================================================
   KONTIO LABS — Study flashcards: deck registry and loader.
   Vanilla JS, global namespace (window.SRS). No dependencies, no build step.
   Decks are plain card lists to flip through; nothing is graded or saved.
   Topic files call SRS.registerTopic(...) and manifest.js sets
   SRS.manifest = ["topics/foo.js", ...].
   ============================================================================= */
(function () {
  'use strict';

  var SRS = window.SRS = window.SRS || {};

  var topics = [];
  var topicsById = {};

  /* topic: { id, name, group?, description?, cards: [{ id, front, back }],
     back?: { href, label } (a link shown on the deck page, e.g. to a lesson) } */
  SRS.registerTopic = function (topic) {
    if (!topic || !topic.id || topicsById[topic.id]) return;
    topicsById[topic.id] = topic;
    topics.push(topic);
  };

  SRS.getTopics = function () { return topics.slice(); };
  SRS.getTopic = function (id) { return topicsById[id] || null; };

  /* Loads every script listed in SRS.manifest, then calls done(). */
  SRS.loadTopics = function (done) {
    var files = SRS.manifest || [];
    var remaining = files.length;
    if (!remaining) { done(); return; }
    files.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = s.onerror = function () { if (--remaining === 0) done(); };
      document.head.appendChild(s);
    });
  };
})();
