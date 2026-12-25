/* EasySolves — hand-curated algorithm entries: beginner, 2-look OLL/PLL, misc */
(function () {
  "use strict";
  window.EASY_ALGS = window.EASY_ALGS || [];
  function a(id, name, notation, category, group, difficulty, recognition, alternatives, tags) {
    window.EASY_ALGS.push({
      id: id, name: name, notation: notation, category: category, group: group || "",
      difficulty: difficulty, recognition: recognition || "", alternatives: alternatives || [],
      tags: tags || "", source: "manual"
    });
  }

  /* ---------- Beginner (LBL) ---------- */
  a("beg-yellow-cross-dot", "Yellow Cross — Dot", "F (R U R' U') F'", "Beginner", "Edge Orientation", "beginner",
    "No yellow edge stickers face up. Hold yellow on top, execute once, check, repeat if needed.",
    ["F R U R' U' F'"], "yellow cross dot");
  a("beg-yellow-cross-l", "Yellow Cross — L-shape", "f (R U R' U') f'", "Beginner", "Edge Orientation", "beginner",
    "Two adjacent yellow edges face up, forming an L. Position the L in the back-left, execute once.",
    ["F (R U R' U') F'"], "yellow cross l shape");
  a("beg-yellow-cross-line", "Yellow Cross — Line", "F U R U' R' F'", "Beginner", "Edge Orientation", "beginner",
    "Two opposite yellow edges face up, forming a line. Hold line horizontal, execute once.",
    ["F R U R' U' F'"], "yellow cross line");
  a("beg-sune", "Sune (OLL)", "R U R' U R U2 R'", "Beginner", "Corner Orientation", "beginner",
    "One corner oriented, headlights pattern on the side. Hold the unoriented corner at front-right.",
    ["R U R' U R U2 R'"], "sune oll beginner");
  a("beg-anti-sune", "Anti-Sune", "R U2 R' U' R U' R'", "Beginner", "Corner Orientation", "beginner",
    "Mirror of Sune — use when the case is flipped. Hold the unoriented corner at front-right.",
    ["R U R' U R U2 R'"], "antisune beginner");
  a("beg-corner-perm", "Corner Permutation (Headlights)", "R U R' U' R' F R F'", "Beginner", "Corner Perm", "beginner",
    "Two adjacent corners need swapping. Position them as headlights at front-right/back-right.",
    ["R U R' U' R' F R F'"], "corner perm beginner");
  a("beg-middle-right", "Middle Layer — Right", "U R U' R' U' F' U F", "Beginner", "Middle Layer", "beginner",
    "Insert a middle-layer edge on the right. Position edge above its slot with color facing front.",
    ["U' L' U L U F U' F'"], "middle layer right");
  a("beg-middle-left", "Middle Layer — Left", "U' L' U L U F U' F'", "Beginner", "Middle Layer", "beginner",
    "Insert a middle-layer edge on the left. Mirror of the right insertion.",
    ["U R U' R' U' F' U F"], "middle layer left");
  a("beg-edge-perm", "Last Layer Edge Permutation", "F2 U R L F2 R L U2 F2", "Beginner", "Edge Perm", "beginner",
    "Permute last-layer edges. Hold a solved edge (if any) at back before executing.",
    ["R2 U R U R' U' R' U' R' U R'"], "last layer edges beginner");
  a("beg-white-corner", "White Corner Insertion", "R U R'", "Beginner", "First Layer", "beginner",
    "Insert a white corner. Position corner above target slot, execute, adjust with U or U2 as needed.",
    ["R U2 R'", "R U' R'"], "white corner insert");

  /* ---------- Two-look OLL ---------- */
  a("2l-oll-dot", "2-look OLL — Dot", "F (R U R' U') F'", "2-look OLL", "Edge Orientation", "intermediate",
    "No yellow edge stickers up.", ["F R U R' U' F'"], "2 look oll dot");
  a("2l-oll-l", "2-look OLL — L-shape", "f (R U R' U') f'", "2-look OLL", "Edge Orientation", "intermediate",
    "Two adjacent yellow edges up.", ["F (R U R' U') F'"], "2 look oll l");
  a("2l-oll-line", "2-look OLL — Line", "F U R U' R' F'", "2-look OLL", "Edge Orientation", "intermediate",
    "Two opposite yellow edges up.", ["F R U R' U' F'"], "2 look oll line");
  a("2l-oll-sune", "2-look OLL — Sune", "R U R' U R U2 R'", "2-look OLL", "Corner Orientation", "intermediate",
    "Headlight pattern — one corner pair oriented. Most common case.", ["R U R' U R U2 R'"], "2 look oll sune");
  a("2l-oll-anti-sune", "2-look OLL — Anti-Sune", "R U2 R' U' R U' R'", "2-look OLL", "Corner Orientation", "intermediate",
    "Anti-headlight pattern — mirror of Sune.", ["R U R' U R U2 R'"], "2 look oll anti sune");
  a("2l-oll-h", "2-look OLL — H", "R U2 R' U' R' F R F'", "2-look OLL", "Corner Orientation", "intermediate",
    "H shape — headlights on both sides. Hold headlights at front/back.", ["(R U2 R' U') (R' F R F')"], "2 look oll h");
  a("2l-oll-pi", "2-look OLL — Pi", "R U2 R2 U' R2 U' R2 U2 R", "2-look OLL", "Corner Orientation", "intermediate",
    "Pi shape — two adjacent corners oriented. Hold the unoriented side at front.", ["R U2 R' U' R U' R'"], "2 look oll pi");
  a("2l-oll-u", "2-look OLL — U", "R2 D R' U2 R D' R' U2 R'", "2-look OLL", "Corner Orientation", "intermediate",
    "U shape — headlights on top and bottom. Hold the U shape facing front.", ["R U R' U R U' R' F R F' U' R U R' F'"], "2 look oll u");
  a("2l-oll-t", "2-look OLL — T", "R U R' U' R' F R F'", "2-look OLL", "Corner Orientation", "intermediate",
    "T shape — one headlight pair at top. Hold the single corner at front-right.", ["R U R' U' R' F R F'"], "2 look oll t");
  a("2l-oll-lshape", "2-look OLL — L-shape (corners)", "F R U R' U' F'", "2-look OLL", "Corner Orientation", "intermediate",
    "L-shaped corner pattern — two adjacent corners oriented. Same trigger as edge L.", ["F (R U R' U') F'"], "2 look oll l corner");
  a("2l-oll-u2", "2-look OLL — U2 case", "R U2 R' U' R U' R'", "2-look OLL", "Corner Orientation", "intermediate",
    "U2 shape — headlights pattern rotated. Hold the bar facing front.", ["R U R' U R U2 R'"], "2 look oll u2");

  /* ---------- Two-look PLL ---------- */
  a("2l-pll-corner-aa", "2-look PLL — Adjacent Corner Swap", "R' F R' B2 R F' R' B2 R2", "2-look PLL", "Corner Perm", "intermediate",
    "Two adjacent corners need swapping. Hold the swap at front-right.", ["x R' U R' D2 R U' R' D2 R2 x'"], "2 look pll corner aa");
  a("2l-pll-corner-ab", "2-look PLL — Diagonal Corner Swap", "R2 U' R' U' R U R U R U' R'", "2-look PLL", "Corner Perm", "intermediate",
    "Two diagonal corners need swapping. Hold one corner at front-right.", ["R2 U' R' U' R U R U R U' R'"], "2 look pll corner ab");
  a("2l-pll-corner-3cyc", "2-look PLL — Corner 3-Cycle", "x R' U R' D2 R U' R' D2 R2 x'", "2-look PLL", "Corner Perm", "intermediate",
    "Three corners need cycling. Hold the cycle starting at front-right.", ["R' F R' B2 R F' R' B2 R2"], "2 look pll corner cycle");
  a("2l-pll-edge-ua", "2-look PLL — Ua", "R U' R U R U R U' R' U' R2", "2-look PLL", "Edge Perm", "intermediate",
    "Adjacent edge swap — headlights on one side. Hold headlights at front.", ["R2 U R U R' U' R' U' R' U R'"], "2 look pll ua");
  a("2l-pll-edge-ub", "2-look PLL — Ub", "R2 U R U R' U' R' U' R' U R'", "2-look PLL", "Edge Perm", "intermediate",
    "Adjacent edge swap — headlights on one side (other direction). Hold headlights at front.", ["R U' R U R U R U' R' U' R2"], "2 look pll ub");
  a("2l-pll-edge-h", "2-look PLL — H", "M2 U M2 U2 M2 U2 M2", "2-look PLL", "Edge Perm", "intermediate",
    "All four edges swapped in pairs — H shape. Hold the H facing front.", ["M2 U M2 U2 M2 U2 M2"], "2 look pll h");
  a("2l-pll-edge-z", "2-look PLL — Z", "M2 U M2 U M' U2 M2 U2 M'", "2-look PLL", "Edge Perm", "intermediate",
    "Diagonal edge swap pattern — Z shape. Hold the Z facing front.", ["M2 U M2 U M' U2 M2 U2 M'"], "2 look pll z");

  /* ---------- Misc useful ---------- */
  a("misc-sexy-move", "Sexy Move", "R U R' U'", "Triggers", "Basic", "beginner",
    "The most common trigger — foundation of many algorithms.", [], "sexy move trigger");
  a("misc-sledgehammer", "Sledgehammer", "R U R' U R U2 R'", "Triggers", "Basic", "intermediate",
    "Sune variant — powerful F2L and OLL trigger.", ["R U R' U R U2 R'"], "sledgehammer trigger");
  a("misc-fu-fuf", "F U F' U'", "F U F' U'", "Triggers", "Basic", "beginner",
    "Front-face sexy move variant — used in F2L and OLL.", [], "fu fuf trigger");
  a("misc-r2u2", "R2 U2", "R2 U2", "Triggers", "Basic", "beginner",
    "Double-turn trigger — used in many last-layer algorithms.", [], "r2 u2 trigger");
  a("misc-m2u2m2u2m2", "M2 U2 M2 U2 M2", "M2 U2 M2 U2 M2", "Misc", "Slice", "intermediate",
    "Slice-move trigger — used in some PLL and big-cube algorithms.", [], "m2 u2 m2");
  a("misc-edge-wing", "Edge Wing", "R U R' U R U2 R'", "Misc", "OLL", "intermediate",
    "Alternative Sune — same as Sledgehammer.", ["R U R' U R U2 R'"], "edge wing sune");
  a("misc-headlights", "Headlights", "R U R' U' R' F R F'", "Misc", "PLL", "intermediate",
    "Corner permutation — headlights pattern.", ["R U R' U' R' F R F'"], "headlights perm");
  a("misc-T-perm", "T Perm", "R U R' U' R' F R2 U' R' U' R U R' F'", "PLL", "T", "advanced",
    "Swaps two adjacent corners and two adjacent edges — T shape.", [], "t perm pll");
  a("misc-J-perm", "J Perm", "R U R' F' R U R' U' R' F R2 U' R' U'", "PLL", "J", "advanced",
    "Adjacent corner+edge swap — J shape.", [], "j perm pll");
  a("misc-R-perm", "R Perm", "R' F R' B2 R F' R' B2 R2 U' R U' R' U R U R2", "PLL", "R", "advanced",
    "Adjacent corner+edge swap — R shape.", [], "r perm pll");
  a("misc-F-perm", "F Perm", "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", "PLL", "F", "advanced",
    "Adjacent corner+edge swap — F shape.", [], "f perm pll");
  a("misc-E-perm", "E Perm", "x' R U' R' D R U R' D' R U R' D R U' R' D' x", "PLL", "E", "advanced",
    "Swaps two opposite edges — E shape.", [], "e perm pll");
  a("misc-Ua-perm", "Ua Perm", "R U' R U R U R U' R' U' R2", "PLL", "U", "advanced",
    "Adjacent edge swap — Ua shape.", ["R2 U R U R' U' R' U' R' U R'"], "ua perm pll");
  a("misc-Ub-perm", "Ub Perm", "R2 U R U R' U' R' U' R' U R'", "PLL", "U", "advanced",
    "Adjacent edge swap — Ub shape.", ["R U' R U R U R U' R' U' R2"], "ub perm pll");
  a("misc-H-perm", "H Perm", "M2 U M2 U2 M2 U2 M2", "PLL", "H", "advanced",
    "Swaps all four edges in pairs — H shape.", ["M2 U M2 U2 M2 U2 M2"], "h perm pll");
  a("misc-Z-perm", "Z Perm", "M2 U M2 U M' U2 M2 U2 M'", "PLL", "Z", "advanced",
    "Diagonal edge swap pattern — Z shape.", ["M2 U M2 U M' U2 M2 U2 M'"], "z perm pll");
})();
