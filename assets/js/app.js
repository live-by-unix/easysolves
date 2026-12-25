/* EasySolves — app shell: theme, nav, search, footer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    if (theme === "auto") {
      var prefersDark = window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }

  function initTheme() {
    var saved = "auto";
    try { saved = localStorage.getItem("easysolves.theme") || "auto"; } catch (e) {}
    if (window.Store && Store.data().prefs.theme) saved = Store.data().prefs.theme;
    applyTheme(saved);
    window._esTheme = saved;
    var btn = $("#theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme");
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("easysolves.theme", next); } catch (e) {}
        if (window.Store) { Store.data().prefs.theme = next; }
        btn.setAttribute("aria-label", "Switch to " + (next === "dark" ? "light" : "dark") + " theme");
      });
    }
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    var btn = $("#nav-toggle");
    var panel = $("#mobile-nav");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Active nav ---------- */
  function initActiveNav() {
    var path = location.pathname.split("/").pop() || "index.html";
    $$(".main-nav a, .mobile-nav a").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var file = href.split("/").pop().split("?")[0];
      if (file === path || (path === "index.html" && (file === "index.html" || href === "./" || href === "/"))) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Search ---------- */
  function buildIndex() {
    var index = [];
    var B = /\/pages\//.test(location.pathname) ? "../" : "";
    function u(path) { return B + path; }
    function add(type, title, desc, url, keywords) {
      index.push({ type: type, title: title, desc: desc || "", url: u(url), keywords: (keywords || "").toLowerCase() });
    }

    (window.EASY_COURSES || []).forEach(function (c) {
      add("Course", c.title, c.summary, "pages/course.html?id=" + c.id, c.title + " " + c.id);
      (c.lessons || []).forEach(function (l, i) {
        add("Lesson", c.title + " — " + l.title,
          (l.summary || "").slice(0, 140),
          "pages/course.html?id=" + c.id + "&l=" + i,
          c.title + " " + l.title + " " + l.id);
      });
    });

    (window.EASY_TERMS || []).forEach(function (t) {
      add("Term", t.term, (t.short || t.body || "").replace(/<[^>]+>/g, "").slice(0, 140),
        "pages/terminology.html?t=" + encodeURIComponent(t.id), t.term + " " + t.category + " " + (t.keywords || ""));
    });

    (window.EASY_ALGS || []).forEach(function (a) {
      add("Algorithm", a.name, a.notation + " — " + (a.category || ""),
        "pages/algorithms.html?a=" + encodeURIComponent(a.id),
        a.name + " " + a.notation + " " + (a.category || "") + " " + (a.tags || ""));
    });

    (window.EASY_GUIDES || []).forEach(function (g) {
      add("Guide", g.title, (g.summary || "").slice(0, 140), "pages/guides.html#g=" + g.id,
        g.title + " " + (g.tags || ""));
    });

    (window.EASY_PUZZLES || []).forEach(function (p) {
      add("Puzzle", p.name, (p.summary || "").slice(0, 140),
        "pages/puzzles.html?p=" + encodeURIComponent(p.id),
        p.name + " " + (p.tags || ""));
    });

    // Static pages
    var statics = [
      ["Page", "Timer", "Interactive csTimer integration for WCA-style timing", "pages/timer.html", "timer cstimer wca ao5 ao12"],
      ["Page", "Practice Center", "Quizzes, flashcards, recognition drills and daily challenges", "pages/practice.html", "practice quiz drill exercise"],
      ["Page", "My Progress", "Dashboard, streaks, goals, import/export", "pages/progress.html", "progress stats streak goals"],
      ["Page", "Cube Notation", "Interactive notation trainer", "pages/notation.html", "notation moves r u f prime"],
      ["Page", "Learning Paths", "Beginner, intermediate and advanced paths", "pages/learning-paths.html", "path beginner intermediate advanced learn"]
    ];
    statics.forEach(function (s) { add.apply(null, s); });

    return index;
  }

  var searchIndex = null;

  function initSearch() {
    var overlay = $("#search-overlay");
    var input = $("#search-input");
    var results = $("#search-results");
    if (!overlay || !input) return;

    function open() {
      overlay.classList.add("open");
      input.value = "";
      results.innerHTML = "";
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() { overlay.classList.remove("open"); }

    $$(".search-btn").forEach(function (b) { b.addEventListener("click", open); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
      if (e.key === "Escape") close();
    });

    function score(item, q) {
      var s = 0;
      var title = item.title.toLowerCase();
      var kw = item.keywords;
      if (title === q) s += 100;
      else if (title.indexOf(q) === 0) s += 60;
      else if (title.indexOf(q) !== -1) s += 40;
      if (kw.indexOf(q) !== -1) s += 20;
      if (item.desc.toLowerCase().indexOf(q) !== -1) s += 10;
      if (item.type === "Lesson") s += 5;
      return s;
    }

    var focused = -1;
    function render(q) {
      q = q.trim().toLowerCase();
      if (!q) { results.innerHTML = '<div class="search-empty">Start typing to search lessons, terms, algorithms and guides.</div>'; focused = -1; return; }
      if (!searchIndex) searchIndex = buildIndex();
      var hits = searchIndex.map(function (it) { return { it: it, s: score(it, q) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 12);
      if (!hits.length) {
        results.innerHTML = '<div class="search-empty">No results for “' + esc(q) + '”.</div>';
        focused = -1; return;
      }
      results.innerHTML = hits.map(function (h, i) {
        return '<a class="search-result' + (i === 0 ? " focused" : "") + '" href="' + esc(h.it.url) + '" data-i="' + i + '">' +
          '<div class="type">' + esc(h.it.type) + '</div>' +
          '<div class="title">' + esc(h.it.title) + '</div>' +
          '<div class="desc">' + esc(h.it.desc) + '</div></a>';
      }).join("");
      focused = 0;
      $$(".search-result", results).forEach(function (el) {
        el.addEventListener("click", close);
      });
    }

    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      var items = $$(".search-result", results);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!items.length) return;
        focused += (e.key === "ArrowDown" ? 1 : -1);
        if (focused < 0) focused = items.length - 1;
        if (focused >= items.length) focused = 0;
        items.forEach(function (el, i) { el.classList.toggle("focused", i === focused); });
        items[focused].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        var it = items[focused] || items[0];
        if (it) { close(); location.href = it.getAttribute("href"); }
      }
    });
    render("");
  }

  /* ---------- Footer ---------- */
  function initFooter() {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileNav();
    initActiveNav();
    initSearch();
    initFooter();
  });
})();
