/* Matura Baza — logika gry, przechowywanie wyniku, dźwięk generowany w przeglądarce. */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var STORE_KEY = "maturaBaza.v1";

  var defaults = {
    xp: 0,
    best: {},
    answered: 0,
    correct: 0,
    music: false,
    sfx: true,
    theme: null,
    factFilter: "all"
  };

  var state = JSON.parse(JSON.stringify(defaults));

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function reduceMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------------- Dźwięk ---------------- */

  var Sound = (function () {
    var ctx = null, master = null, musicBus = null, sfxBus = null;
    var timer = null, step = 0, nextTime = 0, playing = false;
    var STEP = 0.34;

    // Am – F – C – G w niskiej oktawie; spokojna pętla do nauki.
    var chords = [
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66]
    ];

    function init() {
      if (ctx) return ctx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        ctx = new AC();
      } catch (e) { return null; }
      master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);
      musicBus = ctx.createGain();
      musicBus.gain.value = 0.0001;
      musicBus.connect(master);
      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.5;
      sfxBus.connect(master);
      return ctx;
    }

    function tone(freq, at, dur, type, bus, peak, freqEnd) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, at);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, at + dur);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peak || 0.1), at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(at);
      osc.stop(at + dur + 0.05);
    }

    function schedule() {
      if (!ctx) return;
      while (nextTime < ctx.currentTime + 0.7) {
        var chord = chords[Math.floor(step / 8) % chords.length];
        var pos = step % 8;

        if (pos === 0 || pos === 4) {
          chord.forEach(function (f) {
            tone(f / 2, nextTime, 2.1, "triangle", musicBus, 0.055);
          });
        }
        if (pos === 0) tone(chord[0] / 2, nextTime, 1.6, "sine", musicBus, 0.085);
        if (pos % 2 === 1) tone(chord[pos % 3] * 2, nextTime, 0.85, "sine", musicBus, 0.04);
        if (pos === 6) tone(chord[2] * 2, nextTime, 0.45, "sine", musicBus, 0.025);

        nextTime += STEP;
        step++;
      }
    }

    function start() {
      if (!init()) return;
      if (ctx.state === "suspended") ctx.resume();
      if (playing) return;
      playing = true;
      step = 0;
      nextTime = ctx.currentTime + 0.1;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(0.0001, ctx.currentTime);
      musicBus.gain.setTargetAtTime(0.15, ctx.currentTime, 0.8);
      schedule();
      timer = setInterval(schedule, 240);
    }

    function stop() {
      if (!ctx || !playing) return;
      playing = false;
      if (timer) { clearInterval(timer); timer = null; }
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    }

    function effect(kind) {
      if (!state.sfx) return;
      if (!init()) return;
      if (ctx.state === "suspended") ctx.resume();
      var t = ctx.currentTime + 0.02;
      if (kind === "good") {
        tone(659.25, t, 0.14, "sine", sfxBus, 0.16);
        tone(987.77, t + 0.1, 0.22, "sine", sfxBus, 0.12);
      } else if (kind === "bad") {
        tone(311.13, t, 0.2, "triangle", sfxBus, 0.12, 196.0);
      } else if (kind === "click") {
        tone(880, t, 0.05, "square", sfxBus, 0.05);
      } else if (kind === "finish") {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          tone(f, t + i * 0.09, 0.3, "sine", sfxBus, 0.11);
        });
      }
    }

    return {
      start: start,
      stop: stop,
      effect: effect,
      isPlaying: function () { return playing; }
    };
  })();

  /* ---------------- Motyw i narzędzia nagłówka ---------------- */

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme() {
    var theme = state.theme || (systemPrefersDark() ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    var btn = $("#btn-theme");
    if (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Włącz tryb jasny" : "Włącz tryb ciemny");
      btn.setAttribute("title", dark ? "Tryb jasny" : "Tryb ciemny");
    }
  }

  function syncSoundButtons() {
    var m = $("#btn-music"), s = $("#btn-sfx");
    if (m) {
      m.setAttribute("aria-pressed", state.music ? "true" : "false");
      m.setAttribute("title", state.music ? "Wyłącz muzykę" : "Włącz muzykę");
      m.setAttribute("aria-label", state.music ? "Wyłącz muzykę w tle" : "Włącz muzykę w tle");
    }
    if (s) {
      s.setAttribute("aria-pressed", state.sfx ? "true" : "false");
      s.setAttribute("title", state.sfx ? "Wyłącz efekty dźwiękowe" : "Włącz efekty dźwiękowe");
      s.setAttribute("aria-label", state.sfx ? "Wyłącz efekty dźwiękowe" : "Włącz efekty dźwiękowe");
    }
  }

  /* ---------------- Router ---------------- */

  var VIEWS = ["start", "trening", "ciekawostki", "zrodla", "o-grze"];
  var TITLES = {
    "start": "Matura Baza — gra do nauki i przygotowań do matury",
    "trening": "Trening — Matura Baza",
    "ciekawostki": "Ciekawostki — Matura Baza",
    "zrodla": "Baza źródeł — Matura Baza",
    "o-grze": "O grze — Matura Baza"
  };
  var currentView = null;

  function route() {
    var hash = (location.hash || "#start").replace(/^#/, "");
    if (VIEWS.indexOf(hash) === -1) hash = "start";
    if (hash === currentView) return;

    VIEWS.forEach(function (v) {
      var section = document.getElementById("view-" + v);
      if (section) section.hidden = v !== hash;
    });

    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === hash) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    document.title = TITLES[hash] || TITLES.start;
    currentView = hash;
    renderStats();

    if (!reduceMotion()) window.scrollTo({ top: 0, behavior: "smooth" });
    else window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);

  /* ---------------- Quiz ---------------- */

  var ROUND_SIZE = 8;

  var quiz = {
    cat: "mix",
    queue: [],
    idx: 0,
    score: 0,
    streak: 0,
    correctCount: 0,
    answered: false,
    chosen: -1,
    finished: false,
    started: false
  };

  function buildQueue(cat) {
    var pool = QUESTIONS.filter(function (q) { return cat === "mix" || q.cat === cat; });
    if (cat !== "mix") return shuffle(pool).slice(0, Math.min(ROUND_SIZE, pool.length));

    var byCat = {};
    pool.forEach(function (q) {
      (byCat[q.cat] = byCat[q.cat] || []).push(q);
    });
    Object.keys(byCat).forEach(function (k) { byCat[k] = shuffle(byCat[k]); });

    var order = shuffle(Object.keys(byCat));
    var out = [];
    var added = true;
    while (out.length < ROUND_SIZE && added) {
      added = false;
      order.forEach(function (k) {
        if (byCat[k].length && out.length < ROUND_SIZE) {
          out.push(byCat[k].pop());
          added = true;
        }
      });
    }
    return out;
  }

  function catName(id) {
    var c = CATEGORIES.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
  }

  function levelLabel(l) {
    return l === "trudny" ? "trudne" : l === "sredni" ? "średnie" : "łatwe";
  }

  function srcMarkup(key) {
    if (!key || !SOURCES[key]) return '<span>źródło: wiedza podręcznikowa — bez odnośnika</span>';
    var s = SOURCES[key];
    return '<span>źródło: </span><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + " ↗</a>";
  }

  function renderChips() {
    var box = $("#cat-chips");
    if (!box) return;
    var chips = [{ id: "mix", name: "Mieszana" }].concat(CATEGORIES);
    box.innerHTML = chips.map(function (c) {
      var on = quiz.cat === c.id;
      return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(c.name) + "</button>";
    }).join("");
  }

  function renderIdle() {
    var pool = QUESTIONS.filter(function (q) { return quiz.cat === "mix" || q.cat === quiz.cat; });
    var size = Math.min(ROUND_SIZE, pool.length);
    var body = $("#quiz-body");
    body.innerHTML =
      '<div class="result">' +
      "<h3>" + (quiz.cat === "mix" ? "Runda mieszana" : esc(catName(quiz.cat))) + "</h3>" +
      '<p class="result-note">' + size + " pytań, bez limitu czasu. Po każdej odpowiedzi zobaczysz wyjaśnienie i źródło.</p>" +
      '<div class="quiz-actions"><button class="btn btn-primary" type="button" data-action="start">Zacznij rundę</button></div>' +
      "</div>";
    $("#quiz-progress").textContent = "gotowy";
  }

  function renderQuestion() {
    var q = quiz.queue[quiz.idx];
    var body = $("#quiz-body");
    var opts = q.options.map(function (text, i) {
      var cls = "opt";
      if (quiz.answered) {
        if (i === q.answer) cls += " is-correct";
        else if (i === quiz.chosen) cls += " is-wrong";
        else cls += " is-dim";
      }
      return (
        '<li><button type="button" class="' + cls + '" data-opt="' + i + '"' + (quiz.answered ? " disabled" : "") + ">" +
        '<span class="opt-key">' + (i + 1) + "</span>" +
        '<span class="opt-text">' + esc(text) + "</span>" +
        "</button></li>"
      );
    }).join("");

    var feedback = "";
    if (quiz.answered) {
      var good = quiz.chosen === q.answer;
      feedback =
        '<div class="feedback ' + (good ? "is-good" : "is-bad") + '">' +
        "<h4>" + (good ? "Dobrze" : "Nie tym razem") + "</h4>" +
        "<p>" + esc(q.why) + "</p>" +
        '<p class="fb-src">' + srcMarkup(q.src) + "</p>" +
        "</div>";
    }

    body.innerHTML =
      '<div class="q-top">' +
      '<span class="q-tag">' + esc(catName(q.cat)) + "</span>" +
      '<span class="q-tag lvl-' + esc(q.level) + '">' + esc(levelLabel(q.level)) + "</span>" +
      "</div>" +
      '<h3 class="q-text">' + esc(q.q) + "</h3>" +
      '<ul class="opts">' + opts + "</ul>" +
      feedback +
      '<div class="quiz-actions">' +
      (quiz.answered
        ? '<button class="btn btn-primary" type="button" data-action="next">' + (quiz.idx === quiz.queue.length - 1 ? "Zobacz wynik" : "Następne pytanie") + "</button>"
        : '<span class="mono">Wybierz odpowiedź (klawisze 1–4)</span>') +
      "</div>";

    $("#quiz-progress").textContent = (quiz.idx + 1) + " z " + quiz.queue.length + " · poprawne: " + quiz.correctCount;
  }

  function renderResult() {
    var total = quiz.queue.length;
    var pct = total ? Math.round((quiz.correctCount / total) * 100) : 0;
    var bestKey = quiz.cat;
    var best = state.best[bestKey] || 0;
    var newBest = quiz.score > best;
    if (newBest) {
      state.best[bestKey] = quiz.score;
    }
    var note = pct >= 80
      ? "Mocno. Warto teraz wejść w źródła i przeczytać choć jeden dokument w całości."
      : pct >= 50
        ? "Niezły wynik. Powtórz rundę i zwróć uwagę na wyjaśnienia przy błędnych odpowiedziach."
        : "Każda runda coś ustawia. Przejdź do wyjaśnień i źródła — jedno pytanie to jedna notatka.";

    $("#quiz-body").innerHTML =
      '<div class="result">' +
      "<h3>Koniec rundy</h3>" +
      '<p class="result-score">' + quiz.score + " pkt</p>" +
      '<p class="result-line"><span>' + quiz.correctCount + " / " + total + " poprawnych (" + pct + "%)</span><span>seria: " + quiz.streak + "</span><span>rekord: " + state.best[bestKey] + "</span></p>" +
      '<p class="result-note">' + note + "</p>" +
      '<div class="quiz-actions">' +
      '<button class="btn btn-primary" type="button" data-action="again">Nowa runda</button>' +
      '<a class="btn btn-ghost" href="#zrodla">Baza źródeł</a>' +
      "</div></div>";
    $("#quiz-progress").textContent = "wynik zapisany";
    renderBest();
    renderStats();
    Sound.effect("finish");
  }

  function startRound() {
    quiz.queue = buildQueue(quiz.cat);
    quiz.idx = 0;
    quiz.score = 0;
    quiz.streak = 0;
    quiz.correctCount = 0;
    quiz.answered = false;
    quiz.chosen = -1;
    quiz.finished = false;
    quiz.started = true;
    renderQuestion();
  }

  function answer(i) {
    if (quiz.answered || quiz.finished) return;
    var q = quiz.queue[quiz.idx];
    quiz.chosen = i;
    quiz.answered = true;
    state.answered += 1;

    if (i === q.answer) {
      quiz.streak += 1;
      quiz.correctCount += 1;
      var bonus = Math.min(10, (quiz.streak - 1) * 2);
      quiz.score += 10 + bonus;
      state.xp += 10 + bonus;
      state.correct += 1;
      Sound.effect("good");
    } else {
      quiz.streak = 0;
      Sound.effect("bad");
    }
    renderQuestion();
  }

  function next() {
    if (quiz.idx < quiz.queue.length - 1) {
      quiz.idx += 1;
      quiz.answered = false;
      quiz.chosen = -1;
      renderQuestion();
    } else {
      quiz.finished = true;
      renderResult();
    }
  }

  function renderBest() {
    var el = $("#best-line");
    if (!el) return;
    var names = { mix: "Mieszana" };
    CATEGORIES.forEach(function (c) { names[c.id] = c.name; });
    var parts = Object.keys(state.best)
      .filter(function (k) { return state.best[k] > 0 && names[k]; })
      .sort(function (a, b) { return state.best[b] - state.best[a]; })
      .slice(0, 5)
      .map(function (k) { return esc(names[k]) + ": " + state.best[k] + " pkt"; });
    el.textContent = parts.length ? "Rekordy: " + parts.join(" · ") : "Rekordy pojawią się po pierwszej rundzie.";
  }

  /* ---------------- Ciekawostki ---------------- */

  var factFilter = state.factFilter || "all";

  function renderFactChips() {
    var box = $("#fact-filters");
    if (!box) return;
    var tags = [
      { id: "all", name: "Wszystkie" },
      { id: "matura", name: "Matura" },
      { id: "nauka", name: "Nauka" },
      { id: "jezyki", name: "Języki" }
    ];
    box.innerHTML = tags.map(function (t) {
      return '<button type="button" class="chip" data-fact="' + t.id + '" aria-pressed="' + (factFilter === t.id ? "true" : "false") + '">' + t.name + "</button>";
    }).join("");
  }

  function renderFacts() {
    var grid = $("#fact-grid");
    if (!grid) return;
    var list = FACTS.filter(function (f) { return factFilter === "all" || f.tag === factFilter; });
    grid.innerHTML = list.map(function (f) {
      var s = SOURCES[f.src];
      var link = s ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + " ↗</a>" : "";
      return (
        '<article class="fact-card">' +
        '<span class="fact-tag" data-tag="' + esc(f.tag) + '">' + esc(f.tag) + "</span>" +
        "<h3>" + esc(f.title) + "</h3>" +
        "<p>" + esc(f.text) + "</p>" +
        '<p class="fact-src">' + link + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------------- Baza źródeł ---------------- */

  var RES_CATS = [
    { id: "all", name: "Wszystko" },
    { id: "egzamin", name: "Egzamin i CKE" },
    { id: "materialy", name: "Darmowe materiały" },
    { id: "nauka", name: "Nauka" },
    { id: "jezyki", name: "Języki" },
    { id: "spolecznosc", name: "Fora i społeczności" }
  ];

  var resCat = "all";
  var resQuery = "";

  function renderResChips() {
    var box = $("#resource-chips");
    if (!box) return;
    box.innerHTML = RES_CATS.map(function (c) {
      return '<button type="button" class="chip" data-res="' + c.id + '" aria-pressed="' + (resCat === c.id ? "true" : "false") + '">' + esc(c.name) + "</button>";
    }).join("");
  }

  function prettyUrl(url) {
    try {
      var u = new URL(url);
      return u.hostname.replace(/^www\./, "") + (u.pathname === "/" ? "" : u.pathname);
    } catch (e) {
      return url;
    }
  }

  function renderResources() {
    var listEl = $("#res-list");
    var countEl = $("#resource-count");
    var emptyEl = $("#res-empty");
    if (!listEl) return;

    var q = resQuery.trim().toLowerCase();
    var list = RESOURCES.filter(function (r) {
      var okCat = resCat === "all" || r.cat === resCat;
      if (!okCat) return false;
      if (!q) return true;
      return (r.name + " " + r.desc + " " + r.url).toLowerCase().indexOf(q) !== -1;
    });

    countEl.textContent = "pozycji: " + list.length + (resCat === "all" ? "" : " · filtr: " + (RES_CATS.filter(function (c) { return c.id === resCat; })[0] || {}).name);

    listEl.innerHTML = list.map(function (r) {
      return (
        '<li class="res-item">' +
        '<div class="res-top">' +
        '<a class="res-name" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + " ↗</a>" +
        '<span class="res-kind" data-kind="' + esc(r.kind) + '">' + esc(r.kind) + "</span>" +
        "</div>" +
        "<p>" + esc(r.desc) + "</p>" +
        '<span class="res-url">' + esc(prettyUrl(r.url)) + "</span>" +
        "</li>"
      );
    }).join("");

    emptyEl.hidden = list.length !== 0;
  }

  /* ---------------- Statystyki startowe ---------------- */

  function renderStats() {
    var qEl = $("#stat-questions"), sEl = $("#stat-sources"), xEl = $("#stat-xp");
    if (qEl) qEl.textContent = QUESTIONS.length;
    if (sEl) sEl.textContent = RESOURCES.length;
    if (xEl) xEl.textContent = state.xp;
  }

  /* ---------------- Zdarzenia ---------------- */

  function bind() {
    var themeBtn = $("#btn-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var theme = document.documentElement.getAttribute("data-theme");
        state.theme = theme === "dark" ? "light" : "dark";
        applyTheme();
        Sound.effect("click");
      });
    }

    var musicBtn = $("#btn-music");
    if (musicBtn) {
      musicBtn.addEventListener("click", function () {
        state.music = !state.music;
        syncSoundButtons();
        if (state.music) Sound.start();
        else Sound.stop();
      });
    }

    var sfxBtn = $("#btn-sfx");
    if (sfxBtn) {
      sfxBtn.addEventListener("click", function () {
        state.sfx = !state.sfx;
        syncSoundButtons();
        if (state.sfx) Sound.effect("click");
      });
    }

    var chips = $("#cat-chips");
    if (chips) {
      chips.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cat]");
        if (!btn) return;
        quiz.cat = btn.getAttribute("data-cat");
        quiz.finished = false;
        quiz.started = false;
        renderChips();
        renderIdle();
        Sound.effect("click");
      });
    }

    var body = $("#quiz-body");
    if (body) {
      body.addEventListener("click", function (e) {
        var opt = e.target.closest("[data-opt]");
        if (opt) {
          answer(Number(opt.getAttribute("data-opt")));
          return;
        }
        var action = e.target.closest("[data-action]");
        if (!action) return;
        var act = action.getAttribute("data-action");
        if (act === "start" || act === "again") startRound();
        else if (act === "next") next();
      });
    }

    var reset = $("#quiz-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        startRound();
        Sound.effect("click");
      });
    }

    var factBox = $("#fact-filters");
    if (factBox) {
      factBox.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-fact]");
        if (!btn) return;
        factFilter = btn.getAttribute("data-fact");
        state.factFilter = factFilter;
        renderFactChips();
        renderFacts();
        Sound.effect("click");
      });
    }

    var resChips = $("#resource-chips");
    if (resChips) {
      resChips.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-res]");
        if (!btn) return;
        resCat = btn.getAttribute("data-res");
        renderResChips();
        renderResources();
        Sound.effect("click");
      });
    }

    var search = $("#resource-search");
    if (search) {
      search.addEventListener("input", function () {
        resQuery = search.value || "";
        renderResources();
      });
    }

    // Klawiaturę obsługujemy tylko w widoku treningu.
    document.addEventListener("keydown", function (e) {
      if (currentView !== "trening") return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= "1" && e.key <= "4" && !quiz.answered && quiz.queue.length) {
        var i = Number(e.key) - 1;
        if (i < quiz.queue[quiz.idx].options.length) {
          e.preventDefault();
          answer(i);
        }
      } else if (e.key === "Enter" && quiz.answered) {
        e.preventDefault();
        next();
      }
    });

    // Muzyka nie startuje sama: przeglądarki blokują dźwięk bez interakcji.
    var unlock = function () {
      if (state.music && !Sound.isPlaying()) Sound.start();
    };
    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
  }

  /* ---------------- Start ---------------- */

  function init() {
    applyTheme();
    syncSoundButtons();
    renderChips();
    renderIdle();
    renderBest();
    renderFactChips();
    renderFacts();
    renderResChips();
    renderResources();
    renderStats();
    bind();
    route();

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () { if (!state.theme) applyTheme(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
