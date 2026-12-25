/* EasySolves — interactive 3D Rubik's cube (Three.js)
   Coordinate system: +x right, +y up, +z front(toward viewer).
   Color scheme (Western opposites): U=white D=yellow F=green B=blue R=red L=orange.
*/
(function () {
  "use strict";

  var COLORS = {
    px: 0xc41e3a, nx: 0xff5800,   // R red, L orange
    py: 0xf5f5f5, ny: 0xffd21f,   // U white, D yellow
    pz: 0x00a651, nz: 0x1d4ed8    // F green, B blue
  };
  var COLOR_NAMES = { px: "R", nx: "L", py: "U", ny: "D", pz: "F", nz: "B" };

  /* Turn table: axis vector, angle for a clockwise quarter turn (right-hand rule about axis),
     layer selector for each face, and wide/slice/rotation definitions. */
  var FACES = {
    R: { axis: "x", coord: 1,  angle: -Math.PI / 2, wide: 0 },
    L: { axis: "x", coord: -1, angle: Math.PI / 2,  wide: 0 },
    U: { axis: "y", coord: 1,  angle: -Math.PI / 2, wide: 0 },
    D: { axis: "y", coord: -1, angle: Math.PI / 2,  wide: 0 },
    F: { axis: "z", coord: 1,  angle: -Math.PI / 2, wide: 0 },
    B: { axis: "z", coord: -1, angle: Math.PI / 2,  wide: 0 }
  };
  // slice moves: axis + coord of middle layer + angle (M follows L, E follows D, S follows F)
  var SLICES = {
    M: { axis: "x", coord: 0, angle: Math.PI / 2 },
    E: { axis: "y", coord: 0, angle: Math.PI / 2 },
    S: { axis: "z", coord: 0, angle: -Math.PI / 2 }
  };
  // whole-cube rotations: axis + angle (x like R, y like U, z like F)
  var ROTS = {
    x: { axis: "x", angle: -Math.PI / 2 },
    y: { axis: "y", angle: -Math.PI / 2 },
    z: { axis: "z", angle: -Math.PI / 2 }
  };

  function axisVec(a) {
    return a === "x" ? { x: 1, y: 0, z: 0 } : a === "y" ? { x: 0, y: 1, z: 0 } : { x: 0, y: 0, z: 1 };
  }

  var instances = [];

  function CubeWidget(container, opts) {
    opts = opts || {};
    this.container = container;
    this.size = opts.size || 3;
    this.speed = opts.speed || 180; // ms per quarter turn
    this.onMove = opts.onMove || null;
    this.queue = [];
    this.busy = false;
    this.scrambled = false;
    this._initTHREE();
    instances.push(this);
  }

  CubeWidget.prototype._initTHREE = function () {
    var self = this;
    var stage = document.createElement("div");
    stage.className = "cube-stage";
    this.container.appendChild(stage);

    var width = stage.clientWidth || 320;

    // Dynamic import of three (works from file:// and http)
    import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js")
      .then(function (THREE) {
        self.THREE = THREE;
        self._build(THREE, stage, width);
      })
      .catch(function (err) {
        stage.innerHTML =
          '<div class="empty-state"><div class="big">🧊</div>' +
          '<p>3D cube unavailable (could not load Three.js). Check your connection.</p></div>';
        console.error("CubeWidget: three.js load failed", err);
      });
  };

  CubeWidget.prototype._build = function (THREE, stage, width) {
    var self = this;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(3.1, 2.9, 3.6);
    camera.lookAt(0, 0, 0);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    stage.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    var dir = new THREE.DirectionalLight(0xffffff, 0.6);
    dir.position.set(4, 8, 6);
    scene.add(dir);

    var cubeGroup = new THREE.Group();
    scene.add(cubeGroup);
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.cubeGroup = cubeGroup;
    this.cubies = [];

    this._buildCubies(THREE, cubeGroup);
    this._bindInput(THREE, renderer.domElement);
    this._resize(stage);

    var ro = new ResizeObserver(function () { self._resize(stage); });
    ro.observe(stage);

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      self._tick(THREE, clock.getDelta());
      renderer.render(scene, camera);
    }
    animate();
  };

  CubeWidget.prototype._resize = function (stage) {
    if (!this.renderer) return;
    var w = stage.clientWidth || 320;
    var h = stage.clientHeight || w;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  CubeWidget.prototype._buildCubies = function (THREE, parent) {
    var geo = new THREE.BoxGeometry(0.94, 0.94, 0.94);
    var n = this.size;
    var half = (n - 1) / 2;
    var black = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5, metalness: 0.05 });
    var mats = {};
    Object.keys(COLORS).forEach(function (k) {
      mats[k] = new THREE.MeshStandardMaterial({
        color: COLORS[k], roughness: 0.32, metalness: 0.05
      });
    });

    for (var x = -half; x <= half; x++) {
      for (var y = -half; y <= half; y++) {
        for (var z = -half; z <= half; z++) {
          if (x === 0 && y === 0 && z === 0) continue; // core
          var faceMats = [black, black, black, black, black, black];
          // order: +x,-x,+y,-y,+z,-z
          var stickers = [];
          if (x === half) stickers.push("px");
          if (x === -half) stickers.push("nx");
          if (y === half) stickers.push("py");
          if (y === -half) stickers.push("ny");
          if (z === half) stickers.push("pz");
          if (z === -half) stickers.push("nz");
          // For inner cubies on big cubes this only paints outer stickers — acceptable
          // for the 3×3 widget; size>3 hides inner pieces anyway (not supported visually).
          stickers.forEach(function (s) {
            var idx = { px: 0, nx: 1, py: 2, ny: 3, pz: 4, nz: 5 }[s];
            faceMats[idx] = mats[s];
          });
          var mesh = new THREE.Mesh(geo, faceMats);
          mesh.position.set(x, y, z);
          mesh.userData = { x: x, y: y, z: z };
          parent.add(mesh);
          this.cubies.push(mesh);
        }
      }
    }
    // scale group so cube fills stage
    var s = 1 / n;
    parent.scale.set(s, s, s);
    parent.userData.scale = s;
  };

  /* ---------- Input: drag to orbit ---------- */
  CubeWidget.prototype._bindInput = function (THREE, el) {
    var self = this;
    var dragging = false, px = 0, py = 0, moved = 0;
    var theta = 0.6, phi = 0.9, radius = 5.4;
    var targetTheta = theta, targetPhi = phi;

    function applyCam() {
      var sp = Math.sin(phi), cp = Math.cos(phi);
      self.camera.position.set(
        radius * sp * Math.sin(theta),
        radius * cp,
        radius * sp * Math.cos(theta)
      );
      self.camera.lookAt(0, 0, 0);
    }
    applyCam();

    el.addEventListener("pointerdown", function (e) {
      dragging = true; moved = 0; px = e.clientX; py = e.clientY;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - px, dy = e.clientY - py;
      moved += Math.abs(dx) + Math.abs(dy);
      px = e.clientX; py = e.clientY;
      targetTheta += dx * 0.008;
      targetPhi = Math.max(0.15, Math.min(Math.PI - 0.15, targetPhi - dy * 0.008));
    });
    el.addEventListener("pointerup", function (e) {
      dragging = false;
      if (moved < 6) self._tap(e);
    });

    // smooth orbit
    this._orbit = function () {
      theta += (targetTheta - theta) * 0.18;
      phi += (targetPhi - phi) * 0.18;
      applyCam();
    };

    // Tap on a cubie face -> infer face turn. Compute cubie under tap via raycast.
    var raycaster = new THREE.Raycaster();
    var mouse = new THREE.Vector2();
    this._tap = function (e) {
      var rect = el.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, self.camera);
      var hits = raycaster.intersectObjects(self.cubeGroup.children, false);
      if (!hits.length) return;
      var hit = hits[0];
      var n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
      var axis = Math.abs(n.x) > 0.5 ? "x" : Math.abs(n.y) > 0.5 ? "y" : "z";
      var sign = n[axis] >= 0 ? 1 : -1;
      var face = (axis === "x" ? (sign > 0 ? "R" : "L") : axis === "y" ? (sign > 0 ? "U" : "D") : (sign > 0 ? "F" : "B"));
      // clockwise as viewed on that face == sign of face normal? Face turn direction:
      // clockwise looking at face = our FACES table 'angle' for mod=1.
      self.doMove(face);
    };
  };

  /* ---------- Move execution ---------- */
  CubeWidget.prototype._anim = null;
  CubeWidget.prototype._tick = function () {
    if (this._orbit) this._orbit();
    if (this._anim) {
      var a = this._anim;
      a.t += 16.7 / a.dur;
      if (a.t >= 1) {
        a.t = 1;
        this._finishTurn(a);
      } else {
        var e = a.t < 0.5 ? 2 * a.t * a.t : 1 - Math.pow(-2 * a.t + 2, 2) / 2; // easeInOutQuad
        var ang = a.from + (a.to - a.from) * e;
        a.group.quaternion.setFromAxisAngle(a.axisVec, ang);
      }
    }
  };

  CubeWidget.prototype._queueTurn = function (def) {
    var self = this;
    this.queue.push(def);
    if (!this.busy) this._next();
  };

  CubeWidget.prototype._next = function () {
    if (!this.queue.length) { this.busy = false; return; }
    this.busy = true;
    var def = this.queue.shift();
    this._startTurn(def);
  };

  CubeWidget.prototype._startTurn = function (def) {
    var THREE = this.THREE;
    var axisName = def.axis;
    var vec = new THREE.Vector3(axisName === "x" ? 1 : 0, axisName === "y" ? 1 : 0, axisName === "z" ? 1 : 0);
    var group = new THREE.Group();
    var affected = [];

    this.cubies.forEach(function (c) {
      var p = c.userData;
      var onLayer =
        def.layer === "all" ? true :
        def.layer === "wide+" ? p[axisName] >= 0 :
        def.layer === "wide-" ? p[axisName] <= 0 :
        p[axisName] === def.layer;
      if (onLayer) {
        // compensate parent scale when re-adding to group
        group.add(c);
        affected.push(c);
      }
    });

    // group lives inside scaled cubeGroup; cubie local coords unchanged.
    this.cubeGroup.add(group);

    var angle = def.angle; // radians, may be ±90 or π
    var dur = this.speed * (Math.abs(angle) / (Math.PI / 2));
    this._anim = {
      group: group, axisVec: vec, from: 0, to: angle, t: 0, dur: dur,
      affected: affected, def: def
    };
    // shift queue wait: _tick finishes turn then calls _next
    var self = this;
    var origFinish = this._finishTurn.bind(this);
    this._finishTurn = function (a) {
      origFinish(a);
      self._finishTurn = origFinish;
      setTimeout(function () { self._next(); }, 0);
    };
  };

  CubeWidget.prototype._finishTurn = function (a) {
    var THREE = this.THREE;
    var q = new THREE.Quaternion().setFromAxisAngle(a.axisVec, a.to);
    a.affected.forEach(function (c) {
      // bake rotation into cubie
      c.quaternion.premultiply(q);
      c.position.applyAxisAngle(a.axisVec, a.to);
      // snap position to integer grid (rounding errors)
      c.userData.x = Math.round(c.position.x);
      c.userData.y = Math.round(c.position.y);
      c.userData.z = Math.round(c.position.z);
      c.position.set(c.userData.x, c.userData.y, c.userData.z);
      this.cubeGroup.add(c);
    }, this);
    a.group.parent && a.group.parent.remove(a.group);
    this._anim = null;
    if (this.onMove) this.onMove(a.def.label || "");
  };

  /* ---------- Public API ---------- */
  CubeWidget.prototype.doMove = function (token) {
    var parsed = ES.parseAlg(token)[0];
    if (!parsed) return;
    var ch = parsed.face;           // original case preserved
    var face = ch.toUpperCase();
    var mod = parsed.mod;
    if (mod === 2) {
      // double turn = two quarter turns queued
      this.doMove(face);
      this.doMove(face);
      return;
    }
    var def;
    if (ch === ch.toLowerCase() && "rufdlb".indexOf(ch) !== -1) {
      // lowercase wide move: same direction as the uppercase face, on the
      // two layers adjacent to that face (r/u/f -> positive side, d/l/b -> negative)
      var wf = { r: "R", l: "L", u: "U", d: "D", f: "F", b: "B" }[ch];
      var fd = FACES[wf];
      var layer = (ch === "l" || ch === "b" || ch === "d") ? "wide-" : "wide+";
      def = { axis: fd.axis, layer: layer, angle: fd.angle * mod, label: token };
    } else if (FACES[face]) {
      var f = FACES[face];
      def = { axis: f.axis, layer: f.coord, angle: f.angle * mod, label: token };
    } else if (SLICES[face]) {
      var s = SLICES[face];
      def = { axis: s.axis, layer: s.coord, angle: s.angle * mod, label: token };
    } else if (ROTS[ch]) {
      var r = ROTS[ch];
      def = { axis: r.axis, layer: "all", angle: r.angle * mod, label: token };
    } else {
      return;
    }
    this._queueTurn(def);
  };

  CubeWidget.prototype.executeAlg = function (alg) {
    var self = this;
    var tokens = ES.parseAlg(alg);
    tokens.forEach(function (t) {
      setTimeout(function () { self.doMove(t.raw); }, 0);
    });
    // sequential queue handles ordering since doMove enqueues
  };

  CubeWidget.prototype.scramble = function (n) {
    n = n || 20;
    var faces = ["R", "L", "U", "D", "F", "B"];
    var seq = [];
    var lastAxis = "";
    while (seq.length < n) {
      var f = faces[Math.floor(Math.random() * 6)];
      var axis = { R: "x", L: "x", U: "y", D: "y", F: "z", B: "z" }[f];
      if (axis === lastAxis) continue;
      lastAxis = axis;
      var mod = ["", "'", "2"][Math.floor(Math.random() * 3)];
      seq.push(f + mod);
    }
    this.executeAlg(seq.join(" "));
    this.scrambled = true;
    return seq.join(" ");
  };

  CubeWidget.prototype.reset = function () {
    // Rebuild cubies
    var self = this;
    this.cubies.forEach(function (c) { self.cubeGroup.remove(c); });
    this.cubies = [];
    this.queue = [];
    this.busy = false;
    this._buildCubies(this.THREE, this.cubeGroup);
    this.scrambled = false;
  };

  /* ---------- Auto-mount ---------- */
  function mountAll(root) {
    (root || document).querySelectorAll("[data-cube]").forEach(function (el) {
      if (el._cube) return;
      var opts = {};
      if (el.dataset.scramble) opts.autoscramble = true;
      var cube = new CubeWidget(el, opts);
      el._cube = cube;
      if (el.dataset.scramble) {
        // scramble once three.js is ready
        var iv = setInterval(function () {
          if (cube.THREE && cube.cubies.length) {
            clearInterval(iv);
            cube.scramble(parseInt(el.dataset.scramble, 10) || 20);
          }
        }, 100);
      }
    });
  }

  window.CubeWidget = CubeWidget;
  window.mountCubes = mountAll;
  document.addEventListener("DOMContentLoaded", function () { mountAll(document); });
})();
