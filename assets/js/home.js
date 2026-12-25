/* EasySolves — home page dynamic sections */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;
  var B = "pages/"; // home page lives at site root

  function render() {
    // Featured lessons: pick first lesson of first 3 beginner courses + key lessons
    var featured = [
      { course: "intro-cubing", lesson: 0 },
      { course: "cube-notation", lesson: 0 },
      { course: "beginner-lbl", lesson: 1 },
      { course: "cfop-intermediate", lesson: 2 },
      { course: "cfop-advanced", lesson: 2 },
      { course: "wca-competitions", lesson: 0 }
    ];
    var el = $("#featured-lessons");
    if (el) {
      el.innerHTML = '<div class="grid grid-3">' + featured.map(function (f) {
        var c = (window.EASY_COURSES || []).find(function (x) { return x.id === f.course; });
        var l = c && c.lessons ? c.lessons[f.lesson] : null;
        if (!c || !l) return "";
        var done = Store.isLessonDone(c.id, l.id);
        return '<a class="card card-link" href=""+B+"course.html?id=' + encodeURIComponent(c.id) + '&l=' + f.lesson + '">' +
          '<span class="badge ' + esc(c.level) + '">' + esc(c.level) + '</span>' +
          '<h3 style="margin-top:0.5rem">' + esc(l.title) + '</h3>' +
          '<p class="text-dim">' + esc(c.title) + (done ? ' — <span class="badge done">done</span>' : "") + '</p></a>';
      }).join("") + '</div>';
    }

    // Popular algorithms
    var popular = ["beg-sune", "2l-oll-sune", "misc-sexy-move", "2l-pll-edge-ua", "2l-oll-dot", "2l-pll-corner-aa"];
    var algEl = $("#popular-algs");
    if (algEl) {
      var algs = window.EASY_ALGS || [];
      algEl.innerHTML = '<div class="grid grid-3">' + popular.map(function (id) {
        var a = algs.find(function (x) { return x.id === id; });
        if (!a) return "";
        return '<div class="card"><h3 style="font-size:1rem">' + esc(a.name) + '</h3>' +
          '<span class="alg">' + esc(a.notation) + '</span>' +
          '<div style="margin-top:0.7rem"><a class="btn small" href=""+B+"algorithms.html?a=' + encodeURIComponent(a.id) + '">Details</a> ' +
          '<button class="btn small" data-copy="' + esc(a.notation) + '">Copy</button></div></div>';
      }).join("") + '</div>';
      $$("[data-copy]", algEl).forEach(function (b) {
        b.addEventListener("click", function () { ES.copyText(b.getAttribute("data-copy"), b); });
      });
    }

    // Terminology preview
    var termEl = $("#terms-preview");
    if (termEl) {
      var terms = (window.EASY_TERMS || []).slice(0, 12);
      termEl.innerHTML = '<div class="grid grid-4">' + terms.map(function (t) {
        return '<a class="card card-link" href=""+B+"terminology.html?t=' + encodeURIComponent(t.id) + '" style="padding:0.9rem">' +
          '<strong style="font-size:0.92rem">' + esc(t.term) + '</strong>' +
          '<div class="text-dim" style="font-size:0.8rem;margin-top:0.2rem">' + esc(t.category) + '</div></a>';
      }).join("") + '</div>' +
      '<p style="margin-top:1rem"><a href=""+B+"terminology.html">Browse all ' + (window.EASY_TERMS || []).length + ' terms →</a></p>';
    }

    // Progress overview
    var progEl = $("#home-progress");
    if (progEl) {
      var total = Store.totalLessons();
      var done = Store.completedCount();
      var pct = total ? Math.round((done / total) * 100) : 0;
      progEl.innerHTML =
        '<div class="stat-grid" style="margin-bottom:0">' +
        '<div class="stat"><div class="num">' + done + '</div><div class="lbl">Lessons done</div></div>' +
        '<div class="stat"><div class="num">' + pct + '%</div><div class="lbl">Curriculum</div></div>' +
        '<div class="stat"><div class="num">' + Store.streak().count + '</div><div class="lbl">Day streak</div></div>' +
        '</div>' +
        '<div class="progress-bar" style="margin-top:1rem"><span style="width:' + pct + '%"></span></div>' +
        '<p style="margin-top:1rem"><a class="btn small" href=""+B+"progress.html">View full progress →</a> ' +
        '<a class="btn small" href=""+B+"learning-paths.html">Learning paths →</a></p>';
    }

    // Learning paths preview
    var pathEl = $("#paths-preview");
    if (pathEl) {
      var paths = window.EASY_PATHS || [];
      pathEl.innerHTML = '<div class="grid grid-3">' + paths.map(function (p) {
        var doneSteps = 0;
        p.steps.forEach(function (s) {
          var c = (window.EASY_COURSES || []).find(function (x) { return x.id === s.course; });
          var l = c && c.lessons ? c.lessons[s.lesson] : null;
          if (l && Store.isLessonDone(s.course, l.id)) doneSteps++;
        });
        var pct2 = p.steps.length ? Math.round((doneSteps / p.steps.length) * 100) : 0;
        return '<a class="card card-link" href=""+B+"learning-paths.html">' +
          '<span class="badge ' + esc(p.level) + '">' + esc(p.level) + '</span>' +
          '<h3 style="margin-top:0.5rem">' + esc(p.title) + '</h3>' +
          '<p class="text-dim">' + esc(p.summary) + '</p>' +
          '<div class="progress-bar"><span style="width:' + pct2 + '%"></span></div>' +
          '<div class="alg-note" style="margin-top:0.4rem">' + doneSteps + '/' + p.steps.length + ' steps</div></a>';
      }).join("") + '</div>';
    }

    // Practice preview
    var pracEl = $("#practice-preview");
    if (pracEl) {
      pracEl.innerHTML = '<div class="grid grid-3">' +
        '<a class="card card-link" href=""+B+"practice.html"><h3>Practice Center</h3><p class="text-dim">Quizzes, flashcards, recognition drills, daily challenges.</p></a>' +
        '<a class="card card-link" href=""+B+"notation.html"><h3>Notation Trainer</h3><p class="text-dim">Interactive cube — execute any move sequence.</p></a>' +
        '<a class="card card-link" href=""+B+"timer.html"><h3>Timer</h3><p class="text-dim">csTimer integration for timed solving.</p></a>' +
        '</div>';
    }
  }

  document.addEventListener("DOMContentLoaded", render);
})();
