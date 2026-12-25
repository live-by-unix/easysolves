/* EasySolves — Course data, part F: Other Solving Methods */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "other-methods",
    title: "Other Solving Methods",
    level: "intermediate",
    summary: "Roux, ZZ, Petrus, CFCE, Heise, and Waterman — alternatives to CFOP for different solving styles.",
    lessons: [
      {
        id: "roux-method",
        title: "Roux method",
        summary: "Block-building method popular among top cubers — solve in two blocks.",
        body: `
<p><strong>Roux</strong> is the second most popular speedcubing method after CFOP. It builds the cube in two <strong>blocks</strong> — a 1×2×3 block on the left and a 1×2×3 block on the right — then finishes with last-layer algorithms.</p>
<h3>Phases</h3>
<ol>
<li><strong>First block:</strong> Solve a 1×2×3 block (two corners + three edges) on the left side, ignoring the rest.</li>
<li><strong>Second block:</strong> Solve the matching block on the right, completing the first two layers.</li>
<li><strong>Last layer:</strong> Orient and permute the remaining pieces — similar to CFOP's OLL/PLL but with Roux-specific algorithms.</li>
</ol>
<h3>Advantages</h3>
<ul>
<li><strong>Fewer rotations:</strong> Roux uses mostly M and E slice moves, keeping the cube still.</li>
<li><strong>Block building:</strong> solving bigger chunks feels more intuitive than piece-by-piece.</li>
<li><strong>Fast execution:</strong> popular among sub-15 cubers.</li>
</ul>
<h3>Disadvantages</h3>
<ul>
<li><strong>Slice-move heavy:</strong> M and E moves are less intuitive for beginners.</li>
<li><strong>Smaller community:</strong> fewer tutorials and algorithms than CFOP.</li>
<li><strong>Learning curve:</strong> harder to find beginner-friendly Roux resources.</li>
</ul>
<h3>Who should learn Roux?</h3>
<p>Cubers who dislike rotations, prefer block-building intuition, or want an alternative to CFOP's algorithm-heavy approach. Many top cubers switch to Roux after mastering CFOP.</p>
`,
        quiz: [
          { q: "Roux solves the cube in…", options: ["Two blocks then last layer", "Layers bottom to top", "Cross then F2L", "Edges then corners"], answer: 0 },
          { q: "Roux's main advantage is…", options: ["Fewer rotations", "More algorithms", "Easier for beginners", "Faster TPS"], answer: 0 }
        ]
      },
      {
        id: "zz-method",
        title: "ZZ method",
        summary: "Zbigniew Zborowski's method — solve edges first, then corners, with EOLine.",
        body: `
<p><strong>ZZ</strong> (Zbigniew Zborowski) is a method that solves edges before corners — the opposite of CFOP. Its signature is the <strong>EOLine</strong> (Edges Orientation Line), a last-layer edge-orientation technique that pairs with a special F2L.</p>
<h3>Phases</h3>
<ol>
<li><strong>Cross:</strong> Solve four edges on the bottom (like CFOP, but any color).</li>
<li><strong>EOLine:</strong> Orient last-layer edges while solving F2L — saves a step.</li>
<li><strong>F2L:</strong> Solve corner-edge pairs, but with ZZ-specific triggers.</li>
<li><strong>LL:</strong> Finish with OLL/PLL variants designed for ZZ's edge-first approach.</li>
</ol>
<h3>Advantages</h3>
<ul>
<li><strong>No cross-color commitment:</strong> more flexible than CFOP's fixed cross.</li>
<li><strong>EOLine efficiency:</strong> combines edge orientation with F2L — saves ~1 second.</li>
<li><strong>Good for lookahead:</strong> edge-first solving builds different recognition skills.</li>
</ul>
<h3>Disadvantages</h3>
<ul>
<li><strong>Complex notation:</strong> ZZ uses its own trigger system that's harder to learn.</li>
<li><strong>Smaller community:</strong> fewer resources than CFOP or Roux.</li>
<li><strong>Steep learning curve:</strong> not beginner-friendly.</li>
</ul>
<h3>Who should learn ZZ?</h3>
<p>Experienced cubers looking for an alternative to CFOP, or those who struggle with CFOP's cross-color rigidity. ZZ rewards flexible thinking.</p>
`,
        quiz: [
          { q: "ZZ solves…", options: ["Edges before corners", "Corners before edges", "Layers bottom to top", "Blocks"], answer: 0 },
          { q: "EOLine is…", options: ["Edge orientation combined with F2L", "A cross variant", "A PLL algorithm", "A cube rotation"], answer: 0 }
        ]
      },
      {
        id: "petrus-method",
        title: "Petrus method",
        summary: "Block-building method — solve two layers, then corners, then edges.",
        body: `
<p><strong>Petrus</strong> is a block-building method named after Lars Petrus. It solves the cube in large chunks rather than piece-by-piece, making it intuitive for visual thinkers.</p>
<h3>Phases</h3>
<ol>
<li><strong>2×2×2 block:</strong> Solve a corner + three edges forming a 2×2×2 block.</li>
<li><strong>2×2×3 block:</strong> Extend to a 2×2×3 block (adds one more edge).</li>
<li><strong>First two layers:</strong> Complete the bottom two layers.</li>
<li><strong>Corner permutation:</strong> Permute the four top corners.</li>
<li><strong>Edge permutation:</strong> Permute the remaining edges.</li>
</ol>
<h3>Advantages</h3>
<ul>
<li><strong>Block intuition:</strong> solving big chunks feels natural.</li>
<li><strong>Fewer algorithms:</strong> mostly intuitive block building.</li>
<li><strong>Good for beginners:</strong> easier to understand than CFOP's piece-by-piece.</li>
</ul>
<h3>Disadvantages</h3>
<ul>
<li><strong>Not fastest:</strong> rarely used for sub-20; more of a casual/learning method.</li>
<li><strong>Block disruption:</strong> extending blocks can break earlier work.</li>
<li><strong>Less community support:</strong> fewer tutorials than CFOP.</li>
</ul>
<h3>Who should learn Petrus?</h3>
<p>Casual solvers who want a more intuitive method, or beginners who find CFOP's piece-by-piece approach tedious. Petrus is satisfying but not competitive.</p>
`,
        quiz: [
          { q: "Petrus solves the cube in…", options: ["Blocks then layers then permutations", "Cross then F2L", "Edges then corners", "Layers bottom to top"], answer: 0 },
          { q: "Petrus's main advantage is…", options: ["Block-building intuition", "Speed", "Fewest algorithms", "WCA popularity"], answer: 0 }
        ]
      },
      {
        id: "cfce-method",
        title: "CFCE method",
        summary: "Cubic Continuation — a CFOP variant with different last-layer approach.",
        body: `
<p><strong>CFCE</strong> (Cubic Continuation) is a CFOP variant developed for solving the 4×4 (and larger cubes) efficiently. It adapts CFOP principles to big cubes where parity and center-building are challenges.</p>
<h3>Phases</h3>
<ol>
<li><strong>Centers:</strong> Build the six centers first (like 3×3 cross but for centers).</li>
<li><strong>Edges:</strong> Pair edge pieces (4×4 has 24 edges vs. 12 on 3×3).</li>
<li><strong>Continuation:</strong> Solve like a 3×3 once centers and edges are reduced.</li>
</ol>
<h3>Key differences from 3×3 CFOP</h3>
<ul>
<li><strong>Parity:</strong> 4×4+ cubes can reach impossible 3×3 states — CFCE includes parity algorithms.</li>
<li><strong>Center building:</strong> more complex than 3×3 cross — involves solving 2×2 center blocks.</li>
<li><strong>Edge pairing:</strong> edges come in pairs; you match them before treating as single edges.</li>
</ul>
<h3>When to use CFCE</h3>
<p>For 4×4 and larger cubes. It's not a 3×3 method — it's specifically designed for big-cube solving where standard CFOP doesn't directly apply.</p>
`,
        quiz: [
          { q: "CFCE is designed for…", options: ["4×4 and larger cubes", "3×3 only", "2×2 only", "Pyraminx"], answer: 0 },
          { q: "The 'parity' problem occurs on…", options: ["4×4+ cubes", "3×3", "2×2", "All puzzles equally"], answer: 0 }
        ]
      },
      {
        id: "heise-method",
        title: "Heise method",
        summary: "A 3×3 method that solves in a specific order: corners, edges, then last layer.",
        body: `
<p><strong>Heise</strong> is a less common 3×3 method that solves corners before edges — unusual because most methods do edges first. It was developed for solving with minimal rotations.</p>
<h3>Phases</h3>
<ol>
<li><strong>First layer corners:</strong> Solve four bottom corners (no cross first).</li>
<li><strong>Middle layer edges:</strong> Insert the four middle edges.</li>
<li><strong>Top layer:</strong> Solve remaining pieces.</li>
</ol>
<h3>Characteristics</h3>
<ul>
<li><strong>Corner-first:</strong> unusual order that some find intuitive.</li>
<li><strong>Few rotations:</strong> designed to minimize x/y/z turns.</li>
<li><strong>Niche method:</strong> small community; mostly used by specific cubers.</li>
</ul>
<h3>Assessment</h3>
<p>Heise is interesting but not competitive — CFOP and Roux dominate speedcubing. Learn it for curiosity or if corner-first solving clicks for you.</p>
`,
        quiz: [
          { q: "Heise solves…", options: ["Corners before edges", "Edges before corners", "Layers", "Blocks"], answer: 0 },
          { q: "Heise's main feature is…", options: ["Minimal rotations", "Most algorithms", "Beginner-friendly", "WCA standard"], answer: 0 }
        ]
      },
      {
        id: "waterman-method",
        title: "Waterman method",
        summary: "An old method solving edges in pairs — historically significant, rarely used today.",
        body: `
<p><strong>Waterman</strong> is one of the oldest speedcubing methods, developed in the 1980s. It solves edges in pairs (opposite edges together) rather than individually, which was innovative for its time.</p>
<h3>Phases</h3>
<ol>
<li><strong>Edge pairs:</strong> Solve opposite edge pairs on the cube.</li>
<li><strong>Remaining edges:</strong> Complete edge placement.</li>
<li><strong>Corners:</strong> Solve all corners.</li>
<li><strong>Last layer:</strong> Finish orientation and permutation.</li>
</ol>
<h3>Historical context</h3>
<p>Waterman was popular in the 1980s–90s before CFOP became dominant. It's historically interesting but impractical for modern speedcubing — CFOP, Roux, and ZZ offer better efficiency.</p>
<h3>Assessment</h3>
<p>Learn Waterman for historical understanding, not for speed. It's a museum piece in the cubing world.</p>
`,
        quiz: [
          { q: "Waterman is…", options: ["An old edge-pair method", "A modern speed method", "A big-cube method", "A beginner method"], answer: 0 },
          { q: "Waterman's main feature is…", options: ["Solving opposite edge pairs", "Fewest turns", "No algorithms", "Fastest method"], answer: 0 }
        ]
      },
      {
        id: "beginner-methods-comparison",
        title: "Beginner methods comparison",
        summary: "How layer-by-layer, Petrus, and other beginner methods compare.",
        body: `
<p>There are several beginner-friendly methods beyond standard layer-by-layer. Here's how they compare:</p>
<table>
<tr><th>Method</th><th>Approach</th><th>Difficulty</th><th>Speed potential</th><th>Best for</th></tr>
<tr><td><strong>Layer-by-layer</strong></td><td>Bottom to top layers</td><td>Easy</td><td>3–7 min</td><td>Most beginners</td></tr>
<tr><td><strong>Petrus</strong></td><td>Block building</td><td>Medium</td><td>2–5 min</td><td>Visual thinkers</td></tr>
<tr><td><strong>Roux (beginner)</strong></td><td>Block building</td><td>Hard</td><td>1–3 min</td><td>Those who like blocks</td></tr>
<tr><td><strong>Heise</strong></td><td>Corner-first</td><td>Medium</td><td>2–5 min</td><td>Corner-first thinkers</td></tr>
<tr><td><strong>Waterman</strong></td><td>Edge pairs</td><td>Medium</td><td>3–7 min</td><td>Historical interest</td></tr>
</table>
<h3>Which should you learn?</h3>
<ul>
<li><strong>Most people:</strong> Layer-by-layer first, then CFOP.</li>
<li><strong>Visual thinkers:</strong> Petrus might click faster.</li>
<li><strong>Block lovers:</strong> Try Roux after LBL.</li>
<li><strong>Curious cubers:</strong> Learn multiple methods to understand different approaches.</li>
</ul>
<div class="callout tip"><div class="callout-title">Recommendation</div>Learn layer-by-layer first — it's the most documented and has the most resources. Once you can solve consistently, transition to CFOP for speed.</div>
`,
        quiz: [
          { q: "The most beginner-friendly method is…", options: ["Layer-by-layer", "Roux", "ZZ", "Waterman"], answer: 0 },
          { q: "Petrus is best for…", options: ["Visual thinkers who like blocks", "Speed cubers", "Big cubes", "Beginners only"], answer: 0 }
        ]
      }
    ]
  });
})();
