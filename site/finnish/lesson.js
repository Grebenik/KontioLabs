/* =============================================================================
   KONTIO LABS: Finnish course. Lesson player (lesson.html?n=<number>).
   Runs one lesson through Lozanov's cycle:
     role -> presentation -> active concert -> passive concert
     -> elaboration (games, role-play) -> review (spaced-repetition deck)
   Needs register.js, course.js and music.js loaded first.
   ============================================================================= */
(function () {
  'use strict';
  var C = window.FiCourse, M = window.FiMusic, el = C.el;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PHASE_LABELS = {
    role: '1. Your role',
    presentation: '2. The dialogue',
    active: '3. Active concert',
    passive: '4. Passive concert',
    elaboration: '5. Practice',
    review: '6. Review'
  };

  var L = null, phase = 'role', stopCurrent = null;

  function btn(text, cls, onClick) {
    var b = el('button', cls || 'fi-btn', text);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }

  function sayButton(text, label, who) {
    var b = btn('▶', 'fi-icon-btn', function () { C.stopSpeech(); C.speak(text, { rate: 0.9, who: who }); });
    b.setAttribute('aria-label', label || ('Listen: ' + text));
    b.title = 'Listen';
    return b;
  }

  /* A 0-100 range input for a 0-1 level. The voice level applies from the
     next line spoken; Web Speech cannot change a line already playing. */
  function volumeSlider(name, value, onChange) {
    var r = el('input'); r.type = 'range'; r.min = '0'; r.max = '100';
    r.value = String(Math.round(value * 100));
    r.setAttribute('aria-label', name);
    r.addEventListener('input', function () { onChange(r.value / 100); });
    return r;
  }
  function labeled(text, input) {
    var l = el('label', 'fi-level'); l.appendChild(document.createTextNode(text)); l.appendChild(input);
    return l;
  }

  function line(i) {
    var d = L.dialogue[i];
    return { who: d[0], you: d[0] === '@', name: C.speakerName(d[0]), fi: C.fill(d[1]), en: C.fill(d[2]) };
  }

  /* ---------------------------------------------------------------------------
     Page frame: heading, stepper, wall posters
     --------------------------------------------------------------------------- */
  function renderFrame() {
    document.title = 'Lesson ' + L.n + ': ' + L.title + ' | Learn Finnish | Kontio Labs';
    document.getElementById('lesson-kicker').textContent = 'Lesson ' + L.n + ' of ' + C.lessons.length;
    var h1 = document.getElementById('lesson-title');
    h1.textContent = L.title;
    h1.appendChild(el('small', null, L.titleEn));
    document.getElementById('crumb-lesson').textContent = 'Lesson ' + L.n;
    renderWall();
  }

  function renderSteps() {
    var ol = document.getElementById('steps');
    ol.textContent = '';
    var done = C.phasesDone(L.n);
    C.PHASES.forEach(function (p) {
      var li = el('li');
      var b = btn(PHASE_LABELS[p], 'fi-step' + (done.indexOf(p) !== -1 ? ' done' : ''), function () { go(p); });
      if (p === phase) b.setAttribute('aria-current', 'step');
      li.appendChild(b);
      ol.appendChild(li);
    });
  }

  function renderWall() {
    var wall = document.getElementById('wall');
    wall.textContent = '';
    wall.appendChild(el('h2', null, 'On the wall'));
    wall.appendChild(el('p', 'sub', 'Lozanov hung grammar posters around the classroom, often before the lesson that taught them. Glance at them now and then; there is no need to study them.'));
    function poster(p, next) {
      var box = el('div', 'fi-poster' + (next ? ' next' : ''));
      box.appendChild(el('h3', null, p.title));
      var t = el('table');
      p.rows.forEach(function (r) {
        var tr = el('tr');
        tr.appendChild(el('td', null, r[0]));
        tr.appendChild(el('td', null, r[1]));
        t.appendChild(tr);
      });
      box.appendChild(t);
      wall.appendChild(box);
    }
    L.posters.forEach(function (p) { poster(p, false); });
    var nextL = C.getLesson(L.n + 1);
    if (nextL) poster(nextL.posters[0], true);
  }

  /* ---------------------------------------------------------------------------
     Navigation between phases
     --------------------------------------------------------------------------- */
  function go(p, fromNext) {
    if (stopCurrent) { stopCurrent(); stopCurrent = null; }
    C.stopSpeech();
    if (fromNext) C.markPhase(L.n, phase);
    phase = p;
    if (history.replaceState) history.replaceState(null, '', '?n=' + L.n + '#' + p);
    renderSteps();
    var box = document.getElementById('phase');
    box.textContent = '';
    ({ role: renderRole, presentation: renderPresentation, active: function (b) { renderConcert(b, 'active'); },
       passive: function (b) { renderConcert(b, 'passive'); }, elaboration: renderElaboration, review: renderReview })[p](box);
    var top = document.getElementById('steps');
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function nextButton(label) {
    var i = C.PHASES.indexOf(phase);
    var next = C.PHASES[i + 1];
    var row = el('div', 'fi-row');
    if (next) row.appendChild(btn(label || ('Next: ' + PHASE_LABELS[next].replace(/^\d\. /, '').toLowerCase()), 'fi-btn', function () { go(next, true); }));
    return row;
  }

  function header(box, title, why) {
    var sec = el('section', 'fi-phase');
    sec.appendChild(el('h2', null, title));
    if (why) sec.appendChild(el('p', 'why', why));
    box.appendChild(sec);
    return sec;
  }

  /* ---------------------------------------------------------------------------
     1. Role: identity, scene, cast
     --------------------------------------------------------------------------- */
  function renderRole(box) {
    var sec = header(box, 'Your role',
      'Lozanov gave every learner a new name and job in the culture of the language. Speaking as someone else takes the pressure off: if a sentence comes out wrong, your character said it, not you. Keep the same identity for the whole course.');
    var idBox = el('div');
    sec.appendChild(idBox);
    C.identityForm(idBox, function () { renderSceneText(); });

    var scene = el('p', 'fi-scene');
    sec.appendChild(el('h3', null, 'The scene'));
    sec.appendChild(scene);
    function renderSceneText() { scene.textContent = C.fill(L.scene); }
    renderSceneText();

    var cast = el('ul', 'fi-cast');
    L.cast.forEach(function (c) {
      var li = el('li');
      li.appendChild(el('strong', null, c[0]));
      li.appendChild(document.createTextNode(': ' + c[1]));
      cast.appendChild(li);
    });
    var you = el('li');
    you.appendChild(el('strong', null, 'You'));
    you.appendChild(document.createTextNode(': the name you chose above'));
    cast.appendChild(you);
    sec.appendChild(cast);

    sec.appendChild(el('p', 'fi-note calm', 'There is nothing to pass in this course and no score. Read, listen and enjoy the story. The words will come back again in the games and in your flashcards.'));
    sec.appendChild(nextButton('Next: meet the dialogue'));
  }

  /* ---------------------------------------------------------------------------
     Dialogue table, shared by presentation and concerts
     --------------------------------------------------------------------------- */
  function dialogueTable(withPlay) {
    var table = el('table', 'fi-dialogue');
    var rows = [];
    L.dialogue.forEach(function (_, i) {
      var d = line(i);
      var tr = el('tr', d.you ? 'you' : '');
      tr.appendChild(el('td', 'who', d.name));
      var fi = el('td', 'fi', d.fi); fi.lang = 'fi';
      tr.appendChild(fi);
      tr.appendChild(el('td', 'en', d.en));
      if (withPlay) {
        var td = el('td', 'play');
        td.appendChild(sayButton(d.fi, 'Listen to line ' + (i + 1), d.who));
        tr.appendChild(td);
      }
      table.appendChild(tr);
      rows.push(tr);
    });
    return { table: table, rows: rows };
  }

  function voiceNote(sec) {
    if (C.hasFinnishVoice()) return;
    var n = el('p', 'fi-note', C.speechSupported
      ? 'Your browser has no Finnish voice yet, so lines are highlighted at reading pace without sound. Microsoft Edge offers online Finnish voices. On Windows you can add Finnish under Settings > Time & language > Speech; on Mac, iPhone and iPad, under Accessibility > Spoken Content. Then reload this page.'
      : 'This browser cannot speak text aloud, so lines are highlighted at reading pace without sound. Try a current version of Edge, Chrome or Safari.');
    sec.appendChild(n);
    C.onVoices = function () { if (C.hasFinnishVoice() && n.parentNode) n.parentNode.removeChild(n); };
  }

  /* Reads the dialogue line by line. opts: rate, pause (ms), intonations[], music style */
  function makeReader(rows, opts, onStatus, onFinish) {
    var i = 0, running = false, handle = null, timer = null;
    function mark(k) {
      rows.forEach(function (r) { r.classList.remove('is-current'); });
      if (rows[k]) {
        rows[k].classList.add('is-current');
        var rect = rows[k].getBoundingClientRect();
        if (rect.top < 140 || rect.bottom > window.innerHeight - 40) rows[k].scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    function step() {
      if (!running) return;
      if (i >= rows.length) {
        running = false; mark(-1);
        if (opts.music) M.stop();
        onStatus('Finished');
        if (onFinish) onFinish();
        return;
      }
      mark(i);
      onStatus('Line ' + (i + 1) + ' of ' + rows.length);
      var into = opts.intonations ? opts.intonations[i % opts.intonations.length] : {};
      handle = C.speak(line(i).fi, { who: line(i).who, rate: into.rate || opts.rate, volume: into.volume }, function () {
        if (!running) return;
        i++;
        timer = setTimeout(step, opts.pause);
      });
    }
    return {
      start: function () {
        if (running) return;
        if (i >= rows.length) i = 0;
        running = true;
        if (opts.music && opts.musicOn()) M.start(opts.music);
        /* Let the music settle in before the first line. */
        timer = setTimeout(step, opts.music && opts.musicOn() && i === 0 ? 3000 : 200);
      },
      pause: function () {
        running = false; clearTimeout(timer);
        if (handle) handle.cancel();
        if (opts.music) M.stop();
        onStatus('Paused at line ' + (i + 1));
      },
      stop: function () {
        running = false; clearTimeout(timer);
        if (handle) handle.cancel();
        if (opts.music) M.stop();
        i = 0; mark(-1); onStatus('');
      },
      isRunning: function () { return running; }
    };
  }

  /* ---------------------------------------------------------------------------
     2. Presentation (Lozanov's "decoding")
     --------------------------------------------------------------------------- */
  function renderPresentation(box) {
    var sec = header(box, 'The dialogue',
      'Here is the whole lesson at once, with the English beside it. Do not try to memorize it. Read it through once, tap ▶ to hear any line, and skim the word list underneath. Your lines are marked with your name.');
    voiceNote(sec);
    sec.appendChild(el('p', 'fi-scene', C.fill(L.scene)));

    var t = dialogueTable(true);
    var status = el('span', 'status');
    var reader = makeReader(t.rows, { rate: 0.95, pause: 500 }, function (s) { status.textContent = s; });
    var bar = el('div', 'fi-row');
    var playAll = btn('Listen to the whole dialogue', 'fi-btn ghost', function () {
      if (reader.isRunning()) { reader.pause(); playAll.textContent = 'Continue listening'; }
      else { reader.start(); playAll.textContent = 'Pause'; }
    });
    bar.appendChild(playAll);
    bar.appendChild(labeled('Voice volume', volumeSlider('Voice volume', C.getVoiceVolume(), C.setVoiceVolume)));
    bar.appendChild(status);
    sec.appendChild(bar);
    stopCurrent = reader.stop;
    sec.appendChild(t.table);

    sec.appendChild(el('h3', null, 'Words and phrases'));
    var ul = el('ul', 'fi-vocab');
    L.vocab.forEach(function (v) {
      var li = el('li');
      var w = el('span', 'w', v[0]); w.lang = 'fi';
      li.appendChild(w);
      li.appendChild(el('span', 'm', v[1]));
      li.appendChild(sayButton(v[0]));
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    sec.appendChild(el('p', 'fi-muted', 'The dialogues use standard written Finnish. Everyday speech is shorter: "minä olen" often becomes "mä oon", and "sinä" becomes "sä". Learn the standard forms first; the spoken ones follow from them.'));
    sec.appendChild(nextButton('Next: the active concert'));
  }

  /* ---------------------------------------------------------------------------
     3 and 4. Concerts
     --------------------------------------------------------------------------- */
  function renderConcert(box, mode) {
    var active = mode === 'active';
    var sec = header(box, active ? 'Active concert' : 'Passive concert', active
      ? 'Put on headphones and follow the Finnish text while each line is read slowly over gentle Classical-style music. The voice changes from line to line, normal, then soft, then firm, as Lozanov\'s teachers varied theirs. Glance at the English whenever you need it.'
      : 'Best done later in the day, when you can relax. Sit back, breathe out and just listen: the dialogue is read at a natural pace over slow Baroque music. The text is faded on purpose; close your eyes if you like. In Lozanov\'s courses this reading ended the day, and the games came the next morning.');
    voiceNote(sec);

    var t = dialogueTable(false);
    if (!active) t.table.classList.add('dim');

    var bar = el('div', 'fi-concert');
    var status = el('span', 'status');
    var musicOn = el('input'); musicOn.type = 'checkbox'; musicOn.checked = M.supported;
    if (!M.supported) musicOn.disabled = true;
    var musicVol = volumeSlider('Music volume', C.getMusicVolume(), function (v) { C.setMusicVolume(v); M.setVolume(v); });
    M.setVolume(C.getMusicVolume());
    var voiceVol = volumeSlider('Voice volume', C.getVoiceVolume(), C.setVoiceVolume);

    var reader = makeReader(t.rows, {
      rate: active ? 0.78 : 0.95,
      pause: active ? 1800 : 700,
      /* Normal, soft, firm: varied by pace and loudness only. Shifting the
         pitch of a synthetic voice makes it sound robotic. */
      intonations: active ? [{ rate: 0.8, volume: 0.85 }, { rate: 0.74, volume: 0.55 }, { rate: 0.77, volume: 1 }] : null,
      music: active ? 'classical' : 'baroque',
      musicOn: function () { return musicOn.checked; }
    }, function (s) { status.textContent = s; }, function () {
      C.markPhase(L.n, mode); renderSteps();
      play.textContent = 'Play again';
    });
    stopCurrent = reader.stop;

    var play = btn('Begin the concert', 'fi-btn', function () {
      if (reader.isRunning()) { reader.pause(); play.textContent = 'Continue'; }
      else { reader.start(); play.textContent = 'Pause'; }
    });
    var stop = btn('Stop', 'fi-btn ghost', function () { reader.stop(); play.textContent = 'Begin the concert'; });
    musicOn.addEventListener('change', function () {
      if (!reader.isRunning()) return;
      if (musicOn.checked) M.start(active ? 'classical' : 'baroque'); else M.stop();
    });

    bar.appendChild(play);
    bar.appendChild(stop);
    bar.appendChild(labeled('Voice', voiceVol));
    /* One control for the music: the tick turns it on or off, the slider sets its level. */
    var ml = el('label', 'fi-level'); ml.appendChild(musicOn); ml.appendChild(document.createTextNode('Music')); ml.appendChild(musicVol); bar.appendChild(ml);

    var toggle = el('input'); toggle.type = 'checkbox'; toggle.checked = true;
    var tl = el('label'); tl.appendChild(toggle);
    if (active) {
      tl.appendChild(document.createTextNode('English'));
      toggle.addEventListener('change', function () { t.table.classList.toggle('hide-en', !toggle.checked); });
    } else {
      toggle.checked = false;
      tl.appendChild(document.createTextNode('Show text'));
      toggle.addEventListener('change', function () { t.table.classList.toggle('dim', !toggle.checked); });
    }
    bar.appendChild(tl);
    bar.appendChild(status);
    sec.appendChild(bar);
    sec.appendChild(t.table);
    sec.appendChild(el('p', 'fi-muted', 'The music is generated in your browser: an Alberti-bass piece in the Classical style for the active concert, and the bass line and opening violin part of Pachelbel\'s Canon in D (17th century, public domain) for the passive one. Untick Music to read without it, or play your own recording.'));
    sec.appendChild(nextButton(active ? 'Next: the passive concert' : 'Next: practice'));
  }

  /* ---------------------------------------------------------------------------
     5. Elaboration: games and role-play
     --------------------------------------------------------------------------- */
  var GAMES = [
    ['match', 'Match the words'],
    ['gap', 'Complete the line'],
    ['reply', 'What do you say?'],
    ['play', 'Play your role'],
    ['own', 'In your own words']
  ];

  function renderElaboration(box) {
    var sec = header(box, 'Practice',
      'Lozanov called this stage elaboration: playing with the dialogue until it becomes yours. Do the games in any order, as often as you like. Mistakes cost nothing here; the right answer is shown each time.');
    var nav = el('div', 'fi-games-nav');
    var stage = el('div');
    var buttons = {};
    GAMES.forEach(function (g) {
      buttons[g[0]] = btn(g[1], 'fi-step', function () { show(g[0]); });
      nav.appendChild(buttons[g[0]]);
    });
    sec.appendChild(nav);
    sec.appendChild(stage);
    function show(key) {
      C.stopSpeech();
      GAMES.forEach(function (g) {
        if (g[0] === key) buttons[g[0]].setAttribute('aria-current', 'step'); else buttons[g[0]].removeAttribute('aria-current');
      });
      stage.textContent = '';
      ({ match: gameMatch, gap: gameGap, reply: gameReply, play: gamePlay, own: gameOwn })[key](stage);
    }
    show('match');
    sec.appendChild(nextButton('Next: review'));
  }

  function gameShell(stage, title, how) {
    var g = el('div', 'fi-game');
    g.appendChild(el('h3', null, title));
    g.appendChild(el('p', 'how', how));
    stage.appendChild(g);
    return g;
  }

  function gameMatch(stage) {
    var g = gameShell(stage, 'Match the words', 'Pick a Finnish word, then its meaning.');
    var area = el('div'); g.appendChild(area);
    var fb = el('p', 'fi-feedback'); fb.setAttribute('aria-live', 'polite'); g.appendChild(fb);
    var again = btn('New words', 'fi-btn ghost', round); g.appendChild(again);
    function round() {
      area.textContent = ''; fb.textContent = ''; fb.className = 'fi-feedback';
      var pairs = C.shuffle(L.vocab).slice(0, 6);
      var wrap = el('div', 'fi-match');
      var left = el('div', 'col'), right = el('div', 'col');
      var picked = null, matched = 0;
      C.shuffle(pairs).forEach(function (p) {
        var b = btn(p[0], 'fi-opt'); b.lang = 'fi';
        b.addEventListener('click', function () {
          if (picked) picked.classList.remove('picked');
          picked = b; b.classList.add('picked');
          C.stopSpeech(); C.speak(p[0], { rate: 0.9 });
        });
        b._pair = p;
        left.appendChild(b);
      });
      C.shuffle(pairs).forEach(function (p) {
        var b = btn(p[1], 'fi-opt');
        b.addEventListener('click', function () {
          if (!picked) { fb.className = 'fi-feedback soft'; fb.textContent = 'Pick a Finnish word on the left first.'; return; }
          if (picked._pair === p) {
            picked.classList.remove('picked'); picked.classList.add('ok'); b.classList.add('ok');
            picked.disabled = true; b.disabled = true; picked = null; matched++;
            fb.className = 'fi-feedback';
            fb.textContent = matched === pairs.length ? 'Hienoa! All six matched.' : 'Oikein! (Right!)';
          } else {
            fb.className = 'fi-feedback soft';
            fb.textContent = '"' + picked._pair[0] + '" means "' + picked._pair[1] + '". Try another.';
          }
        });
        right.appendChild(b);
      });
      wrap.appendChild(left); wrap.appendChild(right);
      area.appendChild(wrap);
    }
    round();
  }

  function words(text) {
    return text.split(/\s+/).map(function (w) { return w.replace(/^[^\wåäöÅÄÖ]+|[^\wåäöÅÄÖ]+$/g, ''); });
  }

  /* Index of w in text as a whole word (not inside a longer word). */
  function findWord(text, w) {
    var isLetter = /[\wåäöÅÄÖ]/, from = 0, k;
    while ((k = text.indexOf(w, from)) !== -1) {
      if ((k === 0 || !isLetter.test(text[k - 1])) && (k + w.length >= text.length || !isLetter.test(text[k + w.length]))) return k;
      from = k + 1;
    }
    return text.indexOf(w);
  }

  function gameGap(stage) {
    var g = gameShell(stage, 'Complete the line', 'One word is missing from a line of the dialogue. Choose it, then listen to the whole line.');
    var area = el('div'); g.appendChild(area);
    var name = C.identityOrDefault().name;
    var pool = [];
    L.dialogue.forEach(function (_, i) {
      words(line(i).fi).forEach(function (w) { if (w.length >= 4 && w !== name && pool.indexOf(w) === -1) pool.push(w); });
    });
    function round() {
      area.textContent = '';
      var candidates = [];
      L.dialogue.forEach(function (_, i) {
        var ws = words(line(i).fi).filter(function (w) { return w.length >= 4 && w !== name; });
        if (ws.length) candidates.push({ i: i, ws: ws });
      });
      var pick = candidates[Math.floor(Math.random() * candidates.length)];
      var d = line(pick.i);
      var answer = pick.ws[Math.floor(Math.random() * pick.ws.length)];
      var idx = findWord(d.fi, answer);
      var p = el('p', 'fi-prompt'); p.lang = 'fi';
      p.appendChild(document.createTextNode(d.name + ': ' + d.fi.slice(0, idx)));
      var gap = el('span', 'gap', '?'); p.appendChild(gap);
      p.appendChild(document.createTextNode(d.fi.slice(idx + answer.length)));
      area.appendChild(p);
      area.appendChild(el('p', 'fi-hint', d.en));
      var others = C.shuffle(pool.filter(function (w) { return w.toLowerCase() !== answer.toLowerCase(); })).slice(0, 3);
      var opts = el('div', 'fi-opts two');
      var fb = el('p', 'fi-feedback'); fb.setAttribute('aria-live', 'polite');
      C.shuffle(others.concat([answer])).forEach(function (w) {
        var b = btn(w, 'fi-opt'); b.lang = 'fi';
        b.addEventListener('click', function () {
          Array.prototype.forEach.call(opts.children, function (o) { o.disabled = true; if (o.textContent === answer) o.classList.add('ok'); });
          gap.textContent = answer;
          if (w === answer) { fb.className = 'fi-feedback'; fb.textContent = 'Oikein!'; }
          else { b.classList.add('bad'); fb.className = 'fi-feedback soft'; fb.textContent = 'The word was "' + answer + '".'; }
          C.stopSpeech(); C.speak(d.fi, { rate: 0.9, who: d.who });
        });
        opts.appendChild(b);
      });
      area.appendChild(opts);
      area.appendChild(fb);
      area.appendChild(btn('Another line', 'fi-btn ghost', round));
    }
    round();
  }

  function gameReply(stage) {
    var g = gameShell(stage, 'What do you say?', 'Someone speaks to you. Choose your answer from the dialogue.');
    var area = el('div'); g.appendChild(area);
    var turns = [], yours = [];
    L.dialogue.forEach(function (d, i) {
      if (d[0] === '@') yours.push(i);
      if (d[0] !== '@' && L.dialogue[i + 1] && L.dialogue[i + 1][0] === '@') turns.push(i);
    });
    function round() {
      area.textContent = '';
      var i = turns[Math.floor(Math.random() * turns.length)];
      var q = line(i), a = line(i + 1);
      var p = el('p', 'fi-prompt'); p.lang = 'fi';
      p.textContent = q.name + ': ' + q.fi;
      area.appendChild(p);
      var hear = el('div', 'fi-row'); hear.appendChild(sayButton(q.fi, null, q.who)); hear.appendChild(el('span', 'fi-hint', q.en));
      area.appendChild(hear);
      C.stopSpeech(); C.speak(q.fi, { rate: 0.9, who: q.who });
      var wrong = C.shuffle(yours.filter(function (k) { return k !== i + 1 && line(k).fi !== a.fi; })).slice(0, 2).map(function (k) { return line(k).fi; });
      var opts = el('div', 'fi-opts');
      var fb = el('p', 'fi-feedback'); fb.setAttribute('aria-live', 'polite');
      C.shuffle(wrong.concat([a.fi])).forEach(function (text) {
        var b = btn(text, 'fi-opt'); b.lang = 'fi';
        b.addEventListener('click', function () {
          Array.prototype.forEach.call(opts.children, function (o) { o.disabled = true; if (o.textContent === a.fi) o.classList.add('ok'); });
          if (text === a.fi) { fb.className = 'fi-feedback'; fb.textContent = 'Oikein! ' + a.en; }
          else { b.classList.add('bad'); fb.className = 'fi-feedback soft'; fb.textContent = 'In the story you said: "' + a.fi + '" (' + a.en + ')'; }
          C.stopSpeech(); C.speak(a.fi, { rate: 0.9, who: a.who });
        });
        opts.appendChild(b);
      });
      area.appendChild(opts);
      area.appendChild(fb);
      area.appendChild(btn('Next situation', 'fi-btn ghost', round));
    }
    round();
  }

  function gamePlay(stage) {
    var g = gameShell(stage, 'Play your role', 'Act the scene out loud. The other characters speak; when it is your turn you see the English. Say your line in Finnish, then reveal it to check.');
    var area = el('div'); g.appendChild(area);
    var i = 0;
    var controls = el('div', 'fi-row');
    var nextB = btn('Start the scene', 'fi-btn', advance);
    var restart = btn('Start over', 'fi-btn ghost', function () { i = 0; area.textContent = ''; nextB.textContent = 'Start the scene'; nextB.disabled = false; C.stopSpeech(); });
    controls.appendChild(nextB); controls.appendChild(restart);
    g.appendChild(controls);
    stopCurrent = C.stopSpeech;

    function add(d, revealed) {
      var box = el('div', 'fi-play-line' + (d.you ? ' you' : ''));
      box.appendChild(el('div', 'who', d.name));
      var fi = el('div', 'fi', revealed ? d.fi : '…'); fi.lang = 'fi';
      box.appendChild(fi);
      box.appendChild(el('div', 'en', d.en));
      area.appendChild(box);
      if (!reduceMotion) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return fi;
    }
    var pendingReveal = null;
    function advance() {
      if (pendingReveal) { pendingReveal(); pendingReveal = null; return; }
      if (i >= L.dialogue.length) { nextB.textContent = 'Scene finished'; nextB.disabled = true; return; }
      var d = line(i++);
      if (d.you) {
        var slot = add(d, false);
        nextB.textContent = 'Reveal my line';
        pendingReveal = function () {
          slot.textContent = d.fi;
          C.stopSpeech(); C.speak(d.fi, { rate: 0.9, who: d.who });
          nextB.textContent = i >= L.dialogue.length ? 'Finish' : 'Continue';
        };
      } else {
        add(d, true);
        C.stopSpeech(); C.speak(d.fi, { rate: 0.9, who: d.who });
        nextB.textContent = 'Continue';
      }
    }
  }

  function gameOwn(stage) {
    var g = gameShell(stage, 'In your own words', L.role.task + ' Read the model aloud a few times, then change it: another job, another town, another order.');
    var p = el('p', 'fi-prompt'); p.lang = 'fi'; p.textContent = C.fill(L.role.fi);
    g.appendChild(p);
    g.appendChild(el('p', 'fi-hint', C.fill(L.role.en)));
    var row = el('div', 'fi-row');
    row.appendChild(btn('Listen', 'fi-btn ghost', function () { C.stopSpeech(); C.speak(C.fill(L.role.fi), { rate: 0.85, who: '@' }); }));
    g.appendChild(row);
  }

  /* ---------------------------------------------------------------------------
     6. Review
     --------------------------------------------------------------------------- */
  function renderReview(box) {
    var sec = header(box, 'Review',
      'The lesson cycle ends here. To keep the words, review them over the coming days. This lesson\'s ' + L.vocab.length + ' words and phrases are a flashcard deck on the Study page, which brings each card back just before you are likely to forget it. (Spaced review is an addition to Lozanov\'s method, not part of it.)');
    var row = el('div', 'fi-row');
    var deck = el('a', 'fi-btn', 'Review the flashcards');
    deck.href = '../study/session.html?topic=' + encodeURIComponent(L.id);
    row.appendChild(deck);
    var nextL = C.getLesson(L.n + 1);
    var done = btn(nextL ? 'Finish and go to lesson ' + nextL.n : 'Finish the course', 'fi-btn ghost', function () {
      C.markPhase(L.n, 'review');
      window.location.href = nextL ? 'lesson.html?n=' + nextL.n : 'index.html#lessons';
    });
    row.appendChild(done);
    sec.appendChild(row);
    sec.appendChild(el('p', 'why', 'A good rhythm: listen to the passive concert again before sleep for a few evenings, and replay the scene in Practice whenever you have ten minutes.'));
    var reset = btn('Start this lesson over', 'fi-icon-btn', function () {
      if (window.confirm('Clear the ticks for lesson ' + L.n + '? Your flashcard progress is kept.')) { C.resetLesson(L.n); phase = 'role'; go('role'); }
    });
    sec.appendChild(reset);
  }

  /* ---------------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------------- */
  C.load(function () {
    var n = parseInt(new URLSearchParams(window.location.search).get('n'), 10) || 1;
    L = C.getLesson(n);
    var box = document.getElementById('phase');
    if (!L) {
      box.textContent = '';
      box.appendChild(el('p', 'fi-lead', 'That lesson does not exist. '));
      var a = el('a', null, 'See all lessons'); a.href = 'index.html#lessons';
      box.appendChild(a);
      return;
    }
    var speakers = [];
    L.dialogue.forEach(function (d) { if (speakers.indexOf(d[0]) < 0) speakers.push(d[0]); });
    C.setCast(speakers);
    renderFrame();
    var start = (window.location.hash || '').slice(1);
    go(C.PHASES.indexOf(start) !== -1 ? start : 'role');
  });
  window.addEventListener('pagehide', function () { C.stopSpeech(); if (M) M.stop(); });
})();
