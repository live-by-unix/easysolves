/* EasySolves — Learning paths data */
(function () {
  "use strict";
  window.EASY_PATHS = window.EASY_PATHS || [];

  window.EASY_PATHS.push(
    {
      id: "beginner",
      title: "Beginner Path",
      level: "beginner",
      summary: "From zero to consistent solving — learn the cube, notation, and beginner method.",
      steps: [
        { course: "intro-cubing", lesson: 0, title: "What is speedcubing?" },
        { course: "intro-cubing", lesson: 1, title: "History of the cube" },
        { course: "intro-cubing", lesson: 2, title: "Types of puzzles" },
        { course: "intro-cubing", lesson: 3, title: "How a cube works" },
        { course: "intro-cubing", lesson: 4, title: "Centers, edges, corners" },
        { course: "intro-cubing", lesson: 5, title: "How pieces move" },
        { course: "intro-cubing", lesson: 6, title: "Solved cube & layers" },
        { course: "intro-cubing", lesson: 7, title: "Cube handling & grip" },
        { course: "intro-cubing", lesson: 8, title: "Choosing first cube" },
        { course: "cube-notation", lesson: 0, title: "Face turns R L U D F B" },
        { course: "cube-notation", lesson: 1, title: "Primes and doubles" },
        { course: "cube-notation", lesson: 2, title: "Slice moves M E S" },
        { course: "cube-notation", lesson: 3, title: "Cube rotations x y z" },
        { course: "cube-notation", lesson: 4, title: "Wide moves" },
        { course: "cube-notation", lesson: 5, title: "Reading algorithms" },
        { course: "beginner-lbl", lesson: 0, title: "LBL overview" },
        { course: "beginner-lbl", lesson: 1, title: "White cross" },
        { course: "beginner-lbl", lesson: 2, title: "White corners" },
        { course: "beginner-lbl", lesson: 3, title: "Middle layer" },
        { course: "beginner-lbl", lesson: 4, title: "Yellow cross" },
        { course: "beginner-lbl", lesson: 5, title: "Yellow corners OLL" },
        { course: "beginner-lbl", lesson: 6, title: "Yellow corners PLL" },
        { course: "beginner-lbl", lesson: 7, title: "Last layer edges" },
        { course: "wca-competitions", lesson: 0, title: "What is WCA?" },
        { course: "wca-competitions", lesson: 3, title: "Penalties and DNF" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate Path",
      level: "intermediate",
      summary: "Transition to CFOP — learn F2L, two-look OLL/PLL, and speed fundamentals.",
      steps: [
        { course: "cfop-intermediate", lesson: 0, title: "Introduction to CFOP" },
        { course: "cfop-intermediate", lesson: 1, title: "Cross efficiency" },
        { course: "cfop-intermediate", lesson: 2, title: "Intuitive F2L" },
        { course: "cfop-intermediate", lesson: 3, title: "Corner-edge pairing" },
        { course: "cfop-intermediate", lesson: 4, title: "F2L recognition" },
        { course: "cfop-intermediate", lesson: 5, title: "Two-look OLL" },
        { course: "cfop-intermediate", lesson: 6, title: "Two-look PLL" },
        { course: "cfop-intermediate", lesson: 7, title: "Finger tricks" },
        { course: "cfop-intermediate", lesson: 8, title: "Rotation reduction" },
        { course: "cfop-intermediate", lesson: 9, title: "Lookahead" },
        { course: "cfop-intermediate", lesson: 10, title: "Turning accuracy" },
        { course: "other-methods", lesson: 0, title: "Roux method" },
        { course: "other-methods", lesson: 1, title: "ZZ method" },
        { course: "other-methods", lesson: 5, title: "Beginner methods comparison" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced Path",
      level: "advanced",
      summary: "Master CFOP — full OLL/PLL, advanced F2L, COLL, Winter, and speed optimization.",
      steps: [
        { course: "cfop-advanced", lesson: 0, title: "Advanced cross" },
        { course: "cfop-advanced", lesson: 1, title: "Advanced F2L" },
        { course: "cfop-advanced", lesson: 2, title: "Full OLL (57 cases)" },
        { course: "cfop-advanced", lesson: 3, title: "Full PLL (21 cases)" },
        { course: "cfop-advanced", lesson: 4, title: "COLL" },
        { course: "cfop-advanced", lesson: 5, title: "Winter Variation" },
        { course: "cfop-advanced", lesson: 6, title: "ZBLL intro" },
        { course: "speed-mastery", lesson: 0, title: "Inspection strategy" },
        { course: "speed-mastery", lesson: 1, title: "Cross planning mastery" },
        { course: "speed-mastery", lesson: 2, title: "Advanced F2L & lookahead" },
        { course: "speed-mastery", lesson: 3, title: "TPS & recognition" },
        { course: "speed-mastery", lesson: 4, title: "Advanced finger tricks" },
        { course: "speed-mastery", lesson: 5, title: "Pause reduction" },
        { course: "speed-mastery", lesson: 6, title: "Identifying weaknesses" },
        { course: "speed-mastery", lesson: 7, title: "Practice routines" }
      ]
    }
  );
})();
