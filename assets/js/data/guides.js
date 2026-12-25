/* EasySolves — Guides data */
(function () {
  "use strict";
  window.EASY_GUIDES = window.EASY_GUIDES || [];

  window.EASY_GUIDES.push(
    {
      id: "first-solve",
      title: "Your First Solve: A Step-by-Step Walkthrough",
      summary: "Everything you need to solve your first 3×3 cube — from scramble to solved.",
      tags: "beginner first solve walkthrough",
      body: `
<p>Solving your first cube is a milestone. This guide walks you through the entire process — what to do, what to expect, and how to not get frustrated.</p>
<h3>Before you start</h3>
<ul>
<li>Have a cube (any cube works — speedcube not required).</li>
<li>Learn the basic notation: R, L, U, D, F, B and primes.</li>
<li>Find a quiet space where you won't be interrupted.</li>
<li>Mental preparation: your first solve will take 30–60 minutes. That's normal.</li>
</ul>
<h3>The solve process</h3>
<ol>
<li><strong>Scramble:</strong> Mix up the cube with random turns — about 20–25 moves.</li>
<li><strong>White cross:</strong> Solve the four white edges on the bottom. Take your time — this is the foundation.</li>
<li><strong>White corners:</strong> Insert the four white corners using R U R' algorithms.</li>
<li><strong>Middle layer:</strong> Place the four middle edges using the left/right insertion algorithms.</li>
<li><strong>Yellow cross:</strong> Orient the last-layer edges (dot → L → line cases).</li>
<li><strong>Yellow corners orientation:</strong> Use Sune to make all yellow stickers face up.</li>
<li><strong>Yellow corners position:</strong> Use the headlights algorithm to position corners.</li>
<li><strong>Yellow edges position:</strong> Use the final edge permutation algorithm.</li>
</ol>
<h3>Common first-solve problems</h3>
<ul>
<li><strong>Can't find a piece:</strong> Check all layers — pieces move when you turn faces.</li>
<li><strong>Piece in wrong place:</strong> That's okay — algorithms will fix it in later steps.</li>
<li><strong>Lost track:</strong> Write down which step you're on. Restart if needed.</li>
<li><strong>Frustration:</strong> Take a break. Everyone struggles on their first solve.</li>
</ul>
<h3>After your first solve</h3>
<p>Immediately solve a second cube. The second is always dramatically faster — pattern recognition is already building. Aim for under 20 minutes on your second try.</p>
<div class="callout tip"><div class="callout-title">Pro tip</div>Don't aim for speed on your first solves — aim for completion. Speed comes naturally after you've solved 10–20 cubes.</div>
`
    },
    {
      id: "practice-plan",
      title: "A Practical Weekly Practice Plan",
      summary: "A sustainable schedule for improving from beginner to intermediate.",
      tags: "practice schedule routine weekly",
      body: `
<p>Consistent practice beats sporadic binges. Here's a practical weekly plan that balances skill development, full solves, and rest.</p>
<h3>Daily structure (30–45 minutes)</h3>
<ol>
<li><strong>Warm-up (5 min):</strong> Easy solves or 2×2 — prime your muscles.</li>
<li><strong>Skill drill (15 min):</strong> Focus on one weakness — cross cases, F2L recognition, or algorithm memorization.</li>
<li><strong>Full solves (15 min):</strong> Timed solves to apply skills — track your times.</li>
<li><strong>Review (5 min):</strong> Analyze what went wrong, plan next drill.</li>
</ol>
<h3>Weekly breakdown</h3>
<table>
<tr><th>Day</th><th>Focus</th><th>Activity</th></tr>
<tr><td>Mon</td><td>Cross</td><td>Cross case drills + full solves</td></tr>
<tr><td>Tue</td><td>F2L</td><td>F2L recognition drills + full solves</td></tr>
<tr><td>Wed</td><td>OLL</td><td>OLL algorithm practice + recognition</td></tr>
<tr><td>Thu</td><td>PLL</td><td>PLL algorithm practice + recognition</td></tr>
<tr><td>Fri</td><td>Lookahead</td><td>Slow solves focusing on transitions</td></tr>
<tr><td>Sat</td><td>Full practice</td><td>Timed Ao5 solves + analysis</td></tr>
<tr><td>Sun</td><td>Rest/review</td><td>Light review or complete rest</td></tr>
</table>
<h3>Progress milestones</h3>
<ul>
<li><strong>Week 1–2:</strong> Learn method, solve consistently (5–10 min).</li>
<li><strong>Week 3–4:</strong> Speed up to 3–5 min solves.</li>
<li><strong>Month 2:</strong> Transition to CFOP basics (2-look OLL/PLL).</li>
<li><strong>Month 3:</strong> Consistent sub-2 solves.</li>
<li><strong>Month 6:</strong> Sub-60 territory with full OLL/PLL.</li>
</ul>
<div class="callout"><div class="callout-title">Adjust as needed</div>This is a template — adjust based on your schedule and goals. The key is consistency, not perfection.</div>
`
    },
    {
      id: "notation-cheatsheet",
      title: "Cube Notation Cheatsheet",
      summary: "A quick reference for all cube notation symbols.",
      tags: "notation reference cheatsheet symbols",
      body: `
<p>Keep this cheatsheet handy until notation becomes second nature.</p>
<h3>Face turns</h3>
<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td><span class="alg">R</span></td><td>Right face, 90° clockwise</td></tr>
<tr><td><span class="alg">L</span></td><td>Left face, 90° clockwise</td></tr>
<tr><td><span class="alg">U</span></td><td>Up face, 90° clockwise</td></tr>
<tr><td><span class="alg">D</span></td><td>Down face, 90° clockwise (from below)</td></tr>
<tr><td><span class="alg">F</span></td><td>Front face, 90° clockwise</td></tr>
<tr><td><span class="alg">B</span></td><td>Back face, 90° clockwise (from behind)</td></tr>
</table>
<h3>Modifiers</h3>
<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td><span class="alg">'</span></td><td>Counterclockwise (prime)</td></tr>
<tr><td><span class="alg">2</span></td><td>180° (double turn)</td></tr>
</table>
<h3>Slices and rotations</h3>
<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td><span class="alg">M</span></td><td>Middle slice between L/R (follows L)</td></tr>
<tr><td><span class="alg">E</span></td><td>Equator slice between U/D (follows D)</td></tr>
<tr><td><span class="alg">S</span></td><td>Standing slice between F/B (follows F)</td></tr>
<tr><td><span class="alg">x</span></td><td>Rotate whole cube around R-L axis</td></tr>
<tr><td><span class="alg">y</span></td><td>Rotate whole cube around U-D axis</td></tr>
<tr><td><span class="alg">z</span></td><td>Rotate whole cube around F-B axis</td></tr>
</table>
<h3>Wide moves</h3>
<table>
<tr><th>Symbol</th><th>Equivalent</th></tr>
<tr><td><span class="alg">r</span></td><td>R + M</td></tr>
<tr><td><span class="alg">l</span></td><td>L' + M'</td></tr>
<tr><td><span class="alg">u</span></td><td>U + E'</td></tr>
<tr><td><span class="alg">d</span></td><td>D + E</td></tr>
<tr><td><span class="alg">f</span></td><td>F + S</td></tr>
<tr><td><span class="alg">b</span></td><td>B' + S'</td></tr>
</table>
<h3>Common algorithms</h3>
<ul>
<li><strong>Sexy move:</strong> <span class="alg">R U R' U'</span></li>
<li><strong>Sune:</strong> <span class="alg">R U R' U R U2 R'</span></li>
<li><strong>Anti-Sune:</strong> <span class="alg">R U2 R' U' R U' R'</span></li>
<li><strong>Yellow cross dot:</strong> <span class="alg">F (R U R' U') F'</span></li>
<li><strong>Middle layer right:</strong> <span class="alg">U R U' R' U' F' U F</span></li>
</ul>
`
    },
    {
      id: "speedcubing-faq",
      title: "Speedcubing FAQ: Common Questions Answered",
      summary: "Answers to the most common questions beginners ask.",
      tags: "faq questions beginner help",
      body: `
<h3>How long does it take to learn?</h3>
<p>Basic solving: 1–2 weeks of practice. Consistent 1–2 minute solves: 1–2 months. Sub-30 seconds: 6–12 months of dedicated practice.</p>
<h3>Do I need a special cube?</h3>
<p>Not for learning — any cube works. For speed, a modern speedcube ($20–30) makes a noticeable difference. Don't buy expensive cubes until you're serious.</p>
<h3>Is speedcubing hard?</h3>
<p>The basics are easy — anyone can learn in a week. Mastery takes years. The learning curve is steep at first, then plateaus, then improves steadily.</p>
<h3>How do I get faster?</h3>
<p>Practice consistently (daily beats weekly), learn algorithms systematically, work on lookahead, and track your progress. Speed comes from efficiency, not just TPS.</p>
<h3>What method should I learn?</h3>
<p>Start with layer-by-layer (easiest to learn), then transition to CFOP for speed. Roux and ZZ are alternatives for experienced cubers.</p>
<h3>How do I memorize algorithms?</h3>
<p>Understand what they do, practice triggers repeatedly, use flashcards, and drill recognition. Most algorithms become muscle memory within a week of daily practice.</p>
<h3>Why do I keep making mistakes?</h3>
<p>Usually turning accuracy or recognition issues. Slow down, check each step, and drill the specific weakness. Mistakes are diagnostic — they show what to practice.</p>
<h3>Should I compete?</h3>
<p>When you're consistently solving under 2 minutes and want to test your skills. Competitions are fun and motivating — your first one is about experience, not records.</p>
<h3>Where can I learn more?</h3>
<p>This site (EasySolves) covers the complete curriculum. Other resources: speedsolving.com wiki, YouTube tutorials, local cubing groups.</p>
`
    },
    {
      id: "algorithm-learning-guide",
      title: "How to Learn Algorithms Effectively",
      summary: "Proven techniques for memorizing and executing algorithms fast.",
      tags: "algorithms memorize learn practice",
      body: `
<p>Algorithm memorization is a skill — these techniques make it faster and more reliable.</p>
<h3>The memorization process</h3>
<ol>
<li><strong>Understand first:</strong> Know what the algorithm does and why — meaningless memorization fails under pressure.</li>
<li><strong>Chunk it:</strong> Break into triggers (R U R', F R U R' U' F') — chunks are easier to remember.</li>
<li><strong>Write it out:</strong> Physically write the algorithm — engages different memory pathways.</li>
<li><strong>Say it aloud:</strong> "R U R' U R U2 R'" — auditory reinforcement.</li>
<li><strong>Execute slowly:</strong> Do it on your cube slowly, checking each move.</li>
<li><strong>Drill recognition:</strong> See the case, recall the algorithm — use flashcards or apps.</li>
<li><strong>Speed up gradually:</strong> Once accurate, increase speed over days/weeks.</li>
</ol>
<h3>Common mistakes</h3>
<ul>
<li><strong>Memorizing without understanding:</strong> You'll forget it when stressed.</li>
<li><strong>Practicing only execution:</strong> Recognition is equally important.</li>
<li><strong>Too many at once:</strong> Learn 5–10 algorithms per week max.</li>
<li><strong>No review:</strong> Algorithms decay without practice — review weekly.</li>
</ul>
<h3>Time estimates</h3>
<ul>
<li><strong>Beginner algorithms:</strong> Hours to learn, days to memorize.</li>
<li><strong>OLL/PLL:</strong> Days to weeks per set, months for full sets.</li>
<li><strong>F2L cases:</strong> Weeks to months for full recognition.</li>
</ul>
<div class="callout tip"><div class="callout-title">The 3-day rule</div>If you can't recall an algorithm after 3 days of practice, you're not practicing effectively — go back to understanding and chunking.</div>
`
    },
    {
      id: "cube-maintenance-guide",
      title: "Cube Maintenance: Lube, Clean, and Tune",
      summary: "Keep your speedcube fast — lubrication, cleaning, and adjustment guide.",
      tags: "maintenance lube clean tune hardware",
      body: `
<p>Regular maintenance keeps your cube fast and prevents problems. Here's a complete guide.</p>
<h3>When to maintain</h3>
<ul>
<li><strong>Weekly:</strong> Wipe down, check for debris.</li>
<li><strong>Monthly:</strong> Re-lube if cube feels dry or sticky.</li>
<li><strong>After drops:</strong> Inspect for damage, re-lube if needed.</li>
<li><strong>Before competitions:</strong> Fresh lube ensures peak performance.</li>
</ul>
<h3>Lubrication process</h3>
<ol>
<li><strong>Disassemble:</strong> Remove screws, take cube apart (if comfortable — watch tutorials).</li>
<li><strong>Clean:</strong> Remove old lube and debris with isopropyl alcohol (90%+).</li>
<li><strong>Apply lube:</strong> 2–3 drops per contact point — don't overdo it.</li>
<li><strong>Reassemble:</strong> Tighten screws to medium tension.</li>
<li><strong>Test:</strong> Turn the cube — should feel smooth, not sluggish.</li>
</ol>
<h3>Lube types</h3>
<table>
<tr><th>Type</th><th>Best for</th><th>Characteristics</th></tr>
<tr><td>Water-based</td><td>Most cubes</td><td>Easy cleanup, moderate durability</td></tr>
<tr><td>Silicone-based</td><td>Competition cubes</td><td>Very smooth, long-lasting</td></tr>
<tr><td>PTFE (Teflon)</td><td>Specific mechanisms</td><td>Dry lubricant, no mess</td></tr>
</table>
<h3>Tension adjustment</h3>
<ul>
<li><strong>Too loose:</strong> Pieces pop or catch — tighten slightly.</li>
<li><strong>Too tight:</strong> Turns feel heavy — loosen slightly.</li>
<li><strong>Just right:</strong> Fast turns, no pops, stable feel.</li>
</ul>
<h3>Common problems</h3>
<ul>
<li><strong>Sticky turns:</strong> Old lube or debris — clean and re-lube.</li>
<li><strong>Piece pops:</strong> Too loose or poor turning technique — tighten or fix technique.</li>
<li><strong>Grinding noise:</strong> Damaged mechanism — inspect for broken parts.</li>
<li><strong>Magnets weak:</strong> Adjust magnet tension or replace magnets.</li>
</ul>
`
    },
    {
      id: "competition-prep-guide",
      title: "Preparing for Your First Competition",
      summary: "Everything you need to know before attending your first WCA event.",
      tags: "competition first prep wca guide",
      body: `
<p>Your first competition is exciting but nerve-wracking. This guide prepares you for what to expect.</p>
<h3>Before the competition</h3>
<ol>
<li><strong>Register:</strong> Sign up on the WCA website or through the local organizer.</li>
<li><strong>Practice under pressure:</strong> Solve with a timer, in public, with people watching.</li>
<li><strong>Know the rules:</strong> Read the WCA regulations for your event — especially inspection, timing, and penalties.</li>
<li><strong>Prepare equipment:</strong> Charged devices, lubricated cube, backup cube, mat (optional).</li>
<li><strong>Get enough sleep:</strong> Rest is as important as practice before competition.</li>
</ol>
<h3>At the competition</h3>
<ul>
<li><strong>Arrive early:</strong> Register, find your events, meet other cubers.</li>
<li><strong>Warm up:</strong> Do some easy solves before your event starts.</li>
<li><strong>Stay calm:</strong> Nerves are normal — focus on your process, not the outcome.</li>
<li><strong>Follow instructions:</strong> Listen to judges and staff — they ensure fair play.</li>
<li><strong>Have fun:</strong> Your first competition is about experience, not records.</li>
</ul>
<h3>Common first-competition mistakes</h3>
<ul>
<li><strong>Not knowing rules:</strong> Read regulations beforehand — judges can't explain everything.</li>
<li><strong>Packing wrong:</strong> Bring backup cube, charged timer, water, snacks.</li>
<li><strong>Nervousness:</strong> Practice under pressure beforehand — simulate competition conditions.</li>
<li><strong>Comparing to others:</strong> Everyone was a beginner once — focus on your own progress.</li>
</ul>
<h3>After the competition</h3>
<ul>
<li><strong>Review results:</strong> Analyze your times — identify strengths and weaknesses.</li>
<li><strong>Learn from mistakes:</strong> What went wrong? How can you improve?</li>
<li><strong>Connect with cubers:</strong> Exchange contacts, join local groups.</li>
<li><strong>Plan next steps:</strong> Set goals for your next competition or practice block.</li>
</ul>
`
    }
  );
})();
