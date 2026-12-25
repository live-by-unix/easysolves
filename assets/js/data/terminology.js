/* EasySolves — Terminology encyclopedia data */
(function () {
  "use strict";
  window.EASY_TERMS = window.EASY_TERMS || [];

  function t(id, term, category, short, body, keywords) {
    window.EASY_TERMS.push({ id: id, term: term, category: category, short: short, body: body, keywords: keywords || "" });
  }

  /* ---- Timing & averages ---- */
  t("pb", "PB (Personal Best)", "Timing & Averages",
    "Your fastest single solve or average ever recorded.",
    "<p>A <strong>PB</strong> (Personal Best) is your best-ever result — either a single solve time or an average (Ao5, Ao12, etc.). PBs are tracked by timers like csTimer and are the primary measure of improvement.</p><p><strong>Example:</strong> If your best Ao5 is 28.45 seconds, that's your PB for Ao5. Your PB for single might be 24.10 seconds.</p><p><strong>Related:</strong> Ao5, Ao12, Single, WR (World Record)</p>",
    "personal best record fastest time");

  t("ao5", "Ao5", "Timing & Averages",
    "Average of 5 solves — the standard competition format.",
    "<p><strong>Ao5</strong> means you solve 5 cubes and your score is the average of the middle 3 times (best and worst dropped). It's the standard format for most WCA competition events.</p><p><strong>Example:</strong> Times of 25.3, 28.1, 26.7, 30.2, 27.9 → drop 30.2 and 25.3, average 28.1, 26.7, 27.9 = 27.57.</p><p><strong>Related:</strong> Ao12, Single, Mo3</p>",
    "average of 5 competition format");

  t("ao12", "Ao12", "Timing & Averages",
    "Average of 12 solves — used for advanced events and consistency testing.",
    "<p><strong>Ao12</strong> is the average of 12 solves with the best and worst dropped. It's more stable than Ao5 and reveals consistency — used for advanced competition rounds and personal training.</p><p><strong>Example:</strong> Your Ao5 might be 30 but Ao12 is 35 — you have high variance (inconsistent solves).</p><p><strong>Related:</strong> Ao5, Mo3, Single</p>",
    "average of 12 consistency advanced");

  t("mo3", "Mo3", "Timing & Averages",
    "Mean of 3 — simple average without dropping times.",
    "<p><strong>Mo3</strong> (Mean of 3) averages all three times with no drops. It's simpler than Ao5 but less forgiving — one bad solve ruins the average.</p><p><strong>Related:</strong> Ao5, Ao12, Single</p>",
    "mean of 3 average");

  t("single", "Single", "Timing & Averages",
    "One solve — the simplest timed format.",
    "<p>A <strong>Single</strong> is one timed solve. It's the most variable format but shows your true speed potential — your single PB is usually faster than your average PB.</p><p><strong>Example:</strong> Your Ao5 might be 30 but your single PB is 24 — you can solve fast but not consistently.</p><p><strong>Related:</strong> Ao5, Ao12, PB</p>",
    "one solve timed");

  t("dnf", "DNF (Did Not Finish)", "Timing & Averages",
    "A solve that wasn't completed — counts as failure in averages.",
    "<p><strong>DNF</strong> means you didn't finish the solve — either you exceeded the time limit, the cube became unsolvable, or you gave up. In averages, a DNF typically makes the whole average DNF.</p><p><strong>Example:</strong> If you DNF one solve in an Ao5, your entire Ao5 result is DNF.</p><p><strong>Related:</strong> +2 penalty, Inspection, Time limit</p>",
    "did not finish fail average");

  t("plus2", "+2 Penalty", "Timing & Averages",
    "Two-second penalty added to your time for inspection violations.",
    "<p>A <strong>+2 penalty</strong> adds 2 seconds to your solve time — typically for turning the cube before inspection ends or for other procedural violations. It's less severe than DNF but still costly.</p><p><strong>Example:</strong> If you solve in 25.3 but get a +2, your recorded time is 27.3.</p><p><strong>Related:</strong> DNF, Inspection, Penalty</p>",
    "penalty two seconds inspection");

  t("inspection", "Inspection", "Timing & Averages",
    "The 15-second window to examine the scramble before solving.",
    "<p><strong>Inspection</strong> is the time before your solve starts when you can look at the scrambled cube. In WCA competition, it's 15 seconds. You use it to plan your cross and first moves.</p><p><strong>Example:</strong> During inspection, identify your cross color, plan edge order, and find first F2L pair.</p><p><strong>Related:</strong> Cross planning, X-cross, Lookahead</p>",
    "15 seconds planning scramble");

  /* ---- Solving ---- */
  t("cfop", "CFOP (Fridrich)", "Solving",
    "The dominant speedcubing method: Cross, F2L, OLL, PLL.",
    "<p><strong>CFOP</strong> (also called Fridrich method) is the most popular speedcubing method. It solves the cube in four stages: Cross, F2L (First 2 Layers), OLL (Orient Last Layer), PLL (Permute Last Layer).</p><p><strong>Example:</strong> Solve cross → solve 4 corner-edge pairs → orient last layer → permute last layer.</p><p><strong>Related:</strong> F2L, OLL, PLL, Roux, ZZ</p>",
    "fridrich method cross f2l oll pll");

  t("f2l", "F2L (First 2 Layers)", "Solving",
    "Solving corner-edge pairs in the first two layers simultaneously.",
    "<p><strong>F2L</strong> solves the first two layers by pairing each corner with its matching edge and inserting them together. There are 4 slots, each needing one pair — 41 possible cases.</p><p><strong>Example:</strong> Instead of solving corner then edge separately (like beginner method), you insert them as a unit.</p><p><strong>Related:</strong> CFOP, Pair, Slot, Lookahead</p>",
    "first two layers corner edge pair");

  t("oll", "OLL (Orient Last Layer)", "Solving",
    "Making all last-layer stickers face the correct direction.",
    "<p><strong>OLL</strong> orients the last layer — makes all top stickers face up. There are 57 standard cases. Two-look OLL uses 2 steps; full OLL uses 1 algorithm.</p><p><strong>Example:</strong> After F2L, the top layer may have yellow stickers facing sideways. OLL makes them all face up.</p><p><strong>Related:</strong> PLL, COLL, ZBLL, Two-look OLL</p>",
    "orient last layer 57 cases");

  t("pll", "PLL (Permute Last Layer)", "Solving",
    "Putting last-layer pieces in their correct positions.",
    "<p><strong>PLL</strong> permutes the last layer — puts all pieces in correct positions after OLL. There are 21 standard cases. Two-look PLL uses 2 steps; full PLL uses 1 algorithm.</p><p><strong>Example:</strong> After OLL, pieces are oriented but may be in wrong slots. PLL permutes them to correct positions.</p><p><strong>Related:</strong> OLL, COLL, ZBLL, Two-look PLL</p>",
    "permute last layer 21 cases");

  t("coll", "COLL (Corners of Last Layer)", "Solving",
    "Solving corner orientation and permutation simultaneously.",
    "<p><strong>COLL</strong> combines OLL and PLL corner work into one step — saves ~1 second per solve. There are 39 COLL cases, but most cubers learn the common ~10.</p><p><strong>Example:</strong> Instead of OLL-corner algorithm + PLL-corner algorithm, use one COLL algorithm.</p><p><strong>Related:</strong> OLL, PLL, Winter Variation, ZBLL</p>",
    "corners last layer combined");

  t("zbll", "ZBLL", "Solving",
    "Solving the entire last layer in one algorithm — 493 cases.",
    "<p><strong>ZBLL</strong> (ZB Last Layer) solves the whole last layer — orientation and permutation — in a single algorithm. It's the ultimate CFOP: cross, F2L, then one ZBLL algorithm.</p><p><strong>Example:</strong> After F2L, recognize which of 493 cases you're in and execute the corresponding algorithm.</p><p><strong>Related:</strong> COLL, HCOL, Full OLL, Full PLL</p>",
    "last layer one algorithm 493");

  t("ll", "LL (Last Layer)", "Solving",
    "The final layer of the cube — OLL and PLL combined.",
    "<p><strong>LL</strong> refers to the last layer — the final stage of solving. It includes OLL (orientation) and PLL (permutation). Advanced methods like COLL and ZBLL optimize this stage.</p><p><strong>Related:</strong> OLL, PLL, COLL, ZBLL</p>",
    "last layer final stage");

  t("auf", "AUF (Adjust Upper Face)", "Solving",
    "A U-layer rotation to set up a better PLL algorithm.",
    "<p><strong>AUF</strong> (Adjust Upper Face) is a U or U2 rotation before PLL to position the case favorably. It doesn't change the cube state — just your viewpoint.</p><p><strong>Example:</strong> If your PLL case is easier from a different angle, do U or U2 first.</p><p><strong>Related:</strong> PLL, Rotation, Finger tricks</p>",
    "adjust upper face rotation pll");

  t("xcross", "X-cross", "Solving",
    "Solving cross and first F2L pair during inspection.",
    "<p><strong>X-cross</strong> means solving the cross <em>and</em> first F2L pair mentally during the 15-second inspection — before touching the cube. It's the gold standard for cross planning.</p><p><strong>Example:</strong> During inspection, visualize cross moves AND the first pair insertion — execute both without pausing.</p><p><strong>Related:</strong> Cross planning, Inspection, Lookahead</p>",
    "cross first pair inspection");

  t("lookahead", "Lookahead", "Solving",
    "Tracking upcoming pieces while executing current moves.",
    "<p><strong>Lookahead</strong> is seeing your next steps while performing current ones. It's the difference between a 60-second cuber who knows algorithms and a 30-second cuber who doesn't pause.</p><p><strong>Example:</strong> While inserting F2L pair 1, identify pair 2's position; while doing OLL, note PLL case forming.</p><p><strong>Related:</strong> Recognition, F2L, Efficiency</p>",
    "tracking pieces next steps");

  t("recognition", "Recognition", "Solving",
    "Identifying which case/algorithm applies to the current cube state.",
    "<p><strong>Recognition</strong> is the skill of instantly identifying which algorithm or technique applies to the current cube state. It's as important as knowing the algorithms themselves.</p><p><strong>Example:</strong> Seeing an OLL case and knowing it's &quot;T perm&quot; vs. &quot;U perm&quot; without thinking.</p><p><strong>Related:</strong> Lookahead, OLL, PLL, F2L</p>",
    "identify case algorithm");

  t("slot", "Slot", "Solving",
    "An F2L position where a corner-edge pair gets inserted.",
    "<p>A <strong>slot</strong> is one of the four F2L positions — each needs a corner-edge pair. Slots are labeled by position: front-left, front-right, back-left, back-right.</p><p><strong>Example:</strong> The front-right slot is between the front and right faces, above the middle layer.</p><p><strong>Related:</strong> F2L, Pair, Slot preservation</p>",
    "f2l position pair insert");

  t("pair", "Pair", "Solving",
    "A corner and edge positioned together for F2L insertion.",
    "<p>A <strong>pair</strong> is a corner and edge positioned relative to each other correctly — ready for F2L insertion. Pairing is the key F2L skill.</p><p><strong>Example:</strong> A white-red corner and white-red edge positioned so they insert together into the front-right slot.</p><p><strong>Related:</strong> F2L, Slot, Corner-edge pairing</p>",
    "corner edge together f2l");

  t("rotation", "Rotation (x, y, z)", "Solving",
    "Turning the entire cube to change viewpoint without changing piece positions.",
    "<p><strong>Rotations</strong> (<span class='alg'>x</span>, <span class='alg'>y</span>, <span class='alg'>z</span>) turn the whole cube — every piece moves, but positions relative to the core stay the same. They change your viewpoint for better finger tricks.</p><p><strong>Example:</strong> <span class='alg'>y</span> rotates the cube so the right face becomes the front — useful for certain algorithms.</p><p><strong>Related:</strong> AUF, Finger tricks, Rotation reduction</p>",
    "whole cube turn viewpoint");

  t("trigger", "Trigger", "Solving",
    "A short algorithm sequence used repeatedly for specific insertions.",
    "<p>A <strong>trigger</strong> is a short move sequence that performs a specific action — like inserting an F2L pair or setting up an algorithm. Triggers are the building blocks of speedcubing.</p><p><strong>Example:</strong> <span class='alg'>R U R'</span> is a common F2L trigger; <span class='alg'>R U R' U'</span> (sexy move) is the most famous.</p><p><strong>Related:</strong> Algorithm, F2L, Finger tricks</p>",
    "short sequence insertion");

  t("sexy-move", "Sexy Move", "Solving",
    "R U R' U' — the most common trigger in cubing.",
    "<p>The <strong>sexy move</strong> is <span class='alg'>R U R' U'</span> — the most frequently used trigger in speedcubing. It's the foundation of many algorithms and F2L insertions.</p><p><strong>Example:</strong> Used in cross, F2L, OLL, and PLL algorithms — appears in dozens of common sequences.</p><p><strong>Related:</strong> Trigger, Algorithm, F2L</p>",
    "r u r prime u prime common");

  /* ---- Performance ---- */
  t("tps", "TPS (Turns Per Second)", "Performance",
    "How many turns you execute per second — a measure of turning speed.",
    "<p><strong>TPS</strong> measures your turning speed — total turns divided by solve time. World-class cubers average 8–10 TPS; beginners are around 3–5.</p><p><strong>Example:</strong> A 20-second solve with 80 turns = 4 TPS. A 10-second solve with 80 turns = 8 TPS.</p><p><strong>Related:</strong> Finger tricks, Turning accuracy, Efficiency</p>",
    "turns per second speed");

  t("lockup", "Lockup", "Performance",
    "A moment where you can't turn smoothly — usually due to cube tension or technique.",
    "<p>A <strong>lockup</strong> is when your cube catches or sticks during a turn — usually caused by high tension, poor lubrication, or incorrect finger technique.</p><p><strong>Example:</strong> If your R turn catches on the corner, that's a lockup — fix with better lube or looser tension.</p><p><strong>Related:</strong> Tension, Lubrication, Turning accuracy</p>",
    "cube catch stick tension");

  t("finger-tricks", "Finger Tricks", "Performance",
    "Techniques for turning faces with fingertips instead of whole hand.",
    "<p><strong>Finger tricks</strong> are techniques for executing turns with fingertips — pushing and pulling with index/middle fingers instead of rotating your whole hand. They dramatically increase TPS.</p><p><strong>Example:</strong> For <span class='alg'>R</span>, push with right index finger; for <span class='alg'>R'</span>, pull with right middle finger.</p><p><strong>Related:</strong> TPS, Turning accuracy, Rotation</p>",
    "fingertip turns speed");

  t("turning-accuracy", "Turning Accuracy", "Performance",
    "Executing turns precisely — stopping at exact 90°/180° positions.",
    "<p><strong>Turning accuracy</strong> means executing turns precisely — stopping at exactly 90° or 180°, not overshooting or undershooting. It's crucial for avoiding mistakes.</p><p><strong>Example:</strong> R2 should be one smooth 180° turn, not two separate R turns with a pause.</p><p><strong>Related:</strong> Finger tricks, TPS, Lockup</p>",
    "precise turns 90 degrees");

  t("efficiency", "Efficiency", "Performance",
    "How few moves, rotations, and mistakes you need to solve.",
    "<p><strong>Efficiency</strong> measures how optimal your solve is — few moves, minimal rotations, no mistakes. A 5 TPS cuber with good efficiency beats an 8 TPS cuber who rotates constantly.</p><p><strong>Example:</strong> 60 moves in 15 seconds (4 TPS) vs. 80 moves in 12 seconds (6.7 TPS) — the first is more efficient.</p><p><strong>Related:</strong> TPS, HTM, STM, Lookahead</p>",
    "few moves optimal");

  t("htm", "HTM (Half Turn Metric)", "Performance",
    "Counting turns where 90° = 1 and 180° = 2.",
    "<p><strong>HTM</strong> counts every 90° turn as 1 and every 180° turn as 2. It's the standard move-count metric for comparing algorithm efficiency.</p><p><strong>Example:</strong> R U2 R' = 1 + 2 + 1 = 4 HTM.</p><p><strong>Related:</strong> STM, Efficiency, Algorithm</p>",
    "half turn metric count");

  t("stm", "STM (Slice Turn Metric)", "Performance",
    "Counting only face turns, excluding rotations and slices.",
    "<p><strong>STM</strong> counts only outer face turns — excludes cube rotations (x/y/z) and slice moves (M/E/S). It measures pure turning efficiency.</p><p><strong>Example:</strong> R U R' = 3 STM; R x U = 1 STM (x is a rotation, not counted).</p><p><strong>Related:</strong> HTM, Efficiency, Rotation</p>",
    "slice turn metric");

  t("pause", "Pause", "Performance",
    "A moment where you stop turning to think — time lost.",
    "<p>A <strong>pause</strong> is any moment where you stop turning to think — case uncertainty, lookahead gaps, or hesitation. Eliminating pauses is key to speed.</p><p><strong>Example:</strong> If you stop for 1 second to recall an algorithm, that's 1 second added to your solve.</p><p><strong>Related:</strong> Lookahead, Recognition, Efficiency</p>",
    "stop think hesitation");

  t("consistency", "Consistency", "Performance",
    "Solving at similar times repeatedly — low variance.",
    "<p><strong>Consistency</strong> means solving at similar times repeatedly — low variance between solves. It's more important than peak speed for competition averages.</p><p><strong>Example:</strong> Times of 28, 29, 30, 28, 29 (consistent) vs. 24, 35, 22, 40, 26 (inconsistent) — the first has better average.</p><p><strong>Related:</strong> Ao5, Ao12, PB, Variance</p>",
    "low variance stable");

  /* ---- Competition ---- */
  t("wca", "WCA (World Cube Association)", "Competition",
    "The international governing body for speedcubing competitions.",
    "<p>The <strong>WCA</strong> sanctions official speedcubing competitions worldwide, maintains records and rankings, and sets the regulations that govern all events.</p><p><strong>Related:</strong> Delegate, Scramble, Regulation, Ranking</p>",
    "world cube association official");

  t("delegate", "Delegate", "Competition",
    "A WCA official who runs competitions in their region.",
    "<p>A <strong>Delegate</strong> (or WCA Delegate) is an official who organizes and runs WCA-sanctioned competitions in their region. They ensure rules are followed and results are recorded.</p><p><strong>Related:</strong> WCA, Scramble, Regulation</p>",
    "official organizer");

  t("scramble", "Scramble", "Competition",
    "A random sequence of moves used to mix the cube before solving.",
    "<p>A <strong>scramble</strong> is a random sequence of moves applied to the cube before each solve. WCA scrambles are generated by computer and follow specific rules (e.g., no consecutive same-face turns).</p><p><strong>Example:</strong> &quot;R U R' U' F B' D L2 R'&quot; is a scramble sequence.</p><p><strong>Related:</strong> WCA, Inspection, Solve</p>",
    "random sequence mix cube");

  t("regulation", "Regulation", "Competition",
    "The official WCA rulebook governing competitions.",
    "<p><strong>Regulations</strong> are the official WCA rulebook — covering scrambles, timing, penalties, puzzle requirements, and competition procedures. All official events must follow them.</p><p><strong>Related:</strong> WCA, Delegate, Penalty</p>",
    "rulebook rules official");

  t("penalty", "Penalty", "Competition",
    "A time deduction for rule violations — usually +2 seconds.",
    "<p>A <strong>penalty</strong> is a time deduction for rule violations. The most common is +2 seconds for inspection violations; DNF is the most severe.</p><p><strong>Related:</strong> +2, DNF, Inspection, Regulation</p>",
    "deduction violation");

  t("cutoff", "Cutoff", "Competition",
    "The time limit after which you can't advance to the next round.",
    "<p>A <strong>cutoff</strong> is the maximum time to advance to the next round in multi-round events. If you're slower than the cutoff, you're eliminated.</p><p><strong>Example:</strong> In Ao12 finals, top 8 advance — the 8th place time is the cutoff.</p><p><strong>Related:</strong> Competition, Ao5, Ao12</p>",
    "time limit advance round");

  t("time-limit", "Time Limit", "Competition",
    "The maximum time allowed for a solve before DNF.",
    "<p>A <strong>time limit</strong> is the maximum time allowed for a solve. Exceeding it results in DNF. Limits vary by event — 3×3 Ao5 is typically 10 minutes per solve.</p><p><strong>Related:</strong> DNF, Penalty, Competition</p>",
    "maximum time dnf");

  t("ranking", "Ranking", "Competition",
    "WCA's official ordering of cubers by competition results.",
    "<p><strong>Rankings</strong> are WCA's official ordering of cubers based on competition results. They're updated regularly and track single-event and overall performance.</p><p><strong>Related:</strong> WCA, PB, Record</p>",
    "official order results");

  t("official-average", "Official Average", "Competition",
    "The competition-verified average of your solves.",
    "<p>An <strong>official average</strong> is the competition-verified average of your solves — after penalties and DNFs are applied. It's what counts for rankings and records.</p><p><strong>Related:</strong> Ao5, Ao12, Ranking</p>",
    "verified average competition");

  /* ---- Hardware ---- */
  t("corner-cutting", "Corner Cutting", "Hardware",
    "How far a layer can turn while misaligned — key speedcube feature.",
    "<p><strong>Corner cutting</strong> measures how far a layer can rotate while the cube is in a non-solved state. More corner cutting = smoother advanced techniques.</p><p><strong>Example:</strong> High corner cutting lets you do <span class='alg'>R U R'</span> without perfect alignment — essential for speed.</p><p><strong>Related:</strong> Speedcube, Tension, MagLev</p>",
    "layer turn misaligned");

  t("magnetic-cube", "Magnetic Cube", "Hardware",
    "A cube with magnets for snap and feedback during turns.",
    "<p>A <strong>magnetic cube</strong> has magnets embedded in pieces that create snap and feedback when turning. They're the standard for modern speedcubing.</p><p><strong>Related:</strong> MagLev, Tension, Ball-core</p>",
    "magnets snap feedback");

  t("ball-core", "Ball-Core", "Hardware",
    "A spherical internal core that improves corner cutting and stability.",
    "<p>A <strong>ball-core</strong> is a spherical internal mechanism that improves corner cutting and stability compared to traditional cores. Common in high-end speedcubes.</p><p><strong>Related:</strong> MagLev, Corner cutting, Speedcube</p>",
    "spherical core stability");

  t("maglev", "MagLev", "Hardware",
    "Levitating magnetic system for adjustable snap and smoothness.",
    "<p><strong>MagLev</strong> is a magnetic system where magnets levitate — adjustable via screw mechanism. It provides smooth, consistent snap and is found in flagship cubes.</p><p><strong>Related:</strong> Magnetic cube, Ball-core, Tension</p>",
    "levitating magnets adjustable");

  t("tension", "Tension", "Hardware",
    "How tight the cube is — affects speed, stability, and feel.",
    "<p><strong>Tension</strong> is how tight the cube's mechanism is. Loose = fast but poppy; tight = stable but slower. Most cubers prefer medium tension.</p><p><strong>Related:</strong> Compression, Corner cutting, Lockup</p>",
    "tightness loose stable");

  t("compression", "Compression", "Hardware",
    "How firmly pieces press together — affects stability and feel.",
    "<p><strong>Compression</strong> is how firmly pieces press against each other. More compression = more stability but slower; less = faster but less stable.</p><p><strong>Related:</strong> Tension, Speedcube, Feel</p>",
    "pieces press stability");

  t("lubrication", "Lubrication", "Hardware",
    "Applying lubricant to keep the cube smooth and fast.",
    "<p><strong>Lubrication</strong> is applying lube to the cube's contact points to reduce friction and improve smoothness. Regular lube maintains peak performance.</p><p><strong>Related:</strong> Maintenance, Lockup, Speedcube</p>",
    "lube smooth maintenance");

  /* ---- Other puzzles ---- */
  t("parity", "Parity", "Other Puzzles",
    "An impossible state on big cubes that requires special algorithms.",
    "<p><strong>Parity</strong> occurs on 4×4+ cubes when the puzzle reaches a state impossible on 3×3 — like a single edge flip or corner swap. It requires special parity algorithms to fix.</p><p><strong>Example:</strong> A 4×4 can have one edge flipped — impossible on 3×3 — needs a parity algorithm.</p><p><strong>Related:</strong> 4×4, Big cube, Edge pairing</p>",
    "impossible state big cube");

  t("edge-pairing", "Edge Pairing", "Other Puzzles",
    "Matching edge pieces on big cubes before reducing to 3×3.",
    "<p><strong>Edge pairing</strong> is matching edge pieces on 4×4+ cubes — each edge has a matching pair that must be joined before treating as single edges.</p><p><strong>Related:</strong> Parity, 4×4, Big cube</p>",
    "match edges big cube");

  t("speedcube", "Speedcube", "Hardware",
    "A cube engineered for fast turning — lightweight, smooth, adjustable.",
    "<p>A <strong>speedcube</strong> is a cube designed for fast turning — lightweight plastic, smooth internals, adjustable tension, and usually magnetism. Any modern speedcube enables competitive solving.</p><p><strong>Related:</strong> Corner cutting, Magnetic cube, Tension</p>",
    "fast turning cube");

  t("twisty-puzzle", "Twisty Puzzle", "Other Puzzles",
    "Any puzzle with rotating pieces around an internal core.",
    "<p>A <strong>twisty puzzle</strong> is any puzzle made of pieces that rotate around an internal core — cubes, pyramids, dodecahedra, etc. The 3×3 Rubik's Cube is the most famous.</p><p><strong>Related:</strong> Speedcube, Pyraminx, Megaminx</p>",
    "rotating pieces puzzle");

  t("beginners-method", "Beginner Method (LBL)", "Solving",
    "Layer-by-layer solving — the standard first method taught.",
    "<p><strong>Beginner method</strong> (Layer-by-Layer or LBL) solves the cube in horizontal layers: white cross, white corners, middle layer, then last layer steps. It's the most common first method.</p><p><strong>Related:</strong> CFOP, White cross, Last layer</p>",
    "layer by layer first method");

  t("roux", "Roux Method", "Solving",
    "Block-building method solving in two 1×2×3 blocks.",
    "<p><strong>Roux</strong> is a block-building method that solves the cube in two 1×2×3 blocks (left and right), then finishes with last-layer algorithms. Popular among top cubers.</p><p><strong>Related:</strong> CFOP, ZZ, Block building</p>",
    "blocks method alternative");

  t("zz-method", "ZZ Method", "Solving",
    "Edge-first method with EOLine last-layer technique.",
    "<p><strong>ZZ</strong> (Zbigniew Zborowski) solves edges before corners, using EOLine (Edges Orientation Line) to combine edge orientation with F2L. It's a CFOP alternative.</p><p><strong>Related:</strong> CFOP, Roux, EOLine</p>",
    "edge first eoline");

  t("eoline", "EOLine", "Solving",
    "ZZ's edge-orientation technique combined with F2L.",
    "<p><strong>EOLine</strong> (Edges Orientation Line) is ZZ's signature technique — it orients last-layer edges while solving F2L, saving a step. It's specific to the ZZ method.</p><p><strong>Related:</strong> ZZ, OLL, F2L</p>",
    "edge orientation line zz");

  t("petrus", "Petrus Method", "Solving",
    "Block-building method solving 2×2×2 blocks then layers.",
    "<p><strong>Petrus</strong> is a block-building method that solves the cube in large chunks: 2×2×2 block, 2×2×3 block, first two layers, then corner/edge permutation. It's intuitive for visual thinkers.</p><p><strong>Related:</strong> Roux, Block building, Beginner method</p>",
    "blocks intuitive method");

  t("block-building", "Block Building", "Solving",
    "Solving the cube in large chunks rather than piece-by-piece.",
    "<p><strong>Block building</strong> is solving the cube in large chunks (blocks) rather than individual pieces. Methods like Roux and Petrus use this approach — it's intuitive but less common than piece-by-piece CFOP.</p><p><strong>Related:</strong> Roux, Petrus, CFOP</p>",
    "chunks large pieces");

  t("winter-variation", "Winter Variation", "Solving",
    "CFOP variant combining F2L and OLL for faster last-layer entry.",
    "<p>The <strong>Winter Variation</strong> is a CFOP modification where you solve F2L <em>and</em> orient the last layer simultaneously — skipping OLL entirely. It requires advanced recognition.</p><p><strong>Related:</strong> CFOP, COLL, ZBLL</p>",
    "f2l oll combined");

  t("hcol", "HCOL", "Solving",
    "Half-COLL — solves half the last layer in one step.",
    "<p><strong>HCOL</strong> (Half-COLL) solves half the last layer — corners or edges — in one algorithm. It's a practical middle ground between full COLL and standard OLL/PLL.</p><p><strong>Related:</strong> COLL, ZBLL, OLL, PLL</p>",
    "half coll last layer");

  t("two-look-oll", "Two-look OLL", "Solving",
    "OLL in two steps: edge orientation then corner orientation.",
    "<p><strong>Two-look OLL</strong> solves last-layer orientation in two steps: first edges (make cross), then corners. It's easier to learn than full OLL but slower.</p><p><strong>Related:</strong> OLL, Full OLL, Two-look PLL</p>",
    "oll two steps edges corners");

  t("two-look-pll", "Two-look PLL", "Solving",
    "PLL in two steps: corner permutation then edge permutation.",
    "<p><strong>Two-look PLL</strong> solves last-layer permutation in two steps: first corners, then edges. It's easier to learn than full PLL but slower.</p><p><strong>Related:</strong> PLL, Full PLL, Two-look OLL</p>",
    "pll two steps corners edges");

  t("full-oll", "Full OLL", "Solving",
    "All 57 OLL cases — one-look last-layer orientation.",
    "<p><strong>Full OLL</strong> is all 57 OLL cases — solving last-layer orientation in a single algorithm. It's faster than two-look but requires memorizing all cases.</p><p><strong>Related:</strong> OLL, Two-look OLL, COLL</p>",
    "57 cases one look");

  t("full-pll", "Full PLL", "Solving",
    "All 21 PLL cases — one-look last-layer permutation.",
    "<p><strong>Full PLL</strong> is all 21 PLL cases — solving last-layer permutation in a single algorithm. It's faster than two-look but requires memorizing all cases.</p><p><strong>Related:</strong> PLL, Two-look PLL, COLL</p>",
    "21 cases one look");

  t("cross-color", "Cross Color", "Solving",
    "The color chosen for the cross — usually white but sometimes different.",
    "<p><strong>Cross color</strong> is the color you choose for your cross — usually white, but advanced cubers sometimes choose other colors for shorter crosses or better F2L setup.</p><p><strong>Related:</strong> Cross, X-cross, Cross planning</p>",
    "cross color choice");

  t("inspection-time", "Inspection Time", "Timing & Averages",
    "The 15-second window to plan before solving begins.",
    "<p><strong>Inspection time</strong> is the 15-second window in WCA competition to examine the scramble and plan your solve before the timer starts.</p><p><strong>Related:</strong> Inspection, Cross planning, X-cross</p>",
    "15 seconds plan");

  t("solve-reconstruction", "Solve Reconstruction", "Performance",
    "Mentally replaying a solve to build pattern recognition.",
    "<p><strong>Solve reconstruction</strong> is mentally replaying a solve — visualizing each piece's position throughout. It builds the pattern-recognition skills that eliminate pauses.</p><p><strong>Related:</strong> Lookahead, Recognition, Pause</p>",
    "mental replay practice");

  t("variance", "Variance", "Performance",
    "The spread of your solve times — lower is better for averages.",
    "<p><strong>Variance</strong> is the spread of your solve times — how much they differ from each other. Low variance means consistent solving; high variance means unpredictable times.</p><p><strong>Related:</strong> Consistency, Ao5, Ao12</p>",
    "spread times consistent");

  t("warm-up", "Warm-up", "Performance",
    "Easy solves or drills before serious practice to prime your skills.",
    "<p>A <strong>warm-up</strong> is easy solves or drills before serious practice — primes your muscles and mind for peak performance. Many cubers use 2×2 or simple drills.</p><p><strong>Related:</strong> Practice, Drill, Routine</p>",
    "easy solves prime");

  t("drill", "Drill", "Performance",
    "Focused practice on a specific skill or weakness.",
    "<p>A <strong>drill</strong> is focused practice on a specific skill — cross cases, F2L recognition, algorithm memorization. Drills target weaknesses better than random solving.</p><p><strong>Related:</strong> Practice, Weakness, Routine</p>",
    "focused practice skill");

  t("case-database", "Case Database", "Solving",
    "A collection of all possible cases for a puzzle or stage.",
    "<p>A <strong>case database</strong> is a collection of all possible cases — like the 57 OLL cases or 21 PLL cases. Learning from databases ensures complete coverage.</p><p><strong>Related:</strong> OLL, PLL, F2L, Recognition</p>",
    "all cases collection");

  t("algorithm-library", "Algorithm Library", "Solving",
    "A collection of algorithms for specific cases or purposes.",
    "<p>An <strong>algorithm library</strong> is a collection of algorithms organized by case or purpose — like the 57 OLL algorithms or beginner method sequences. Essential reference for learning.</p><p><strong>Related:</strong> Algorithm, OLL, PLL, F2L</p>",
    "algorithms collection reference");

  t("finger-trick-drill", "Finger Trick Drill", "Performance",
    "Practice exercises for developing finger tricks.",
    "<p><strong>Finger trick drills</strong> are exercises for developing fingertip turning techniques — like repeating <span class='alg'>R U R' U'</span> 50 times focusing only on finger placement.</p><p><strong>Related:</strong> Finger tricks, TPS, Turning accuracy</p>",
    "practice fingertip exercises");

  t("scramble-notes", "Scramble Notes", "Competition",
    "Written records of scrambles for analysis and practice.",
    "<p><strong>Scramble notes</strong> are written records of scrambles — used for analysis, practice, or reconstruction. Some cubers keep notebooks of interesting scrambles.</p><p><strong>Related:</strong> Scramble, Solve reconstruction, Practice</p>",
    "written scrambles analysis");

  t("cube-rotation-vs-face-turn", "Rotation vs Face Turn", "Solving",
    "Understanding the difference between turning a layer and rotating the whole cube.",
    "<p><strong>Face turns</strong> (R, U, F, etc.) rotate one layer; <strong>rotations</strong> (x, y, z) rotate the entire cube. Rotations change viewpoint but not piece positions relative to the core.</p><p><strong>Related:</strong> Rotation, Face turn, AUF</p>",
    "layer vs whole cube");

  t("wide-move", "Wide Move", "Solving",
    "Turning two layers at once — lowercase notation like r, u, f.",
    "<p>A <strong>wide move</strong> turns two layers at once — <span class='alg'>r</span> = R + M, <span class='alg'>u</span> = U + E, <span class='alg'>f</span> = F + S. They're faster but less precise than single-layer turns.</p><p><strong>Related:</strong> Slice move, Lowercase notation, Big cube</p>",
    "two layers lowercase");

  t("slice-move", "Slice Move", "Solving",
    "Turning the middle layer between two faces — M, E, S.",
    "<p>A <strong>slice move</strong> turns the middle layer between two opposite faces — <span class='alg'>M</span> (between L/R), <span class='alg'>E</span> (between U/D), <span class='alg'>S</span> (between F/B). Used in advanced techniques.</p><p><strong>Related:</strong> Wide move, Middle layer, Big cube</p>",
    "middle layer m e s");

  t("commutator", "Commutator", "Solving",
    "A B A' B' — a technique for constructing algorithms that isolate specific changes.",
    "<p>A <strong>commutator</strong> is <span class='alg'>A B A' B'</span> — do A, then B, then undo A, then undo B. It isolates a specific piece change while minimizing side effects.</p><p><strong>Example:</strong> <span class='alg'>R U R' U'</span> is a commutator that cycles three edges/corners.</p><p><strong>Related:</strong> Conjugate, Algorithm, Trigger</p>",
    "a b a prime b prime");

  t("conjugate", "Conjugate", "Solving",
    "A B A' — setting up with A, doing B, undoing A to move algorithms.",
    "<p>A <strong>conjugate</strong> is <span class='alg'>A B A'</span> — set up with A, do B, undo A. It moves a known algorithm to a different location on the cube.</p><p><strong>Related:</strong> Commutator, Algorithm, Setup</p>",
    "a b a prime setup");

  t("setup-move", "Setup Move", "Solving",
    "A preliminary move that positions the cube for an algorithm.",
    "<p>A <strong>setup move</strong> is a preliminary move that positions the cube favorably for an algorithm — like rotating to a better angle or aligning pieces.</p><p><strong>Related:</strong> AUF, Conjugate, Algorithm</p>",
    "preliminary position algorithm");

  t("finger-trick-flow", "Finger Trick Flow", "Performance",
    "The continuous motion of fingers through algorithm sequences.",
    "<p><strong>Finger trick flow</strong> is the continuous motion of fingers through algorithm sequences — no pauses between moves. It's what makes algorithms look effortless.</p><p><strong>Related:</strong> Finger tricks, TPS, Turning accuracy</p>",
    "continuous motion fingers");

  t("cube-state", "Cube State", "Solving",
    "The current arrangement of all pieces on the cube.",
    "<p>A <strong>cube state</strong> is the current arrangement of all pieces — every edge and corner position and orientation. Algorithms transform one state to another.</p><p><strong>Related:</strong> Recognition, Algorithm, Solve</p>",
    "current arrangement pieces");

  t("solved-state", "Solved State", "Solving",
    "The cube state where every face shows one solid color.",
    "<p>The <strong>solved state</strong> is when every face shows one solid color — all pieces in correct positions with correct orientations. It's the goal of every solve.</p><p><strong>Related:</strong> Cube state, Recognition, Solve</p>",
    "all faces solid color");

  t("unsolvable-state", "Unsolvable State", "Solving",
    "A cube state that cannot be reached by legal moves — usually from disassembly.",
    "<p>An <strong>unsolvable state</strong> is a cube configuration that cannot be reached by legal turns — like swapping two corners without affecting others. This happens only if the cube was disassembled.</p><p><strong>Related:</strong> Solved state, Cube state, Parity</p>",
    "impossible state disassembly");

  t("orientation", "Orientation", "Solving",
    "Which way a piece's stickers face — U/D layer or side faces.",
    "<p><strong>Orientation</strong> is which way a piece's stickers face — whether yellow faces up (oriented) or sideways (unoriented). OLL handles last-layer orientation.</p><p><strong>Related:</strong> OLL, Permutation, Sticker</p>",
    "sticker direction up");

  t("permutation", "Permutation", "Solving",
    "Which slot a piece occupies — position in the cube.",
    "<p><strong>Permutation</strong> is which slot a piece occupies — its position in the cube. PLL handles last-layer permutation.</p><p><strong>Related:</strong> PLL, Orientation, Position</p>",
    "piece position slot");

  t("position", "Position", "Solving",
    "Where a piece is located on the cube — its slot.",
    "<p><strong>Position</strong> is where a piece is located — its current slot on the cube. Position + orientation = complete piece state.</p><p><strong>Related:</strong> Permutation, Orientation, Slot</p>",
    "piece location slot");

  t("sticker", "Sticker", "Solving",
    "The colored square on each piece — what you see and manipulate.",
    "<p>A <strong>sticker</strong> is the colored square on each piece — the visible part you manipulate. Each piece has 1–3 stickers depending on type.</p><p><strong>Related:</strong> Piece, Center, Edge, Corner</p>",
    "colored square piece");

  t("piece", "Piece", "Solving",
    "A movable part of the cube — center, edge, or corner.",
    "<p>A <strong>piece</strong> is a movable part of the cube — centers (fixed), edges (2 colors), or corners (3 colors). There are 20 movable pieces on a 3×3.</p><p><strong>Related:</strong> Center, Edge, Corner, Sticker</p>",
    "movable part cube");

  t("center", "Center", "Solving",
    "The fixed piece in the middle of each face — defines color scheme.",
    "<p>A <strong>center</strong> is the fixed piece in the middle of each face — it never moves relative to other centers and defines the color scheme. There are 6 centers on a 3×3.</p><p><strong>Related:</strong> Edge, Corner, Color scheme</p>",
    "fixed middle face");

  t("edge", "Edge Piece", "Solving",
    "A piece with 2 colors between two centers.",
    "<p>An <strong>edge</strong> is a piece with 2 colored stickers — it sits between two centers. There are 12 edges on a 3×3.</p><p><strong>Related:</strong> Center, Corner, Piece</p>",
    "two colors piece");

  t("corner", "Corner Piece", "Solving",
    "A piece with 3 colors at the cube's corners.",
    "<p>A <strong>corner</strong> is a piece with 3 colored stickers — it sits at the cube's corners where three faces meet. There are 8 corners on a 3×3.</p><p><strong>Related:</strong> Center, Edge, Piece</p>",
    "three colors corner");

  t("cubie", "Cubie", "Solving",
    "A single piece of the cube — center, edge, or corner.",
    "<p>A <strong>cubie</strong> is a single piece of the cube — same as 'piece' but more technical. Used in algorithms and mathematical discussions.</p><p><strong>Related:</strong> Piece, Center, Edge, Corner</p>",
    "single piece technical");

  t("color-scheme", "Color Scheme", "Solving",
    "The arrangement of colors on the cube — Western or Japanese.",
    "<p>The <strong>color scheme</strong> is the arrangement of colors on the cube. Western (BOY: Blue-Orange-Yellow) is standard for WCA; Japanese swaps white and blue.</p><p><strong>Related:</strong> Western, Japanese, Center</p>",
    "color arrangement boy");

  t("western-scheme", "Western Color Scheme", "Solving",
    "The standard color arrangement: blue base, white left, red right.",
    "<p>The <strong>Western color scheme</strong> (BOY) has blue on top with white on the left and red on the right — the standard for WCA and most cubing.</p><p><strong>Related:</strong> Color scheme, Japanese, Center</p>",
    "boy blue orange yellow");

  t("japanese-scheme", "Japanese Color Scheme", "Solving",
    "Alternative color arrangement: white base instead of blue.",
    "<p>The <strong>Japanese color scheme</strong> swaps white and blue from Western — white on top with blue on the left. It's common in Asia and some Western markets.</p><p><strong>Related:</strong> Color scheme, Western, Center</p>",
    "white base alternative");

  t("opposite-colors", "Opposite Colors", "Solving",
    "Color pairs that never appear on the same piece.",
    "<p><strong>Opposite colors</strong> are color pairs that never appear on the same piece — white↔yellow, blue↔green, red↔orange on a Western cube. This is a key solving tool.</p><p><strong>Related:</strong> Color scheme, Center, Edge</p>",
    "never same piece");

  t("fixed-centers", "Fixed Centers", "Solving",
    "Centers that never move relative to each other — only on 3×3.",
    "<p><strong>Fixed centers</strong> are centers that never move relative to each other — a 3×3 feature. On 4×4+, centers must be built and can move.</p><p><strong>Related:</strong> Center, Big cube, Color scheme</p>",
    "never move 3x3");

  t("face-turn", "Face Turn", "Solving",
    "Rotating one outer layer of the cube 90°.",
    "<p>A <strong>face turn</strong> rotates one outer layer 90° — R, L, U, D, F, B. It's the basic unit of cube notation.</p><p><strong>Related:</strong> Slice move, Wide move, Rotation</p>",
    "one layer 90 degrees");

  t("slice-turn", "Slice Turn", "Solving",
    "Rotating the middle layer between two faces — M, E, S.",
    "<p>A <strong>slice turn</strong> rotates the middle layer between two opposite faces — M, E, S. Used in advanced techniques and big cubes.</p><p><strong>Related:</strong> Face turn, Wide move, Middle layer</p>",
    "middle layer m e s");

  t("cube-rotation-move", "Cube Rotation", "Solving",
    "Rotating the entire cube — x, y, z moves.",
    "<p>A <strong>cube rotation</strong> (x, y, z) turns the entire puzzle — every piece moves, but positions relative to the core stay the same. Used to change viewpoint for better finger tricks.</p><p><strong>Related:</strong> Face turn, AUF, Rotation reduction</p>",
    "whole cube x y z");

  t("algorithm", "Algorithm", "Solving",
    "A sequence of moves that achieves a specific result.",
    "<p>An <strong>algorithm</strong> is a sequence of moves that achieves a specific result — like inserting an F2L pair or solving an OLL case. Algorithms are the building blocks of speedcubing.</p><p><strong>Related:</strong> Trigger, Commutator, Conjugate</p>",
    "move sequence result");

  t("notation", "Cube Notation", "Solving",
    "The language of cubing — R, U, F, primes, doubles, slices, rotations.",
    "<p><strong>Cube notation</strong> is the language of cubing — R, L, U, D, F, B for faces; ' for counterclockwise; 2 for 180°; M, E, S for slices; x, y, z for rotations.</p><p><strong>Related:</strong> Face turn, Prime, Double turn, Slice move</p>",
    "language moves symbols");

  t("prime", "Prime Notation", "Solving",
    "The apostrophe symbol indicating counterclockwise turns.",
    "<p><strong>Prime notation</strong> is the apostrophe (') after a move — R' means right face counterclockwise. It's read 'R prime.'</p><p><strong>Related:</strong> Notation, Face turn, Double turn</p>",
    "apostrophe counterclockwise");

  t("double-turn", "Double Turn", "Solving",
    "A 180° turn — written as 2 after the move.",
    "<p>A <strong>double turn</strong> is a 180° rotation — R2 means right face turned twice. It's equivalent to R R or R' R'.</p><p><strong>Related:</strong> Prime, Face turn, Notation</p>",
    "180 degrees two");

  t("lowercase-notation", "Lowercase Notation", "Solving",
    "Lowercase letters for wide moves — r, u, f, etc.",
    "<p><strong>Lowercase notation</strong> uses lowercase letters for wide moves — <span class='alg'>r</span> = R + M, <span class='alg'>u</span> = U + E, <span class='alg'>f</span> = F + S. Common in big cubes and advanced 3×3.</p><p><strong>Related:</strong> Wide move, Slice move, Notation</p>",
    "wide moves lowercase");

  t("parentheses", "Parentheses in Algorithms", "Solving",
    "Grouping moves for repetition — (R U)3 means repeat three times.",
    "<p><strong>Parentheses</strong> in algorithms group moves for repetition — (R U)3 means repeat R U three times. Essential for reading complex algorithms.</p><p><strong>Related:</strong> Notation, Algorithm, Repetition</p>",
    "grouping repeat algorithms");

  t("repetition", "Repetition Multiplier", "Solving",
    "A number after parentheses indicating how many times to repeat.",
    "<p>A <strong>repetition multiplier</strong> is a number after parentheses — (R U)6 means repeat six times. Saves writing out long sequences.</p><p><strong>Related:</strong> Parentheses, Notation, Algorithm</p>",
    "repeat number algorithms");

  t("speedsolving", "Speedsolving", "General",
    "Solving twisty puzzles as fast as possible — the competitive hobby.",
    "<p><strong>Speedsolving</strong> is solving twisty puzzles against the clock — the competitive hobby that includes WCA events, personal records, and algorithm mastery.</p><p><strong>Related:</strong> Twisty puzzle, WCA, CFOP</p>",
    "fast solving competitive");

  t("cubing", "Cubing", "General",
    "The hobby of solving twisty puzzles.",
    "<p><strong>Cubing</strong> is the hobby of solving twisty puzzles — includes speedcubing (timed solving) and casual solving. It's a global community with competitions and resources.</p><p><strong>Related:</strong> Speedsolving, Twisty puzzle, WCA</p>",
    "hobby twisty puzzles");

  t("twisty-puzzles-general", "Twisty Puzzles", "Other Puzzles",
    "The family of puzzles with rotating pieces — cubes, pyramids, etc.",
    "<p><strong>Twisty puzzles</strong> are puzzles with rotating pieces around an internal core — cubes, pyramids, dodecahedra, shape-shifters, and more. The 3×3 is the most famous but there are dozens of types.</p><p><strong>Related:</strong> Speedcube, Pyraminx, Megaminx, Square-1</p>",
    "family rotating puzzles");

  t("beginner-cube", "Beginner Cube", "Hardware",
    "A cube designed for learning — slower, more stable, forgiving.",
    "<p>A <strong>beginner cube</strong> is designed for learning — slower, more stable, and forgiving of mistakes. Often has tighter tension and no magnets.</p><p><strong>Related:</strong> Speedcube, Tension, Learning</p>",
    "learning stable slow");

  t("competition-cube", "Competition Cube", "Hardware",
    "A speedcube optimized for WCA competition — fast, stable, compliant.",
    "<p>A <strong>competition cube</strong> is a speedcube optimized for WCA events — must meet size, weight, and marking requirements. Most modern speedcubes qualify.</p><p><strong>Related:</strong> Speedcube, WCA, Regulation</p>",
    "wca compliant fast");

  t("cube-marking", "Cube Marking", "Competition",
    "Colored stickers or markings on competition cubes.",
    "<p><strong>Cube marking</strong> is the colored stickers on competition cubes — must be bright, matte, and cover the piece fully. WCA has specific requirements for sticker size and placement.</p><p><strong>Related:</strong> Competition cube, Sticker, WCA</p>",
    "stickers competition requirements");

  t("scramble-sequence", "Scramble Sequence", "Competition",
    "The specific moves used to scramble a cube in competition.",
    "<p>A <strong>scramble sequence</strong> is the specific moves used to scramble a cube — generated by computer to ensure randomness and fairness. WCA scrambles have specific rules (e.g., no consecutive same-face turns).</p><p><strong>Related:</strong> Scramble, WCA, Competition</p>",
    "random moves computer");

  t("judge", "Judge", "Competition",
    "A competition official who scrambles cubes and verifies solves.",
    "<p>A <strong>judge</strong> is a competition official who scrambles cubes, monitors solves, and verifies results. They're volunteers who ensure fair play.</p><p><strong>Related:</strong> Delegate, Scramble, Competition</p>",
    "official scramble verify");

  t("solved-verification", "Solved Verification", "Competition",
    "The judge's check that a solve is correct before recording time.",
    "<p><strong>Solved verification</strong> is the judge's check that your cube is actually solved — they inspect the cube after you stop the timer. If it's not solved, you get DNF.</p><p><strong>Related:</strong> Judge, DNF, Competition</p>",
    "judge check correct");

  t("competition-round", "Competition Round", "Competition",
    "A phase of a competition — like Round 1, Finals, etc.",
    "<p>A <strong>competition round</strong> is a phase of a competition — like Round 1 (preliminary), Quarterfinals, Semifinals, Finals. Each round has its own format and cutoff.</p><p><strong>Related:</strong> Cutoff, Competition, Ao5, Ao12</p>",
    "phase preliminary finals");

  t("awards", "Awards Ceremony", "Competition",
    "The event where winners receive medals and recognition.",
    "<p>An <strong>awards ceremony</strong> is the event where winners receive medals and recognition. It's a celebration of achievement — stay for it even if you didn't win.</p><p><strong>Related:</strong> Competition, Ranking, Records</p>",
    "medals winners celebration");

  t("meetup", "Cubing Meetup", "Competition",
    "An informal gathering of cubers — practice, chat, and socializing.",
    "<p>A <strong>cubing meetup</strong> is an informal gathering of cubers — practice together, share tips, and socialize. They're less formal than competitions and great for beginners.</p><p><strong>Related:</strong> Competition, Community, Practice</p>",
    "informal gathering practice");

  t("online-community", "Online Cubing Community", "General",
    "Forums, Discord servers, and social media groups for cubers.",
    "<p>The <strong>online cubing community</strong> includes forums (speedsolving.com), Discord servers, Reddit (r/Cubers), and social media groups — places to ask questions, share solves, and find competitions.</p><p><strong>Related:</strong> Meetup, WCA, Learning</p>",
    "forums discord reddit");

  t("cstimer", "csTimer", "Timing & Averages",
    "The standard web-based speedcubing timer — free and feature-rich.",
    "<p><strong>csTimer</strong> is the standard web-based speedcubing timer — free, open-source (GPL-3.0), and feature-rich. It handles timing, sessions, statistics, and scrambles.</p><p><strong>Related:</strong> Timer, Ao5, Ao12, Scramble</p>",
    "web timer standard");

  t("stackmat", "Stackmat Timer", "Timing & Averages",
    "The physical timer used in WCA competitions.",
    "<p>A <strong>Stackmat timer</strong> is the physical timing device used in WCA competitions — two mats that start/stop the timer when pressed together. It's the competition standard.</p><p><strong>Related:</strong> csTimer, Competition, Timing</p>",
    "physical timer competition");

  t("scramble-trainer", "Scramble Trainer", "Practice",
    "A tool for practicing scramble recognition and execution.",
    "<p>A <strong>scramble trainer</strong> is a tool for practicing scramble recognition — showing scrambles and timing how fast you can identify cross or first moves. Used for inspection practice.</p><p><strong>Related:</strong> Inspection, Cross planning, Practice</p>",
    "practice scramble recognition");

  t("algorithm-trainer", "Algorithm Trainer", "Practice",
    "A tool for drilling algorithm recognition and execution.",
    "<p>An <strong>algorithm trainer</strong> is a tool for drilling algorithm recognition — showing cases and timing how fast you can recall and execute the correct algorithm. Used for OLL/PLL/F2L practice.</p><p><strong>Related:</strong> Recognition, Algorithm, Practice</p>",
    "drill algorithm recognition");

  t("cube-notation-chart", "Notation Chart", "Solving",
    "A reference sheet showing all cube notation symbols.",
    "<p>A <strong>notation chart</strong> is a reference sheet showing all cube notation symbols — face turns, primes, doubles, slices, rotations. Essential for beginners.</p><p><strong>Related:</strong> Notation, Face turn, Prime</p>",
    "reference symbols moves");

  t("learning-path", "Learning Path", "General",
    "A structured sequence of lessons and exercises for skill development.",
    "<p>A <strong>learning path</strong> is a structured sequence of lessons and exercises — like Beginner → Intermediate → Advanced paths. It guides progressive skill development.</p><p><strong>Related:</strong> Course, Lesson, Progress</p>",
    "structured sequence skills");

  t("course", "Course", "General",
    "A structured set of lessons on a specific topic.",
    "<p>A <strong>course</strong> is a structured set of lessons on a specific topic — like Introduction to Cubing or Advanced CFOP. Courses are the main content units on EasySolves.</p><p><strong>Related:</strong> Lesson, Learning path, Curriculum</p>",
    "lessons topic structured");

  t("lesson", "Lesson", "General",
    "A single educational unit within a course.",
    "<p>A <strong>lesson</strong> is a single educational unit within a course — like 'White Cross' or 'Full OLL.' Lessons contain explanations, examples, and exercises.</p><p><strong>Related:</strong> Course, Curriculum, Progress</p>",
    "single unit education");

  t("curriculum", "Curriculum", "General",
    "The complete set of courses and lessons on EasySolves.",
    "<p>The <strong>curriculum</strong> is the complete set of courses and lessons — from Introduction to Cubing through Speedcubing Mastery. It's the educational backbone of EasySolves.</p><p><strong>Related:</strong> Course, Lesson, Learning path</p>",
    "complete courses lessons");

  t("progress-tracking", "Progress Tracking", "General",
    "Recording completed lessons, quizzes, and practice for motivation.",
    "<p><strong>Progress tracking</strong> records completed lessons, quiz scores, practice sessions, and streaks — stored locally in your browser. It helps you stay motivated and see improvement.</p><p><strong>Related:</strong> LocalStorage, Streak, Goal</p>",
    "completed lessons motivation");

  t("localstorage", "LocalStorage", "General",
    "Browser storage for saving progress without accounts.",
    "<p><strong>LocalStorage</strong> is browser storage that saves data locally — EasySolves uses it for progress tracking without requiring accounts. Data persists across sessions.</p><p><strong>Related:</strong> Progress tracking, Privacy, No account</p>",
    "browser storage local");

  t("streak", "Streak", "General",
    "Consecutive days of practice — a motivational metric.",
    "<p>A <strong>streak</strong> is consecutive days of practice — solving, drilling, or completing lessons. Streaks motivate consistent practice and are tracked in your progress.</p><p><strong>Related:</strong> Progress tracking, Daily challenge, Goal</p>",
    "consecutive days practice");

  t("daily-challenge", "Daily Challenge", "Practice",
    "A daily exercise or goal to maintain streaks and practice.",
    "<p>A <strong>daily challenge</strong> is a daily exercise or goal — like solving 5 cubes or completing a drill. It maintains streaks and encourages consistent practice.</p><p><strong>Related:</strong> Streak, Practice, Goal</p>",
    "daily exercise goal");

  t("goal-setting", "Goal Setting", "Practice",
    "Setting specific, measurable targets for improvement.",
    "<p><strong>Goal setting</strong> is setting specific, measurable targets — like 'break sub-30 this month' or 'learn full OLL in 3 months.' Goals guide practice and measure progress.</p><p><strong>Related:</strong> PB, Progress tracking, Routine</p>",
    "targets improvement");

  t("practice-routine", "Practice Routine", "Practice",
    "A structured schedule of drills and solves for consistent improvement.",
    "<p>A <strong>practice routine</strong> is a structured schedule of drills and solves — like warm-up, weakness drill, full solves, review. It ensures balanced, sustainable practice.</p><p><strong>Related:</strong> Drill, Warm-up, Goal setting</p>",
    "schedule drills solves");

  t("warm-down", "Warm-down", "Practice",
    "Easy solves or review after intense practice to prevent burnout.",
    "<p>A <strong>warm-down</strong> is easy solves or review after intense practice — prevents burnout and reinforces learning. Often skipped but important for sustainability.</p><p><strong>Related:</strong> Warm-up, Practice, Routine</p>",
    "easy solves after practice");

  t("deliberate-practice", "Deliberate Practice", "Performance",
    "Focused, structured practice targeting specific weaknesses.",
    "<p><strong>Deliberate practice</strong> is focused, structured practice targeting specific weaknesses — not just mindless repetition. It's the key to rapid improvement.</p><p><strong>Related:</strong> Drill, Weakness, Practice</p>",
    "focused structured weakness");

  t("muscle-memory", "Muscle Memory", "Performance",
    "Automatic finger movements from repeated practice.",
    "<p><strong>Muscle memory</strong> is automatic finger movements from repeated practice — you execute algorithms without thinking. It's built through consistent drilling.</p><p><strong>Related:</strong> Finger tricks, Drill, Algorithm</p>",
    "automatic movements practice");

  t("pattern-recognition", "Pattern Recognition", "Performance",
    "Instantly identifying cube states and cases — the core speed skill.",
    "<p><strong>Pattern recognition</strong> is instantly identifying cube states and cases — the core skill that separates fast cubers. It's built through exposure and deliberate practice.</p><p><strong>Related:</strong> Recognition, Lookahead, Solve reconstruction</p>",
    "identify states instantly");

  t("spatial-awareness", "Spatial Awareness", "Performance",
    "Understanding piece positions and movements in 3D space.",
    "<p><strong>Spatial awareness</strong> is understanding piece positions and movements in 3D space — crucial for F2L, lookahead, and big cubes. It develops with practice.</p><p><strong>Related:</strong> Lookahead, F2L, Big cube</p>",
    "3d positions movements");

  t("mental-rotation", "Mental Rotation", "Performance",
    "Imagining how the cube looks from different angles.",
    "<p><strong>Mental rotation</strong> is imagining how the cube looks from different angles — essential for cross planning, X-cross, and solve reconstruction.</p><p><strong>Related:</strong> Cross planning, X-cross, Solve reconstruction</p>",
    "imagine angles viewpoint");

  t("chunking", "Chunking", "Performance",
    "Grouping moves into memorable units — like triggers and algorithms.",
    "<p><strong>Chunking</strong> is grouping moves into memorable units — like learning <span class='alg'>R U R' U'</span> as one chunk instead of four separate moves. It improves memory and execution.</p><p><strong>Related:</strong> Trigger, Algorithm, Muscle memory</p>",
    "group moves units");

  t("error-analysis", "Error Analysis", "Performance",
    "Reviewing solves to identify and fix mistakes.",
    "<p><strong>Error analysis</strong> is reviewing solves to identify mistakes — where you paused, what went wrong, how to fix it. It's essential for improvement.</p><p><strong>Related:</strong> Weakness, Solve reconstruction, Practice</p>",
    "review mistakes fix");

  t("time-management", "Time Management", "Performance",
    "Allocating practice time effectively across skills.",
    "<p><strong>Time management</strong> is allocating practice time effectively — balancing drills, full solves, and review. Poor time management leads to plateaus.</p><p><strong>Related:</strong> Practice routine, Goal setting, Deliberate practice</p>",
    "allocate time skills");

  t("plateau", "Plateau", "Performance",
    "A period where improvement stalls despite practice.",
    "<p>A <strong>plateau</strong> is a period where improvement stalls — common in skill development. Breaking through requires changing practice methods or addressing specific weaknesses.</p><p><strong>Related:</strong> Deliberate practice, Weakness, Consistency</p>",
    "stall improvement period");

  t("breakthrough", "Breakthrough", "Performance",
    "Sudden improvement after plateau — usually from better technique.",
    "<p>A <strong>breakthrough</strong> is sudden improvement after a plateau — usually from better technique, new algorithms, or improved recognition. Plateaus precede breakthroughs.</p><p><strong>Related:</strong> Plateau, Deliberate practice, Recognition</p>",
    "sudden improvement technique");

  window.EASY_TERMS.sort(function (a, b) { return a.term.localeCompare(b.term); });
})();
