/* EasySolves — Course data, part D: Intermediate CFOP */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "cfop-intermediate",
    title: "Intermediate Solving — CFOP",
    level: "intermediate",
    summary: "Fridrich method fundamentals: cross planning, intuitive F2L, two-look OLL/PLL, finger tricks, and lookahead.",
    lessons: [
      {
        id: "cfop-intro",
        title: "Introduction to CFOP",
        summary: "The method behind every sub-20 solve: Cross, F2L, OLL, PLL.",
        body: `
<p><strong>CFOP</strong> (also called the <strong>Fridrich method</strong> after Jessica Fridrich) is the dominant speedcubing method. It solves the cube in four stages that map directly onto what you've already learned:</p>
<table>
<tr><th>Stage</th><th>What it solves</th><th>Beginner equivalent</th></tr>
<tr><td><strong>Cross</strong></td><td>Four bottom edges</td><td>White cross — but faster and planned</td></tr>
<tr><td><strong>F2L</strong></td><td>First two layers: 4 corner-edge pairs</td><td>White corners + middle layer — combined</td></tr>
<tr><td><strong>OLL</strong></td><td>Orient last layer (make all top stickers face up)</td><td>Yellow cross + corner orientation — combined</td></tr>
<tr><td><strong>PLL</strong></td><td>Permute last layer (put pieces in correct slots)</td><td>Corner + edge positioning — combined</td></tr>
</table>
<h3>Why it's faster</h3>
<ul>
<li><strong>Parallel solving.</strong> F2L solves two pieces at once; OLL/PLL handle the whole last layer in 1–2 algorithms instead of 4+ steps.</li>
<li><strong>Algorithm efficiency.</strong> Triggers and finger tricks make moves faster.</li>
<li><strong>Lookahead.</strong> While executing one step, you plan the next — eliminating pauses.</li>
</ul>
<h3>The speed ladder</h3>
<ul>
<li>Beginner LBL: 3–7 minutes</li>
<li>Basic CFOP (2-look): 60–120 seconds</li>
<li>Full CFOP (all OLL/PLL): 30–60 seconds</li>
<li>Advanced CFOP: sub-20 to sub-10</li>
</ul>
<div class="callout"><div class="callout-title">Prerequisite</div>Be consistent at beginner LBL (under ~5 minutes) before starting CFOP. The concepts build directly on what you know.</div>
`,
        quiz: [
          { q: "CFOP stands for…", options: ["Cross, F2L, OLL, PLL", "Cube, Face, Order, Position", "Complete, Fast, One-look, Permutation", "Cross, Four, One, Two"], answer: 0 },
          { q: "F2L solves…", options: ["First two layers simultaneously", "Only corners", "Only edges", "The last layer"], answer: 0 }
        ]
      },
      {
        id: "cross-efficiency",
        title: "Cross efficiency and planning",
        summary: "Solve the cross in under 8 turns by planning during inspection.",
        body: `
<p>In LBL, cross takes ~10–15 turns and minutes of thinking. In CFOP, an efficient cross takes <strong>5–8 turns</strong> and is planned during the 15-second inspection.</p>
<h3>Cross planning during inspection</h3>
<ol>
<li>Pick a color (usually white) and mentally solve the cross before touching the cube.</li>
<li>Find all four edge pieces and their relative positions.</li>
<li>Decide the order: which edge first, which face to start on.</li>
<li>Look for <strong>cross-plus-one</strong> — cases where the first F2L pair is already positioned relative to your cross.</li>
</ol>
<h3>Cross case types</h3>
<ul>
<li><strong>Bar/Line:</strong> two opposite edges already aligned — free setup.</li>
<li><strong>L-shape:</strong> two adjacent edges aligned.</li>
<li><strong>Scattered:</strong> no edges aligned — plan carefully.</li>
<li><strong>Cross on wrong color:</strong> sometimes solving for a different color is faster — advanced technique.</li>
</ul>
<h3>Efficiency metrics</h3>
<ul>
<li><strong>HTM</strong> (half-turn metric): count every 90° as 1, 180° as 2.</li>
<li><strong>STM</strong> (slice turn metric): count only face turns, not rotations.</li>
<li>Good crosses: ≤8 HTM. Great crosses: ≤6 HTM or cross-plus-one.</li>
</ul>
<div class="callout tip"><div class="callout-title">Drill</div>Practice cross-only: scramble, inspect 15 seconds, solve only the cross, stop. Time yourself. Goal: consistent ≤8 turns.</div>
`,
        quiz: [
          { q: "An efficient cross is typically…", options: ["5–8 turns", "15–20 turns", "3 turns always", "As many as needed"], answer: 0 },
          { q: "Cross planning happens during…", options: ["The 15-second inspection", "After solving F2L", "While doing PLL", "Never"], answer: 0 }
        ]
      },
      {
        id: "intuitive-f2l",
        title: "Intuitive F2L",
        summary: "Solve corner-edge pairs together — the heart of CFOP speed.",
        body: `
<p><strong>F2L</strong> (First 2 Layers) solves a corner and its matching edge simultaneously as a "pair." There are 4 slots, each needing one pair. This is where most of your solve time goes — and where the most improvement happens.</p>
<h3>The four slots</h3>
<p>Each F2L slot is between two solved layers. Label them by position: front-left, front-right, back-left, back-right (relative to your cross color). Each slot needs a corner and an edge that share a color.</p>
<h3>Pair recognition</h3>
<p>A pair is "made" when the corner and edge are positioned relative to each other correctly — usually with matching colors adjacent. You don't need them physically connected; you need them in the right relative position.</p>
<h3>Intuitive insertion</h3>
<p>Unlike LBL's fixed algorithms, F2L uses <strong>triggers</strong> — short sequences like <span class="alg">R U R'</span> that insert pairs while preserving solved pieces. The art is recognizing which trigger fits your current case.</p>
<h3>Case categories</h3>
<ul>
<li><strong>Corner in slot, edge in U:</strong> easy — insert edge directly.</li>
<li><strong>Edge in slot, corner in U:</strong> insert corner, then edge.</li>
<li><strong>Both in U, paired:</strong> insert the pair together.</li>
<li><strong>Both in U, unpaired:</strong> pair them first, then insert.</li>
<li><strong>One/both in middle layer:</strong> extract to U, then insert.</li>
</ul>
<div class="callout"><div class="callout-title">Intuition > memorization</div>There are 41 F2L cases, but you don't memorize them — you learn the <em>patterns</em>. Once you see "corner above slot, edge to the left," the trigger is automatic. This takes reps.</div>
`,
        quiz: [
          { q: "F2L solves…", options: ["Corner-edge pairs in first two layers", "Only first layer", "Last layer only", "Cross only"], answer: 0 },
          { q: "How many F2L slots are there?", options: ["4", "8", "12", "6"], answer: 0 }
        ]
      },
      {
        id: "corner-edge-pairing",
        title: "Corner-edge pairing techniques",
        summary: "How to bring corner and edge together before insertion.",
        body: `
<p>Before inserting an F2L pair, you often need to <strong>pair</strong> the corner and edge — position them relative to each other so they insert as a unit. This is the most important F2L skill.</p>
<h3>Pairing from U layer</h3>
<p>If both pieces are in U: turn U to align them, then use a trigger like <span class="alg">U R U' R'</span> or <span class="alg">U' L' U L</span> to pair them into the slot.</p>
<h3>Pairing with one piece in slot</h3>
<p>If the corner is already in its slot (possibly twisted), use <span class="alg">R U R'</span> or <span class="alg">R U2 R'</span> to extract and re-pair it with the edge.</p>
<h3>Pairing with edge in slot</h3>
<p>If the edge is in the middle layer but wrong, pop it to U with <span class="alg">U R U' R' U' F' U F</span>-style moves, then pair normally.</p>
<h3>Key principle</h3>
<p>Always pair <em>before</em> inserting. A paired insert is one smooth motion; an unpaired insert is two awkward ones. Look for the pair during lookahead — your next F2L slot should already be forming while you finish the current one.</p>
<div class="callout tip"><div class="callout-title">Drill</div>Solve only F2L: cross, then four pairs, stop before OLL. Repeat 20 times. Track how many pairs you insert without regrips.</div>
`,
        quiz: [
          { q: "Pairing means…", options: ["Positioning corner and edge relative to each other before insertion", "Solving two slots at once", "Memorizing algorithms", "Rotating the cube"], answer: 0 },
          { q: "A paired insert is…", options: ["One smooth motion", "Two separate inserts", "Slower than unpaired", "Only for beginners"], answer: 0 }
        ]
      },
      {
        id: "f2l-recognition",
        title: "F2L case recognition",
        summary: "Learn to see all 41 cases instantly — the pattern-recognition foundation of speed.",
        body: `
<p>F2L has 41 distinct cases, but they're organized into patterns. Speed comes from recognizing the case instantly and executing the right trigger without thinking.</p>
<h3>Recognition framework</h3>
<ol>
<li><strong>Where is the corner?</strong> U layer, slot, or middle layer?</li>
<li><strong>Where is the edge?</strong> U layer, slot, or middle layer?</li>
<li><strong>Are they paired?</strong> Do their colors already match?</li>
<li><strong>What's the insertion angle?</strong> Which face will the pair enter from?</li>
</ol>
<h3>Case families</h3>
<ul>
<li><strong>Corner in U, edge in slot:</strong> "edge-first" cases — usually simple triggers.</li>
<li><strong>Corner in slot, edge in U:</strong> "corner-first" — insert corner, then edge.</li>
<li><strong>Both in U:</strong> pair then insert — the most common speed cases.</li>
<li><strong>Both in slot/middle:</strong> extraction cases — rarer, often need setup moves.</li>
</ul>
<h3>Building recognition</h3>
<ul>
<li>Practice with a partner or app that shows cases randomly.</li>
<li>Solve slow deliberately — name the case aloud before executing.</li>
<li>Use the <a href="pages/practice.html">Practice Center</a> F2L recognition drills.</li>
<li>Watch solves at 0.5× speed to see recognition in action.</li>
</ul>
<div class="callout"><div class="callout-title">Time investment</div>F2L recognition takes weeks of deliberate practice. It's the highest-ROI skill in cubing — once cases are automatic, your solve time drops dramatically.</div>
`,
        quiz: [
          { q: "How many F2L cases are there?", options: ["41", "21", "57", "4"], answer: 0 },
          { q: "The first question in F2L recognition is…", options: ["Where is the corner?", "What algorithm?", "Which color?", "How fast?"], answer: 0 }
        ]
      },
      {
        id: "two-look-oll",
        title: "Two-look OLL",
        summary: "Orient the last layer in two steps: edge orientation, then corner orientation.",
        body: `
<p><strong>OLL</strong> (Orient Last Layer) makes all top stickers face up. <strong>Two-look OLL</strong> splits it into two steps: first orient edges (make the yellow cross), then orient corners (make all yellow stickers face up). It's the standard beginner/intermediate approach.</p>
<h3>Step 1: Edge orientation (the cross)</h3>
<p>Same three cases as beginner method: dot, L-shape, line. Algorithms: <span class="alg">F (R U R' U') F'</span>, <span class="alg">f (R U R' U') f'</span>, <span class="alg">F U R U' R' F'</span>.</p>
<h3>Step 2: Corner orientation</h3>
<p>Seven cases remain: headlight, pi, T, U, H, L, and anti-Sune variants. The two most important:</p>
<ul>
<li><strong>Sune:</strong> <span class="alg">R U R' U R U2 R'</span> — the workhorse; handles most cases.</li>
<li><strong>Anti-Sune:</strong> <span class="alg">R U2 R' U' R U' R'</span> — mirror case.</li>
</ul>
<p>Other corner-orientation algorithms: <span class="alg">R U2 R' U' R U' R'</span> (H), <span class="alg">R U R' U R U' R' F R F' U' R U R' F'</span> (T), <span class="alg">F (R U R' U') (R' F R F')</span> (U), <span class="alg">R2 D R' U2 R D' R' U2 R'</span> (L-shape), <span class="alg">R U2 R2 U' R2 U' R2 U2 R</span> (Pi).</p>
<h3>Two-look vs. full OLL</h3>
<ul>
<li>Two-look: ~10 algorithms, easier to learn, slower execution.</li>
<li>Full OLL: 57 algorithms, one-look, much faster — covered in <a href="pages/course.html?id=cfop-advanced">Advanced CFOP</a>.</li>
</ul>
`,
        quiz: [
          { q: "Two-look OLL splits into…", options: ["Edge orientation then corner orientation", "Two random steps", "OLL then PLL", "Cross then F2L"], answer: 0 },
          { q: "The most important corner-orientation algorithm is…", options: ["Sune (R U R' U R U2 R')", "T perm", "Cross", "Middle layer"], answer: 0 }
        ]
      },
      {
        id: "two-look-pll",
        title: "Two-look PLL",
        summary: "Permute the last layer in two steps: corners first, then edges.",
        body: `
<p><strong>PLL</strong> (Permute Last Layer) puts all last-layer pieces in their correct positions. <strong>Two-look PLL</strong> splits it: first permute corners, then permute edges. 21 total PLL cases become ~7 corner cases + ~6 edge cases.</p>
<h3>Step 1: Corner permutation</h3>
<p>Cases: solved, adjacent swap (Aa), diagonal swap (Ab), three-cycle (Aa perm), H perm, Z perm, U perm, T perm, J perm, R perm, F perm, etc. The beginner-friendly corner algorithms:</p>
<ul>
<li><strong>Aa (adjacent corner swap):</strong> <span class="alg">R' F R' B2 R F' R' B2 R2</span></li>
<li><strong>Ab (diagonal corner swap):</strong> <span class="alg">R2 U' R' U' R U R U R U' R'</span></li>
<li><strong>Aa perm (three corners):</strong> <span class="alg">x R' U R' D2 R U' R' D2 R2 x'</span></li>
</ul>
<h3>Step 2: Edge permutation</h3>
<p>After corners are solved, only edges may need permuting. Cases: Ua, Ub (adjacent edge swaps), H, Z, and solved. Algorithms:</p>
<ul>
<li><strong>Ua:</strong> <span class="alg">R U' R U R U R U' R' U' R2</span></li>
<li><strong>Ub:</strong> <span class="alg">R2 U R U R' U' R' U' R' U R'</span></li>
<li><strong>H perm:</strong> <span class="alg">M2 U M2 U2 M2 U2 M2</span></li>
<li><strong>Z perm:</strong> <span class="alg">M2 U M2 U M' U2 M2 U2 M'</span></li>
</ul>
<h3>Two-look vs. full PLL</h3>
<ul>
<li>Two-look: ~13 algorithms, easier, slower.</li>
<li>Full PLL: 21 algorithms, one-look — covered in Advanced CFOP.</li>
</ul>
`,
        quiz: [
          { q: "Two-look PLL permutes…", options: ["Corners first, then edges", "Edges first, then corners", "Everything at once", "Only corners"], answer: 0 },
          { q: "There are how many standard PLL cases?", options: ["21", "57", "41", "4"], answer: 0 }
        ]
      },
      {
        id: "finger-tricks",
        title: "Finger tricks",
        summary: "Turn faces with fingertips — the technique that separates 60s from 30s cubers.",
        body: `
<p><strong>Finger tricks</strong> replace whole-hand rotations with fingertip pushes and pulls. They dramatically increase TPS (turns per second) and reduce fatigue.</p>
<h3>Basic tricks</h3>
<ul>
<li><strong>R:</strong> Right index finger pushes the top-right edge away.</li>
<li><strong>R':</strong> Right middle finger hooks the bottom-right edge and pulls.</li>
<li><strong>U:</strong> Right index finger pushes the back-right-top edge (or left index pushes front-left).</li>
<li><strong>U':</strong> Index finger hooks the front edge and pulls toward you.</li>
<li><strong>F:</strong> Index finger pushes the top-front edge down.</li>
<li><strong>F':</strong> Middle/ring finger hooks bottom-front edge and pulls up.</li>
<li><strong>D:</strong> Ring finger pushes bottom-front edge (rarely used — rotate instead).</li>
</ul>
<h3>Learning finger tricks</h3>
<ol>
<li>Start slow — execute each move with the correct finger, even if slow.</li>
<li>Drill single moves: R U R' U' 50 times, focusing only on finger placement.</li>
<li>Film yourself — compare your form to tutorial videos.</li>
<li>Be patient: finger tricks feel awkward for weeks before becoming natural.</li>
</ol>
<div class="callout tip"><div class="callout-title">Common mistake</div>Using your whole hand for U and D turns. Rotate your wrists slightly and use fingertips — the hand stays in place, fingers do the work.</div>
`,
        quiz: [
          { q: "R' is typically executed with…", options: ["Right middle finger pulling", "Right index pushing", "Left hand", "Whole hand rotation"], answer: 0 },
          { q: "Finger tricks mainly improve…", options: ["TPS and turning accuracy", "Memory", "Scramble reading", "Cube balance"], answer: 0 }
        ]
      },
      {
        id: "rotation-reduction",
        title: "Reducing unnecessary rotations",
        summary: "Every x/y/z rotation costs time — learn to solve without them.",
        body: `
<p>Cube rotations (<span class="alg">x</span>, <span class="alg">y</span>, <span class="alg">z</span>) feel free but cost 0.1–0.3 seconds each. A solve with 6 rotations wastes ~1.5 seconds — enough to matter at sub-30.</p>
<h3>Why rotations happen</h3>
<ul>
<li><strong>Awkward case:</strong> an algorithm would be faster from a different angle.</li>
<li><strong>Poor planning:</strong> you didn't set up the next case during lookahead.</li>
<li><strong>Habit:</strong> beginners rotate reflexively before every algorithm.</li>
</ul>
<h3>Reduction strategies</h3>
<ol>
<li><strong>Choose algorithms that fit your grip.</strong> Many OLL/PLL cases have multiple algorithms; pick ones that flow from your position.</li>
<li><strong>Plan during execution.</strong> While doing OLL, decide your PLL angle — rotate once if needed, not twice.</li>
<li><strong>Cross color choice.</strong> Sometimes starting with a different cross color avoids rotations entirely.</li>
<li><strong>Wide moves.</strong> Sometimes a wide move replaces a rotation + face turn.</li>
</ol>
<h3>Tracking rotations</h3>
<p>Use csTimer's "+2 penalties" or count rotations manually during practice. A good goal: ≤2 rotations per solve. Advanced solvers average under 1.</p>
`,
        quiz: [
          { q: "Each cube rotation costs roughly…", options: ["0.1–0.3 seconds", "1 second", "No time", "0.01 seconds"], answer: 0 },
          { q: "The best way to reduce rotations is…", options: ["Plan next case during current execution", "Never rotate", "Use only wide moves", "Memorize more algorithms"], answer: 0 }
        ]
      },
      {
        id: "lookahead",
        title: "Lookahead fundamentals",
        summary: "The skill that turns good cubers into fast cubers — tracking pieces before you need them.",
        body: `
<p><strong>Lookahead</strong> is seeing your next steps while executing your current one. It's the difference between a 60-second cuber who knows all algorithms and a 30-second cuber who doesn't pause.</p>
<h3>Levels of lookahead</h3>
<ul>
<li><strong>None:</strong> solve, then look for next case. Lots of pauses.</li>
<li><strong>Basic:</strong> identify next F2L pair while finishing current one.</li>
<li><strong>Advanced:</strong> track piece positions two steps ahead; plan OLL/PLL angles during F2L.</li>
<li><strong>Expert:</strong> continuous piece tracking; solve reconstruction possible.</li>
</ul>
<h3>Practical lookahead drills</h3>
<ol>
<li><strong>Cross → F2L:</strong> While doing cross, identify your first F2L pair's position.</li>
<li><strong>F2L → F2L:</strong> As you insert pair 1, find pair 2. As you insert pair 2, find pair 3.</li>
<li><strong>F2L → OLL:</strong> During last F2L insert, look at the top layer — start recognizing OLL case.</li>
<li><strong>OLL → PLL:</strong> While doing OLL, note the PLL case forming underneath.</li>
</ol>
<h3>Common obstacles</h3>
<ul>
<li><strong>Trigger overload:</strong> if you're still thinking about finger tricks, no lookahead bandwidth remains. Drill triggers until automatic.</li>
<li><strong>Case overload:</strong> don't try to learn lookahead and new algorithms simultaneously.</li>
<li><strong>Poor recognition:</strong> if you can't identify cases quickly, lookahead has nothing to track.</li>
</ul>
<div class="callout tip"><div class="callout-title">Beginner lookahead</div>Just finding your next F2L pair during the current insert cuts 5–10 seconds. That's your first lookahead win.</div>
`,
        quiz: [
          { q: "Lookahead means…", options: ["Tracking next steps while executing current ones", "Memorizing algorithms", "Turning faster", "Inspecting longer"], answer: 0 },
          { q: "The first lookahead skill to develop is…", options: ["Finding next F2L pair during current insert", "Predicting PLL during cross", "Tracking all pieces", "Speed reading"], answer: 0 }
        ]
      },
      {
        id: "turning-accuracy",
        title: "Turning accuracy and solve efficiency",
        summary: "Clean turns, minimal rotations, efficient algorithms — the details that add up.",
        body: `
<p>Speed isn't just TPS — it's <strong>efficiency</strong>: how few moves, rotations, and mistakes you need. A 5 TPS cuber with good efficiency beats an 8 TPS cuber who rotates constantly.</p>
<h3>Turning accuracy</h3>
<ul>
<li><strong>Quarter turns:</strong> stop at exactly 90° — no overshoot, no undershoot.</li>
<li><strong>Double turns:</strong> R2 should be one smooth 180°, not two separate R turns.</li>
<li><strong>Finger tricks:</strong> accurate finger placement = accurate turns.</li>
<li><strong>Slice moves:</strong> keep fingers on the slice, don't grab the whole cube.</li>
</ul>
<h3>Efficiency metrics</h3>
<ul>
<li><strong>HTM/STM:</strong> count moves; fewer is better.</li>
<li><strong>Rotations:</strong> count x/y/z; aim for ≤2 per solve.</li>
<li><strong>Mismatches:</strong> every regrip, adjustment, or mistake adds time.</li>
<li><strong>Lookahead pauses:</strong> time spent thinking = time not turning.</li>
</ul>
<h3>Improvement plan</h3>
<ol>
<li>Film your solves — count rotations and pauses.</li>
<li>Identify your biggest time sink (usually F2L or lookahead).</li>
<li>Drill that specific weakness for a week.</li>
<li>Re-time: track average, not single solves.</li>
</ol>
<div class="callout"><div class="callout-title">The efficiency equation</div>Time = (moves ÷ TPS) + pauses + rotations + mistakes. Improve any term and your average drops. Most cubers over-focus on TPS and under-focus on efficiency.</div>
`,
        quiz: [
          { q: "Solve efficiency includes…", options: ["Moves, rotations, pauses, and mistakes", "Only TPS", "Only algorithm count", "Only inspection time"], answer: 0 },
          { q: "A good rotation count per solve is…", options: ["≤2", "5–10", "0 always", "Doesn't matter"], answer: 0 }
        ]
      }
    ]
  });
})();
