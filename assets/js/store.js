/* EasySolves — local-first progress store (LocalStorage, versioned) */
(function () {
  "use strict";

  var KEY = "easysolves.progress.v1";
  var VERSION = 1;

  var defaults = {
    version: VERSION,
    completedLessons: {},      // "courseId/lessonId" -> ISO timestamp
    quizBest: {},              // quizId -> best score
    practice: {},              // exerciseId -> {done, best, lastDone}
    algPractice: {},           // algId -> {views, correct, lastSeen}
    daily: {},                 // "YYYY-MM-DD" -> {challengeId, done}
    streak: { count: 0, lastDate: null },
    goals: { dailyMinutes: 15, weeklyLessons: 5 },
    prefs: { theme: "auto", speed: 1 },
    startedAt: null
  };

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaults));
      var data = JSON.parse(raw);
      if (!data || data.version !== VERSION) {
        // Simple migration path: keep known keys, reset unknown.
        var merged = JSON.parse(JSON.stringify(defaults));
        Object.keys(defaults).forEach(function (k) {
          if (data[k] !== undefined) merged[k] = data[k];
        });
        merged.version = VERSION;
        return merged;
      }
      return data;
    } catch (e) {
      return JSON.parse(JSON.stringify(defaults));
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* storage full / private mode — fail silently */ }
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
      "-" + String(d.getDate()).padStart(2, "0");
  }

  function touchStreak() {
    var t = todayStr();
    if (state.streak.lastDate === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var yStr = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" +
      "-" + String(y.getDate()).padStart(2, "0");
    state.streak.count = (state.streak.lastDate === yStr) ? state.streak.count + 1 : 1;
    state.streak.lastDate = t;
    save();
  }

  var api = {
    data: function () { return state; },
    persist: save,

    isLessonDone: function (courseId, lessonId) {
      return !!state.completedLessons[courseId + "/" + lessonId];
    },
    completeLesson: function (courseId, lessonId) {
      if (!state.startedAt) state.startedAt = new Date().toISOString();
      state.completedLessons[courseId + "/" + lessonId] = new Date().toISOString();
      touchStreak();
      save();
    },
    uncompleteLesson: function (courseId, lessonId) {
      delete state.completedLessons[courseId + "/" + lessonId];
      save();
    },
    completedCount: function () {
      return Object.keys(state.completedLessons).length;
    },

    recordQuiz: function (quizId, score, total) {
      var pct = Math.round((score / total) * 100);
      if (!state.quizBest[quizId] || pct > state.quizBest[quizId]) {
        state.quizBest[quizId] = pct;
        save();
      }
      return state.quizBest[quizId];
    },
    quizBest: function (quizId) { return state.quizBest[quizId] || null; },

    recordPractice: function (exerciseId, score) {
      var p = state.practice[exerciseId] || { done: 0, best: 0 };
      p.done += 1;
      p.best = Math.max(p.best, score);
      p.lastDone = new Date().toISOString();
      state.practice[exerciseId] = p;
      touchStreak();
      save();
    },
    practiceStats: function (exerciseId) { return state.practice[exerciseId] || null; },

    recordAlgView: function (algId) {
      var a = state.algPractice[algId] || { views: 0, correct: 0 };
      a.views += 1; a.lastSeen = new Date().toISOString();
      state.algPractice[algId] = a; save();
    },
    recordAlgResult: function (algId, correct) {
      var a = state.algPractice[algId] || { views: 0, correct: 0 };
      a.correct += correct ? 1 : 0;
      state.algPractice[algId] = a; save();
    },

    completeDaily: function (challengeId) {
      state.daily[todayStr()] = { challengeId: challengeId, done: true, at: new Date().toISOString() };
      touchStreak();
      save();
    },
    dailyDone: function () {
      var d = state.daily[todayStr()];
      return d && d.done ? d.challengeId : null;
    },

    streak: function () { return state.streak; },

    exportJSON: function () { return JSON.stringify(state, null, 2); },

    importJSON: function (text) {
      var data;
      try { data = JSON.parse(text); }
      catch (e) { return { ok: false, error: "Invalid JSON." }; }
      if (!data || typeof data !== "object") return { ok: false, error: "Not a progress object." };
      // Whitelist known top-level keys; validate types loosely.
      var clean = JSON.parse(JSON.stringify(defaults));
      var keys = ["completedLessons", "quizBest", "practice", "algPractice", "daily",
        "streak", "goals", "prefs", "startedAt"];
      keys.forEach(function (k) {
        if (data[k] !== undefined) clean[k] = data[k];
      });
      if (clean.streak && typeof clean.streak.count !== "number") clean.streak = defaults.streak;
      if (clean.goals && typeof clean.goals.dailyMinutes !== "number") clean.goals = defaults.goals;
      state = clean;
      state.version = VERSION;
      save();
      return { ok: true };
    },

    reset: function () {
      state = JSON.parse(JSON.stringify(defaults));
      save();
    },

    totalLessons: function () {
      var total = 0;
      (window.EASY_COURSES || []).forEach(function (c) {
        (c.lessons || []).forEach(function () { total++; });
      });
      return total;
    }
  };

  window.Store = api;
})();
