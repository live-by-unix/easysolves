/* EasySolves — algorithm library renderer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  var CATEGORIES = ["Beginner", "F2L", "2-look OLL", "OLL", "2-look PLL", "PLL", "COLL", "Triggers", "Misc"];

  function render() {
    var mount = $("#algs-app");
    if (!mount) return;
    var algs = window.EASY_ALGS || [];
    var focusId = ES.getParam("a");

    var cats = {};
    algs.forEach(function (a) { (cats[a.category] = cats[a.category] || []).push(a); });
    var catList = Object.keys(cats).sort(function (a, b) {
      return CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b);
    });

    mount.innerHTML =
      '<div class="filter-bar">' +
      '<input type="search" id="alg-filter" placeholder="Search algorithms…" aria-label="Search algorithms">' +
      '<select id="alg-cat" aria-label="Filter by category"><option value="all">All categories</option>' +
      catList.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + ' (' + cats[c].length + ')</option>'; }).join("") +
      '</select>' +
      '<select id="alg-diff" aria-label="Filter by difficulty"><option value="all">All levels</option>' +
      '<option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>' +
      '</div><div id="alg-list"></div>';

    var list = $("#alg-list");
    var filter = $("#alg-filter");
    var catSel = $("#alg-cat");
    var diffSel = $("#alg-diff");

    function card(a) {
      var diffBadge = { beginner: "beginner", intermediate: "intermediate", advanced: "advanced" }[a.difficulty] || "beginner";
      var alts = (a.alternatives && a.alternatives.length)
        ? '<div class="alg-note">Alternatives: ' + a.alternatives.map(function (x) { return '<span class="alg">' + esc(x) + '</span>'; }).join(" ") + '</div>' : '';
      return '<div class="card alg-card" data-id="' + esc(a.id) + '" style="margin-bottom:0.9rem">' +
        '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:flex-start">' +
        '<div style="flex:1;min-width:220px">' +
        '<h3 style="margin:0 0 0.3rem;font-size:1.05rem">' + esc(a.name) + ' <span class="badge ' + diffBadge + '">' + esc(a.difficulty || "") + '</span></h3>' +
        '<div class="alg-row"><span class="alg">' + esc(a.notation) + '</span>' +
        '<button class="btn small" data-copy="' + esc(a.notation) + '">Copy</button></div>' + alts +
        (a.group ? '<div class="alg-note">Case group: ' + esc(a.group) + '</div>' : '') +
        '</div>' +
        '<div style="flex:1;min-width:200px;font-size:0.9rem">' +
        '<div class="alg-note" style="font-weight:650;color:var(--text)">Recognition</div>' +
        '<p style="margin:0.3rem 0">' + esc(a.recognition || "See case diagram in the course.") + '</p>' +
        (a.probability ? '<div class="alg-note">Probability: ~' + (a.probability * 100).toFixed(1) + '%</div>' : '') +
        (a.source === "cubology" ? '<div class="alg-note">Source: <a href="https://cubology.app" rel="noopener">Cubology</a></div>' : '') +
        '</div></div></div>';
    }

    function renderList() {
      var q = (filter.value || "").trim().toLowerCase();
      var cat = catSel.value, diff = diffSel.value;
      var filtered = algs.filter(function (a) {
        if (cat !== "all" && a.category !== cat) return false;
        if (diff !== "all" && a.difficulty !== diff) return false;
        if (!q) return true;
        return (a.name + " " + a.notation + " " + (a.group || "") + " " + (a.recognition || "") + " " + (a.tags || "")).toLowerCase().indexOf(q) !== -1;
      });
      if (!filtered.length) {
        list.innerHTML = '<div class="empty-state"><div class="big">🧩</div><p>No algorithms match your filters.</p></div>';
        return;
      }
      // group by category
      var grouped = {};
      filtered.forEach(function (a) { (grouped[a.category] = grouped[a.category] || []).push(a); });
      var order = Object.keys(grouped).sort(function (a, b) { return CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b); });
      list.innerHTML = order.map(function (c) {
        return '<h3 style="margin-top:1.6rem">' + esc(c) + ' <span class="text-dim" style="font-weight:400">(' + grouped[c].length + ')</span></h3>' +
          grouped[c].map(card).join("");
      }).join("");
      $$("[data-copy]", list).forEach(function (btn) {
        btn.addEventListener("click", function () {
          ES.copyText(btn.getAttribute("data-copy"), btn);
          if (btn.closest(".alg-card")) {
            var id = btn.closest(".alg-card").getAttribute("data-id");
            var alg = algs.find(function (x) { return x.id === id; });
            if (alg) Store.recordAlgView(alg.id);
          }
        });
      });
      if (focusId) {
        var el = list.querySelector('[data-id="' + CSS.escape(focusId) + '"]');
        if (el) setTimeout(function () { el.scrollIntoView({ block: "center" }); el.style.outline = "2px solid var(--accent)"; setTimeout(function(){el.style.outline="";},2000); }, 60);
      }
    }

    filter.addEventListener("input", renderList);
    catSel.addEventListener("change", renderList);
    diffSel.addEventListener("change", renderList);
    renderList();
  }

  document.addEventListener("DOMContentLoaded", render);
})();
