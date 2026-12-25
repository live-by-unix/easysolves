/* EasySolves — Course data, part J: WCA & Competitions */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "wca-competitions",
    title: "WCA & Competitions",
    level: "beginner",
    summary: "The World Cube Association, competition formats, rules, etiquette, and how to prepare for your first competition.",
    lessons: [
      {
        id: "what-is-wca",
        title: "What is the WCA?",
        summary: "The World Cube Association — governing body for competitive speedcubing.",
        body: `
<p>The <strong>World Cube Association (WCA)</strong> is the international governing body for speedcubing competitions. Founded in 2003, it standardizes rules, scrambles, records, and rankings worldwide.</p>
<h3>What the WCA does</h3>
<ul>
<li><strong>Sanctions competitions:</strong> Official events with standardized rules.</li>
<li><strong>Maintains records:</strong> World records, continental records, national records.</li>
<li><strong>Ranks cubers:</strong> WCA rankings based on competition results.</li>
<li><strong>Sets regulations:</strong> The rulebook that governs all official events.</li>
</ul>
<h3>WCA structure</h3>
<ul>
<li><strong>Member associations:</strong> Each country has a WCA member (e.g., WCA USA, WCA Germany).</li>
<li><strong>Delegates:</strong> Officials who run competitions in their region.</li>
<li><strong>World Championships:</strong> Annual events for the world's best cubers.</li>
</ul>
<h3>Why compete?</h3>
<ul>
<li><strong>Measure progress:</strong> Competition times are the ultimate test.</li>
<li><strong>Community:</strong> Meet other cubers, share knowledge.</li>
<li><strong>Recognition:</strong> Official records and rankings.</li>
<li><strong>Fun:</strong> The adrenaline of timed solving is addictive.</li>
</ul>
`,
        quiz: [
          { q: "WCA stands for…", options: ["World Cube Association", "World Cubing Association", "World Competition Association", "World Cube Association"], answer: 0 },
          { q: "The WCA was founded in…", options: ["2003", "1982", "1974", "2010"], answer: 0 }
        ]
      },
      {
        id: "competition-events",
        title: "Official competition events",
        summary: "All WCA events: 3×3, 2×2, 4×4, 5×5, Pyraminx, Megaminx, Skewb, Square-1, Clock, and more.",
        body: `
<p>WCA competitions offer many events across different puzzles. Here are the main ones:</p>
<table>
<tr><th>Event</th><th>Puzzle</th><th>Format</th></tr>
<tr><td><strong>3×3</strong></td><td>Rubik's Cube</td><td>Ao5, Ao12, FMC, BLD, OH, FT</td></tr>
<tr><td><strong>2×2</strong></td><td>Pocket Cube</td><td>Ao5, Ao12, FMC, BLD, OH, FT</td></tr>
<tr><td><strong>4×4</strong></td><td>Rubik's Revenge</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>5×5</strong></td><td>Professor's Cube</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>Pyraminx</strong></td><td>Tetrahedron</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>Megaminx</strong></td><td>Dodecahedron</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>Skewb</strong></td><td>Diagonal cube</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>Square-1</strong></td><td>Shape-shifter</td><td>Ao5, Ao12, FMC, BLD</td></tr>
<tr><td><strong>Clock</strong></td><td>9 clocks</td><td>Ao5, Ao12, FMC, BLD</td></tr>
</table>
<h3>Event formats</h3>
<ul>
<li><strong>Ao5/Ao12:</strong> Average of 5/12 solves — most common.</li>
<li><strong>Single:</strong> One solve — fastest but highest variance.</li>
<li><strong>FMC:</strong> Fewest Moves Count — solve in fewest moves.</li>
<li><strong>BLD:</strong> Blindfolded — solve without looking.</li>
<li><strong>OH:</strong> One-Handed — solve with one hand.</li>
<li><strong>FT:</strong> Feet — solve with feet.</li>
</ul>
`,
        quiz: [
          { q: "The most common competition format is…", options: ["Ao5", "Single", "FMC", "BLD"], answer: 0 },
          { q: "BLD stands for…", options: ["Blindfolded", "Best Last-layer Done", "Big Loop Done", "Blind Look Done"], answer: 0 }
        ]
      },
      {
        id: "competition-formats",
        title: "Competition formats and procedures",
        summary: "How competitions work: scrambles, inspection, timing, and penalties.",
        body: `
<p>Understanding competition procedures helps you perform your best and avoid costly mistakes.</p>
<h3>Before the solve</h3>
<ol>
<li><strong>Scramble:</strong> A judge scrambles your cube using a standardized sequence.</li>
<li><strong>Inspection:</strong> You get 15 seconds to look at the scrambled cube (WCA standard).</li>
<li><strong>Timer start:</strong> The timer starts when you first touch the cube after inspection.</li>
</ol>
<h3>During the solve</h3>
<ul>
<li><strong>Solve normally:</strong> Use your method as practiced.</li>
<li><strong>Penalties:</strong> +2 seconds for turning before inspection ends; DNF for exceeding time limit or unsolvable state.</li>
<li><strong>Completion:</strong> Stop the timer when the cube is solved — usually by touching two opposite faces or pressing a button.</li>
</ul>
<h3>After the solve</h3>
<ul>
<li><strong>Judge check:</strong> The judge verifies the solve is correct.</li>
<li><strong>Time recorded:</strong> Your time is logged; penalties applied if needed.</li>
<li><strong>Next solve:</strong> Repeat for remaining attempts.</li>
</ul>
`,
        quiz: [
          { q: "WCA inspection time is…", options: ["15 seconds", "10 seconds", "Unlimited", "5 seconds"], answer: 0 },
          { q: "A +2 penalty is given for…", options: ["Turning before inspection ends", "Slow solving", "Wrong algorithm", "Dropping cube"], answer: 0 }
        ]
      },
      {
        id: "penalties-and-dnf",
        title: "Penalties, DNF, and timing procedures",
        summary: "Understanding +2 penalties, DNF, and how times are officially recorded.",
        body: `
<p>Competition rules include penalties that affect your times. Understanding them prevents costly mistakes.</p>
<h3>+2 penalty</h3>
<p>A <strong>+2 second penalty</strong> is added when you turn the cube before inspection time ends. It's a warning — the solve still counts but with extra time.</p>
<h3>DNF (Did Not Finish)</h3>
<p><strong>DNF</strong> means you didn't complete the solve. Common causes:</p>
<ul>
<li>Exceeding the time limit (varies by event)</li>
<li>Cube becomes unsolvable during solve</li>
<li>Judge determines solve is invalid</li>
<li>Voluntary DNF (you give up)</li>
</ul>
<h3>Time limits</h3>
<p>Each event has a maximum time. For 3×3 Ao5, it's typically 10 minutes per solve. Exceeding it results in DNF.</p>
<h3>Official timing</h3>
<ul>
<li><strong>Stackmat timer:</strong> Physical timer used in competitions — most accurate.</li>
<li><strong>csTimer:</strong> Web-based timer — acceptable for most competitions but not all.</li>
<li><strong>Judges:</strong> Verify solves and apply penalties manually.</li>
</ul>
`,
        quiz: [
          { q: "DNF means…", options: ["Did Not Finish", "Did Not Flip", "Double Not Finished", "Did Not Fail"], answer: 0 },
          { q: "A +2 penalty is for…", options: ["Turning before inspection ends", "Slow solving", "Wrong color scheme", "Dropping cube"], answer: 0 }
        ]
      },
      {
        id: "competition-etiquette",
        title: "Competition etiquette and finding events",
        summary: "How to behave at competitions and where to find local events.",
        body: `
<p>Speedcubing competitions have their own culture and etiquette. Knowing the norms helps you fit in and enjoy the experience.</p>
<h3>Etiquette basics</h3>
<ul>
<li><strong>Respect the judge:</strong> They're volunteers — be polite and patient.</li>
<li><strong>Don't distract:</strong> No loud conversations during solves.</li>
<li><strong>Ask before filming:</strong> Some cubers don't like being filmed.</li>
<li><strong>Help when needed:</strong> Lend cubes, answer questions, welcome newcomers.</li>
<li><strong>Stay for awards:</strong> Even if you didn't win, stay for the ceremony.</li>
</ul>
<h3>Finding competitions</h3>
<ul>
<li><strong>WCA website:</strong> Official competition calendar — search by country/region.</li>
<li><strong>Local cubing groups:</strong> Facebook groups, Discord servers, meetups.</li>
<li><strong>Cubing forums:</strong> Speedsolving.com, Reddit r/Cubers.</li>
<li><strong>Word of mouth:</strong> Ask experienced cubers at local meetups.</li>
</ul>
<h3>Preparing for your first competition</h3>
<ol>
<li><strong>Practice under pressure:</strong> Solve with a timer, in public, with people watching.</li>
<li><strong>Know the rules:</strong> Read the WCA regulations for your event.</li>
<li><strong>Prepare your equipment:</strong> Charged devices, lubricated cube, backup cube.</li>
<li><strong>Arrive early:</strong> Register, find your events, meet other cubers.</li>
<li><strong>Have fun:</strong> Your first competition is about experience, not records.</li>
</ol>
`,
        quiz: [
          { q: "Good competition etiquette includes…", options: ["Respecting judges and not distracting", "Talking loudly", "Filming everyone", "Leaving early"], answer: 0 },
          { q: "The best place to find competitions is…", options: ["WCA website", "Random internet", "Only local meetups", "Word of mouth only"], answer: 0 }
        ]
      },
      {
        id: "rankings-and-records",
        title: "Rankings, records, and WCA regulations",
        summary: "How rankings work, what counts as a record, and where to find official rules.",
        body: `
<p>WCA maintains rankings and records that track the world's best cubers. Understanding them adds context to your own progress.</p>
<h3>WCA rankings</h3>
<ul>
<li><strong>Based on:</strong> Competition results — best averages across events.</li>
<li><strong>Updated:</strong> Regularly as new competitions are completed.</li>
<li><strong>Categories:</strong> Overall ranking, single-event rankings, regional rankings.</li>
<li><strong>Access:</strong> Free on the WCA website — search any cuber's name.</li>
</ul>
<h3>Records</h3>
<ul>
<li><strong>World records:</strong> Best ever achieved at any WCA competition.</li>
<li><strong>Continental records:</strong> Best per continent.</li>
<li><strong>National records:</strong> Best per country.</li>
<li><strong>Verification:</strong> Only official WCA competition results count.</li>
</ul>
<h3>WCA regulations</h3>
<p>The <strong>WCA Regulations</strong> is the official rulebook — hundreds of pages covering everything from scramble sequences to penalty procedures. Key sections:</p>
<ul>
<li><strong>Scramble requirements:</strong> Specific move sequences and lengths.</li>
<li><strong>Cube requirements:</strong> Size, color scheme, marking rules.</li>
<li><strong>Timing procedures:</strong> Inspection, timing, penalty rules.</li>
<li><strong>Puzzle requirements:</strong> Approved puzzles for each event.</li>
</ul>
<p>Read the regulations before your first competition — they answer most questions judges get asked.</p>
`,
        quiz: [
          { q: "WCA rankings are based on…", options: ["Competition results", "Practice time", "Cube cost", "Social media"], answer: 0 },
          { q: "The official rulebook is…", options: ["WCA Regulations", "Speedsolving wiki", "Reddit rules", "Common sense"], answer: 0 }
        ]
      }
    ]
  });
})();
