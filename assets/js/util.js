/* EasySolves — shared utilities */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function toast(msg) {
    var t = $(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  function getParam(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function copyText(text, btn) {
    function done() {
      toast("Copied to clipboard");
      if (btn) {
        var old = btn.textContent;
        btn.textContent = "Copied ✓";
        setTimeout(function () { btn.textContent = old; }, 1500);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed"); }
      document.body.removeChild(ta);
    }
  }

  /* Parse algorithm notation into tokens: e.g. "R U2 F' R2" -> [{move:'R',mod:1},...] */
  function parseAlg(str) {
    var tokens = [];
    var re = /([RLUDFBMESrlufdbxyz])(2|'|2)?/g;
    var m;
    while ((m = re.exec(str)) !== null) {
      var mod = 1;
      if (m[2] === "'") mod = -1;
      else if (m[2] === "2") mod = 2;
      tokens.push({ face: m[1], mod: mod, raw: m[0] });
    }
    return tokens;
  }

  /* Lesson/guide bodies use root-style "pages/x.html" links; on pages/*.html
     they must become sibling-relative. Rewrite before injection. */
  function fixBodyLinks(html) {
    var inPages = /\/pages\//.test(location.pathname);
    if (!inPages) return html;
    return String(html).replace(/href="pages\//g, 'href="');
  }

  window.ES = { $, $$, esc, toast, getParam, copyText, parseAlg, fixBodyLinks };
  window.toast = toast;
})();
