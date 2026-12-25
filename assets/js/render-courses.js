/* EasySolves — course catalog renderer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;
  var LEVEL_ORDER = { beginner: 0, intermediate: 1, advanced: 2 };

  function render() {
    var mount = $("#courses-app");
    if (!mount) return;
    var courses = (window.EASY_COURSES || []).slice().sort(function (a, b) {
      return (LEVEL_ORDER[a.level] || 0) - (LEVEL_ORDER[b.level] || 0);
    });
    mount.innerHTML = '<div class="grid grid-3">' + courses.map(function (c) {
      var total = (c.lessons || []).length;
      var done = (c.lessons || []).filter(function (l) { return Store.isLessonDone(c.id, l.id); }).length;
      var pct = total ? Math.round((done / total) * 100) : 0;
      return '<a class="card card-link" href="course.html?id=' + encodeURIComponent(c.id) + '">' +
        '<div style="display:flex;justify-content:space-between;gap:0.6rem;align-items:center">' +
        '<span class="badge ' + esc(c.level) + '">' + esc(c.level) + '</span>' +
        '<span class="alg-note">' + done + '/' + total + ' lessons</span></div>' +
        '<h3 style="margin-top:0.6rem">' + esc(c.title) + '</h3>' +
        '<p class="text-dim">' + esc(c.summary) + '</p>' +
        '<div class="progress-bar"><span style="width:' + pct + '%"></span></div>' +
        '</a>';
    }).join("") + '</div>';
  }
  document.addEventListener("DOMContentLoaded", render);
})();
