/* EasySolves — progress dashboard */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  function render() {
    var mount = $("#progress-app");
    if (!mount) return;

    var totalLessons = Store.totalLessons();
    var done = Store.completedCount();
    var pct = totalLessons ? Math.round((done / totalLessons) * 100) : 0;
    var streak = Store.streak();
    var d = Store.data();

    // quiz stats
    var quizCount = Object.keys(d.quizBest).length;
    var quizAvg = quizCount ? Math.round(Object.keys(d.quizBest).reduce(function (s, k) { return s + d.quizBest[k]; }, 0) / quizCount) : 0;
    // practice stats
    var practiceSessions = Object.keys(d.practice).reduce(function (s, k) { return s + (d.practice[k].done || 0); }, 0);
    // alg views
    var algViews = Object.keys(d.algPractice).length;
    // daily done count
    var dailyCount = Object.keys(d.daily).length;

    mount.innerHTML =
      '<div class="stat-grid">' +
      '<div class="stat"><div class="num">' + done + '</div><div class="lbl">Lessons completed</div></div>' +
      '<div class="stat"><div class="num">' + pct + '%</div><div class="lbl">Curriculum progress</div></div>' +
      '<div class="stat"><div class="num">' + streak.count + '</div><div class="lbl">Day streak</div></div>' +
      '<div class="stat"><div class="num">' + quizCount + '</div><div class="lbl">Quizzes attempted</div></div>' +
      '<div class="stat"><div class="num">' + (quizAvg || "—") + (quizAvg ? "%" : "") + '</div><div class="lbl">Avg quiz score</div></div>' +
      '<div class="stat"><div class="num">' + practiceSessions + '</div><div class="lbl">Practice sessions</div></div>' +
      '<div class="stat"><div class="num">' + algViews + '</div><div class="lbl">Algorithms viewed</div></div>' +
      '<div class="stat"><div class="num">' + dailyCount + '</div><div class="lbl">Daily challenges</div></div>' +
      '</div>' +

      '<div class="card" style="margin-bottom:1.4rem"><h3>Curriculum progress</h3>' +
      '<div class="progress-bar"><span style="width:' + pct + '%"></span></div>' +
      '<p class="alg-note">' + done + ' of ' + totalLessons + ' lessons complete</p></div>' +

      '<div class="grid grid-2">' +
      '<div class="card"><h3>Goals</h3>' +
      '<p class="text-dim">Set daily practice targets (stored locally).</p>' +
      '<div class="filter-bar"><label>Daily minutes <input type="number" id="goal-min" min="0" max="600" value="' + (d.goals.dailyMinutes || 15) + '"></label>' +
      '<label>Weekly lessons <input type="number" id="goal-lessons" min="0" max="100" value="' + (d.goals.weeklyLessons || 5) + '"></label></div>' +
      '<button class="btn small" id="save-goals">Save goals</button></div>' +

      '<div class="card"><h3>Data management</h3>' +
      '<p class="text-dim">Your progress is stored in this browser\'s LocalStorage — no account needed.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn small" id="export-btn">Export progress (JSON)</button>' +
      '<button class="btn small" id="import-btn">Import progress</button>' +
      '<button class="btn small" id="reset-btn" style="color:var(--red)">Reset all progress</button>' +
      '</div>' +
      '<input type="file" id="import-file" accept=".json,application/json" class="hidden"></div>' +
      '</div>' +

      '<div class="card" style="margin-top:1.4rem"><h3>Completed lessons</h3><div id="completed-list"></div></div>';

    // completed list
    var completed = Object.keys(d.completedLessons).sort();
    var listEl = $("#completed-list");
    if (!completed.length) {
      listEl.innerHTML = '<p class="text-dim">No lessons completed yet. <a href="learning-paths.html">Start a learning path</a> →</p>';
    } else {
      listEl.innerHTML = '<ul>' + completed.map(function (k) {
        var parts = k.split("/");
        var course = (window.EASY_COURSES || []).find(function (c) { return c.id === parts[0]; });
        var lesson = course && course.lessons ? course.lessons.find(function (l) { return l.id === parts[1]; }) : null;
        return '<li><a href="course.html?id=' + encodeURIComponent(parts[0]) + (lesson ? '&l=' + course.lessons.indexOf(lesson) : '') + '">' +
          esc((course ? course.title + " — " : "") + (lesson ? lesson.title : parts[1])) + '</a></li>';
      }).join("") + '</ul>';
    }

    // goals
    $("#save-goals").addEventListener("click", function () {
      var mins = parseInt($("#goal-min").value, 10);
      var lessons = parseInt($("#goal-lessons").value, 10);
      if (isNaN(mins) || mins < 0 || mins > 600) { toast("Daily minutes must be 0–600"); return; }
      if (isNaN(lessons) || lessons < 0 || lessons > 100) { toast("Weekly lessons must be 0–100"); return; }
      Store.data().goals.dailyMinutes = mins;
      Store.data().goals.weeklyLessons = lessons;
      // persist via a no-op record
      Store.recordPractice("__goals__", 0);
      toast("Goals saved");
    });

    // export
    $("#export-btn").addEventListener("click", function () {
      var blob = new Blob([Store.exportJSON()], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "easysolves-progress.json";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("Progress exported");
    });

    // import
    $("#import-btn").addEventListener("click", function () { $("#import-file").click(); });
    $("#import-file").addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = Store.importJSON(reader.result);
        if (res.ok) { toast("Progress imported"); render(); }
        else toast("Import failed: " + res.error);
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // reset
    $("#reset-btn").addEventListener("click", function () {
      if (confirm("Reset ALL progress? This deletes completed lessons, quiz scores, practice stats, streaks, and goals. This cannot be undone.")) {
        Store.reset();
        toast("Progress reset");
        render();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();
