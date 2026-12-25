/* EasySolves — Course data, part B: Cube Notation */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "cube-notation",
    title: "Cube Notation",
    level: "beginner",
    summary: "The complete language of cubing: face turns, slices, rotations, and how to read algorithms.",
    lessons: [
      {
        id: "face-turns",
        title: "Face turns: R, L, U, D, F, B",
        summary: "The six basic moves — and which way is 'clockwise'.",
        body: `
<p>Cube notation is the language every algorithm is written in. Master it and you can read any algorithm; ignore it and you're memorizing meaningless strings.</p>
<h3>The six faces</h3>
<p><strong>R</strong> = Right, <strong>L</strong> = Left, <strong>U</strong> = Up, <strong>D</strong> = Down, <strong>F</strong> = Front, <strong>B</strong> = Back. Each letter names a face — and turning that letter means rotating the layer containing that face.</p>
<h3>Clockwise direction</h3>
<p>A plain letter means a <strong>90° clockwise turn</strong> — but "clockwise" is defined looking <em>directly at that face</em>:</p>
<ul>
<li><span class="alg">R</span> — turn the right face clockwise as you look at the right side.</li>
<li><span class="alg">U</span> — turn the top face clockwise as you look down at it.</li>
<li><span class="alg">F</span> — turn the front face clockwise as you look at it.</li>
<li><span class="alg">D</span> — turn the bottom face clockwise as you look <em>up</em> at it (from below).</li>
</ul>
<div class="callout warn"><div class="callout-title">The classic confusion</div>D and B are the two people mess up. For <span class="alg">D</span>, imagine looking at the bottom face from underneath, then turning clockwise. For <span class="alg">B</span>, look at the back face from behind the cube.</div>
<h3>Practice drill</h3>
<p>Do each move once and say its name aloud: <span class="alg">R L U D F B</span>. Then try <span class="alg">R' L' U' D' F' B'</span> (counterclockwise — covered next lesson). Use the <a href="pages/notation.html">notation trainer</a> to check your cube after each move.</p>
`,
        quiz: [
          { q: "A plain 'R' means…", options: ["Right face 90° clockwise looking at it", "Right face 90° counterclockwise", "Whole cube right", "Right slice"], answer: 0 },
          { q: "Clockwise for D is defined looking…", options: ["Up at the bottom face", "Down at the top", "From the front", "From the right"], answer: 0 }
        ]
      },
      {
        id: "primes-and-doubles",
        title: "Primes, doubles, and half turns",
        summary: "Counterclockwise turns, 180° turns, and the ' prime notation.",
        body: `
<h3>The prime symbol '</h3>
<p>An apostrophe after a move means <strong>counterclockwise</strong>: <span class="alg">R'</span> is the right face turned 90° counterclockwise (looking at it). It's read "R prime."</p>
<h3>Double turns</h3>
<p>A <strong>2</strong> after a move means 180°: <span class="alg">R2</span> turns the right face twice — direction doesn't matter. Equivalently, <span class="alg">R2 = R R = R' R'</span>.</p>
<h3>Summary table</h3>
<table>
<tr><th>Notation</th><th>Meaning</th><th>Turns</th></tr>
<tr><td><span class="alg">R</span></td><td>Right, clockwise</td><td>1</td></tr>
<tr><td><span class="alg">R'</span></td><td>Right, counterclockwise</td><td>1</td></tr>
<tr><td><span class="alg">R2</span></td><td>Right, 180°</td><td>2</td></tr>
<tr><td><span class="alg">R2</span> (alt)</td><td>Same as <span class="alg">R R</span> or <span class="alg">R' R'</span></td><td>2</td></tr>
</table>
<h3>Reading algorithms</h3>
<p>Algorithms are written as space-separated moves: <span class="alg">R U R' U'</span> is four quarter turns. Each symbol is executed left to right. Parentheses and multipliers (covered later) let you repeat sequences compactly.</p>
<div class="callout tip"><div class="callout-title">Memory trick</div>A prime ' is "the other way." A 2 is "both ways at once" — it doesn't matter which direction you think of it.</div>
`,
        quiz: [
          { q: "What does R' mean?", options: ["Right face counterclockwise", "Right face 180°", "Right slice", "Repeat R"], answer: 0 },
          { q: "R2 is equivalent to…", options: ["R R or R' R'", "R' only", "R U", "Two separate R layers"], answer: 0 }
        ]
      },
      {
        id: "slice-moves",
        title: "Slice moves: M, E, S",
        summary: "The middle layers — and the lowercase letters that turn them.",
        body: `
<p>Between the outer faces are three <strong>middle slices</strong>, named by the axis they slice:</p>
<table>
<tr><th>Move</th><th>Layer</th><th>Direction</th></tr>
<tr><td><span class="alg">M</span></td><td>Middle layer between L and R (the "middle" slice)</td><td>Same direction as L</td></tr>
<tr><td><span class="alg">E</span></td><td>Middle layer between U and D (the "equator")</td><td>Same direction as D</td></tr>
<tr><td><span class="alg">S</span></td><td>Middle layer between F and B</td><td>Same direction as F</td></tr>
</table>
<h3>The direction rule</h3>
<p>Slice moves take their direction from a neighboring face: M follows L, E follows D, S follows F. So <span class="alg">M</span> turns the middle slice the same direction <span class="alg">L</span> would.</p>
<h3>Lowercase = wide moves</h3>
<p>Lowercase letters are sometimes used for wide moves — but usage varies by community. The modern convention (used by WCA and most of cubing) reserves lowercase for wide moves: <span class="alg">r</span> = <span class="alg">R</span> + <span class="alg">M</span> together, <span class="alg">u</span> = <span class="alg">U</span> + <span class="alg">E</span>, <span class="alg">f</span> = <span class="alg">F</span> + <span class="alg">S</span>. Wide moves appear mostly in big-cube notation; on 3×3 they're rare in beginner methods.</p>
<h3>When slices appear</h3>
<p>Slices show up in advanced F2L, some PLL algorithms, and big-cube solving. You don't need them for the beginner method, but recognize them when you see them.</p>
`,
        quiz: [
          { q: "M turns which layer?", options: ["The middle slice between L and R", "The middle of the cube diagonally", "Both middle layers", "The bottom layer"], answer: 0 },
          { q: "M's direction follows which face?", options: ["L", "R", "U", "F"], answer: 0 }
        ]
      },
      {
        id: "cube-rotations",
        title: "Cube rotations: x, y, z",
        summary: "Rotating the whole puzzle — not a layer — to set up better finger tricks.",
        body: `
<p>Lowercase <span class="alg">x</span>, <span class="alg">y</span>, <span class="alg">z</span> rotate the <strong>entire cube</strong> — every piece, not just one layer. They don't change the cube's solved state; they change your viewpoint.</p>
<table>
<tr><th>Move</th><th>What it does</th></tr>
<tr><td><span class="alg">x</span></td><td>Rotate whole cube around the R–L axis (like turning the right face direction)</td></tr>
<tr><td><span class="alg">y</span></td><td>Rotate around the U–D axis</td></tr>
<tr><td><span class="alg">z</span></td><td>Rotate around the F–B axis</td></tr>
</table>
<p>Primes and doubles work the same: <span class="alg">x'</span>, <span class="alg">y2</span>, <span class="alg">z'</span>.</p>
<h3>Why rotate?</h3>
<ul>
<li><strong>Finger tricks.</strong> Some moves are much faster from certain angles. Rotating lets you keep your fastest fingers on the turning faces.</li>
<li><strong>Setup.</strong> If an algorithm would be awkward, a rotation can make it fluid.</li>
<li><strong>Recognition.</strong> Turning the cube to bring the relevant case to the front improves accuracy.</li>
</ul>
<h3>Rotations cost time</h3>
<p>Every rotation is a physical movement that takes ~0.1–0.3 seconds. Good solvers minimize rotations — an entire lesson in <a href="pages/course.html?id=cfop-intermediate">Intermediate CFOP</a> is dedicated to it. Beginners shouldn't worry; learn the notation first.</p>
`,
        quiz: [
          { q: "x rotates the cube around which axis?", options: ["R–L axis", "U–D axis", "F–B axis", "Diagonal"], answer: 0 },
          { q: "Rotations change…", options: ["Your viewpoint only, not piece positions relative to core", "The solved state", "Piece colors", "Which algorithms work"], answer: 0 }
        ]
      },
      {
        id: "wide-and-lowercase",
        title: "Wide moves and lowercase notation",
        summary: "Two-layer turns like r, u, f — and why they matter for speed.",
        body: `
<p>A <strong>wide move</strong> turns two layers at once. Lowercase letters denote them:</p>
<table>
<tr><th>Wide</th><th>Equivalent</th></tr>
<tr><td><span class="alg">r</span></td><td><span class="alg">R M</span> (right + middle slice)</td></tr>
<tr><td><span class="alg">l</span></td><td><span class="alg">L' M'</span></td></tr>
<tr><td><span class="alg">u</span></td><td><span class="alg">U E'</span></td></tr>
<tr><td><span class="alg">d</span></td><td><span class="alg">D E</span></td></tr>
<tr><td><span class="alg">f</span></td><td><span class="alg">F S</span></td></tr>
<tr><td><span class="alg">b</span></td><td><span class="alg">B' S'</span></td></tr>
</table>
<h3>When wide moves help</h3>
<ul>
<li><strong>Fewer turns = faster TPS.</strong> A wide move does the work of two quarter turns in one motion.</li>
<li><strong>Smooth finger tricks.</strong> Wide moves often flow better than separate face+slice turns.</li>
<li><strong>Big cubes.</strong> On 4×4+, wide notation extends naturally to triple-wide and all-layer turns.</li>
</ul>
<h3>Caution</h3>
<p>Wide moves are easy to overuse. A bad wide can break your finger-trick flow. Learn them, but prefer standard notation until you know why a wide helps.</p>
`,
        quiz: [
          { q: "r is equivalent to…", options: ["R M together", "R only", "R L", "M only"], answer: 0 },
          { q: "Wide moves primarily help by…", options: ["Doing two layers' work in one motion", "Being required by WCA", "Turning the cube faster physically", "Avoiding rotations"], answer: 0 }
        ]
      },
      {
        id: "algorithms-and-sequences",
        title: "Reading algorithms: parentheses, repeats, commutators",
        summary: "How to parse any algorithm string — including the shorthand cubers actually use.",
        body: `
<h3>Basic structure</h3>
<p>An algorithm is a sequence of moves separated by spaces: <span class="alg">R U R' U' R' F R F'</span>. Read left to right, execute left to right.</p>
<h3>Parentheses and repetition</h3>
<p><strong>(R U R' U') × 6</strong> or <strong>(R U R' U')6</strong> means repeat the sequence six times. Some writers use <span class="alg">[R U R']</span> brackets — same idea.</p>
<h3>Commutators</h3>
<p>A <strong>commutator</strong> is <span class="alg">A B A' B'</span> — do A, then B, then undo A, then undo B. Commutators are how cubers construct algorithms: they isolate a specific piece change while minimizing side effects. Example: <span class="alg">R U R' U'</span> is a commutator that cycles three edges/corners.</p>
<h3>Conjugates</h3>
<p>A <strong>conjugate</strong> is <span class="alg">A B A'</span> — set up with A, do B, undo A. Conjugates move a known algorithm to a different location on the cube. If you know a PLL for one case, a conjugate adapts it to another.</p>
<h3>Practical reading tips</h3>
<ul>
<li>Scan the whole algorithm before starting — know the finger tricks you'll need.</li>
<li>Group moves mentally: <span class="alg">R U R'</span> is a trigger; <span class="alg">U'</span> resets.</li>
<li>Learn to recognize <span class="alg"> sexy move</span> (<span class="alg">R U R' U'</span>) — it's the most common building block in cubing.</li>
</ul>
<div class="callout tip"><div class="callout-title">Try it</div>Write <span class="alg">(R U R' U') × 6</span> out longhand and execute it on your cube. Then try <span class="alg">R U R' U' R' F R F'</span> — that's the beginner's "sexy move plus trigger" used in cross and F2L.</div>
`,
        quiz: [
          { q: "A commutator has the form…", options: ["A B A' B'", "A B B' A'", "A A A'", "A B C"], answer: 0 },
          { q: "(R U)3 means…", options: ["Repeat R U three times", "R U cubed", "Three separate algorithms", "R U R U R"], answer: 0 }
        ]
      },
      {
        id: "notation-trainer",
        title: "Notation trainer and drill",
        summary: "Use the interactive trainer to build notation fluency before learning algorithms.",
        body: `
<p>The <a href="pages/notation.html">Notation Trainer</a> is an interactive cube that executes any notation string you type or tap. Use it to:</p>
<ul>
<li>Verify your understanding of primes, doubles, slices, and rotations.</li>
<li>Slow down and inspect what each move does to pieces.</li>
<li>Drill random sequences until reading notation is automatic.</li>
</ul>
<h3>Recommended drills</h3>
<ol>
<li><strong>Single moves:</strong> Execute R, L, U, D, F, B and all primes/doubles. Predict the result before turning.</li>
<li><strong>Pairs:</strong> R U, R' U', M E, x y — learn how moves combine.</li>
<li><strong>Algorithms:</strong> Type beginner algorithms from the <a href="pages/course.html?id=beginner-lbl">Beginner method</a> and watch them execute.</li>
<li><strong>Speed reading:</strong> Set the trainer to scramble, then solve back — forces you to read notation backward.</li>
</ol>
<div class="callout"><div class="callout-title">Why this matters</div>Cubers who can read notation fluently learn new algorithms in minutes; those who can't spend hours memorizing. The notation trainer is the fastest way to build that fluency.</div>
`,
        quiz: [
          { q: "What's the best way to learn notation?", options: ["Execute moves on a real cube while reading", "Memorize the chart", "Skip it and memorize algorithms", "Only learn OLL notation"], answer: 0 },
          { q: "The notation trainer lets you…", options: ["Type any move sequence and see it executed", "Only view static diagrams", "Track competition times", "Scramble automatically"], answer: 0 }
        ]
      }
    ]
  });
})();
