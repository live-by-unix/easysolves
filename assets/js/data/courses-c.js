/* EasySolves — Course data, part C: Beginner Layer-by-Layer */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "beginner-lbl",
    title: "Beginner Layer-by-Layer Method",
    level: "beginner",
    summary: "The complete beginner method: white cross, white corners, middle layer, and the full last layer — start to finish.",
    lessons: [
      {
        id: "lbl-overview",
        title: "1. Understanding the solve",
        summary: "The seven stages of layer-by-layer and what each accomplishes.",
        body: `
<p>The <strong>layer-by-layer (LBL)</strong> method solves the cube in horizontal layers, bottom to top. It's the method almost everyone learns first because each step is simple and errors are easy to spot.</p>
<h3>The seven stages</h3>
<ol>
<li><strong>White cross</strong> — solve the four white edge pieces so each aligns with its center color.</li>
<li><strong>White corners</strong> — insert the four white corner pieces into the first layer.</li>
<li><strong>Middle layer</strong> — place the four edge pieces between first and last layers.</li>
<li><strong>Yellow cross</strong> — orient the last-layer edges so yellow faces up.</li>
<li><strong>Orient last-layer corners</strong> — make all last-layer corners show yellow.</li>
<li><strong>Position last-layer corners</strong> — put corners in the right places.</li>
<li><strong>Position last-layer edges</strong> — permute the final edges.</li>
</ol>
<h3>Key concepts</h3>
<ul>
<li><strong>Home position.</strong> Every piece has one correct slot. An edge's home is between its two center colors; a corner's home is at the meeting of its three centers.</li>
<li><strong>Insertion vs. permutation.</strong> Early steps insert pieces directly; last-layer steps separate <em>orientation</em> (which way stickers face) from <em>position</em> (which slot they occupy).</li>
<li><strong>Triggers.</strong> Short move sequences like <span class="alg">R U R' U'</span> that set up or execute insertions without disturbing solved pieces.</li>
</ul>
<div class="callout"><div class="callout-title">Time expectation</div>A beginner's first solves take 30–60 minutes. With practice, LBL solves drop to 3–7 minutes. LBL tops out around sub-60 seconds — to go faster you need CFOP (covered later in this course catalog).</div>
`,
        quiz: [
          { q: "Layer-by-layer solves which layer first?", options: ["White (bottom)", "Yellow (top)", "Middle", "Random"], answer: 0 },
          { q: "How many stages does the beginner method have?", options: ["7", "4", "3", "10"], answer: 0 }
        ]
      },
      {
        id: "white-cross",
        title: "2. Making the white cross",
        summary: "Intuitive edge placement — no algorithms needed for your first solve.",
        body: `
<p>The white cross is four white edge pieces, each inserted between the two centers matching its other color. This step is fully intuitive — you place edges by hand, no memorized algorithms.</p>
<h3>Piece recognition</h3>
<p>Find the four white edges: each has one white sticker and one colored sticker. The colored sticker tells you which center it belongs next to — a white-red edge goes between white and red centers.</p>
<h3>The technique</h3>
<ol>
<li><strong>Start with white on bottom.</strong> Hold the cube so white center is on D.</li>
<li><strong>Find an edge already in the D layer.</strong> If its side color matches the adjacent center, it's done — just rotate it into place. If not, turn its face 180° or move it out and retry.</li>
<li><strong>If the edge is in the U layer:</strong> position it above its target slot (its color facing the matching center), then do <span class="alg">F2</span> or <span class="alg">D</span> moves to drop it — or use <span class="alg">R U R' U'</span>-style insertion.</li>
<li><strong>If the edge is stuck in the middle layer:</strong> lift it to U first with a quarter turn, then insert.</li>
</ol>
<h3>Common mistakes</h3>
<ul>
<li>Forcing an edge into the wrong slot — check both colors before inserting.</li>
<li>Not looking ahead: after placing three edges, the fourth often requires undoing one. That's fine.</li>
<li>Spending too long — cross should take under 2 minutes once practiced; speed comes later.</li>
</ul>
<div class="callout tip"><div class="callout-title">Efficiency seed</div>Even in LBL, planning your cross during inspection pays off. Before touching the cube, find all four white edges and decide the order. This habit becomes cross-planning in CFOP.</div>
`,
        quiz: [
          { q: "The white cross consists of…", options: ["Four white edge pieces aligned with centers", "The white face fully solved", "White corners only", "All bottom pieces"], answer: 0 },
          { q: "A white-red edge belongs…", options: ["Between white and red centers", "On the red face only", "Between white and blue", "Anywhere on bottom"], answer: 0 }
        ]
      },
      {
        id: "white-corners",
        title: "3. Solving the white corners",
        summary: "Insert the four white corners to complete the first layer — algorithm R U R'.",
        body: `
<p>With the cross done, four white corners remain. Each needs to slot into the corner position matching its three colors. The workhorse algorithm is <span class="alg">R U R'</span> — a "sexy move" variant that cycles the corner and edge above it.</p>
<h3>The insertion algorithm</h3>
<p><span class="alg">R U R'</span> — do it once when the target corner is in the front-right position with white facing you or up. Variants: <span class="alg">R U2 R'</span> for a different orientation, <span class="alg">R U' R'</span> for another. Learn to recognize which variant fits your corner's orientation — or just use <span class="alg">R U R'</span> repeatedly until it clicks.</p>
<h3>Step-by-step</h3>
<ol>
<li>Rotate D so the target corner's slot is at front-right (above the R face).</li>
<li>Find the corner in the U layer. Turn U to bring it above the target slot.</li>
<li>Execute <span class="alg">R U R'</span>. If the corner isn't inserted, repeat with adjustments — often <span class="alg">R U2 R'</span> or repositioning U first.</li>
<li>After each insertion, the U layer may be scrambled — that's expected; just find the next corner.</li>
</ol>
<h3>Recognizing corner orientation</h3>
<p>A corner is <strong>oriented</strong> when its white sticker faces sideways (F, R, B, or L) — ready to insert into D. If white faces U or D, it needs an extra U or U2 in the trigger. Practice spotting this instantly.</p>
<div class="callout warn"><div class="callout-title">Common mistake</div>Trying to insert a corner that's already in the D layer but twisted. If a white corner is in place but rotated wrong, you'll fix it in the last layer — for now, leave it and move on.</div>
`,
        quiz: [
          { q: "The main corner insertion algorithm is…", options: ["R U R'", "R U2 R2", "F R U R' U' F'", "M E S"], answer: 0 },
          { q: "A corner is 'oriented' for insertion when its white sticker faces…", options: ["Sideways (F/R/B/L)", "Up", "Down", "The center"], answer: 0 }
        ]
      },
      {
        id: "middle-layer",
        title: "4. Solving the middle layer",
        summary: "Place the four middle edges using the left and right insertion algorithms.",
        body: `
<p>The middle layer has four edges, each with one center color on top and one on the bottom. They're inserted between the solved first layer and the unsolved last layer.</p>
<h3>The two algorithms</h3>
<p><strong>Right-side insertion:</strong> <span class="alg">U R U' R' U' F' U F</span><br>
<strong>Left-side insertion:</strong> <span class="alg">U' L' U L U F U' F'</span></p>
<p>These are mirror images. Learn both — or learn one and its mirror.</p>
<h3>How to use them</h3>
<ol>
<li>Find a middle-layer edge in the U layer. Its top color tells you which side it belongs on.</li>
<li>If the edge needs to go on the <strong>right</strong> (its top sticker matches the R center), position it so the sticker faces F or R, then execute the right algorithm.</li>
<li>If it needs the <strong>left</strong>, mirror the setup and use the left algorithm.</li>
<li>If the edge is already in the middle layer but wrong, pop it out to U with one of the algorithms, then reinsert correctly.</li>
</ol>
<h3>Pattern recognition</h3>
<p>The algorithms work because they swap the U-layer edge with the target middle slot while preserving everything else. After enough reps, you'll recognize the "edge above its slot, color facing front" setup instantly.</p>
<div class="callout tip"><div class="callout-title">Drill</div>Practice the two algorithms 20 times each without solving — just execute cleanly. Muscle memory here saves minutes later.</div>
`,
        quiz: [
          { q: "Right middle-layer insertion is…", options: ["U R U' R' U' F' U F", "R U R'", "F R U R' U' F'", "U' L' U L U F U' F'"], answer: 0 },
          { q: "How many middle-layer edges are there?", options: ["4", "8", "12", "6"], answer: 0 }
        ]
      },
      {
        id: "yellow-cross",
        title: "5. Creating the yellow cross",
        summary: "Orient the last-layer edges — three cases: dot, L-shape, line.",
        body: `
<p>Now only yellow stickers matter. The first last-layer task is orienting the four edges so yellow faces up — forming a cross on top. There are only three cases.</p>
<h3>The three cases</h3>
<table>
<tr><th>Case</th><th>What you see</th><th>Algorithm</th></tr>
<tr><td><strong>Dot</strong></td><td>No yellow edges facing up</td><td><span class="alg">F R U R' U' F'</span></td></tr>
<tr><td><strong>L-shape</strong></td><td>Two adjacent yellow edges up</td><td><span class="alg">f R U R' U' f'</span></td></tr>
<tr><td><strong>Line</strong></td><td>Two opposite yellow edges up</td><td><span class="alg">F U R U' R' F'</span></td></tr>
</table>
<p>If you already have a cross (or more), skip to the next step.</p>
<h3>Execution notes</h3>
<ul>
<li><span class="alg">f</span> and <span class="alg">f'</span> are wide moves (F + S slice) — see <a href="pages/course.html?id=cube-notation&l=5">wide moves</a>. If your cube feels awkward, use <span class="alg">F</span> + <span class="alg">S</span> separately.</li>
<li>Hold yellow on top. Execute the algorithm once; check the result. Repeat if needed.</li>
<li>The dot case may take two applications — that's normal.</li>
</ul>
<div class="callout"><div class="callout-title">Why this works</div>These algorithms flip edge orientation without disturbing the solved bottom two layers. They're the first "last layer" algorithms — pure triggers you'll reuse in OLL.</div>
`,
        quiz: [
          { q: "The 'dot' case algorithm is…", options: ["F R U R' U' F'", "R U R'", "F U R U' R' F'", "Sune"], answer: 0 },
          { q: "How many edge-orientation cases are there?", options: ["3 (dot, L, line)", "4", "7", "57"], answer: 0 }
        ]
      },
      {
        id: "yellow-corners-oll",
        title: "6. Orienting last-layer corners",
        summary: "Make all yellow corner stickers face up using the Sune algorithm.",
        body: `
<p>With the cross done, the four top corners may still show side colors instead of yellow. The <strong>Sune</strong> algorithm orients them:</p>
<p class="alg">R U R' U R U2 R'</p>
<h3>How to use Sune</h3>
<ol>
<li>Find a corner that already has yellow on top — if none do, any corner works as a starting point.</li>
<li>Position that corner at front-right (above R).</li>
<li>Execute Sune. Check the result.</li>
<li>Repeat with the next unoriented corner until all four show yellow.</li>
</ol>
<h3>Sune variants</h3>
<p>Sune has mirror and rotation variants — <span class="alg">R U R' U R U2 R'</span> is the most common. The anti-Sune (<span class="alg">R U2 R' U' R U' R'</span>) handles the opposite case. For beginner LBL, one Sune is enough; you'll learn all OLL cases later.</p>
<h3>Recognition</h3>
<p>You're done when every top corner shows yellow on top. If two adjacent corners lack yellow, one Sune fixes both; if opposite, you may need two applications.</p>
<div class="callout tip"><div class="callout-title">Memory aid</div>Sune is "R U R' U R U2 R'" — say it aloud: "R U R' U, R U2, R'." It's the most important algorithm in beginner cubing.</div>
`,
        quiz: [
          { q: "Sune is…", options: ["R U R' U R U2 R'", "R U R' U'", "F R U R' U' F'", "R U2 R2"], answer: 0 },
          { q: "After this step, all top corners should…", options: ["Show yellow on top", "Be in correct positions", "Show side colors", "Be solved"], answer: 0 }
        ]
      },
      {
        id: "yellow-corners-pll",
        title: "7. Positioning last-layer corners",
        summary: "Put the oriented corners into their correct slots — headlight and corner-permutation algorithms.",
        body: `
<p>Corners are now oriented (yellow up) but may be in wrong positions. The beginner algorithm permutes them:</p>
<p class="alg">R U R' U' R' F R F'</p>
<p>This is the "headlights" algorithm — it swaps adjacent corners while preserving orientation.</p>
<h3>How to use it</h3>
<ol>
<li>Look at the top layer. Find two adjacent corners that need to swap.</li>
<li>Position them at front-right and back-right (the "headlights" position).</li>
<li>Execute the algorithm. Check if corners are now correct.</li>
<li>If not, you may need a <span class="alg">U</span> or <span class="alg">U2</span> repositioning and another execution.</li>
</ol>
<h3>Corner permutation cases</h3>
<ul>
<li><strong>Adjacent swap</strong> — two neighboring corners exchanged; one application fixes.</li>
<li><strong>Diagonal swap</strong> — two opposite corners exchanged; needs two applications or a different setup.</li>
<li><strong>Three-cycle</strong> — three corners rotated; the algorithm handles it in one or two reps.</li>
</ul>
<h3>Check before proceeding</h3>
<p>After this step, all corners should be correctly positioned AND oriented. Only edge permutation remains. If a corner is twisted, go back — you missed an orientation.</p>
`,
        quiz: [
          { q: "The beginner corner-positioning algorithm is…", options: ["R U R' U' R' F R F'", "Sune", "R U R'", "F R U R' U' F'"], answer: 0 },
          { q: "Before edge permutation, corners should be…", options: ["Correctly positioned and oriented", "Only oriented", "Only positioned", "Random"], answer: 0 }
        ]
      },
      {
        id: "last-layer-edges",
        title: "8. Positioning last-layer edges",
        summary: "The final step — permute the yellow edges to complete the cube.",
        body: `
<p>The last step permutes the four top edges into their correct slots. The beginner algorithm is a longer sequence that cycles edges while preserving everything else:</p>
<p class="alg">F2 U R L F2 R L U2 F2</p>
<p>or the alternative <span class="alg">R2 U R U R' U' R' U' R' U R'</span>.</p>
<h3>How to use it</h3>
<ol>
<li>Identify which edges need to move. If only two adjacent edges are swapped, position them and execute.</li>
<li>If edges are already correct, skip — your cube is solved!</li>
<li>For the F2 algorithm: hold the cube so a correctly-placed edge (if any) is at back, then execute.</li>
<li>Check the result; repeat with U adjustments if needed.</li>
</ol>
<h3>Edge permutation cases</h3>
<ul>
<li><strong>Adjacent swap</strong> — two neighboring edges exchanged.</li>
<li><strong>Diagonal swap</strong> — two opposite edges exchanged.</li>
<li><strong>Three-cycle / four-cycle</strong> — edges rotated around the top.</li>
<li><strong>Already solved</strong> — skip the step entirely.</li>
</ul>
<h3>You did it</h3>
<p>When all edges align with their centers, the cube is solved. Your first solve might take an hour; with practice, LBL drops to minutes. Now learn <a href="pages/course.html?id=cfop-intermediate">CFOP</a> to break into seconds.</p>
<div class="callout tip"><div class="callout-title">Celebrate</div>Solve your first cube all the way through, then solve a second one immediately. The second is always dramatically faster — pattern recognition is already building.</div>
`,
        quiz: [
          { q: "The final step permutes…", options: ["Last-layer edges", "Last-layer corners", "Middle edges", "The cross"], answer: 0 },
          { q: "A beginner last-layer edge algorithm is…", options: ["F2 U R L F2 R L U2 F2", "R U R'", "Sune", "R U R' U' R' F R F'"], answer: 0 }
        ]
      }
    ]
  });
})();
