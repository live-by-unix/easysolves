/* EasySolves — practice center: quizzes, flashcards, drills, daily challenge */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sample(arr, n) { return shuffle(arr).slice(0, n); }

  /* ---------- Notation quiz ---------- */
  function notationQuiz(mount) {
    mount.innerHTML = '<div class="card"><h3>Notation quiz</h3><p class="text-dim">What does each symbol mean? 8 questions.</p><div id="nq-body"></div></div>';
    var body = $("#nq-body");
    var facts = [
      ["R", "Right face, 90° clockwise"], ["L'", "Left face, counterclockwise"],
      ["U2", "Up face, 180°"], ["F", "Front face, 90° clockwise"],
      ["D'", "Down face, counterclockwise"], ["B2", "Back face, 180°"],
      ["M", "Middle slice between L and R"], ["E", "Equator slice between U and D"],
      ["S", "Standing slice between F and B"], ["x", "Rotate whole cube around R-L axis"],
      ["y", "Rotate whole cube around U-D axis"], ["z", "Rotate whole cube around F-B axis"],
      ["r", "Wide move: R + M together"], ["u", "Wide move: U + E'"], ["f", "Wide move: F + S"]
    ];
    var decoys = [
      "Left face, clockwise", "Up face, 90°", "Front slice", "Rotate cube left",
      "Right slice", "Down face, 180°", "Back face, clockwise", "Middle face turn",
      "Equator face turn", "Standing face turn", "Cube flip", "Whole cube spin",
      "Right face + slice", "Up face + slice", "Front face + slice"
    ];
    var qs = sample(facts, 8).map(function (f) {
      var opts = shuffle([f[1]].concat(sample(decoys.filter(function (d) { return d !== f[1]; }), 3)));
      return { q: "What does <span class='alg'>" + esc(f[0]) + "</span> mean?", html: true, options: opts, answer: opts.indexOf(f[1]) };
    });
    runQuiz(body, qs, "notation-quiz", function () {
      body.innerHTML = '<p class="text-dim">Quiz complete. Try again or move to another exercise.</p><button class="btn small" id="nq-again">Restart</button>';
      $("#nq-again").addEventListener("click", function () { notationQuiz(mount); });
    });
  }

  /* ---------- Algorithm flashcards ---------- */
  function algFlashcards(mount) {
    var algs = (window.EASY_ALGS || []).filter(function (a) {
      return ["Beginner", "2-look OLL", "2-look PLL", "Triggers"].indexOf(a.category) !== -1;
    });
    mount.innerHTML = '<div class="card"><h3>Algorithm flashcards</h3>' +
      '<p class="text-dim">Tap a card to flip. Drill recognition: see the name, recall the algorithm.</p>' +
      '<div class="filter-bar"><select id="fc-cat"><option value="all">All categories</option>' +
      ["Beginner", "2-look OLL", "2-look PLL", "Triggers"].map(function (c) {
        return '<option value="' + c + '">' + c + '</option>';
      }).join("") + '</select>' +
      '<button class="btn small" id="fc-next">Next card →</button></div>' +
      '<div class="flashcard" id="fc-card" role="button" tabindex="0" aria-label="Flashcard — activate to flip"><div class="flashcard-inner">' +
      '<div class="flashcard-face" id="fc-front"></div><div class="flashcard-face flashcard-back" id="fc-back"></div>' +
      '</div></div><div class="alg-note" id="fc-meta" style="margin-top:0.8rem"></div></div>';

    var idx = 0, pool = algs;
    function show() {
      if (!pool.length) { $("#fc-front").innerHTML = "<p>No cards in this category.</p>"; return; }
      var a = pool[idx % pool.length];
      var flipped = $("#fc-card").classList.contains("flipped");
      $("#fc-front").innerHTML = "<h3>" + esc(a.name) + "</h3><p class='text-dim'>" + esc(a.group || a.category) + "</p><p class='alg-note'>Tap to reveal algorithm</p>";
      $("#fc-back").innerHTML = '<span class="alg" style="font-size:1.3rem">' + esc(a.notation) + '</span><p class="alg-note" style="margin-top:0.8rem">' + esc(a.recognition || "") + '</p>';
      $("#fc-meta").textContent = "Card " + ((idx % pool.length) + 1) + " of " + pool.length + (flipped ? " — flipped" : "");
    }
    function flip() { $("#fc-card").classList.toggle("flipped"); show(); }
    $("#fc-card").addEventListener("click", flip);
    $("#fc-card").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    $("#fc-next").addEventListener("click", function () { idx++; $("#fc-card").classList.remove("flipped"); show(); });
    $("#fc-cat").addEventListener("change", function () {
      var c = this.value;
      pool = c === "all" ? algs : algs.filter(function (a) { return a.category === c; });
      idx = 0; $("#fc-card").classList.remove("flipped"); show();
    });
    show();
  }

  /* ---------- Recognition quiz (algorithm → case) ---------- */
  function recogQuiz(mount) {
    mount.innerHTML = '<div class="card"><h3>Algorithm recognition drill</h3><p class="text-dim">See the algorithm — pick the correct case name. 8 questions.</p><div id="rq-body"></div></div>';
    var body = $("#rq-body");
    var pool = (window.EASY_ALGS || []).filter(function (a) { return a.name && a.name.length > 3; });
    var qs = sample(pool, Math.min(8, pool.length)).map(function (a) {
      var distractors = sample(pool.filter(function (x) { return x.id !== a.id; }), 3).map(function (x) { return x.name; });
      var opts = shuffle([a.name].concat(distractors));
      return {
        q: "Which case does this algorithm solve?<br><span class='alg'>" + esc(a.notation) + "</span>",
        html: true,
        options: opts, answer: opts.indexOf(a.name),
        explain: a.recognition || ""
      };
    });
    runQuiz(body, qs, "recog-quiz", function () {
      body.innerHTML = '<p class="text-dim">Drill complete.</p><button class="btn small" id="rq-again">New set</button>';
      $("#rq-again").addEventListener("click", function () { recogQuiz(mount); });
    });
  }

  /* ---------- F2L recognition ---------- */
  function f2lDrill(mount) {
    mount.innerHTML = '<div class="card"><h3>F2L recognition drill</h3><p class="text-dim">F2L has 41 cases grouped by situation. Test your case-category knowledge.</p><div id="fq-body"></div></div>';
    var body = $("#fq-body");
    var groups = {};
    (window.EASY_ALGS || []).filter(function (a) { return a.category === "F2L"; }).forEach(function (a) {
      (groups[a.group] = groups[a.group] || []).push(a);
    });
    var groupNames = Object.keys(groups);
    if (groupNames.length < 4) { body.innerHTML = "<p>F2L data not loaded.</p>"; return; }
    var qs = sample(groupNames, Math.min(8, groupNames.length)).map(function (g) {
      var alg = groups[g][0];
      var others = sample(groupNames.filter(function (x) { return x !== g; }), 3);
      var opts = shuffle([g].concat(others));
      return {
        q: "Which F2L case group is solved by:<br><span class='alg'>" + esc(alg.notation) + "</span>",
        html: true,
        options: opts, answer: opts.indexOf(g),
        explain: "Group: " + g
      };
    });
    runQuiz(body, qs, "f2l-drill", function () {
      body.innerHTML = '<p class="text-dim">Drill complete.</p><button class="btn small" id="fq-again">New set</button>';
      $("#fq-again").addEventListener("click", function () { f2lDrill(mount); });
    });
  }

  /* ---------- Cross planning ---------- */
  function crossDrill(mount) {
    mount.innerHTML = '<div class="card"><h3>Cross planning exercise</h3>' +
      '<p class="text-dim">Cross cases are identified by edge alignment. Practice recognizing setups.</p>' +
      '<div id="cq-body"></div></div>';
    var body = $("#cq-body");
    var cases = [
      { name: "Bar/Line", desc: "Two opposite edges already aligned with centers.", alg: "Solve the aligned pair first, then the other two." },
      { name: "L-shape", desc: "Two adjacent edges aligned.", alg: "Insert one edge of the L, then build from there." },
      { name: "Scattered", desc: "No edges aligned.", alg: "Plan carefully — pick the hardest edge first." },
      { name: "Checkpoint", desc: "One edge aligned, others nearby.", alg: "Use the aligned edge as anchor; insert neighbors next." },
      { name: "Cross-plus-one", desc: "Cross solved AND first F2L pair positioned.", alg: "X-cross — execute pair insert immediately after cross." }
    ];
    var qs = sample(cases, 5).map(function (c) {
      var distractors = sample(cases.filter(function (x) { return x.name !== c.name; }), 3).map(function (x) { return x.name; });
      var opts = shuffle([c.name].concat(distractors));
      return { q: "<strong>" + esc(c.desc) + "</strong><br><span class='alg-note'>What cross case is this?</span>", html: true, options: opts, answer: opts.indexOf(c.name), explain: c.alg };
    });
    runQuiz(body, qs, "cross-drill", function () {
      body.innerHTML = '<p class="text-dim">Drill complete.</p><button class="btn small" id="cq-again">New set</button>';
      $("#cq-again").addEventListener("click", function () { crossDrill(mount); });
    });
  }

  /* ---------- Daily challenge ---------- */
  function dailyChallenge(mount) {
    var today = new Date().toISOString().slice(0, 10);
    var done = Store.dailyDone();
    var challenges = [
      { id: "solve5", title: "Solve 5 cubes", desc: "Complete 5 timed solves (any method). Check off when done.", verify: function () { return confirm("Did you complete 5 solves today?"); } },
      { id: "drill10", title: "10-minute drill", desc: "Spend 10 minutes on your weakest skill.", verify: function () { return confirm("Did you complete a 10-minute drill?"); } },
      { id: "lesson1", title: "Complete 1 lesson", desc: "Finish any lesson in the curriculum.", verify: function () { return Store.completedCount() > 0; } },
      { id: "alg5", title: "Review 5 algorithms", desc: "Review 5 algorithms from the library.", verify: function () { return confirm("Did you review 5 algorithms?"); } },
      { id: "notation", title: "Notation quiz", desc: "Complete the notation quiz above.", verify: function () { return Store.practiceStats("notation-quiz") !== null; } }
    ];
    var idx = Math.abs(hashStr(today)) % challenges.length;
    var ch = challenges[idx];
    mount.innerHTML = '<div class="card" style="border-left:4px solid var(--gold)"><h3>Daily challenge</h3>' +
      '<p><strong>' + esc(ch.title) + '</strong></p><p class="text-dim">' + esc(ch.desc) + '</p>' +
      (done === ch.id
        ? '<p class="text-green" style="font-weight:650">✓ Completed today — keep the streak going!</p>'
        : '<button class="btn primary" id="daily-done">Mark complete</button>') +
      '<div class="alg-note" style="margin-top:0.8rem">Streak: ' + Store.streak().count + ' day' + (Store.streak().count === 1 ? "" : "s") + '</div></div>';
    var btn = $("#daily-done");
    if (btn) btn.addEventListener("click", function () {
      if (ch.verify()) {
        Store.completeDaily(ch.id);
        toast("Daily challenge complete!");
        dailyChallenge(mount);
      }
    });
  }

  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

  /* ---------- Shared quiz runner ---------- */
  function runQuiz(body, qs, exerciseId, onDone) {
    var state = { i: 0, score: 0 };
    function show() {
      if (state.i >= qs.length) {
        Store.recordPractice(exerciseId, Math.round((state.score / qs.length) * 100));
        if (onDone) onDone();
        return;
      }
      var q = qs[state.i];
      var optsHtml = q.options.map(function (o, idx) {
        return '<button class="quiz-option" data-i="' + idx + '">' + (q.html ? o : esc(o)) + '</button>';
      }).join("");
      body.innerHTML = '<p><strong>' + (state.i + 1) + '/' + qs.length + '</strong> — ' + (q.html ? q.q : esc(q.q)) + '</p>' +
        '<div>' + optsHtml + '</div><div class="quiz-feedback" id="qq-fb"></div>';
      $$(".quiz-option", body).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var chosen = parseInt(btn.getAttribute("data-i"), 10);
          var correct = chosen === q.answer;
          if (correct) state.score++;
          $$(".quiz-option", body).forEach(function (b, j) {
            if (j === q.answer) b.classList.add("correct");
            else if (j === chosen) b.classList.add("wrong");
          });
          var fb = $("#qq-fb");
          fb.innerHTML = (correct ? "Correct! " : "Incorrect. ") + (q.explain ? esc(q.explain) : "");
          fb.style.color = correct ? "var(--green)" : "var(--red)";
          setTimeout(function () { state.i++; show(); }, 1600);
        });
      });
    }
    show();
  }

  /* ---------- OLL/PLL recognition (case-name → algorithm) ---------- */
  function ollPllDrill(mount) {
    mount.innerHTML = '<div class="card"><h3>OLL/PLL algorithm recall</h3><p class="text-dim">See the case name — recall the algorithm. 8 questions.</p><div id="op-body"></div></div>';
    var body = $("#op-body");
    var pool = (window.EASY_ALGS || []).filter(function (a) {
      return (a.category === "OLL" || a.category === "PLL" || a.category === "2-look OLL" || a.category === "2-look PLL") && a.name;
    });
    var qs = sample(pool, Math.min(8, pool.length)).map(function (a) {
      var distractors = sample(pool.filter(function (x) { return x.id !== a.id; }), 3).map(function (x) { return x.notation; });
      var opts = shuffle([a.notation].concat(distractors));
      return {
        q: "Algorithm for <strong>" + esc(a.name) + "</strong> (" + esc(a.category) + ")?",
        html: true,
        options: opts.map(function (o) { return '<span class="alg">' + esc(o) + '</span>'; }),
        answer: opts.indexOf(a.notation),
        explain: a.recognition || ""
      };
    });
    // options contain HTML; runQuiz escapes unless html flag — our options are pre-escaped spans; adjust: mark q.html and options raw
    qs.forEach(function (q) { q.rawOptions = true; });
    runQuizRaw(body, qs, "ollpll-drill", function () {
      body.innerHTML = '<p class="text-dim">Drill complete.</p><button class="btn small" id="op-again">New set</button>';
      $("#op-again").addEventListener("click", function () { ollPllDrill(mount); });
    });
  }

  function runQuizRaw(body, qs, exerciseId, onDone) {
    var state = { i: 0, score: 0 };
    function show() {
      if (state.i >= qs.length) {
        Store.recordPractice(exerciseId, Math.round((state.score / qs.length) * 100));
        if (onDone) onDone();
        return;
      }
      var q = qs[state.i];
      body.innerHTML = '<p><strong>' + (state.i + 1) + '/' + qs.length + '</strong> — ' + q.q + '</p>' +
        '<div>' + q.options.map(function (o, idx) {
          return '<button class="quiz-option" data-i="' + idx + '">' + o + '</button>';
        }).join("") + '</div><div class="quiz-feedback" id="qq-fb"></div>';
      $$(".quiz-option", body).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var chosen = parseInt(btn.getAttribute("data-i"), 10);
          var correct = chosen === q.answer;
          if (correct) state.score++;
          $$(".quiz-option", body).forEach(function (b, j) {
            if (j === q.answer) b.classList.add("correct");
            else if (j === chosen) b.classList.add("wrong");
          });
          var fb = $("#qq-fb");
          fb.textContent = (correct ? "Correct! " : "Incorrect. ") + (q.explain || "");
          fb.style.color = correct ? "var(--green)" : "var(--red)";
          setTimeout(function () { state.i++; show(); }, 1600);
        });
      });
    }
    show();
  }

  /* ---------- Init ---------- */
  function render() {
    var mount = $("#practice-app");
    if (!mount) return;
    mount.innerHTML = '<div class="grid grid-2" id="practice-grid"></div>';
    var grid = $("#practice-grid");

    var exercises = [
      { id: "daily", title: "Daily Challenge", desc: "One challenge per day — builds your streak." },
      { id: "notation", title: "Notation Quiz", desc: "Test your knowledge of cube notation symbols." },
      { id: "flashcards", title: "Algorithm Flashcards", desc: "Flip cards to drill algorithm recall." },
      { id: "recog", title: "Algorithm Recognition", desc: "See the algorithm, name the case." },
      { id: "ollpll", title: "OLL/PLL Recall", desc: "See the case name, recall the algorithm." },
      { id: "f2l", title: "F2L Case Drill", desc: "Test your F2L case-group recognition." },
      { id: "cross", title: "Cross Planning", desc: "Practice recognizing cross setups." },
      { id: "timer", title: "Timed Practice", desc: "Head to the Timer page for a timed session." }
    ];

    exercises.forEach(function (ex) {
      var stats = Store.practiceStats(ex.id);
      var card = document.createElement("div");
      card.className = "card";
      card.innerHTML = '<h3>' + esc(ex.title) + '</h3><p class="text-dim">' + esc(ex.desc) + '</p>' +
        (stats ? '<div class="alg-note">Sessions: ' + stats.done + ' — best: ' + stats.best + '%</div>' : '') +
        '<div class="exercise-slot" id="ex-' + ex.id + '"></div>';
      grid.appendChild(card);
      var slot = card.querySelector("#ex-" + ex.id);
      if (ex.id === "daily") dailyChallenge(slot);
      else if (ex.id === "notation") notationQuiz(slot);
      else if (ex.id === "flashcards") algFlashcards(slot);
      else if (ex.id === "recog") recogQuiz(slot);
      else if (ex.id === "ollpll") ollPllDrill(slot);
      else if (ex.id === "f2l") f2lDrill(slot);
      else if (ex.id === "cross") crossDrill(slot);
      else if (ex.id === "timer") {
        slot.innerHTML = '<a class="btn primary" href="timer.html">Open Timer →</a>' +
          '<p class="alg-note" style="margin-top:0.6rem">Use csTimer for Ao5/Ao12 sessions and PB tracking.</p>';
      }
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();
