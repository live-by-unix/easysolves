/* EasySolves — Course data, part A: Introduction to Cubing & Notation */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "intro-cubing",
    title: "Introduction to Cubing",
    level: "beginner",
    summary: "What speedcubing is, how the cube works, piece anatomy, and how to hold and handle your first cube.",
    lessons: [
      {
        id: "what-is-speedcubing",
        title: "What is speedcubing?",
        summary: "The sport of solving twisty puzzles against the clock.",
        body: `
<p><strong>Speedcubing</strong> is the hobby and competitive sport of solving twisty puzzles — most famously the 3×3 Rubik's Cube — as quickly as possible. A "twisty puzzle" is any puzzle made of pieces that rotate around an internal core. The most common event is the 3×3, but speedcubers also compete on 2×2, 4×4, 5×5, Pyraminx, Megaminx, Clock, and many more.</p>
<p>In a competition, you get one scramble, a short inspection time (usually 15 seconds), and then you solve the cube while a timer runs. Your time is measured to hundredths of a second. Fewer than 4,000 people in the world have broken 10 seconds on a 3×3; the world record is under 4 seconds.</p>
<h3>Why people speedcube</h3>
<ul>
<li><strong>It's a puzzle.</strong> Even untimed, a cube is a genuinely interesting logic puzzle.</li>
<li><strong>It's measurable.</strong> Times give you concrete feedback on improvement — rare in hobbies.</li>
<li><strong>It's social.</strong> Local meetups, online forums, and WCA competitions connect cubers worldwide.</li>
<li><strong>It's deep.</strong> Top solvers study algorithms, recognition, lookahead, and hardware tuning. There's always more to learn.</li>
</ul>
<h3>How times are measured</h3>
<p>Competition solving uses an average of multiple solves. The most common format is the <strong>Ao5</strong> (average of 5): you solve five cubes, drop the best and worst times, and average the remaining three. A <strong>single</strong> is one solve. Timers like csTimer handle all of this automatically — see the <a href="pages/timer.html">Timer page</a>.</p>
<div class="callout tip"><div class="callout-title">Try it now</div>Before learning any method, just scramble a cube and try to solve it however you can. It might take an hour — that's normal, and it's where everyone starts.</div>
`,
        quiz: [
          { q: "What does 'Ao5' mean?", options: ["Average of 5 solves (best and worst dropped)", "All 5 solves count equally", "Average of 50 solves", "A single timed attempt"], answer: 0 },
          { q: "What is a 'twisty puzzle'?", options: ["Any puzzle with rotating pieces around a core", "A 3×3 cube only", "A puzzle solved by twisting knobs", "A virtual puzzle"], answer: 0 }
        ]
      },
      {
        id: "history-of-the-cube",
        title: "History of the Rubik's Cube",
        summary: "From Ernő Rubik's teaching toy to a worldwide phenomenon and WCA-governed sport.",
        body: `
<h3>Ernő Rubik</h3>
<p>In 1974, Hungarian architecture professor <strong>Ernő Rubik</strong> built a wooden prototype to help his students understand 3D movement. He called it the "Magic Cube." By 1980 it was licensed internationally as the Rubik's Cube, and it became the best-selling toy in history — over 450 million sold.</p>
<p>Rubik himself took about a month to solve his own invention. The first written solution method was published in 1981.</p>
<h3>From toy to sport</h3>
<ul>
<li><strong>1981–2002:</strong> informal competitions and Guinness records; the first World Championship was held in Budapest in 1982 (won by Minh Thai, 22.95s).</li>
<li><strong>2003:</strong> the <strong>World Cube Association (WCA)</strong> was founded to standardize rules, scrambles, and records.</li>
<li><strong>2004:</strong> first official WCA World Championship in Budapest.</li>
<li><strong>Today:</strong> hundreds of WCA-sanctioned competitions per year; sub-5-second 3×3 solves are common at top level.</li>
</ul>
<h3>Hardware evolution</h3>
<p>Original cubes were heavy, sticky, and slow. The 2010s brought "speed cubes": lighter plastic, tighter tolerances, spring or screw tension systems, and magnetism. Modern flagship cubes turn smoothly and corner-cut easily, enabling the finger-trick techniques taught in this course.</p>
<div class="callout"><div class="callout-title">Fun fact</div>There are roughly 43 quintillion (4.3 × 10<sup>19</sup>) possible positions of a 3×3 cube — but only one in about 12 is reachable from solved. You can't make an unsolvable cube by turning faces; every scramble stays in the same "solvable universe."</div>
`,
        quiz: [
          { q: "Who invented the Rubik's Cube?", options: ["Ernő Rubik", "Viktor Orbán", "David Singmaster", "Minh Thai"], answer: 0 },
          { q: "When was the WCA founded?", options: ["2003", "1982", "1974", "2010"], answer: 0 }
        ]
      },
      {
        id: "types-of-puzzles",
        title: "Types of twisty puzzles",
        summary: "The 3×3 is the flagship, but speedcubing covers a whole family of puzzles.",
        body: `
<p>Speedcubing is not just the 3×3. The WCA sanctions (or recognizes) dozens of events across several puzzle families:</p>
<h3>Cube family</h3>
<table>
<tr><th>Puzzle</th><th>Pieces</th><th>What makes it special</th></tr>
<tr><td>2×2</td><td>8 corners</td><td>No edges or centers to track — great first speedcube</td></tr>
<tr><td>3×3</td><td>26 pieces</td><td>The flagship event; most methods apply here</td></tr>
<tr><td>4×4</td><td>56 pieces</td><td>"Rubik's Revenge"; introduces parity</td></tr>
<tr><td>5×5+</td><td>98+</td><td>Bigger layers; center-building methods</td></tr>
</table>
<h3>Other puzzle families</h3>
<ul>
<li><strong>Pyraminx</strong> — a tetrahedron; solved by turning tips toward faces.</li>
<li><strong>Megaminx</strong> — a dodecahedron with 12 faces; the "big brother" of the cube.</li>
<li><strong>Skewb</strong> — a cube that turns on diagonals.</li>
<li><strong>Square-1</strong> — a shape-shifting square; layers can reshape.</li>
<li><strong>Clock</strong> — nine clock faces you align by turning pins.</li>
<li><strong>FTO puzzles</strong> — officially recognized but not yet WCA events (e.g., Ghost Cube, Void Cube).</li>
</ul>
<p>The <a href="pages/puzzles.html">Other Puzzles section</a> covers each of these in detail with beginner and advanced methods.</p>
`,
        quiz: [
          { q: "Which puzzle introduces the concept of parity?", options: ["4×4", "2×2", "Pyraminx", "Clock"], answer: 0 },
          { q: "A Megaminx is shaped like…", options: ["A dodecahedron", "A tetrahedron", "A square", "A pyramid"], answer: 0 }
        ]
      },
      {
        id: "how-a-cube-works",
        title: "How a 3×3 cube works",
        summary: "Centers, edges, corners, the core, and why the cube can only be turned face-by-face.",
        body: `
<h3>Anatomy of the cube</h3>
<p>A 3×3 has <strong>26 visible pieces</strong> mounted on an internal <strong>core</strong>. The pieces divide into three types:</p>
<table>
<tr><th>Piece</th><th>Count</th><th>Moves?</th><th>Example</th></tr>
<tr><td><strong>Centers</strong></td><td>6</td><td>No — fixed relative to each other</td><td>The white center never moves from the white face</td></tr>
<tr><td><strong>Edges</strong></td><td>12</td><td>Yes — 2 colors each</td><td>The piece between white and red centers</td></tr>
<tr><td><strong>Corners</strong></td><td>8</td><td>Yes — 3 colors each</td><td>The piece touching white, red, and blue centers</td></tr>
</table>
<p>The six centers define the color scheme permanently: on a standard cube, white is opposite yellow, blue opposite green, and red opposite orange. You can rotate the whole cube in your hands, but centers never move <em>relative to each other</em>.</p>
<h3>The core and mechanism</h3>
<p>Inside, a three-axis core (typically a "3-core" or spherical core) lets three layers rotate independently: the U/D axis (vertical), the F/B axis, and the R/L axis. When you turn a face, all pieces in that layer rotate 90° around that axis. Every legal sequence of turns keeps the cube in a solvable state — you can never "break" a cube by turning it.</p>
<h3>Face turns</h3>
<p>A <strong>face turn</strong> rotates one outer layer 90°. A <strong>slice move</strong> rotates the middle layer between two faces. A <strong>cube rotation</strong> reorients the whole puzzle without changing piece positions relative to the core.</p>
<div class="callout"><div class="callout-title">Key insight</div>Because centers are fixed, solving means moving edges and corners into positions where their colors match the adjacent centers. Every method in this course is, at heart, a strategy for getting all 20 movable pieces home.</div>
`,
        quiz: [
          { q: "How many edge pieces does a 3×3 have?", options: ["12", "8", "6", "20"], answer: 0 },
          { q: "Which pieces cannot move relative to each other?", options: ["Centers", "Edges", "Corners", "All pieces move"], answer: 0 }
        ]
      },
      {
        id: "centers-edges-corners",
        title: "Centers, edges, and corners — reading the cube",
        summary: "How to identify any piece instantly, and why color schemes matter.",
        body: `
<h3>Identifying pieces</h3>
<p>Every edge has exactly two stickers; every corner has three. To find where a piece belongs, look at its colors: an edge with white and blue stickers belongs between the white center and blue center. A corner with white, red, and green belongs at the intersection of those three centers.</p>
<h3>Opposite colors</h3>
<p>Every color has exactly one opposite: white↔yellow, blue↔green, red↔orange on a Western cube. Opposite colors never appear on the same piece. This is one of your most useful solving tools — if a piece has white, it can never have yellow.</p>
<h3>Western vs. Japanese color scheme</h3>
<table>
<tr><th></th><th>Western (BOY)</th><th>Japanese</th></tr>
<tr><td>Base color</td><td>Blue</td><td>White</td></tr>
<tr><td>Clockwise around base</td><td>Orange → Yellow → Green</td><td>Red → Orange → Green</td></tr>
</table>
<p>Most cubers and all WCA scrambles assume the <strong>Western color scheme</strong>: blue on top with white on the left face (the "BOY" scheme — Blue-Orange-Yellow going clockwise viewed from blue). Japanese cubes swap the roles of white and blue. Algorithms are the same; only your mental picture changes.</p>
<h3>Why this matters for solving</h3>
<p>When you learn a case algorithm like an F2L pair or an OLL, the algorithm assumes a specific color arrangement. If your cube is Western and the tutorial is Western, the colors line up exactly. This is why "color scheme" appears everywhere in cubing literature.</p>
`,
        quiz: [
          { q: "On a Western cube, which color is opposite white?", options: ["Yellow", "Blue", "Green", "Orange"], answer: 0 },
          { q: "Which color scheme do WCA scrambles assume?", options: ["Western (blue base, BOY)", "Japanese (white base)", "Either", "Neither"], answer: 0 }
        ]
      },
      {
        id: "how-pieces-move",
        title: "How pieces move",
        summary: "Cubies travel in cycles; understanding this makes notation and algorithms click.",
        body: `
<p>Pieces don't teleport — they travel. When you turn a face, every piece in that layer moves to the position of the next piece around the layer's axis. A single face turn cycles 4 edges and 4 corners.</p>
<h3>The cycle idea</h3>
<p>Think of each layer as a ring of positions. Turning U moves each U-layer piece one step around the ring. Two face turns can move a piece from the top layer to the front, or from an edge position to a corner position's neighborhood — but a piece can never change type: an edge is always an edge, a corner is always a corner.</p>
<h3>Consequences for solving</h3>
<ul>
<li><strong>You solve piece types separately.</strong> Cross solves edges first; F2L solves corner+edge pairs; the last layer solves remaining corners and edges. Methods differ mainly in <em>when</em> they handle each piece type.</li>
<li><strong>Every algorithm is a rearrangement.</strong> "R U R' U'" is just a fixed sequence of piece cycles repeated for effect.</li>
<li><strong>Some positions are impossible.</strong> You cannot swap just two corners — the cube's mathematics forbids it. Every legal algorithm affects pieces in cycles whose parity is fixed.</li>
</ul>
<h3>Tracking pieces</h3>
<p>Advanced solvers build <em>lookahead</em>: while executing one algorithm, they track where the next pieces are. This is the single biggest speed factor after knowing algorithms — covered in <a href="pages/course.html?id=cfop-advanced">Advanced CFOP</a>.</p>
<div class="callout tip"><div class="callout-title">Exercise</div>Hold your cube and do <span class="alg">R U R' U'</span> slowly, watching where the front-right edge goes each turn. Then do it 5 times. Notice the pattern: the same pieces cycle through the same positions. That's the whole trick.</div>
`,
        quiz: [
          { q: "Can an edge piece ever become a corner?", options: ["No — pieces keep their type", "Yes, after enough turns", "Only with slice moves", "Only on big cubes"], answer: 0 },
          { q: "What is lookahead?", options: ["Tracking upcoming pieces while executing a move", "Memorizing all algorithms", "Turning faster", "Inspecting the scramble longer"], answer: 0 }
        ]
      },
      {
        id: "solved-cube-layers-faces",
        title: "Solved cube, layers, and faces",
        summary: "What 'solved' means formally, and the vocabulary of layers and faces.",
        body: `
<h3>What does solved mean?</h3>
<p>A cube is <strong>solved</strong> when every face shows a single solid color — and because centers are fixed, that means every edge and corner sits in its home position with its stickers facing outward. Two cubes can look solved from the outside but differ if the whole cube is rotated; in practice "solved" means each face is uniform.</p>
<h3>Faces</h3>
<p>The six faces are named <strong>Up (U), Down (D), Front (F), Back (B), Right (R), Left (L)</strong>. "Front" is whichever face you're looking at; rotate the cube and the names rotate with your viewpoint.</p>
<h3>Layers</h3>
<p>A <strong>layer</strong> is any set of 9 pieces sharing one coordinate. There are 3 layers per axis = 9 layers total: U/D, F/B, R/L. Layer-by-layer methods solve the cube one horizontal layer at a time (D, then middle, then U).</p>
<h3>Rows, columns, and slices</h3>
<ul>
<li><strong>Slice</strong> — the middle layer between two opposite faces (M, E, S in notation).</li>
<li><strong>Wide move</strong> — two layers at once (e.g., <span class="alg">Rw</span> turns R and M together).</li>
</ul>
<p>Most beginner methods work strictly layer-by-layer; speed methods like CFOP work across layers — that's where the speed comes from.</p>
`,
        quiz: [
          { q: "How many layers does a 3×3 have in total?", options: ["9", "6", "3", "18"], answer: 0 },
          { q: "'Solved' means…", options: ["Every face shows one solid color", "All pieces face up", "Centers aligned only", "Any uniform color arrangement"], answer: 0 }
        ]
      },
      {
        id: "cube-handling-grip",
        title: "Cube handling and grip",
        summary: "How to hold the cube so your fingers can execute fast, accurate turns.",
        body: `
<p>Cube handling is 50% of speedcubing. A good grip makes every turn faster and more accurate; a bad grip fights you on every move.</p>
<h3>The basic grip</h3>
<ul>
<li>Hold the cube in your <strong>left hand</strong>, resting on your palm with fingers wrapped around the bottom and right side. Thumb on the left face.</li>
<li>Your <strong>right hand</strong> executes U, R, F, D turns — mostly with fingers, not the whole hand.</li>
<li>Keep the cube at chest height, close to your body, so your hands never travel far.</li>
</ul>
<h3>Finger tricks</h3>
<p><strong>Finger tricks</strong> are techniques for turning faces with fingertips instead of whole-hand motions. The classic example: for <span class="alg">R</span>, place your right index finger on the top-right edge and push; for <span class="alg">R'</span>, hook with your middle finger and pull. Every top cuber develops a personal set of tricks — the <a href="pages/course.html?id=speed-mastery">Speedcubing Mastery course</a> covers them in depth.</p>
<h3>Practice drill</h3>
<ol>
<li>Sit comfortably, cube in left hand.</li>
<li>Do <span class="alg">R U R' U'</span> twenty times slowly, focusing on keeping the same grip.</li>
<li>Notice which fingers you use for each turn. Write them down.</li>
<li>Repeat with <span class="alg">R U' R' U</span> and <span class="alg">R U2 R' U2</span>.</li>
</ol>
<div class="callout warn"><div class="callout-title">Common mistake</div>Gripping the cube too tightly. Squeezing the cube makes turning slower and can pop pieces on loose cubes. Hold it firmly enough to control, loosely enough to turn freely.</div>
`,
        quiz: [
          { q: "Which hand typically holds the cube steady?", options: ["Left", "Right", "Both equally", "Neither"], answer: 0 },
          { q: "Finger tricks mainly improve…", options: ["Turning speed and accuracy", "Memory", "Scramble reading", "Cube balance"], answer: 0 }
        ]
      },
      {
        id: "choosing-first-cube",
        title: "Choosing your first speedcube",
        summary: "What actually matters in a cube: speed, smoothness, corner cutting, magnets.",
        body: `
<p>A "speedcube" is a cube engineered for fast turning: lightweight plastic, smooth internals, adjustable tension, and (usually) magnetism. Any modern speedcube will serve you well; expensive flagship models are nice but not required to learn.</p>
<h3>What to look for</h3>
<table>
<tr><th>Feature</th><th>Why it matters</th><th>Beginner priority</th></tr>
<tr><td><strong>Corner cutting</strong></td><td>How far a layer can turn while misaligned — enables advanced techniques</td><td>Medium</td></tr>
<tr><td><strong>Magnetism</strong></td><td>Snap and feedback; adjustable strength</td><td>Medium</td></tr>
<tr><td><strong>Tension</strong></td><td>Looser = faster but poppier; tighter = stable but slower</td><td>Medium</td></tr>
<tr><td><strong>Weight</strong></td><td>Lighter cubes are faster but less stable</td><td>Low</td></tr>
<tr><td><strong>Price</strong></td><td>$15–35 gets you an excellent cube</td><td>—</td></tr>
</table>
<h3>Recommendations</h3>
<ul>
<li><strong>Budget:</strong> YJ MGC series, QiYi budgets — excellent value.</li>
<li><strong>Mid-range:</strong> GAN 356 iM, YJ MGC Elite — what most competitors use.</li>
<li><strong>Flagship:</strong> GAN 356 iM/EV, MoYu RS3M — marginal gains over mid-range.</li>
</ul>
<h3>Don't over-buy</h3>
<p>Your first cube will not be your last, and technique matters far more than hardware until you're sub-20. Buy something decent ($20–30), learn to solve, then upgrade when you know what you want.</p>
<div class="callout tip"><div class="callout-title">Beginner tip</div>If your cube feels stiff or crunchy, it probably needs lubrication — see <a href="pages/hardware.html">Hardware &amp; Equipment</a>. A few drops of silicone or water-based lube transform most cubes.</div>
`,
        quiz: [
          { q: "What does corner cutting measure?", options: ["How far a layer turns while misaligned", "How fast the cube spins", "How many magnets it has", "How quiet it is"], answer: 0 },
          { q: "A reasonable price for a first speedcube is…", options: ["$15–35", "Under $5", "Over $100", "Price doesn't matter"], answer: 0 }
        ]
      },
      {
        id: "common-beginner-mistakes",
        title: "Common beginner mistakes",
        summary: "The errors every new cuber makes — and how to fix them early.",
        body: `
<h3>Mistakes in learning</h3>
<ul>
<li><strong>Memorizing without understanding.</strong> If you can't explain why a step works, you'll forget it under pressure. Learn the <em>why</em> alongside the algorithm.</li>
<li><strong>Skipping fundamentals.</strong> Bad grip and sloppy turns become permanent habits. Drill clean technique from day one.</li>
<li><strong>Giving up at the yellow layer.</strong> Last-layer algorithms feel arbitrary; persistence is the whole game. Everyone struggles here.</li>
</ul>
<h3>Mistakes in solving</h3>
<ul>
<li><strong>Forcing cases.</strong> Trying to make a piece fit instead of executing the right algorithm wastes time and causes errors.</li>
<li><strong>Not checking before PLL.</strong> If your OLL is wrong, no PLL will save you. Always verify orientation first.</li>
<li><strong>Rotating the cube randomly.</strong> Extra rotations cost seconds; plan your grips so turns flow naturally.</li>
</ul>
<h3>Mistakes in practice</h3>
<ul>
<li><strong>Practicing only full solves.</strong> Drill individual steps — cross, F2L, OLL, PLL — until each is automatic.</li>
<li><strong>Timing too early.</strong> Untimed practice builds accuracy; add the timer once you're consistent.</li>
<li><strong>Ignoring errors.</strong> Every mistake is diagnostic. Keep a notebook of where solves go wrong.</li>
</ul>
<div class="callout warn"><div class="callout-title">The 10,000-hour truth</div>There are no shortcuts to sub-20. Consistent daily practice — even 20 focused minutes — beats weekend binges. The <a href="pages/learning-paths.html">Learning Paths</a> give you a structured schedule.</div>
`,
        quiz: [
          { q: "What's the biggest beginner learning mistake?", options: ["Memorizing without understanding", "Using a cheap cube", "Solving too fast", "Watching too many tutorials"], answer: 0 },
          { q: "Before attempting PLL you should…", options: ["Verify the last layer is oriented correctly", "Memorize all PLLs", "Rotate the cube twice", "Start the timer"], answer: 0 }
        ]
      }
    ]
  });
})();
