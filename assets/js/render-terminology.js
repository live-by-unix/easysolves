/* EasySolves — terminology encyclopedia renderer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  function render() {
    var mount = $("#terms-app");
    if (!mount) return;
    var terms = window.EASY_TERMS || [];
    var categories = {};
    terms.forEach(function (t) {
      (categories[t.category] = categories[t.category] || []).push(t);
    });
    var cats = Object.keys(categories).sort();

    var focusId = ES.getParam("t");

    var html = '<div class="filter-bar">' +
      '<input type="search" id="term-filter" placeholder="Filter terms…" aria-label="Filter terms">' +
      '<div class="chip-row" id="cat-chips">' +
      '<button class="chip active" data-cat="all">All (' + terms.length + ')</button>' +
      cats.map(function (c) {
        return '<button class="chip" data-cat="' + esc(c) + '">' + esc(c) + ' (' + categories[c].length + ')</button>';
      }).join("") +
      '</div></div><div id="terms-list"></div>';
    mount.innerHTML = html;

    var list = $("#terms-list");
    var filter = $("#term-filter");
    var activeCat = "all";

    function renderList() {
      var q = (filter.value || "").trim().toLowerCase();
      var htmlOut = "";
      cats.forEach(function (cat) {
        if (activeCat !== "all" && cat !== activeCat) return;
        var items = categories[cat].filter(function (t) {
          if (!q) return true;
          return (t.term + " " + t.short + " " + t.body + " " + (t.keywords || "")).toLowerCase().indexOf(q) !== -1;
        });
        if (!items.length) return;
        htmlOut += '<h3 style="margin-top:1.8rem">' + esc(cat) + '</h3>';
        htmlOut += items.map(function (t) {
          var open = t.id === focusId ? " open" : "";
          return '<details class="card term-card" data-term="' + esc(t.id) + '"' + open + ' style="margin-bottom:0.7rem;padding:0">' +
            '<summary style="cursor:pointer;padding:1rem 1.2rem;font-weight:650;list-style:none">' +
            '<span style="display:inline-block;width:1.2em;color:var(--accent)">▸</span> ' + esc(t.term) +
            '<span class="text-dim" style="font-weight:400;font-size:0.88rem"> — ' + esc(t.short) + '</span></summary>' +
            '<div style="padding:0 1.2rem 1.1rem;border-top:1px solid var(--border)">' + t.body + '</div></details>';
        }).join("");
      });
      if (!htmlOut) htmlOut = '<div class="empty-state"><div class="big">🔍</div><p>No terms match your filter.</p></div>';
      list.innerHTML = htmlOut;
      if (focusId) {
        var el = list.querySelector('[data-term="' + CSS.escape(focusId) + '"]');
        if (el) setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 50);
      }
    }

    filter.addEventListener("input", renderList);
    $$("#cat-chips .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$("#cat-chips .chip").forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        activeCat = chip.getAttribute("data-cat");
        renderList();
      });
    });
    renderList();
  }

  document.addEventListener("DOMContentLoaded", render);
})();
