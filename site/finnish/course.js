/* =============================================================================
   KONTIO LABS: Finnish course (Lozanov method). Shared engine for the course
   pages: lesson loading, the learner's identity, saved progress, Finnish
   speech. Vanilla JS, no build step. Load after register.js.
   Progress lives in localStorage under "fi_course" on this device only.
   ============================================================================= */
(function () {
  'use strict';
  var C = window.FiCourse = window.FiCourse || { lessons: [] };

  /* Lesson files, in order. A new lesson = new file here AND a line in
     study/topics/manifest.js (so its words become a flashcard deck). */
  C.files = [
    'lessons/lesson-01.js',
    'lessons/lesson-02.js',
    'lessons/lesson-03.js',
    'lessons/lesson-04.js',
    'lessons/lesson-05.js',
    'lessons/lesson-06.js',
    'lessons/lesson-07.js',
    'lessons/lesson-08.js',
    'lessons/lesson-09.js',
    'lessons/lesson-10.js',
    'lessons/lesson-11.js',
    'lessons/lesson-12.js',
    'lessons/lesson-13.js',
    'lessons/lesson-14.js',
    'lessons/lesson-15.js',
    'lessons/lesson-16.js',
    'lessons/lesson-17.js',
    'lessons/lesson-18.js'
  ];

  C.load = function (done) {
    var i = 0;
    (function next() {
      if (i >= C.files.length) { done(); return; }
      var s = document.createElement('script');
      s.src = C.files[i++];
      s.onload = s.onerror = next;
      document.head.appendChild(s);
    })();
  };

  C.getLesson = function (n) {
    for (var i = 0; i < C.lessons.length; i++) if (C.lessons[i].n === n) return C.lessons[i];
    return null;
  };

  /* ---------------------------------------------------------------------------
     Identity. Lozanov gave every learner a new name and occupation in the
     target culture. Forms below are pre-inflected so no grammar is guessed.
     --------------------------------------------------------------------------- */
  C.NAMES = ['Aino', 'Eero', 'Elina', 'Helmi', 'Ilmari', 'Kaisa', 'Lauri', 'Linnea', 'Onni', 'Sanni', 'Tuomas', 'Veikko', 'Viltsu'];
  C.JOBS = [
    { fi: 'toimittaja', en: 'a journalist' },
    { fi: 'valokuvaaja', en: 'a photographer' },
    { fi: 'graafikko', en: 'a graphic designer' },
    { fi: 'ohjelmoija', en: 'a programmer' },
    { fi: 'kääntäjä', en: 'a translator' },
    { fi: 'videokuvaaja', en: 'a video maker' },
    { fi: 'äänisuunnittelija', en: 'a sound designer' },
    { fi: 'kustannustoimittaja', en: 'an editor' }
  ];
  C.CITIES = [
    { name: 'Tampere', ine: 'Tampereella', ela: 'Tampereelta' },
    { name: 'Turku', ine: 'Turussa', ela: 'Turusta' },
    { name: 'Oulu', ine: 'Oulussa', ela: 'Oulusta' },
    { name: 'Rovaniemi', ine: 'Rovaniemellä', ela: 'Rovaniemeltä' },
    { name: 'Jyväskylä', ine: 'Jyväskylässä', ela: 'Jyväskylästä' },
    { name: 'Kuopio', ine: 'Kuopiossa', ela: 'Kuopiosta' },
    { name: 'Vaasa', ine: 'Vaasassa', ela: 'Vaasasta' },
    { name: 'Lahti', ine: 'Lahdessa', ela: 'Lahdesta' },
    { name: 'Joensuu', ine: 'Joensuussa', ela: 'Joensuusta' },
    { name: 'Pori', ine: 'Porissa', ela: 'Porista' }
  ];

  /* ---------------------------------------------------------------------------
     Storage
     --------------------------------------------------------------------------- */
  var KEY = 'fi_course';
  var memory = null;
  C.storageAvailable = (function () {
    try { localStorage.setItem('__fi__', '1'); localStorage.removeItem('__fi__'); return true; }
    catch (e) { return false; }
  })();

  C.getState = function () {
    var s = null;
    if (C.storageAvailable) {
      try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    } else { s = memory; }
    if (!s || typeof s !== 'object') s = {};
    if (!s.done || typeof s.done !== 'object') s.done = {};
    return s;
  };
  C.saveState = function (s) {
    if (!C.storageAvailable) { memory = s; return; }
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* non-fatal */ }
  };

  C.getIdentity = function () { return C.getState().identity || null; };
  C.setIdentity = function (id) { var s = C.getState(); s.identity = id; C.saveState(s); };
  C.identityOrDefault = function () {
    return C.getIdentity() || { name: 'Aino', job: 0, city: 0 };
  };

  C.PHASES = ['role', 'presentation', 'active', 'passive', 'elaboration', 'review'];
  C.markPhase = function (n, phase) {
    var s = C.getState();
    var list = s.done[n] || [];
    if (list.indexOf(phase) === -1) list.push(phase);
    s.done[n] = list;
    C.saveState(s);
  };
  C.phasesDone = function (n) { return (C.getState().done[n] || []).slice(); };
  C.resetLesson = function (n) { var s = C.getState(); delete s.done[n]; C.saveState(s); };

  /* Fill {tokens} in lesson text from the identity. */
  C.fill = function (text) {
    var id = C.identityOrDefault();
    var job = C.JOBS[id.job] || C.JOBS[0];
    var city = C.CITIES[id.city] || C.CITIES[0];
    return String(text)
      .replace(/\{name\}/g, id.name)
      .replace(/\{jobEn\}/g, job.en)
      .replace(/\{job\}/g, job.fi)
      .replace(/\{cityIne\}/g, city.ine)
      .replace(/\{cityEla\}/g, city.ela)
      .replace(/\{city\}/g, city.name);
  };
  C.speakerName = function (s) { return s === '@' ? C.identityOrDefault().name : s; };

  /* ---------------------------------------------------------------------------
     Finnish speech (Web Speech API). Voices load asynchronously in Chrome and
     Edge; Windows needs the Finnish speech pack for an offline voice.
     --------------------------------------------------------------------------- */
  var synth = window.speechSynthesis || null;
  var fiVoice = null;
  function pickVoice() {
    if (!synth) return;
    var voices = synth.getVoices() || [];
    var fi = voices.filter(function (v) { return /^fi/i.test(v.lang); });
    /* Prefer the natural online voices where the browser offers them. */
    fi.sort(function (a, b) { return (/natural|online/i.test(b.name) ? 1 : 0) - (/natural|online/i.test(a.name) ? 1 : 0); });
    fiVoice = fi[0] || null;
    if (C.onVoices) C.onVoices();
  }

  /* Voice and music levels, kept on this device. */
  var AUDIO_KEY = 'fi_audio';
  var audio = { voice: 1, music: 0.35 };
  try {
    var savedAudio = JSON.parse(localStorage.getItem(AUDIO_KEY));
    if (savedAudio && typeof savedAudio.voice === 'number') audio.voice = savedAudio.voice;
    if (savedAudio && typeof savedAudio.music === 'number') audio.music = savedAudio.music;
  } catch (e) { /* defaults */ }
  function saveAudio() { try { localStorage.setItem(AUDIO_KEY, JSON.stringify(audio)); } catch (e) { /* non-fatal */ } }
  C.getVoiceVolume = function () { return audio.voice; };
  C.setVoiceVolume = function (v) { audio.voice = Math.max(0, Math.min(1, v)); saveAudio(); };
  C.getMusicVolume = function () { return audio.music; };
  C.setMusicVolume = function (v) { audio.music = Math.max(0, Math.min(1, v)); saveAudio(); };
  if (synth) {
    pickVoice();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
    else synth.onvoiceschanged = pickVoice;
  }
  C.speechSupported = !!synth;
  C.hasFinnishVoice = function () { return !!fiVoice; };

  /* Speak one line. opts: rate, pitch, volume.
     The voice level scales every line. Calls done() when finished.
     Without a Finnish voice it waits roughly as long as reading would take,
     so concerts still move line by line. A timer backs up onend, which some
     browsers drop. */
  C.speak = function (text, opts, done) {
    opts = opts || {};
    var finished = false;
    var estimate = Math.max(1200, text.length * 75 / (opts.rate || 1));
    function finish() { if (finished) return; finished = true; clearTimeout(guard); if (done) done(); }
    var guard = setTimeout(finish, fiVoice ? estimate * 2.5 + 2000 : estimate);
    if (!synth || !fiVoice) return { cancel: function () { finished = true; clearTimeout(guard); } };
    var u = new SpeechSynthesisUtterance(text);
    u.voice = fiVoice; u.lang = fiVoice.lang;
    u.rate = opts.rate || 1; u.pitch = opts.pitch || 1;
    u.volume = (opts.volume == null ? 1 : opts.volume) * audio.voice;
    u.onend = finish; u.onerror = finish;
    synth.speak(u);
    return { cancel: function () { finished = true; clearTimeout(guard); synth.cancel(); } };
  };
  C.stopSpeech = function () { if (synth) synth.cancel(); };

  /* Small DOM helper shared by the pages. */
  C.el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  C.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
})();

/* Identity picker, shared by the course home and lesson 1's first phase.
   Renders into container; calls onChange() after each save. */
(function () {
  'use strict';
  var C = window.FiCourse;
  C.identityForm = function (container, onChange) {
    var el = C.el;
    container.textContent = '';
    var box = el('div', 'fi-identity');
    var now = el('p', 'now');
    box.appendChild(now);

    var fields = el('div', 'fi-fields');
    function select(label, options, value, key) {
      var lab = el('label', null, label);
      var sel = document.createElement('select');
      options.forEach(function (o, i) {
        var op = document.createElement('option');
        op.value = key === 'name' ? o : String(i);
        op.textContent = key === 'job' ? o.fi + ' (' + o.en.replace(/^an? /, '') + ')' : key === 'city' ? o.name : o;
        sel.appendChild(op);
      });
      sel.value = String(value);
      sel.addEventListener('change', save);
      lab.appendChild(sel);
      fields.appendChild(lab);
      return sel;
    }
    var id = C.identityOrDefault();
    var sName = select('Nimi (name)', C.NAMES, id.name, 'name');
    var sJob = select('Ammatti (job)', C.JOBS, id.job, 'job');
    var sCity = select('Kotikaupunki (home town)', C.CITIES, id.city, 'city');
    box.appendChild(fields);

    function render() {
      var cur = C.identityOrDefault();
      var job = C.JOBS[cur.job] || C.JOBS[0], city = C.CITIES[cur.city] || C.CITIES[0];
      now.textContent = '';
      now.appendChild(document.createTextNode('In this course you are '));
      now.appendChild(el('strong', null, cur.name));
      now.appendChild(document.createTextNode(', ' + job.en.replace(/^an? /, '') + ' from ' + city.name + '. '));
      now.appendChild(el('span', 'fi-muted', C.fill('"Minä olen {name}. Olen {job}, ja olen kotoisin {cityEla}."')));
    }
    function save() {
      C.setIdentity({ name: sName.value, job: +sJob.value, city: +sCity.value });
      render();
      if (onChange) onChange();
    }
    render();
    container.appendChild(box);
  };
})();
