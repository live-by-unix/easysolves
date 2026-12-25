/* EasySolves — Course data, part H: Other Puzzles */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "other-puzzles",
    title: "Other Puzzles",
    level: "beginner",
    summary: "Beyond the 3×3: 2×2, 4×4–7×7, Pyraminx, Megaminx, Skewb, Square-1, and Clock — methods and strategies.",
    lessons: [
      {
        id: "puzzle-2x2",
        title: "2×2 Cube",
        summary: "The corner-only cube — simplest speedcube and great training tool.",
        body: `
<p>The <strong>2×2</strong> (Pocket Cube) has only 8 corner pieces — no edges or centers to track. It's the simplest twisty puzzle and an excellent training tool for finger tricks and turning speed.</p>
<h3>Solving method</h3>
<ol>
<li><strong>White cross equivalent:</strong> Solve the first layer by pairing corners — actually, 2×2 solves in layers like a simplified 3×3.</li>
<li><strong>First layer:</strong> Solve four corners around one color.</li>
<li><strong>Second layer:</strong> Orient and permute remaining corners — simpler than 3×3 last layer.</li>
</ol>
<h3>Notation differences</h3>
<p>2×2 uses the same face-turn notation as 3×3, but rotations (<span class="alg">x</span>, <span class="alg">y</span>, <span class="alg">z</span>) are more common since there are no fixed centers to orient by.</p>
<h3>Why learn 2×2?</h3>
<ul>
<li><strong>Finger trick training:</strong> Fewer pieces = faster turns = better TPS.</li>
<li><strong>Warm-up:</strong> Many cubers use 2×2 as a warm-up before 3×3.</li>
<li><strong>Beginner-friendly:</strong> Simpler than 3×3 — good first speedcube.</li>
<li><strong>Competition event:</strong> WCA sanctions 2×2 as its own event.</li>
</ul>
`,
        quiz: [
          { q: "A 2×2 has how many pieces?", options: ["8 corners only", "26 pieces", "12 edges", "6 centers"], answer: 0 },
          { q: "2×2 is good for…", options: ["Finger trick training", "Learning notation", "Big cube methods", "PLL practice"], answer: 0 }
        ]
      },
      {
        id: "puzzle-4x4",
        title: "4×4 Cube (Rubik's Revenge)",
        summary: "The first 'big cube' — introduces parity and center-building challenges.",
        body: `
<p>The <strong>4×4</strong> (Rubik's Revenge) has 56 pieces — four times the 3×3's complexity. It introduces two new concepts: <strong>parity</strong> and <strong>center building</strong>.</p>
<h3>Key differences from 3×3</h3>
<ul>
<li><strong>No fixed centers:</strong> Centers must be built — solve 2×2 color blocks first.</li>
<li><strong>Edge pairing:</strong> 24 edges come in pairs; match them before treating as single edges.</li>
<li><strong>Parity:</strong> The cube can reach states impossible on 3×3 — requires special algorithms.</li>
</ul>
<h3>Solving method (beginner)</h3>
<ol>
<li><strong>Centers:</strong> Build six 2×2 color centers.</li>
<li><strong>Edges:</strong> Pair all 24 edges into 12 matched pairs.</li>
<li><strong>Reduce to 3×3:</strong> Treat paired edges as single edges, solve like 3×3.</li>
<li><strong>Parity fix:</strong> If needed, apply parity algorithm before last layer.</li>
</ol>
<h3>Parity explained</h3>
<p><strong>Parity</strong> occurs when the 4×4 reaches a state that looks like a 3×3 but has an impossible piece arrangement — e.g., a single edge flip or corner swap. This happens because edge pairs can be swapped independently. Parity algorithms fix these states.</p>
<div class="callout warn"><div class="callout-title">Common mistake</div>Trying to solve 4×4 like a 3×3 without pairing edges first. Always pair edges before reducing to 3×3 method.</div>
`,
        quiz: [
          { q: "4×4 introduces which new concept?", options: ["Parity", "Slice moves", "Wide moves", "Cube rotations"], answer: 0 },
          { q: "Parity occurs because…", options: ["Edge pairs can be swapped independently", "Centers are fixed", "Corners move faster", "The cube is bigger"], answer: 0 }
        ]
      },
      {
        id: "puzzle-5x5-7x7",
        title: "5×5, 6×6, and 7×7 Cubes",
        summary: "Big cubes: center-building methods, parity types, and why they take hours to learn.",
        body: `
<p>Cubes larger than 4×4 follow the same principles but with increasing complexity. The 5×5 (Professor's Cube), 6×6, and 7×7 (Sevën) are WCA events for the dedicated.</p>
<h3>Common solving approach</h3>
<ol>
<li><strong>Centers:</strong> Build all six centers as 3×3 (or larger) color blocks.</li>
<li><strong>Edges:</strong> Pair all edge pieces into matched pairs.</li>
<li><strong>Reduce to 3×3:</strong> Treat paired pieces as single pieces, solve like 3×3.</li>
<li><strong>Parity fixes:</strong> Apply parity algorithms as needed.</li>
</ol>
<h3>Parity types on big cubes</h3>
<ul>
<li><strong>Single edge flip:</strong> One edge pair is flipped — needs parity algorithm.</li>
<li><strong>Single corner swap:</strong> Two corners swapped — impossible on 3×3, needs fix.</li>
<li><strong>Double parity:</strong> Both edge and corner parity simultaneously.</li>
</ul>
<h3>Notation differences</h3>
<p>Big cubes use the same face-turn notation but add <strong>slice moves</strong> for inner layers. Wide moves (<span class="alg">r</span>, <span class="alg">u</span>) become more common. Some cubers use <span class="alg">3r</span> for triple-wide turns.</p>
<h3>Difficulty assessment</h3>
<ul>
<li><strong>5×5:</strong> Learnable after 4×4 — similar concepts, more pieces.</li>
<li><strong>6×6/7×7:</strong> Specialized methods; few cubers compete seriously.</li>
<li><strong>Time investment:</strong> Months to learn, years to master.</li>
</ul>
`,
        quiz: [
          { q: "5×5 is also called…", options: ["Professor's Cube", "Rubik's Revenge", "Sevën", "Pocket Cube"], answer: 0 },
          { q: "Big cubes require…", options: ["Center building and edge pairing", "Only OLL/PLL", "No parity fixes", "Different notation entirely"], answer: 0 }
        ]
      },
      {
        id: "puzzle-pyraminx",
        title: "Pyraminx",
        summary: "The tetrahedral puzzle — solve by turning tips toward matching faces.",
        body: `
<p>The <strong>Pyraminx</strong> is a tetrahedron (pyramid) with 4 faces. It's one of the most popular non-cube puzzles and a WCA event.</p>
<h3>Structure</h3>
<ul>
<li><strong>4 corner pieces</strong> (tips) — like 2×2 corners.</li>
<li><strong>6 edge pieces</strong> — between tips.</li>
<li><strong>4 face centers</strong> — fixed relative to each other.</li>
</ul>
<h3>Solving method</h3>
<ol>
<li><strong>First tip:</strong> Solve one tip by turning it to match its adjacent colors.</li>
<li><strong>Second tip:</strong> Solve a second tip, working around the pyramid.</li>
<li><strong>Edges:</strong> Pair edge pieces to match their colors.</li>
<li><strong>Last tip + edges:</strong> Finish remaining pieces.</li>
</ol>
<h3>Notation</h3>
<p>Pyraminx uses different notation: <span class="alg">U</span>, <span class="alg">R</span>, <span class="alg">L</span>, <span class="alg">B</span> for tip turns, and lowercase for edge turns. Learn the specific notation for your puzzle model.</p>
<h3>Why learn Pyraminx?</h3>
<ul>
<li><strong>Fast to learn:</strong> Simpler than 3×3 — good second puzzle.</li>
<li><strong>Different skills:</strong> Teaches spatial reasoning on a non-cube shape.</li>
<li><strong>Competition event:</strong> WCA sanctions Pyraminx.</li>
<li><strong>Fun factor:</strong> The shape-changing mechanic is satisfying.</li>
</ul>
`,
        quiz: [
          { q: "Pyraminx is shaped like…", options: ["A tetrahedron", "A cube", "A dodecahedron", "A square"], answer: 0 },
          { q: "Pyraminx has how many faces?", options: ["4", "6", "8", "12"], answer: 0 }
        ]
      },
      {
        id: "puzzle-megaminx",
        title: "Megaminx",
        summary: "The 12-faced dodecahedron — the 'big brother' of the cube with 50 pieces.",
        body: `
<p>The <strong>Megaminx</strong> is a dodecahedron (12 faces) with 50 pieces — twice the complexity of a 3×3. It's the ultimate test of twisty-puzzle skills.</p>
<h3>Structure</h3>
<ul>
<li><strong>12 faces</strong> (vs. 6 on cube)</li>
<li><strong>50 pieces:</strong> 12 centers, 30 edges, 8 corners</li>
<li><strong>Notation:</strong> Each face has its own letter (U, R, F, D, L, B, plus 6 more for the extra faces)</li>
</ul>
<h3>Solving approach</h3>
<ol>
<li><strong>Centers:</strong> Solve all 12 centers first.</li>
<li><strong>Edges:</strong> Pair and insert edges.</li>
<li><strong>Corners:</strong> Solve corner pieces.</li>
<li><strong>Last layer:</strong> Finish with OLL/PLL variants.</li>
</ol>
<h3>Difficulty assessment</h3>
<ul>
<li><strong>Learning curve:</strong> Steep — requires learning new notation and patterns.</li>
<li><strong>Time to learn:</strong> Weeks to months for basic solving.</li>
<li><strong>Competition event:</strong> WCA sanctions Megaminx.</li>
<li><strong>Who should try:</strong> Experienced cubers looking for a new challenge.</li>
</ul>
`,
        quiz: [
          { q: "Megaminx has how many faces?", options: ["12", "6", "8", "4"], answer: 0 },
          { q: "Megaminx has how many pieces?", options: ["50", "26", "56", "98"], answer: 0 }
        ]
      },
      {
        id: "puzzle-skewb",
        title: "Skewb",
        summary: "The cube that turns on diagonals — solve by orienting corners first.",
        body: `
<p>The <strong>Skewb</strong> looks like a cube but turns on diagonals — each face turn rotates a corner, not a layer. This creates unique solving challenges.</p>
<h3>Structure</h3>
<ul>
<li><strong>8 corner pieces</strong> — like 2×2 but with diagonal turns.</li>
<li><strong>6 center pieces</strong> — can move relative to each other.</li>
<li><strong>12 edge pieces</strong> — between corners.</li>
</ul>
<h3>Solving method</h3>
<ol>
<li><strong>Orient corners:</strong> First, orient all corner pieces (make colors face correct directions).</li>
<li><strong>Permute corners:</strong> Put corners in correct positions.</li>
<li><strong>Centers:</strong> Solve center pieces.</li>
<li><strong>Edges:</strong> Finish edge pieces.</li>
</ol>
<h3>Notation differences</h3>
<p>Skewb uses its own notation: <span class="alg">R</span>, <span class="alg">U</span>, <span class="alg">F</span>, <span class="alg">L</span>, <span class="alg">B</span>, <span class="alg">D</span> for diagonal turns. The notation is counterintuitive — learn it carefully.</p>
`,
        quiz: [
          { q: "Skewb turns on…", options: ["Diagonals", "Layers", "Faces", "Edges"], answer: 0 },
          { q: "Skewb solving starts with…", options: ["Orienting corners", "Solving cross", "Edge pairing", "Center building"], answer: 0 }
        ]
      },
      {
        id: "puzzle-square1",
        title: "Square-1",
        summary: "The shape-shifting puzzle — layers can reshape the square.",
        body: `
<p>The <strong>Square-1</strong> is unique — its layers can shift, changing the puzzle's shape. It looks like a cube but can become rectangles, parallelograms, or other shapes during solving.</p>
<h3>Structure</h3>
<ul>
<li><strong>3 layers</strong> that can shift horizontally and vertically.</li>
<li><strong>Shape changes:</strong> Layers can be offset, creating non-square shapes.</li>
<li><strong>Notation:</strong> Uses numbers and directions — <span class="alg">/</span>, <span class="alg">\\</span>, <span class="alg">(</span>, <span class="alg">)</span> for layer shifts.</li>
</ul>
<h3>Solving approach</h3>
<ol>
<li><strong>Restore shape:</strong> First, return all layers to square shape.</li>
<li><strong>Reduce to 3×3-like state:</strong> Once shaped, solve like a cube.</li>
<li><strong>CO/EO state:</strong> Corner orientation and edge orientation steps.</li>
</ol>
<h3>Difficulty assessment</h3>
<p>Square-1 is notoriously difficult — complex notation, shape management, and unique algorithms. Most cubers never attempt it competitively.</p>
`,
        quiz: [
          { q: "Square-1's unique feature is…", options: ["Layers can change shape", "Fixed centers", "Only corners", "No notation"], answer: 0 },
          { q: "Square-1 solving starts with…", options: ["Restoring square shape", "Solving cross", "Edge pairing", "Center building"], answer: 0 }
        ]
      },
      {
        id: "puzzle-clock",
        title: "Clock puzzle",
        summary: "The 9-clock puzzle — align all clocks by turning pins and faces.",
        body: `
<p>The <strong>Clock</strong> is a flat puzzle with 9 clock faces. The goal: make all clocks show 12 o'clock. It's unique — you turn pins (up/down) and clock faces (clockwise/counterclockwise).</p>
<h3>Structure</h3>
<ul>
<li><strong>9 clocks</strong> arranged in 3×3 grid.</li>
<li><strong>4 pins</strong> between clocks — turn up/down to enable face turns.</li>
<li><strong>Goal:</strong> All clocks at 12:00.</li>
</ul>
<h3>Solving approach</h3>
<ol>
<li><strong>Find pins:</strong> Identify which pins are up (enabling face turns).</li>
<li><strong>Turn faces:</strong> Rotate clock faces to move toward 12:00.</li>
<li><strong>Turn pins:</strong> Change which faces can move.</li>
<li><strong>Repeat:</strong> Cycle through pin and face turns until solved.</li>
</ol>
<h3>Notation</h3>
<p>Clock uses minimal notation: numbers for clocks (1–9), <span class="alg">UR</span>/<span class="alg">DR</span> for up/down pin turns, and face turn directions.</p>
`,
        quiz: [
          { q: "The Clock puzzle has…", options: ["9 clock faces", "6 faces", "12 faces", "4 faces"], answer: 0 },
          { q: "The goal is to make all clocks show…", options: ["12 o'clock", "6 o'clock", "3 o'clock", "9 o'clock"], answer: 0 }
        ]
      },
      {
        id: "puzzle-comparison",
        title: "Puzzle comparison and choosing your next challenge",
        summary: "How different puzzles compare in difficulty, learning curve, and appeal.",
        body: `
<p>After mastering 3×3, which puzzle should you try next? Here's a comparison:</p>
<table>
<tr><th>Puzzle</th><th>Difficulty</th><th>Learning time</th><th>Speed potential</th><th>Best for</th></tr>
<tr><td><strong>2×2</strong></td><td>Easy</td><td>Days</td><td>Sub-1 sec</td><td>Warm-up, finger tricks</td></tr>
<tr><td><strong>Pyraminx</strong></td><td>Easy-Medium</td><td>Week</td><td>Sub-5 sec</td><td>Different shape</td></tr>
<tr><td><strong>4×4</strong></td><td>Medium</td><td>Month</td><td>Sub-30 sec</td><td>Big cube challenge</td></tr>
<tr><td><strong>Skewb</strong></td><td>Medium</td><td>Week</td><td>Sub-10 sec</td><td>Diagonal turns</td></tr>
<tr><td><strong>5×5</strong></td><td>Hard</td><td>Months</td><td>Sub-60 sec</td><td>Serious big cube</td></tr>
<tr><td><strong>Megaminx</strong></td><td>Very hard</td><td>Months</td><td>Sub-60 sec</td><td>Ultimate challenge</td></tr>
<tr><td><strong>Square-1</strong></td><td>Very hard</td><td>Months</td><td>Niche</td><td>Shape-shifting</td></tr>
<tr><td><strong>Clock</strong></td><td>Hard</td><td>Month</td><td>Sub-10 sec</td><td>Unique mechanics</td></tr>
</table>
<h3>Recommendations</h3>
<ul>
<li><strong>Next easiest:</strong> 2×2 or Pyraminx — quick wins.</li>
<li><strong>Most popular:</strong> 4×4 — extends 3×3 skills.</li>
<li><strong>Most different:</strong> Pyraminx or Megaminx — new spatial challenges.</li>
<li><strong>Most unique:</strong> Square-1 or Clock — completely different mechanics.</li>
</ul>
`,
        quiz: [
          { q: "The easiest next puzzle after 3×3 is…", options: ["2×2 or Pyraminx", "Megaminx", "Square-1", "7×7"], answer: 0 },
          { q: "The hardest puzzle to learn is…", options: ["Square-1 or Megaminx", "2×2", "Pyraminx", "Clock"], answer: 0 }
        ]
      }
    ]
  });
})();
