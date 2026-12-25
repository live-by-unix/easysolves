/* EasySolves — Course data, part E: Advanced CFOP */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "cfop-advanced",
    title: "Advanced CFOP",
    level: "advanced",
    summary: "The complete CFOP curriculum: advanced cross, all F2L cases, full OLL (57), full PLL (21), COLL, Winter Variation, and ZBLL.",
    lessons: [
      {
        id: "adv-cross",
        title: "Advanced cross: planning and X-cross",
        summary: "Sub-6-turn crosses, cross-plus-one, and solving the cross before inspection ends.",
        body: `
<p>At the advanced level, the cross stops being a solved problem and becomes a <strong>planning puzzle</strong>. The best cubers solve cross-plus-one — cross and first F2L pair — before their hands even touch the cube's turning faces.</p>
<h3>Cross planning framework</h3>
<ol>
<li><strong>Choose cross color intelligently.</strong> Sometimes white is best; sometimes a different color gives a shorter cross or better F2L setup.</li>
<li><strong>Find the "anchor" edge.</strong> Start with the edge that's hardest to insert or already positioned.</li>
<li><strong>Sequence the inserts.</strong> Each edge insertion should set up the next — minimize cube reorientation.</li>
<li><strong>Look for cross-plus-one.</strong> If the first F2L pair is already aligned with your cross, plan to insert it immediately after.</li>
</ol>
<h3>X-cross</h3>
<p><strong>X-cross</strong> means solving the cross <em>and</em> the first F2L pair during inspection — literally before turning. It's the gold standard for advanced cross planning. Achieving it requires memorizing cross cases and recognizing F2L setups instantly.</p>
<h3>Cross efficiency metrics</h3>
<ul>
<li><strong>≤5 turns:</strong> excellent — often cross-plus-one territory.</li>
<li><strong>6–8 turns:</strong> good — standard for intermediate.</li>
<li><strong>9–12 turns:</strong> acceptable but improvable.</li>
<li><strong>13+ turns:</strong> you're losing seconds every solve.</li>
</ul>
<div class="callout tip"><div class="callout-title">Drill</div>Practice cross-only solves with a 15-second timer. After each solve, count your turns. Aim for consistent ≤6. Then add "plus one" — solve cross + first pair, still within inspection.</div>
`,
        quiz: [
          { q: "X-cross means…", options: ["Cross + first F2L pair solved during inspection", "Cross on any color", "Cross in 10+ turns", "Cross without looking"], answer: 0 },
          { q: "An excellent cross is…", options: ["≤5 turns", "10–12 turns", "15 turns", "Any length"], answer: 0 }
        ]
      },
      {
        id: "adv-f2l",
        title: "Advanced F2L: all cases and techniques",
        summary: "Master every F2L category — intuitive, algorithmic, slot preservation, rotation reduction.",
        body: `
<p>F2L is where 80% of your solve time lives. Advanced F2L means recognizing all 41 cases instantly, executing efficient solutions, and preserving slot position for lookahead.</p>
<h3>Case categories</h3>
<table>
<tr><th>Category</th><th>Description</th><th>Difficulty</th></tr>
<tr><td><strong>Easy</strong></td><td>Corner in slot, edge in U — direct insert</td><td>★</td></tr>
<tr><td><strong>Medium</strong></td><td>Both in U, paired — standard triggers</td><td>★★</td></tr>
<tr><td><strong>Hard</strong></td><td>Unpaired in U — requires pairing first</td><td>★★★</td></tr>
<tr><td><strong>Very hard</strong></td><td>One/both in middle layer — extraction needed</td><td>★★★★</td></tr>
</table>
<h3>Solution approaches</h3>
<ul>
<li><strong>Intuitive:</strong> learn triggers and patterns; adapt to any case. Most cubers use this.</li>
<li><strong>Algorithmic:</strong> memorize specific algorithms for common cases. Faster once learned but less flexible.</li>
<li><strong>Hybrid:</strong> intuitive for most cases, algorithms for the 5–6 hardest.</li>
</ul>
<h3>Advanced techniques</h3>
<ul>
<li><strong>Slot preservation:</strong> insert pairs without disturbing adjacent slots — keeps lookahead clean.</li>
<li><strong>Rotation reduction:</strong> choose insert angles that don't require x/y/z rotations.</li>
<li><strong>Cross-color choice:</strong> pick the cross color that gives easiest F2L, not just shortest cross.</li>
<li><strong>Pairing during opponent's turn:</strong> in competitions, use inspection + opponent's solve time to plan your F2L.</li>
</ul>
<h3>Lookahead techniques</h3>
<p>While executing pair 1, track pair 2's position. While executing pair 2, start recognizing OLL. This continuous tracking eliminates pauses — the single biggest speed factor after algorithms.</p>
<div class="callout"><div class="callout-title">Practice structure</div>Drill F2L cases with a partner or app. Solve only F2L (cross + 4 pairs) repeatedly. Track: cases solved without regrips, average time, rotation count.</div>
`,
        quiz: [
          { q: "F2L has how many distinct cases?", options: ["41", "21", "57", "4"], answer: 0 },
          { q: "Slot preservation means…", options: ["Inserting pairs without disturbing adjacent slots", "Keeping slots empty", "Memorizing slot positions", "Rotating less"], answer: 0 }
        ]
      },
      {
        id: "full-oll",
        title: "Full OLL — all 57 cases",
        summary: "One-look last-layer orientation: every case, every algorithm, recognition guide.",
        body: `
<p><strong>Full OLL</strong> solves last-layer orientation in a single algorithm — no two-look needed. There are <strong>57 standard OLL cases</strong>, ranging from the simple dot to complex T, U, and H permutations. Mastering all 57 eliminates one full step from every solve.</p>
<h3>How to learn 57 cases</h3>
<ol>
<li><strong>Group by shape:</strong> dot/L/line cases first (easiest), then corner-orientation cases, then complex perms.</li>
<li><strong>Learn recognition triggers:</strong> each case has a visual pattern — yellow corners/edges positions.</li>
<li><strong>Drill with flashcards:</strong> the <a href="pages/practice.html">Practice Center</a> has OLL recognition drills.</li>
<li><strong>Practice triggers:</strong> most OLL algorithms are variations on <span class="alg">R U R' U'</span> and <span class="alg">F R U R' U' F'</span>.</li>
</ol>
<h3>Algorithm selection</h3>
<p>Many OLL cases have multiple algorithms. Choose based on:</p>
<ul>
<li><strong>Finger tricks:</strong> which algorithm flows best from your current grip?</li>
<li><strong>Rotation needs:</strong> some algorithms need setup rotations; prefer ones that don't.</li>
<li><strong>Trigger familiarity:</strong> algorithms using moves you already know are easier to learn.</li>
</ul>
<h3>The complete case list</h3>
<p>Below are all 57 standard OLL cases with algorithms and recognition notes. Use the search and filters to find specific cases.</p>
<div data-alg-table="oll"></div>
<div class="callout tip"><div class="callout-title">Study method</div>Don't try to learn all 57 at once. Learn 5–10 per week, drill them daily, and add them to your muscle memory gradually. Most cubers reach full OLL in 3–6 months of consistent practice.</div>
`,
        quiz: [
          { q: "How many standard OLL cases are there?", options: ["57", "21", "41", "12"], answer: 0 },
          { q: "Full OLL solves orientation in…", options: ["One algorithm", "Two steps", "Three steps", "Depends on case"], answer: 0 }
        ]
      },
      {
        id: "full-pll",
        title: "Full PLL — all 21 cases",
        summary: "One-look last-layer permutation: every case, every algorithm, recognition guide.",
        body: `
<p><strong>Full PLL</strong> permutes the last layer in a single algorithm — all corners and edges in correct position. There are <strong>21 standard PLL cases</strong>, from simple adjacent swaps to complex T, J, R, and F perms. Combined with full OLL, this completes CFOP.</p>
<h3>PLL structure</h3>
<ul>
<li><strong>Corner permutations (9):</strong> solved, Aa, Ab, Aa-perm, E-perm, H, Z, U, T, J, R, F — corners only.</li>
<li><strong>Edge permutations (6):</strong> Ua, Ub, H, Z — edges only.</li>
<li><strong>Combined (6):</strong> Cases where both corners and edges permute together.</li>
</ul>
<h3>Learning strategy</h3>
<ol>
<li><strong>Start with corner-only cases:</strong> Aa, Ab, H, Z, U — simpler algorithms.</li>
<li><strong>Add edge-only:</strong> Ua, Ub, H, Z perms.</li>
<li><strong>Finish with combined:</strong> T, J, R, F, E perms — the hardest.</li>
<li><strong>Drill recognition:</strong> PLL cases are identified by the pattern of stickers on the last layer — use the Practice Center drills.</li>
</ol>
<h3>The complete case list</h3>
<p>Below are all 21 standard PLL cases with algorithms and recognition notes.</p>
<div data-alg-table="pll"></div>
<div class="callout tip"><div class="callout-title">PLL recognition</div>PLL is about <em>position</em>, not orientation. Look for the pattern of colored stickers on the side faces — matching colors indicate solved pieces, mismatches show what needs permuting.</div>
`,
        quiz: [
          { q: "How many standard PLL cases are there?", options: ["21", "57", "41", "9"], answer: 0 },
          { q: "PLL permutes…", options: ["Last-layer pieces into correct positions", "Only edges", "Only corners", "The cross"], answer: 0 }
        ]
      },
      {
        id: "coll",
        title: "COLL — Corners of Last Layer",
        summary: "Combine OLL and PLL corner work into one step — save a full algorithm.",
        body: `
<p><strong>COLL</strong> (Corners of Last Layer) solves corner orientation <em>and</em> permutation simultaneously. Instead of OLL-corner + PLL-corner, you do one algorithm that handles both. This saves ~1 second per solve.</p>
<h3>Why COLL?</h3>
<ul>
<li><strong>One algorithm instead of two:</strong> eliminates a full step.</li>
<li><strong>Better lookahead:</strong> you know your PLL edge case earlier.</li>
<li><strong>Fewer rotations:</strong> COLL algorithms often set up PLL perfectly.</li>
</ul>
<h3>COLL cases</h3>
<p>There are 39 COLL cases, but most cubers learn the most common ~10. The basic COLL approach:</p>
<ol>
<li>After OLL edges (cross) and F2L, look at corner orientation.</li>
<li>If corners need orientation + permutation, use a COLL algorithm.</li>
<li>If only permutation needed, use standard PLL.</li>
</ol>
<h3>Learning COLL</h3>
<p>COLL is advanced — learn it after full OLL and PLL are solid. Start with the "Easy COLL" cases (where corners are already oriented), then add orientation cases. The Winter Variation (next lesson) is a COLL-based method.</p>
<div class="callout"><div class="callout-title">When to learn COLL</div>Only after you're consistent at full OLL/PLL and sub-30. COLL adds complexity; master the basics first.</div>
`,
        quiz: [
          { q: "COLL solves…", options: ["Corner orientation and permutation together", "Only edges", "Only corners", "The cross"], answer: 0 },
          { q: "COLL saves roughly…", options: ["1 second per solve", "5 seconds", "No time", "10 seconds"], answer: 0 }
        ]
      },
      {
        id: "winter-variation",
        title: "Winter Variation",
        summary: "A CFOP variant that combines F2L and OLL for faster last-layer entry.",
        body: `
<p>The <strong>Winter Variation</strong> is a CFOP modification where you solve F2L <em>and</em> orient the last layer simultaneously — essentially doing OLL during F2L. This reduces the last layer to PLL-only.</p>
<h3>How it works</h3>
<ol>
<li>After cross, solve F2L pairs as usual.</li>
<li>On the <em>last</em> F2L pair, instead of normal insertion, execute an algorithm that also orients the last layer.</li>
<li>This requires recognizing both the F2L case and the OLL case simultaneously — advanced recognition.</li>
<li>Result: skip OLL entirely, go straight to PLL.</li>
</ol>
<h3>Advantages</h3>
<ul>
<li>One less step = faster solves.</li>
<li>Better flow — no pause between F2L and OLL.</li>
<li>Popular among sub-20 cubers.</li>
</ul>
<h3>Disadvantages</h3>
<ul>
<li>Requires knowing which OLL case will result — harder recognition.</li>
<li>More algorithms to learn (F2L-OLL combos).</li>
<li>Not worth it until full CFOP is automatic.</li>
</ul>
<div class="callout"><div class="callout-title">Prerequisite</div>Master full OLL, full PLL, and advanced F2L first. Winter is an optimization, not a replacement for fundamentals.</div>
`,
        quiz: [
          { q: "Winter Variation combines…", options: ["F2L and OLL", "OLL and PLL", "Cross and F2L", "PLL and inspection"], answer: 0 },
          { q: "Winter eliminates which step?", options: ["OLL", "PLL", "F2L", "Cross"], answer: 0 }
        ]
      },
      {
        id: "zbll",
        title: "ZBLL introduction",
        summary: "The ultimate CFOP: solve the entire last layer in one algorithm — 493 cases.",
        body: `
<p><strong>ZBLL</strong> (ZB Last Layer) solves the entire last layer — orientation <em>and</em> permutation — in a single algorithm. It's the theoretical maximum of CFOP: cross, F2L, then one ZBLL algorithm and the cube is solved.</p>
<h3>Why it's hard</h3>
<ul>
<li><strong>493 cases:</strong> every possible last-layer state has its own algorithm.</li>
<li><strong>Complex recognition:</strong> identifying which of 493 cases you're in takes years.</li>
<li><strong>Long algorithms:</strong> ZBLL algorithms are often 15–20 moves.</li>
<li><strong>Diminishing returns:</strong> saves ~1–2 seconds but requires massive memorization.</li>
</ul>
<h3>Who learns ZBLL?</h3>
<p>Only the world's fastest cubers — sub-10 specialists who have already mastered everything else. For 99.9% of cubers, full OLL + full PLL is the practical endpoint. ZBLL is a curiosity, not a goal.</p>
<h3>Alternatives</h3>
<ul>
<li><strong>HCOL:</strong> Half-COLL — solves half the last layer in one step, more practical than ZBLL.</li>
<li><strong>2-look OLL/PLL:</strong> the standard for most cubers — fast enough without ZBLL complexity.</li>
</ul>
<div class="callout"><div class="callout-title">Reality check</div>ZBLL is impressive but impractical for almost everyone. Focus on mastering OLL/PLL and F2L — that's where real speed comes from.</div>
`,
        quiz: [
          { q: "ZBLL solves…", options: ["Entire last layer in one algorithm", "Only OLL", "Only PLL", "F2L"], answer: 0 },
          { q: "How many ZBLL cases are there?", options: ["493", "57", "21", "41"], answer: 0 }
        ]
      }
    ]
  });
})();
