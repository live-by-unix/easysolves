/* EasySolves — course viewer renderer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  function findCourse(id) {
    return (window.EASY_COURSES || []).find(function (c) { return c.id === id; });
  }

  function algTable(category) {
    var items = (window.EASY_ALGS || []).filter(function (a) { return a.category === category; });
    if (!items.length) return '<p class="text-dim">No algorithms in this category yet.</p>';
    items.sort(function (a, b) { return (a.name || "").localeCompare(b.name || ""); });
    var rows = items.map(function (a) {
      var alts = (a.alternatives && a.alternatives.length)
        ? '<div class="alg-note">Alt: ' + a.alternatives.map(function (x) { return '<span class="alg">' + esc(x) + '</span>'; }).join(" ") + '</div>' : '';
      return '<tr><td><strong>' + esc(a.name) + '</strong><br><small class="text-dim">' + esc(a.group || "") + '</small></td>' +
        '<td><span class="alg">' + esc(a.notation) + '</span>' + alts + '</td>' +
        '<td>' + esc((a.recognition || "").slice(0, 160)) + '</td></tr>';
    }).join("");
    return '<table><thead><tr><th>Case</th><th>Algorithm</th><th>Recognition</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="alg-note">Algorithms sourced via <a href="https://cubology.app" rel="noopener">Cubology</a> (logic-checked); see Content License for attribution.</p>';
  }

  function expandPlaceholders(root) {
    $$("[data-alg-table]", root).forEach(function (el) {
      el.innerHTML = algTable(el.getAttribute("data-alg-table"));
    });
    if (window.mountCubes) window.mountCubes(root);
  }

  function renderQuiz(lesson, courseId, lessonIdx) {
    if (!lesson.quiz || !lesson.quiz.length) return "";
    var quizId = courseId + "/" + lesson.id;
    var best = Store.quizBest(quizId);
    var html = '<div class="card" id="lesson-quiz" style="margin-top:1.6rem">' +
      '<h3>Check your understanding</h3>' +
      (best !== null ? '<p class="alg-note">Best score: <strong>' + best + '%</strong></p>' : '') +
      '<div id="quiz-body"></div></div>';
    return html;
  }

  function initQuiz(lesson, courseId) {
    var body = $("#quiz-body");
    if (!body || !lesson.quiz) return;
    var state = { i: 0, score: 0, answered: false };
    var quizId = courseId + "/" + lesson.id;

    function showQ() {
      if (state.i >= lesson.quiz.length) {
        var pct = Math.round((state.score / lesson.quiz.length) * 100);
        var best = Store.recordQuiz(quizId, state.score, lesson.quiz.length);
        body.innerHTML = '<p class="quiz-feedback" style="color:var(--green)">Score: ' + state.score + '/' + lesson.quiz.length +
          ' (' + pct + '%) — best: ' + best + '%</p>' +
          '<button class="btn small" id="quiz-retry">Retry quiz</button>';
        $("#quiz-retry").addEventListener("click", function () {
          state = { i: 0, score: 0, answered: false }; showQ();
        });
        return;
      }
      var q = lesson.quiz[state.i];
      body.innerHTML = '<p><strong>Q' + (state.i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<div id="quiz-options">' + q.options.map(function (o, idx) {
          return '<button class="quiz-option" data-i="' + idx + '">' + esc(o) + '</button>';
        }).join("") + '</div><div class="quiz-feedback" id="quiz-fb"></div>';
      state.answered = false;
      $$(".quiz-option", body).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.answered) return;
          state.answered = true;
          var chosen = parseInt(btn.getAttribute("data-i"), 10);
          var correct = chosen === q.answer;
          if (correct) state.score++;
          $$(".quiz-option", body).forEach(function (b, j) {
            if (j === q.answer) b.classList.add("correct");
            else if (j === chosen && !correct) b.classList.add("wrong");
          });
          var fb = $("#quiz-fb");
          fb.textContent = correct ? "Correct!" : "Not quite — the answer is: " + esc(q.options[q.answer]);
          fb.style.color = correct ? "var(--green)" : "var(--red)";
          setTimeout(function () { state.i++; showQ(); }, 1400);
        });
      });
    }
    showQ();
  }

  function render() {
    var id = ES.getParam("id");
    var lessonParam = ES.getParam("l");
    var mount = $("#course-app");
    if (!mount) return;

    var course = findCourse(id);
    if (!course) {
      mount.innerHTML = '<div class="empty-state"><div class="big">🧩</div><p>Course not found.</p><p><a class="btn" href="courses.html">Browse courses</a></p></div>';
      return;
    }

    var lessons = course.lessons || [];
    var idx = lessonParam !== null ? parseInt(lessonParam, 10) : 0;
    if (isNaN(idx) || idx < 0 || idx >= lessons.length) idx = 0;
    var lesson = lessons[idx];

    document.title = course.title + " — " + lesson.title + " | EasySolves";

    // Lesson nav
    var navItems = lessons.map(function (l, i) {
      var done = Store.isLessonDone(course.id, l.id) ? " done-link" : "";
      var active = i === idx ? " active" : "";
      return '<li><a href="course.html?id=' + encodeURIComponent(course.id) + '&l=' + i + '" class="' + active + done.trim() + '">' +
        '<span class="num">' + (i + 1) + '</span>' + esc(l.title) + '</a></li>';
    }).join("");

    var prevLesson = idx > 0 ? lessons[idx - 1] : null;
    var nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    var done = Store.isLessonDone(course.id, lesson.id);

    mount.innerHTML =
      '<div class="page-head"><span class="kicker">' + esc(course.title) + '</span>' +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<p class="lede">' + esc(lesson.summary || "") + '</p>' +
      '<div class="lesson-meta">' +
      '<span class="badge ' + esc(course.level || "beginner") + '">' + esc(course.level || "") + '</span>' +
      '<span class="badge">Lesson ' + (idx + 1) + ' of ' + lessons.length + '</span>' +
      (done ? '<span class="badge done">Completed</span>' : '<span class="badge todo">Not completed</span>') +
      '</div></div>' +
      '<div class="course-layout">' +
      '<nav class="lesson-nav" aria-label="Course lessons"><h4>' + esc(course.title) + '</h4><ol>' + navItems + '</ol></nav>' +
      '<article class="lesson-content">' + ES.fixBodyLinks(lesson.body) +
      renderQuiz(lesson, course.id, idx) +
      '<div class="lesson-actions">' +
      '<button class="btn primary" id="mark-done">' + (done ? "Mark as not done" : "Mark lesson complete") + '</button>' +
      (prevLesson ? '<a class="btn" href="course.html?id=' + encodeURIComponent(course.id) + '&l=' + (idx - 1) + '">← ' + esc(prevLesson.title) + '</a>' : '') +
      (nextLesson ? '<a class="btn" href="course.html?id=' + encodeURIComponent(course.id) + '&l=' + (idx + 1) + '">Next: ' + esc(nextLesson.title) + ' →</a>' : '') +
      '<a class="btn ghost" href="courses.html">All courses</a>' +
      '</div></article></div>';

    expandPlaceholders(mount);
    initQuiz(lesson, course.id);

    var btn = $("#mark-done");
    if (btn) {
      btn.addEventListener("click", function () {
        if (Store.isLessonDone(course.id, lesson.id)) {
          Store.uncompleteLesson(course.id, lesson.id);
          toast("Marked as not done");
        } else {
          Store.completeLesson(course.id, lesson.id);
          toast("Lesson complete — nice work!");
        }
        render();
      });
    }

    // record alg views for algs on this page
    $$(".alg", mount).forEach(function () { /* noop */ });
  }

  document.addEventListener("DOMContentLoaded", render);
})();
