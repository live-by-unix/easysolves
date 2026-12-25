/* EasySolves — interactive notation trainer */
(function () {
  "use strict";
  var $ = ES.$, $$ = ES.$$, esc = ES.esc;

  var MOVES = [
    { token: "R", desc: "Right face clockwise" }, { token: "L", desc: "Left face clockwise" },
    { token: "U", desc: "Up face clockwise" }, { token: "D", desc: "Down face clockwise" },
    { token: "F", desc: "Front face clockwise" }, { token: "B", desc: "Back face clockwise" },
    { token: "R'", desc: "Right face counterclockwise" }, { token: "U'", desc: "Up face counterclockwise" },
    { token: "F'", desc: "Front face counterclockwise" }, { token: "R2", desc: "Right face 180°" },
    { token: "U2", desc: "Up face 180°" }, { token: "M", desc: "Middle slice (L-R)" },
    { token: "E", desc: "Equator slice (U-D)" }, { token: "S", desc: "Standing slice (F-B)" },
    { token: "x", desc: "Rotate cube R-L axis" }, { token: "y", desc: "Rotate cube U-D axis" },
    { token: "z", desc: "Rotate cube F-B axis" }, { token: "r", desc: "Wide move R+M" }
  ];

  function render() {
    var mount = $("#notation-app");
    if (!mount) return;

    mount.innerHTML =
      '<div class="course-layout" style="grid-template-columns:minmax(0,1fr)">' +
      '<div class="cube-widget"><h3 style="margin-top:0">Interactive cube</h3>' +
      '<div data-cube style="max-width:520px;margin:0 auto"></div>' +
      '<div class="cube-controls">' +
      '<button class="btn small" id="nt-scramble">Scramble</button>' +
      '<button class="btn small" id="nt-reset">Reset</button>' +
      '<label class="alg-note">Speed <input type="range" id="nt-speed" min="80" max="400" value="180"></label>' +
      '</div>' +
      '<div class="cube-moves-display" id="nt-display">Cube ready — drag to rotate, tap a face to turn it</div></div>' +

      '<div class="card" style="margin-top:1.2rem"><h3>Move pad</h3>' +
      '<p class="text-dim">Tap moves to execute them on the cube, or type an algorithm below.</p>' +
      '<div class="chip-row" id="nt-pad">' +
      MOVES.map(function (m) { return '<button class="chip" data-move="' + esc(m.token) + '" title="' + esc(m.desc) + '">' + esc(m.token) + '</button>'; }).join("") +
      '</div>' +
      '<div style="margin-top:1rem;display:flex;gap:8px;flex-wrap:wrap">' +
      '<input type="text" id="nt-alg" placeholder="Type algorithm e.g. R U R\' U\'" style="flex:1;min-width:220px;font-family:var(--font-mono);padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);color:var(--text)">' +
      '<button class="btn primary" id="nt-go">Execute</button>' +
      '<button class="btn" id="nt-step">Step</button>' +
      '<button class="btn" id="nt-pause">Clear queue</button>' +
      '</div>' +
      '<div class="alg-note" id="nt-status" style="margin-top:0.6rem"></div></div>' +

      '<div class="card" style="margin-top:1.2rem"><h3>Notation reference</h3>' +
      '<table><thead><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr></thead><tbody>' +
      '<tr><td><span class="alg">R L U D F B</span></td><td>Face turns, 90° clockwise</td><td>Look at the named face, turn clockwise</td></tr>' +
      '<tr><td><span class="alg">\' (prime)</span></td><td>Counterclockwise</td><td><span class="alg">R\'</span> = right face counterclockwise</td></tr>' +
      '<tr><td><span class="alg">2</span></td><td>180° turn</td><td><span class="alg">U2</span> = up face twice</td></tr>' +
      '<tr><td><span class="alg">M E S</span></td><td>Slice moves</td><td><span class="alg">M</span> = middle slice between L/R</td></tr>' +
      '<tr><td><span class="alg">x y z</span></td><td>Cube rotations</td><td><span class="alg">y</span> = rotate around U-D axis</td></tr>' +
      '<tr><td><span class="alg">r u f</span></td><td>Wide moves (lowercase)</td><td><span class="alg">r</span> = R + M together</td></tr>' +
      '<tr><td><span class="alg">( ) ×n</span></td><td>Repetition</td><td><span class="alg">(R U)3</span> = R U repeated 3×</td></tr>' +
      '</tbody></table></div>' +
      '</div>';

    if (window.mountCubes) window.mountCubes(mount);
    var cubeEl = mount.querySelector("[data-cube]");
    var cube = null;
    // wait for cube instance
    var iv = setInterval(function () {
      if (cubeEl._cube && cubeEl._cube.THREE) { cube = cubeEl._cube; clearInterval(iv); wireControls(); }
    }, 120);
    setTimeout(function () { clearInterval(iv); }, 8000);

    var display = $("#nt-display");
    var status = $("#nt-status");

    function wireControls() {
      $("#nt-speed").addEventListener("input", function () { cube.speed = parseInt(this.value, 10); });
      $("#nt-scramble").addEventListener("click", function () {
        var seq = cube.scramble(20);
        display.textContent = "Scramble: " + seq;
        status.textContent = "";
      });
      $("#nt-reset").addEventListener("click", function () { cube.reset(); display.textContent = "Cube reset"; });

      $$("#nt-pad .chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          var mv = chip.getAttribute("data-move");
          cube.doMove(mv);
          display.textContent = "Executed: " + mv;
        });
      });

      function execAlg(stepMode) {
        var input = $("#nt-alg");
        var raw = input.value.trim();
        if (!raw) { status.textContent = "Type an algorithm first."; return; }
        // expand (X)n and [X]n repetitions
        var expanded = expandReps(raw);
        var tokens = ES.parseAlg(expanded);
        if (!tokens.length) { status.textContent = "No valid moves found. Use R U F B L D, ', 2, M E S, x y z, r u f d b."; return; }
        status.textContent = "Executing " + tokens.length + " moves…";
        tokens.forEach(function (t, i) {
          setTimeout(function () {
            cube.doMove(t.raw);
            display.textContent = "Executing: " + t.raw + "  (" + (i + 1) + "/" + tokens.length + ")";
            if (i === tokens.length - 1) status.textContent = "Done — " + tokens.length + " moves executed.";
          }, i * (stepMode ? cube.speed * 2 : 0));
        });
      }
      $("#nt-go").addEventListener("click", function () { execAlg(false); });
      $("#nt-step").addEventListener("click", function () { execAlg(true); });
      $("#nt-pause").addEventListener("click", function () {
        cube.queue = [];
        status.textContent = "Queue cleared.";
      });
      $("#nt-alg").addEventListener("keydown", function (e) {
        if (e.key === "Enter") execAlg(false);
      });
    }

    function expandReps(str) {
      // handle (moves)Nx and (moves)xN patterns, simple iterative
      var prev;
      var out = str;
      for (var iter = 0; iter < 4; iter++) {
        prev = out;
        out = out.replace(/\(([^()]+)\)\s*[x×]?\s*(\d+)/g, function (m, inner, n) {
          return new Array(parseInt(n, 10) + 1).join(inner + " ");
        });
        if (out === prev) break;
      }
      return out;
    }
  }

  document.addEventListener("DOMContentLoaded", render);
})();
