/* =============================================================================
   KONTIO LABS: Finnish course. Topic drills (topics.html, topics.html?d=<id>).
   Narrow learning: the learner picks one topic area and drills only that,
   over and over, until it sticks. No new Finnish is written here: every item
   comes from the lessons (their word lists, dialogue lines and topic posters).

   How a drill runs:
     - A small working set (SET_SIZE items) cycles in a queue, so each item
       comes back every few turns.
     - Each item is asked three ways, one step per correct answer:
         1. read and hear the Finnish, pick the English
         2. read the English, pick the Finnish
         3. hear the Finnish only (or read it, without a Finnish voice), pick the English
     - Three correct in a row = learned; a new item from the topic takes its place.
     - A wrong answer shows the right one and brings the item back two turns later,
       starting again from step 1.
     - Wrong choices come from the same topic, so the learner stays inside it.
   Learned items are saved in localStorage "fi_topics" on this device only.
   Needs register.js and course.js loaded first.
   ============================================================================= */
(function () {
  'use strict';
  var C = window.FiCourse, el = C.el;

  /* Topic areas. lessons = word lists and dialogue lines from those lessons;
     posters = rows of those lesson posters (by exact title), counted as words. */
  var TOPICS = [
    { id: 'people', fi: 'Tutustuminen', en: 'Meeting people', blurb: 'Greetings, saying who you are, family, birthdays and phone calls.',
      lessons: [1, 10, 14], posters: ['Dates and ages', 'On the phone'] },
    { id: 'food', fi: 'Ruoka ja juoma', en: 'Food and drink', blurb: 'Ordering in a café and a restaurant, shopping at the market, paying.',
      lessons: [2, 5, 13], posters: ['On the menu'] },
    { id: 'home', fi: 'Koti ja työ', en: 'Home and work', blurb: 'The apartment and its rooms, the office, colleagues, the library and hobbies.',
      lessons: [3, 4, 8], posters: ['How often?'] },
    { id: 'health', fi: 'Terveys', en: 'Health and the body', blurb: 'At the doctor: symptoms, parts of the body, how you feel, advice.',
      lessons: [7], posters: ['The body', 'How do you feel?', 'Polite instructions'] },
    { id: 'nature', fi: 'Sää ja luonto', en: 'Weather and nature', blurb: 'The cottage and the sauna, an autumn hike, winter frost, wind on the water.',
      lessons: [6, 9, 12], posters: ['What is the weather like?', 'How does it feel?', 'The seasons', 'Cold, colder, coldest'] },
    { id: 'travel', fi: 'Matkalla', en: 'Travel and getting around', blurb: 'Trains and trams, the ferry to Tallinn, the sailing course, directions.',
      lessons: [1, 16, 17], posters: ['Which way?', 'Where? To? From?', 'Countries and languages'] },
    { id: 'celebrations', fi: 'Juhlat', en: 'Celebrations', blurb: 'Birthdays, Christmas, May Day and a wedding to plan.',
      lessons: [10, 11, 15, 18], posters: ['Good wishes', 'Life events'] },
    { id: 'numbers', fi: 'Numerot ja aika', en: 'Numbers, days and time', blurb: 'Counting, prices, the clock, days of the week, months and dates.',
      lessons: [], posters: ['Numbers 1 to 20', 'Bigger numbers', 'Days of the week', 'What time?', 'The months', 'Dates and ages', 'The seasons', 'Numbers and email'] }
  ];

  var SET_SIZE = 5, TO_LEARN = 3, MAX_SENTENCE = 70;
  var KINDS = { words: 'Words', sentences: 'Sentences', both: 'Both' };

  /* ---------------------------------------------------------------------------
     Storage: { learned: { <topic>: [itemKey, ...] }, kind: 'words' }
     --------------------------------------------------------------------------- */
  var KEY = 'fi_topics', memory = null;
  function getState() {
    var s = null;
    if (C.storageAvailable) { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
    else s = memory;
    if (!s || typeof s !== 'object') s = {};
    if (!s.learned || typeof s.learned !== 'object') s.learned = {};
    if (!KINDS[s.kind]) s.kind = 'words';
    return s;
  }
  function saveState(s) {
    if (!C.storageAvailable) { memory = s; return; }
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* non-fatal */ }
  }
  function learnedSet(topicId) {
    var list = getState().learned[topicId] || [], set = {};
    list.forEach(function (k) { set[k] = true; });
    return set;
  }
  function markLearned(topicId, key) {
    var s = getState(), list = s.learned[topicId] || [];
    if (list.indexOf(key) === -1) list.push(key);
    s.learned[topicId] = list;
    saveState(s);
  }
  function resetTopic(topicId) { var s = getState(); delete s.learned[topicId]; saveState(s); }

  /* ---------------------------------------------------------------------------
     Items. Key = kind + raw Finnish, so a change of identity keeps progress.
     --------------------------------------------------------------------------- */
  function topicItems(T) {
    var out = [], seen = {};
    function add(kind, rawFi, rawEn) {
      var fi = C.fill(rawFi).trim(), en = C.fill(rawEn).trim();
      if (!fi || !en) return;
      var dedupe = kind + '|' + fi.toLowerCase();
      if (seen[dedupe]) return;
      seen[dedupe] = true;
      out.push({ key: kind + ':' + rawFi, kind: kind, fi: fi, en: en });
    }
    C.lessons.forEach(function (L) {
      if (T.lessons.indexOf(L.n) !== -1) {
        (L.vocab || []).forEach(function (v) { add('words', v[0], v[1]); });
        (L.dialogue || []).forEach(function (d) {
          if (C.fill(d[1]).length <= MAX_SENTENCE) add('sentences', d[1], d[2]);
        });
      }
      (L.posters || []).forEach(function (p) {
        if (T.posters.indexOf(p.title) === -1) return;
        /* A few posters put the symbol first ('0' = 'nolla'): keep Finnish on the left. */
        (p.rows || []).forEach(function (r) {
          if (/[a-zåäö]/i.test(r[0])) add('words', r[0], r[1]); else add('words', r[1], r[0]);
        });
      });
    });
    return out;
  }
  function ofKind(items, kind) {
    return kind === 'both' ? items : items.filter(function (it) { return it.kind === kind; });
  }

  /* ---------------------------------------------------------------------------
     Picker: one card per topic
     --------------------------------------------------------------------------- */
  function renderPicker(root) {
    document.getElementById('crumb-topic').textContent = 'Practice one topic';
    var grid = el('div', 'fi-lessons');
    TOPICS.forEach(function (T) {
      var items = topicItems(T), learned = learnedSet(T.id);
      var n = items.filter(function (it) { return learned[it.key]; }).length;
      var a = el('a', 'fi-lesson-card');
      a.href = 'topics.html?d=' + T.id;
      a.appendChild(el('span', 'n', T.lessons.length
        ? (T.lessons.length === 1 ? 'From lesson ' : 'From lessons ') + T.lessons.join(', ').replace(/, (\d+)$/, ' and $1')
        : 'From the lesson posters'));
      var t = el('span', 't');
      var fi = el('span', null, T.fi + ' '); fi.lang = 'fi';
      t.appendChild(fi);
      t.appendChild(el('span', 'en', T.en));
      a.appendChild(t);
      a.appendChild(el('span', 'd', T.blurb));
      a.appendChild(meter(n, items.length));
      grid.appendChild(a);
    });
    root.appendChild(grid);
  }

  function meter(n, total) {
    var wrap = el('span', 'fi-meter');
    var bar = el('span', 'bar'), fill = el('i');
    fill.style.width = (total ? Math.round(100 * n / total) : 0) + '%';
    bar.appendChild(fill);
    wrap.appendChild(bar);
    wrap.appendChild(el('span', 'lbl', n + ' of ' + total + ' learned'));
    return wrap;
  }

  /* ---------------------------------------------------------------------------
     Drill
     --------------------------------------------------------------------------- */
  function renderDrill(root, T) {
    document.title = T.en + ': practice one topic | Learn Finnish | Kontio Labs';
    document.getElementById('crumb-topic').textContent = T.en;
    var h1 = document.getElementById('topic-title');
    h1.textContent = T.fi;
    h1.lang = 'fi';
    var sm = el('small', null, T.en); sm.lang = 'en';
    h1.appendChild(sm);
    document.getElementById('topic-lead').textContent = T.blurb + ' Stay with this one topic until it feels easy. A few items at a time come round again and again; each one is learned after three right answers in a row.';

    var all = topicItems(T);
    var kind = getState().kind;
    if (!ofKind(all, kind).length) kind = 'words';

    /* Options row */
    var opts = el('div', 'fi-row fi-drill-opts');
    var kindBox = el('div', 'fi-seg'); kindBox.setAttribute('role', 'group'); kindBox.setAttribute('aria-label', 'What to practice');
    Object.keys(KINDS).forEach(function (k) {
      var count = ofKind(all, k).length;
      var b = el('button', 'fi-step', KINDS[k] + ' (' + count + ')'); b.type = 'button';
      if (k === kind) b.setAttribute('aria-pressed', 'true'); else b.setAttribute('aria-pressed', 'false');
      if (!count) b.disabled = true;
      b.addEventListener('click', function () {
        var s = getState(); s.kind = k; saveState(s);
        C.stopSpeech(); root.textContent = ''; renderDrill(root, T);
      });
      kindBox.appendChild(b);
    });
    opts.appendChild(kindBox);
    var restart = el('button', 'fi-btn ghost', 'Start this topic over'); restart.type = 'button';
    restart.addEventListener('click', function () {
      if (!window.confirm('Forget what you have learned in "' + T.en + '" and start again?')) return;
      resetTopic(T.id); C.stopSpeech(); root.textContent = ''; renderDrill(root, T);
    });
    opts.appendChild(restart);
    var other = el('a', 'fi-btn ghost', 'Choose another topic'); other.href = 'topics.html';
    opts.appendChild(other);
    root.appendChild(opts);

    var meterBox = el('div');
    root.appendChild(meterBox);
    if (C.speechSupported && !C.hasFinnishVoice()) {
      root.appendChild(el('p', 'fi-note', 'No Finnish voice found in this browser, so the drill skips listening and shows the Finnish instead. See "Before you start" on the course page to add one.'));
    }
    var card = el('div', 'fi-game fi-drill');
    card.setAttribute('aria-live', 'polite');
    root.appendChild(card);

    var items = ofKind(all, kind);
    var learned = learnedSet(T.id);
    var pool = C.shuffle(items.filter(function (it) { return !learned[it.key]; }));
    var queue = [], streak = {}, turns = 0, right = 0;

    function learnedCount() {
      var l = learnedSet(T.id);
      return items.filter(function (it) { return l[it.key]; }).length;
    }
    function refill() {
      while (queue.length < SET_SIZE && pool.length) {
        var it = pool.shift(); streak[it.key] = 0; queue.push(it);
      }
    }
    function updateMeter() {
      meterBox.textContent = '';
      meterBox.appendChild(meter(learnedCount(), items.length));
    }

    function distractors(item, field) {
      var others = all.filter(function (o) { return o[field] !== item[field] && o.fi !== item.fi && o.kind === item.kind; });
      if (others.length < 3) others = all.filter(function (o) { return o[field] !== item[field] && o.fi !== item.fi; });
      var picked = [], used = {};
      used[item[field].toLowerCase()] = true;
      C.shuffle(others).forEach(function (o) {
        var v = o[field];
        if (picked.length < 3 && !used[v.toLowerCase()]) { used[v.toLowerCase()] = true; picked.push(v); }
      });
      return picked;
    }

    function say(text) { C.stopSpeech(); C.speak(text, { rate: 0.85 }); }

    function next() {
      refill();
      card.textContent = '';
      if (!queue.length) { finished(); return; }
      var item = queue[0];
      var step = streak[item.key] || 0;
      var listenOnly = step === 2 && C.hasFinnishVoice();
      var askFi = step === 1;   /* English shown, pick the Finnish */

      var head = el('p', 'fi-hint', askFi ? 'Pick the Finnish.' : listenOnly ? 'Listen, then pick the meaning.' : 'Pick the meaning.');
      card.appendChild(head);

      var prompt = el('div', 'fi-prompt');
      if (askFi) {
        prompt.textContent = item.en;
      } else if (listenOnly) {
        var lb = el('button', 'fi-btn', '▶ Listen again'); lb.type = 'button';
        lb.addEventListener('click', function () { say(item.fi); });
        prompt.appendChild(lb);
      } else {
        var w = el('span', null, item.fi); w.lang = 'fi';
        prompt.appendChild(w);
        prompt.appendChild(document.createTextNode(' '));
        var pb = el('button', 'fi-icon-btn', '▶'); pb.type = 'button';
        pb.setAttribute('aria-label', 'Listen'); pb.title = 'Listen';
        pb.addEventListener('click', function () { say(item.fi); });
        prompt.appendChild(pb);
      }
      card.appendChild(prompt);
      if (!askFi) say(item.fi);

      var field = askFi ? 'fi' : 'en';
      var answer = item[field];
      var choices = C.shuffle([answer].concat(distractors(item, field)));
      var box = el('div', 'fi-opts' + (item.kind === 'words' ? ' two' : ''));
      var fb = el('p', 'fi-feedback');
      var buttons = [];
      choices.forEach(function (c, i) {
        var b = el('button', 'fi-opt', (i + 1) + '. ' + c); b.type = 'button';
        b.value = c;
        if (askFi) b.lang = 'fi';
        b.addEventListener('click', function () { choose(b, c); });
        buttons.push(b);
        box.appendChild(b);
      });
      card.appendChild(box);
      card.appendChild(fb);
      var nextBtn = el('button', 'fi-btn', 'Next'); nextBtn.type = 'button'; nextBtn.hidden = true;
      card.appendChild(nextBtn);
      var tally = el('p', 'fi-muted fi-tally');
      card.appendChild(tally);
      tally.textContent = turns ? right + ' of ' + turns + ' right this session' : '';

      var answered = false;
      function choose(b, c) {
        if (answered) return;
        answered = true; turns++;
        buttons.forEach(function (x) {
          x.disabled = true;
          if (x.value === answer) x.classList.add('ok');
        });
        queue.shift();
        if (c === answer) {
          right++;
          streak[item.key] = step + 1;
          if (streak[item.key] >= TO_LEARN) {
            markLearned(T.id, item.key);
            fb.textContent = 'Right. Learned: three in a row.';
          } else {
            queue.push(item);
            fb.textContent = 'Right. ' + (TO_LEARN - streak[item.key]) + ' more in a row and it is learned.';
          }
        } else {
          b.classList.add('bad');
          streak[item.key] = 0;
          queue.splice(Math.min(2, queue.length), 0, item);
          fb.className = 'fi-feedback soft';
          fb.textContent = 'Not this time. "' + item.fi + '" means "' + item.en + '". It comes back in a moment.';
        }
        var full = el('p', 'fi-drill-pair');
        var fiSpan = el('strong', null, item.fi); fiSpan.lang = 'fi';
        full.appendChild(fiSpan);
        full.appendChild(document.createTextNode(' = ' + item.en));
        card.insertBefore(full, nextBtn);
        say(item.fi);
        tally.textContent = right + ' of ' + turns + ' right this session';
        updateMeter();
        nextBtn.hidden = false;
        nextBtn.focus();
      }
      nextBtn.addEventListener('click', next);
      keyHandler = function (e) {
        if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
        if (!answered && /^[1-4]$/.test(e.key) && buttons[+e.key - 1]) { e.preventDefault(); buttons[+e.key - 1].click(); }
        else if (answered && (e.key === 'Enter' || e.key === ' ') && document.activeElement !== nextBtn) { e.preventDefault(); next(); }
      };
    }

    function finished() {
      card.appendChild(el('h3', null, 'Every item in this topic is learned.'));
      card.appendChild(el('p', 'how', 'Go through it once more to keep it fresh, or move to another topic. A topic you come back to after a few days sticks better than one drilled twice in a row.'));
      var row = el('div', 'fi-row');
      var again = el('button', 'fi-btn', 'Go through it again'); again.type = 'button';
      again.addEventListener('click', function () { resetTopic(T.id); C.stopSpeech(); root.textContent = ''; renderDrill(root, T); });
      row.appendChild(again);
      var pick = el('a', 'fi-btn ghost', 'Choose another topic'); pick.href = 'topics.html';
      row.appendChild(pick);
      card.appendChild(row);
    }

    updateMeter();
    next();
  }

  var keyHandler = null;
  document.addEventListener('keydown', function (e) { if (keyHandler) keyHandler(e); });

  function start() {
    var root = document.getElementById('topics');
    root.textContent = '';
    var id = new URLSearchParams(location.search).get('d');
    var T = null;
    TOPICS.forEach(function (t) { if (t.id === id) T = t; });
    if (T) {
      document.getElementById('picker-intro').hidden = true;
      renderDrill(root, T);
    } else {
      renderPicker(root);
    }
  }

  /* Voices load late in some browsers; if the first check found none, look again once they arrive. */
  var started = false;
  C.onVoices = function () { if (started && C.hasFinnishVoice() && !voiceSeen) { voiceSeen = true; start(); } };
  var voiceSeen = false;
  C.load(function () { voiceSeen = C.hasFinnishVoice(); started = true; start(); });
})();
