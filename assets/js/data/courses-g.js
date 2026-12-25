/* EasySolves — Course data, part G: Speedcubing Mastery */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "speed-mastery",
    title: "Speedcubing Mastery",
    level: "advanced",
    summary: "The complete guide to going from good to great: inspection, TPS, recognition, practice structure, and consistency.",
    lessons: [
      {
        id: "inspection-strategy",
        title: "Inspection strategy",
        summary: "The 15 seconds before you touch the cube — where solves are won or lost.",
        body: `
<p><strong>Inspection</strong> is the 15-second window before a solve starts. World-class cubers solve their entire cross and first F2L pair mentally during inspection — before their hands move. This is where speed is really made.</p>
<h3>What to look for</h3>
<ol>
<li><strong>Cross color:</strong> Which color gives the shortest cross? Sometimes not white.</li>
<li><strong>Cross sequence:</strong> The exact order of edge insertions.</li>
<li><strong>First F2L pair:</strong> Can you solve it during inspection (X-cross)?</li>
<li><strong>OLL/PLL preview:</strong> What last-layer cases might appear?</li>
</ol>
<h3>Inspection techniques</h3>
<ul>
<li><strong>Fixed pattern:</strong> Always scan in the same order — cross, then F2L, then LL.</li>
<li><strong>Mental execution:</strong> Don't just identify pieces — visualize the moves.</li>
<li><strong>Time management:</strong> 15 seconds feels long at first; with practice it becomes barely enough.</li>
<li><strong>Scramble-specific:</strong> Every scramble is different — adapt your inspection to what you see.</li>
</ul>
<h3>Common mistakes</h3>
<ul>
<li><strong>Over-planning:</strong> Trying to solve everything mentally causes paralysis.</li>
<li><strong>Under-planning:</strong> Only finding cross, missing F2L opportunities.</li>
<li><strong>Ignoring LL:</strong> Some cubers skip last-layer inspection entirely — wasteful.</li>
</ul>
<div class="callout tip"><div class="callout-title">Drill</div>Practice inspection-only: look at scrambles for 15 seconds, then solve without looking back. Track how often your planned cross matches what you execute.</div>
`,
        quiz: [
          { q: "Inspection time in WCA competition is…", options: ["15 seconds", "10 seconds", "Unlimited", "5 seconds"], answer: 0 },
          { q: "The best cubers solve during inspection…", options: ["Cross and first F2L pair", "Only cross", "Everything", "Nothing"], answer: 0 }
        ]
      },
      {
        id: "cross-planning-master",
        title: "Cross planning mastery",
        summary: "Advanced cross techniques: X-cross, cross-plus-one, and color choice.",
        body: `
<p>Cross planning is the foundation of fast solves. The best cubers don't just find <em>a</em> cross — they find the <em>optimal</em> cross for each scramble.</p>
<h3>Cross case database</h3>
<p>There are ~100 cross cases, but they reduce to patterns: bars, L-shapes, Scarecrows, checkpoints, etc. Learning to recognize these instantly is key.</p>
<h3>Advanced techniques</h3>
<ul>
<li><strong>X-cross:</strong> Cross + first F2L pair solved during inspection. The gold standard.</li>
<li><strong>Cross-plus-one:</strong> Cross solved, first pair positioned for instant insertion.</li>
<li><strong>Color choice:</strong> Sometimes solving cross on a non-white color gives shorter cross or better F2L.</li>
<li><strong>S-slot setup:</strong> Positioning the first F2L slot during cross for smoother transitions.</li>
</ul>
<h3>Planning sequence</h3>
<ol>
<li>Scan all four cross colors — pick the best.</li>
<li>Solve cross mentally — exact moves, not just "find edges."</li>
<li>Check first F2L pair — can you include it?</li>
<li>Note any rotations needed — minimize them.</li>
</ol>
<div class="callout"><div class="callout-title">Time savings</div>A 5-turn cross vs. a 10-turn cross saves ~1 second. Cross-plus-one saves another ~0.5 seconds. These add up across 5 solves in an average.</div>
`,
        quiz: [
          { q: "X-cross includes…", options: ["First F2L pair during inspection", "Only cross", "Two F2L pairs", "OLL preview"], answer: 0 },
          { q: "Color choice means…", options: ["Picking the best cross color per scramble", "Always using white", "Random selection", "WCA requirement"], answer: 0 }
        ]
      },
      {
        id: "advanced-f2l-speed",
        title: "Advanced F2L and lookahead",
        summary: "Expert F2L: all cases, perfect slot preservation, and continuous lookahead.",
        body: `
<p>At the advanced level, F2L isn't just about solving pairs — it's about solving them <em>efficiently</em> while maintaining lookahead for the next pair, OLL, and PLL.</p>
<h3>Expert F2L techniques</h3>
<ul>
<li><strong>Slot preservation:</strong> Insert pairs without disturbing adjacent slots — keeps the cube clean for lookahead.</li>
<li><strong>Rotation-free inserts:</strong> Choose angles that don't require x/y/z rotations.</li>
<li><strong>Pairing during execution:</strong> While inserting pair 1, pair pieces for pair 2 in the U layer.</li>
<li><strong>Case prediction:</strong> Recognize which F2L case you're in before it's fully formed.</li>
</ul>
<h3>Advanced lookahead</h3>
<p>Expert lookahead tracks pieces two steps ahead:</p>
<ul>
<li>During cross: identify first F2L pair AND second pair's rough position.</li>
<li>During F2L pair 1: track pair 2's exact position and pairing status.</li>
<li>During F2L pair 3: start recognizing OLL case forming on top.</li>
<li>During OLL: note PLL case developing underneath.</li>
</ul>
<h3>Efficiency metrics</h3>
<ul>
<li><strong>F2L time:</strong> Should be ~50% of total solve time.</li>
<li><strong>Regrips:</strong> Count hand adjustments — minimize them.</li>
<li><strong>Rotations:</strong> Aim for ≤1 per solve at advanced level.</li>
<li><strong>Pauses:</strong> Time spent thinking = time not turning — eliminate them.</li>
</ul>
<div class="callout tip"><div class="callout-title">Practice structure</div>Drill F2L cases with a partner calling out cases randomly. Solve only F2L (cross + 4 pairs) repeatedly. Track: cases solved without regrips, average time, rotation count.</div>
`,
        quiz: [
          { q: "Expert lookahead tracks…", options: ["Pieces two steps ahead", "Only next pair", "Everything simultaneously", "Nothing"], answer: 0 },
          { q: "F2L should take about…", options: ["50% of solve time", "25%", "75%", "10%"], answer: 0 }
        ]
      },
      {
        id: "tps-and-speed",
        title: "TPS, recognition speed, and turning accuracy",
        summary: "The physical and mental skills that determine your top speed.",
        body: `
<p><strong>TPS</strong> (turns per second) measures how fast you turn. But raw TPS isn't everything — recognition speed and turning accuracy matter just as much.</p>
<h3>TPS breakdown</h3>
<ul>
<li><strong>Raw TPS:</strong> Total turns ÷ solve time. World-class: 8–10 TPS.</li>
<li><strong>Execution TPS:</strong> TPS during algorithms only (excluding inspection and pauses).</li>
<li><strong>Effective TPS:</strong> TPS accounting for pauses and mistakes — the real metric.</li>
</ul>
<h3>Recognition speed</h3>
<p>The ability to identify cases instantly is as important as turning fast. Drills:</p>
<ul>
<li><strong>Algorithm flashcards:</strong> See case, recall algorithm — target <1 second.</li>
<li><strong>Slow-motion study:</strong> Watch solves at 0.5× to see recognition patterns.</li>
<li><strong>Random case practice:</strong> Apps that show random OLL/PLL/F2L cases.</li>
</ul>
<h3>Turning accuracy</h3>
<ul>
<li><strong>Quarter turns:</strong> Stop at exactly 90° — no overshoot.</li>
<li><strong>Double turns:</strong> R2 should be one smooth 180°.</li>
<li><strong>Finger tricks:</strong> Precise finger placement = precise turns.</li>
<li><strong>Slice moves:</strong> Keep fingers on slice, don't grab whole cube.</li>
</ul>
<div class="callout"><div class="callout-title">The speed equation</div>Time = (moves ÷ TPS) + pauses + rotations + mistakes. Improve any term and your average drops. Most cubers over-focus on TPS and under-focus on efficiency.</div>
`,
        quiz: [
          { q: "TPS stands for…", options: ["Turns per second", "Time per solve", "Total puzzles solved", "Technique per second"], answer: 0 },
          { q: "Recognition speed is…", options: ["How fast you identify cases", "How fast you turn", "How fast you inspect", "How fast you memorize"], answer: 0 }
        ]
      },
      {
        id: "finger-tricks-advanced",
        title: "Advanced finger tricks and rotations",
        summary: "Expert-level finger tricks for every move, plus rotation-free solving.",
        body: `
<p>Advanced finger tricks go beyond basic R/U/F pushes — they include wrist rotations, finger rolls, and whole-hand repositioning techniques that maximize TPS while minimizing fatigue.</p>
<h3>Advanced tricks</h3>
<ul>
<li><strong>R U R' U' flow:</strong> The sexy move should be one continuous motion — index pushes R, middle pulls R', index pushes U, middle pulls U'.</li>
<li><strong>Wide moves:</strong> r, u, f turns use two fingers — index and middle — for smoother execution.</li>
<li><strong>Slice moves:</strong> M, E, S use ring/pinky fingers — keep them on the slice, don't grab whole cube.</li>
<li><strong>Rotations:</strong> x, y, z use whole-hand wrist turns — practice making them minimal and precise.</li>
</ul>
<h3>Rotation-free solving</h3>
<p>The ultimate goal: solve without any x/y/z rotations. Techniques:</p>
<ul>
<li><strong>Algorithm selection:</strong> Choose algorithms that don't need rotations.</li>
<li><strong>Cross color choice:</strong> Pick cross color that sets up rotation-free F2L.</li>
<li><strong>Wide moves:</strong> Sometimes replace rotation + face turn with a wide move.</li>
<li><strong>Finger trick adaptation:</strong> Learn triggers from multiple angles.</li>
</ul>
<h3>Practice drills</h3>
<ol>
<li>Drill sexy move 100 times focusing only on finger flow.</li>
<li>Practice algorithms with and without rotations — compare times.</li>
<li>Film yourself — identify unnecessary rotations and pauses.</li>
<li>Track rotation count per solve — aim for ≤1.</li>
</ol>
`,
        quiz: [
          { q: "Advanced finger tricks include…", options: ["Wrist rotations and finger rolls", "Only basic pushes", "Whole-hand turns", "No tricks"], answer: 0 },
          { q: "Rotation-free solving aims for…", options: ["≤1 rotation per solve", "0 rotations always", "5 rotations", "Only x rotations"], answer: 0 }
        ]
      },
      {
        id: "pause-reduction",
        title: "Pause reduction and solve reconstruction",
        summary: "Eliminate hesitation and learn to replay solves mentally — the final speed frontier.",
        body: `
<p><strong>Pauses</strong> — moments where you stop turning to think — are the biggest time sink for most cubers. Eliminating them requires both better recognition and mental training.</p>
<h3>Sources of pauses</h3>
<ul>
<li><strong>Case uncertainty:</strong> "Which algorithm is this?" — solved by more practice.</li>
<li><strong>Lookahead gaps:</strong> "What do I do next?" — solved by better tracking.</li>
<li><strong>Finger trick hesitation:</strong> "How do I turn this?" — solved by drilling triggers.</li>
<li><strong>Mistake recovery:</strong> "Did I mess up?" — solved by better turning accuracy.</li>
</ul>
<h3>Pause reduction techniques</h3>
<ol>
<li><strong>Continuous turning:</strong> Even if you're unsure, keep turning — a wrong turn is faster to fix than a pause.</li>
<li><strong>Trigger automation:</strong> Drill algorithms until they're muscle memory — no thinking required.</li>
<li><strong>Mental rehearsal:</strong> Before solving, visualize the entire solve in your head.</li>
<li><strong>Solve reconstruction:</strong> After solving, replay the cube state in your mind — builds pattern recognition.</li>
</ol>
<h3>Solve reconstruction</h3>
<p><strong>Solve reconstruction</strong> is mentally replaying a solve — visualizing each piece's position throughout. It builds the pattern-recognition skills that eliminate pauses. Practice by closing your eyes after a solve and mentally undoing each step.</p>
<div class="callout tip"><div class="callout-title">The pause test</div>Film your next solve. Count the number of times you stop turning for >0.5 seconds. That number is your pause count — work to reduce it.</div>
`,
        quiz: [
          { q: "Pauses are caused by…", options: ["Case uncertainty, lookahead gaps, hesitation", "Fast turning", "Good finger tricks", "Short algorithms"], answer: 0 },
          { q: "Solve reconstruction is…", options: ["Mentally replaying a solve", "Writing down algorithms", "Watching videos", "Timing solves"], answer: 0 }
        ]
      },
      {
        id: "identifying-weaknesses",
        title: "Identifying weaknesses and structured practice",
        summary: "Systematic improvement: find your bottleneck, drill it, measure progress.",
        body: `
<p>Improvement requires knowing <em>where</em> you're losing time. Structured practice means identifying weaknesses, drilling them specifically, and measuring progress.</p>
<h3>Weakness identification</h3>
<ul>
<li><strong>Time each phase:</strong> Cross, F2L, OLL, PLL — which takes longest?</li>
<li><strong>Count errors:</strong> Where do mistakes happen most?</li>
<li><strong>Track pauses:</strong> Where do you hesitate?</li>
<li><strong>Film analysis:</strong> Watch your solves — identify inefficiencies.</li>
</ul>
<h3>Common weaknesses</h3>
<table>
<tr><th>Weakness</th><th>Symptom</th><th>Fix</th></tr>
<tr><td>Cross</td><td>10+ turns, slow planning</td><td>Cross case drills, inspection practice</td></tr>
<tr><td>F2L</td><td>Long F2L time, many regrips</td><td>Case recognition drills, trigger practice</td></tr>
<tr><td>OLL</td><td>Two-look still, slow recognition</td><td>Algorithm flashcards, random case practice</td></tr>
<tr><td>PLL</td><td>Slow permutation, wrong cases</td><td>Recognition drills, algorithm memorization</td></tr>
<tr><td>Lookahead</td><td>Pauses between steps</td><td>Slow solves focusing only on lookahead</td></tr>
</table>
<h3>Structured practice plan</h3>
<ol>
<li><strong>Warm-up:</strong> 5 minutes of easy solves or drills.</li>
<li><strong>Weakness drill:</strong> 15 minutes focused on your identified weakness.</li>
<li><strong>Full solves:</strong> 10–20 timed solves to apply skills.</li>
<li><strong>Review:</strong> Analyze times, identify next weakness.</li>
</ol>
`,
        quiz: [
          { q: "The first step in structured practice is…", options: ["Identify your weakness", "Solve faster", "Memorize more algorithms", "Buy new cube"], answer: 0 },
          { q: "Common weaknesses include…", options: ["Cross, F2L, OLL, PLL, lookahead", "Only speed", "Only memory", "Only hardware"], answer: 0 }
        ]
      },
      {
        id: "practice-routines",
        title: "Developing personal practice routines",
        summary: "Build sustainable habits: daily practice, goal setting, and long-term improvement.",
        body: `
<p>Sustainable improvement comes from consistent practice, not sporadic binges. Building a personal routine is the final skill — it determines whether you improve or plateau.</p>
<h3>Daily practice structure</h3>
<ul>
<li><strong>Minimum:</strong> 15–20 minutes daily — enough to maintain skills.</li>
<li><strong>Ideal:</strong> 30–45 minutes daily — noticeable weekly improvement.</li>
<li><strong>Intensive:</strong> 1–2 hours daily — rapid progress but burnout risk.</li>
</ul>
<h3>Weekly structure</h3>
<ul>
<li><strong>Mon–Wed:</strong> Skill drills (weakness focus).</li>
<li><strong>Thu–Fri:</strong> Full solves and timed practice.</li>
<li><strong>Sat:</strong> Competition simulation or fun solving.</li>
<li><strong>Sun:</strong> Rest or light review — prevent burnout.</li>
</ul>
<h3>Goal setting</h3>
<ul>
<li><strong>Process goals:</strong> "Drill 50 F2L cases today" — controllable.</li>
<li><strong>Outcome goals:</strong> "Break sub-30 this month" — motivating but less controllable.</li>
<li><strong>Balance:</strong> Mostly process goals, occasional outcome goals.</li>
</ul>
<h3>Tracking progress</h3>
<ul>
<li><strong>Use the <a href="pages/progress.html">Progress dashboard</a></strong> to track lessons, quizzes, and practice streaks.</li>
<li><strong>Track solve times:</strong> Use csTimer for Ao5 averages.</li>
<li><strong>Journal:</strong> Note what worked, what didn't, what to try next.</li>
</ul>
<div class="callout tip"><div class="callout-title">The 10,000-hour truth</div>There are no shortcuts to sub-20. Consistent daily practice — even 20 focused minutes — beats weekend binges. The Learning Paths give you a structured schedule.</div>
`,
        quiz: [
          { q: "Minimum daily practice for maintenance is…", options: ["15–20 minutes", "1 hour", "5 minutes", "2 hours"], answer: 0 },
          { q: "Process goals are…", options: ["Controllable actions like drills", "Outcome targets like PBs", "Random goals", "Competition results"], answer: 0 }
        ]
      }
    ]
  });
})();
