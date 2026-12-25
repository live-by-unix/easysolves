/* EasySolves — puzzles + guides + learning paths renderers */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  /* ---------- Puzzles ---------- */
  function renderPuzzles() {
    var mount = $("#puzzles-app");
    if (!mount) return;
    var puzzles = window.EASY_PUZZLES || [];
    var focus = ES.getParam("p");
    mount.innerHTML = '<div class="grid grid-3">' + puzzles.map(function (p) {
      // map puzzle id to course lesson index in other-puzzles course
      var course = (window.EASY_COURSES || []).find(function (c) { return c.id === "other-puzzles"; });
      var li = course ? course.lessons.findIndex(function (l) { return l.id === "puzzle-" + p.id || (p.id === "3x3" && l.id === "puzzle-2x2"); }) : -1;
      var url = course ? "course.html?id=other-puzzles&l=" + Math.max(0, li) : "courses.html";
      return '<a class="card card-link" href="' + url + '" data-p="' + esc(p.id) + '">' +
        '<h3>' + esc(p.name) + '</h3><p>' + esc(p.summary) + '</p>' +
        '<span class="badge">Learn more →</span></a>';
    }).join("") + '</div>';
    if (focus) {
      var el = mount.querySelector('[data-p="' + CSS.escape(focus) + '"]');
      if (el) setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 60);
    }
  }

  /* ---------- Guides ---------- */
  function renderGuides() {
    var mount = $("#guides-app");
    if (!mount) return;
    var guides = window.EASY_GUIDES || [];
    var focus = ES.getParam("g");
    mount.innerHTML = guides.map(function (g) {
      var open = g.id === focus ? " open" : "";
      return '<details class="card" data-g="' + esc(g.id) + '"' + open + ' style="margin-bottom:0.9rem">' +
        '<summary style="cursor:pointer;font-weight:700;font-size:1.1rem;list-style:none"><span style="color:var(--accent)">▸</span> ' + esc(g.title) +
        '<div class="text-dim" style="font-weight:400;font-size:0.9rem;margin-top:0.3rem">' + esc(g.summary) + '</div></summary>' +
        '<div style="margin-top:1rem;border-top:1px solid var(--border);padding-top:1rem">' + g.body + '</div></details>';
    }).join("");
    if (focus) {
      var el = mount.querySelector('[data-g="' + CSS.escape(focus) + '"]');
      if (el) setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 60);
    }
  }

  /* ---------- Learning paths ---------- */
  function renderPaths() {
    var mount = $("#paths-app");
    if (!mount) return;
    var paths = window.EASY_PATHS || [];
    var courses = window.EASY_COURSES || [];

    function lessonKey(courseId, idx) {
      var c = courses.find(function (x) { return x.id === courseId; });
      if (!c || !c.lessons || !c.lessons[idx]) return null;
      return courseId + "/" + c.lessons[idx].id;
    }

    mount.innerHTML = '<div class="grid grid-3">' + paths.map(function (p) {
      var done = 0, total = p.steps.length;
      p.steps.forEach(function (s) {
        var key = lessonKey(s.course, s.lesson);
        if (key && Store.isLessonDone(s.course, courses.find(function(c){return c.id===s.course;}).lessons[s.lesson].id)) done++;
      });
      var pct = total ? Math.round((done / total) * 100) : 0;
      return '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.8rem">' +
        '<h3 style="margin:0">' + esc(p.title) + '</h3>' +
        '<span class="badge ' + esc(p.level) + '">' + esc(p.level) + '</span></div>' +
        '<p class="text-dim">' + esc(p.summary) + '</p>' +
        '<div class="progress-bar" style="margin:0.8rem 0"><span style="width:' + pct + '%"></span></div>' +
        '<div class="alg-note" style="margin-bottom:1rem">' + done + ' / ' + total + ' steps complete (' + pct + '%)</div>' +
        '<ol style="padding-left:1.2em;margin-bottom:1rem">' +
        p.steps.map(function (s, i) {
          var c = courses.find(function (x) { return x.id === s.course; });
          var l = c && c.lessons ? c.lessons[s.lesson] : null;
          var key = l ? s.course + "/" + l.id : null;
          var isDone = key ? Store.isLessonDone(s.course, l.id) : false;
          return '<li style="margin-bottom:0.45rem">' +
            '<a href="course.html?id=' + encodeURIComponent(s.course) + '&l=' + s.lesson + '">' + esc(s.title) + '</a>' +
            (isDone ? ' <span class="badge done" style="font-size:0.65rem">✓</span>' : '') + '</li>';
        }).join("") + '</ol>' +
        '<a class="btn small primary" href="course.html?id=' + encodeURIComponent(p.steps.find(function(s){var c=courses.find(function(x){return x.id===s.course;});var l=c&&c.lessons[s.lesson];return l&&!Store.isLessonDone(s.course,l.id);})?.course || p.steps[0].course) + '&l=' + (p.steps.find(function(s){var c=courses.find(function(x){return x.id===s.course;});var l=c&&c.lessons[s.lesson];return l&&!Store.isLessonDone(s.course,l.id);})?.lesson || 0) + '">Resume path →</a>' +
        '</div>';
    }).join("") + '</div>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPuzzles();
    renderGuides();
    renderPaths();
  });
})();
