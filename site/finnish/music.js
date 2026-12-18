/* =============================================================================
   KONTIO LABS: Finnish course. Concert music, generated in the browser with
   the Web Audio API (no recordings, nothing downloaded).
   Lozanov paired the two concert readings with two kinds of music:
     - active concert: slow Classical-era music  -> style "classical"
       (an Alberti-bass progression in C major)
     - passive concert: slow Baroque music       -> style "baroque"
       (the ground bass and opening violin line of Pachelbel's Canon in D,
        a 17th-century composition in the public domain)
   API: FiMusic.start(style), FiMusic.stop(), FiMusic.setVolume(0..1)
   ============================================================================= */
(function () {
  'use strict';

  var ctx = null, master = null, bus = null, timer = null;
  var playing = false, loop = null, loopStart = 0, idx = 0, cycle = 0;
  var volume = 0.35;

  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function impulse(seconds) {
    var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
    var buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  function ensure() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    /* Shared output bus: soft low-pass plus a little generated reverb. */
    bus = ctx.createBiquadFilter();
    bus.type = 'lowpass'; bus.frequency.value = 2400;
    var rev = ctx.createConvolver(); rev.buffer = impulse(2.8);
    var wet = ctx.createGain(); wet.gain.value = 0.4;
    bus.connect(ctx.destination);
    bus.connect(rev); rev.connect(wet); wet.connect(ctx.destination);
    newMaster();
    return true;
  }

  /* Each start gets its own gain node, so stopping can fade out notes that
     are already scheduled without touching the next start. */
  function newMaster() {
    master = ctx.createGain();
    master.gain.value = volume;
    master.connect(bus);
  }

  /* voice: "pluck" (harpsichord-like), "keys" (soft piano-like), "string" (slow swell) */
  function play(midi, t, dur, voice) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq(midi);
    if (voice === 'pluck') {
      o.type = 'triangle';
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur, 1.4));
    } else if (voice === 'keys') {
      o.type = 'sine';
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.6);
    } else {
      o.type = 'sine';
      var o2 = ctx.createOscillator();
      o2.type = 'sine'; o2.frequency.value = freq(midi) * 1.003;
      o2.connect(g); o2.start(t); o2.stop(t + dur + 0.8);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.07, t + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.05, t + dur * 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.7);
    }
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 1.5);
  }

  /* Build one loop: list of {b: beat, m: midi, d: beats, v: voice}. */
  function baroque() {
    var bpm = 54;
    var bass = [50, 45, 47, 42, 43, 38, 43, 45];          /* D A B F# G D G A */
    var chords = [[62, 66, 69], [61, 64, 69], [62, 66, 71], [61, 66, 69],
                  [62, 67, 71], [62, 66, 69], [62, 67, 71], [61, 64, 69]];
    var violin = [78, 76, 74, 73, 71, 69, 71, 73];         /* F# E D C# B A B C# */
    var ev = [];
    for (var i = 0; i < 8; i++) {
      var b = i * 2;
      ev.push({ b: b, m: bass[i], d: 2, v: 'pluck' });
      ev.push({ b: b, m: bass[i] - 12, d: 2, v: 'string' });
      var c = chords[i];
      ev.push({ b: b + 0.5, m: c[0], d: 0.5, v: 'pluck' });
      ev.push({ b: b + 1, m: c[1], d: 0.5, v: 'pluck' });
      ev.push({ b: b + 1.5, m: c[2], d: 0.5, v: 'pluck' });
      ev.push({ b: b, m: violin[i], d: 2, v: 'string', alt: true });
    }
    return { bpm: bpm, beats: 16, events: ev };
  }

  function classical() {
    var bpm = 63;
    var alberti = [[48, 55, 52], [45, 52, 48], [41, 48, 45], [43, 50, 47]]; /* C Am F G */
    var melodyA = [[76, 79], [76, 72], [77, 72], [74, 71]];
    var melodyB = [[72, 76], [72, 69], [69, 72], [71, 74]];
    var ev = [];
    for (var round = 0; round < 2; round++) {
      var mel = round ? melodyB : melodyA;
      for (var i = 0; i < 4; i++) {
        var bar = (round * 4 + i) * 4, a = alberti[i];
        var pat = [a[0], a[1], a[2], a[1], a[0], a[1], a[2], a[1]];
        for (var k = 0; k < 8; k++) ev.push({ b: bar + k * 0.5, m: pat[k] + 12, d: 0.5, v: 'keys' });
        ev.push({ b: bar, m: mel[i][0], d: 2, v: 'keys' });
        ev.push({ b: bar + 2, m: mel[i][1], d: 2, v: 'keys' });
      }
    }
    return { bpm: bpm, beats: 32, events: ev };
  }

  function tick() {
    if (!playing) return;
    var spb = 60 / loop.bpm, ahead = ctx.currentTime + 0.4;
    while (true) {
      if (idx >= loop.events.length) {
        idx = 0; cycle++;
        loopStart += loop.beats * spb;
      }
      var e = loop.events[idx];
      var t = loopStart + e.b * spb;
      if (t > ahead) break;
      /* The canon's violin line enters on the second pass, as in the piece. */
      if (!(e.alt && cycle === 0) && t >= ctx.currentTime - 0.05) play(e.m, t, e.d * spb, e.v);
      idx++;
    }
  }

  window.FiMusic = {
    supported: !!(window.AudioContext || window.webkitAudioContext),
    start: function (style) {
      if (!ensure()) return;
      this.stop();
      if (ctx.state === 'suspended') ctx.resume();
      loop = style === 'baroque' ? baroque() : classical();
      idx = 0; cycle = 0; loopStart = ctx.currentTime + 0.15; playing = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 2.5);
      tick();
      timer = setInterval(tick, 100);
    },
    stop: function () {
      playing = false;
      if (timer) { clearInterval(timer); timer = null; }
      if (ctx && master) {
        /* Fade out, then swap in a fresh gain node so old notes go silent. */
        var old = master, now = ctx.currentTime;
        old.gain.cancelScheduledValues(now);
        old.gain.setValueAtTime(old.gain.value, now);
        old.gain.linearRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 1000);
        newMaster();
      }
    },
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, v));
      if (ctx && master && playing) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.2);
    },
    isPlaying: function () { return playing; }
  };
})();
