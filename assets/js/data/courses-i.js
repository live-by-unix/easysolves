/* EasySolves — Course data, part I: Hardware & Equipment */
(function () {
  "use strict";
  window.EASY_COURSES = window.EASY_COURSES || [];

  window.EASY_COURSES.push({
    id: "hardware-equipment",
    title: "Cube Hardware & Equipment",
    level: "beginner",
    summary: "Choosing, tuning, and maintaining speedcubes — magnets, tension, lubrication, and competition accessories.",
    lessons: [
      {
        id: "choosing-speedcube",
        title: "Choosing a speedcube",
        summary: "What actually matters: speed, smoothness, corner cutting, magnets, price.",
        body: `
<p>A <strong>speedcube</strong> is engineered for fast turning: lightweight plastic, smooth internals, adjustable tension, and (usually) magnetism. Any modern speedcube will serve you well; expensive flagships are nice but not required.</p>
<h3>What to look for</h3>
<table>
<tr><th>Feature</th><th>Why it matters</th><th>Beginner priority</th></tr>
<tr><td><strong>Corner cutting</strong></td><td>How far a layer turns while misaligned — enables advanced techniques</td><td>Medium</td></tr>
<tr><td><strong>Magnetism</strong></td><td>Snap and feedback; adjustable strength</td><td>Medium</td></tr>
<tr><td><strong>Tension</strong></td><td>Looser = faster but poppier; tighter = stable but slower</td><td>Medium</td></tr>
<tr><td><strong>Weight</strong></td><td>Lighter cubes are faster but less stable</td><td>Low</td></tr>
<tr><td><strong>Price</strong></td><td>$15–35 gets you an excellent cube</td><td>—</td></tr>
</table>
<h3>Price tiers</h3>
<ul>
<li><strong>Budget ($10–20):</strong> YJ MGC, QiYi budgets — excellent value, great for beginners.</li>
<li><strong>Mid-range ($20–35):</strong> GAN 356 iM, YJ MGC Elite — what most competitors use.</li>
<li><strong>Flagship ($35+):</strong> GAN 356 iM/EV, MoYu RS3M — marginal gains over mid-range.</li>
</ul>
<h3>Don't over-buy</h3>
<p>Your first cube will not be your last. Technique matters far more than hardware until you're sub-20. Buy something decent ($20–30), learn to solve, then upgrade when you know what you want.</p>
`,
        quiz: [
          { q: "A reasonable price for a first speedcube is…", options: ["$15–35", "Under $5", "Over $100", "Price doesn't matter"], answer: 0 },
          { q: "Corner cutting measures…", options: ["How far a layer turns while misaligned", "How fast the cube spins", "How many magnets", "How quiet it is"], answer: 0 }
        ]
      },
      {
        id: "magnetic-cubes",
        title: "Magnetic vs nonmagnetic cubes",
        summary: "How magnetism affects speed, feel, and learning — and whether you need it.",
        body: `
<p><strong>Magnetic cubes</strong> have small magnets embedded in the pieces that create snap and feedback during turns. They're the standard for modern speedcubing but not required for learning.</p>
<h3>Magnetic advantages</h3>
<ul>
<li><strong>Snap and feedback:</strong> Pieces "click" into place — helps turning accuracy.</li>
<li><strong>Stability:</strong> Magnets reduce wobble and piece catching.</li>
<li><strong>Speed:</strong> Modern magnetic cubes are faster than nonmagnetic equivalents.</li>
<li><strong>Feel:</strong> Many cubers prefer the tactile feedback.</li>
</ul>
<h3>Magnetic disadvantages</h3>
<ul>
<li><strong>Cost:</strong> Magnetic cubes cost more than nonmagnetic.</li>
<li><strong>Adjustment:</strong> Magnet strength needs tuning — too strong feels sluggish.</li>
<li><strong>Learning curve:</strong> Slightly different feel — takes a few solves to adjust.</li>
</ul>
<h3>Do you need magnets?</h3>
<p>Not for learning. A good nonmagnetic cube (like a YJ MGC or QiYi) teaches you everything you need. Upgrade to magnetic when you're ready for faster turns and more precise feedback — usually around sub-60.</p>
`,
        quiz: [
          { q: "Magnetic cubes provide…", options: ["Snap and feedback during turns", "More colors", "Better balance", "Longer lifespan"], answer: 0 },
          { q: "You need magnetic cubes to…", options: ["Learn speedcubing", "Compete in WCA", "Solve faster", "Use finger tricks"], answer: 0 }
        ]
      },
      {
        id: "magnetic-adjustment",
        title: "Magnetic adjustment and MagLev",
        summary: "Fine-tuning magnet strength and the latest magnetic systems.",
        body: `
<p>Modern magnetic cubes let you adjust magnet strength — critical for finding your ideal feel. Too weak = no snap; too strong = sluggish turning.</p>
<h3>Magnetic systems</h3>
<ul>
<li><strong>Standard magnets:</strong> Small magnets in pieces; strength fixed or adjustable via tension.</li>
<li><strong>MagLev:</strong> Levitating magnets that adjust via screw mechanism — smooth, consistent snap.</li>
<li><strong>Ball-core:</strong> A ball-shaped core that improves corner cutting and stability.</li>
</ul>
<h3>Adjusting magnetism</h3>
<ol>
<li><strong>Loosen tension:</strong> Reduces magnet interaction — faster but less snap.</li>
<li><strong>Tighten tension:</strong> Increases magnet interaction — more snap but slower.</li>
<li><strong>MagLev adjustment:</strong> Turn the screw to move magnets closer/farther.</li>
<li><strong>Find your sweet spot:</strong> Experiment until the cube feels fast AND stable.</li>
</ol>
<h3>When to adjust</h3>
<p>Adjust magnets when your cube feels either too loose (pieces catch, no snap) or too tight (turns feel heavy). Most cubers prefer medium magnetism — noticeable snap without sluggishness.</p>
`,
        quiz: [
          { q: "MagLev is…", options: ["Levitating magnetic system", "Ball-core", "Spring system", "Tension adjustment"], answer: 0 },
          { q: "Adjusting magnets affects…", options: ["Snap strength and feel", "Color scheme", "Piece count", "Size"], answer: 0 }
        ]
      },
      {
        id: "tension-compression",
        title: "Tension and compression",
        summary: "How tightness affects speed, stability, and corner cutting.",
        body: `
<p><strong>Tension</strong> (how tight the cube is) and <strong>compression</strong> (how pieces press together) determine your cube's feel. Getting them right is crucial for speed and stability.</p>
<h3>Tension</h3>
<ul>
<li><strong>Loose:</strong> Fast turns, but pieces may pop or catch.</li>
<li><strong>Medium:</strong> Balanced — most cubers' preference.</li>
<li><strong>Tight:</strong> Stable, no pops, but slower turns.</li>
</ul>
<h3>Compression</h3>
<p>Compression is how firmly pieces press against each other. More compression = more stability but slower turns. Less compression = faster but less stable.</p>
<h3>Adjustment methods</h3>
<ul>
<li><strong>Springs:</strong> Most cubes use springs — tighten/loosen screws to adjust tension.</li>
<li><strong>Screws:</strong> Direct tension adjustment on many speedcubes.</li>
<li><strong>Magnetic tension:</strong> Some cubes adjust tension via magnet position.</li>
</ul>
<h3>Finding your setup</h3>
<ol>
<li>Start medium — not too tight, not too loose.</li>
<li>Test turns — does it feel fast? Stable? Any pops?</li>
<li>Adjust one variable at a time — tension OR compression, not both.</li>
<li>Test for a week — your preference will emerge.</li>
</ol>
<div class="callout warn"><div class="callout-title">Common mistake</div>Tightening too much to prevent pops. If pieces pop, your turning technique is probably the issue — fix that first, then adjust tension.</div>
`,
        quiz: [
          { q: "Loose tension gives…", options: ["Fast turns but possible pops", "Slow stable turns", "Better magnets", "More colors"], answer: 0 },
          { q: "Compression affects…", options: ["Piece stability and feel", "Color scheme", "Size", "Weight"], answer: 0 }
        ]
      },
      {
        id: "lubrication-maintenance",
        title: "Lubrication, cleaning, and maintenance",
        summary: "Keep your cube fast: lube types, application, and cleaning routines.",
        body: `
<p>Regular maintenance keeps your cube fast and smooth. Lubrication is the most impactful — the right lube transforms a sticky cube into a smooth one.</p>
<h3>Lube types</h3>
<table>
<tr><th>Type</th><th>Characteristics</th><th>Best for</th></tr>
<tr><td><strong>Water-based</strong></td><td>Smooth, easy cleanup, moderate durability</td><td>Most cubes</td></tr>
<tr><td><strong>Silicone-based</strong></td><td>Very smooth, long-lasting, harder cleanup</td><td>Competition cubes</td></tr>
<tr><td><strong>PTFE (Teflon)</strong></td><td>Dry lubricant, no mess, less smooth</td><td>Specific mechanisms</td></tr>
</table>
<h3>Lubrication process</h3>
<ol>
<li><strong>Disassemble:</strong> Remove screws, take cube apart (if comfortable).</li>
<li><strong>Clean:</strong> Remove old lube and debris with isopropyl alcohol.</li>
<li><strong>Apply lube:</strong> 2–3 drops per contact point — don't overdo it.</li>
<li><strong>Reassemble:</strong> Tighten screws to medium tension.</li>
<li><strong>Test:</strong> Turn the cube — should feel smooth, not sluggish.</li>
</ol>
<h3>Maintenance schedule</h3>
<ul>
<li><strong>Weekly:</strong> Wipe down, check for debris.</li>
<li><strong>Monthly:</strong> Re-lube if cube feels dry or sticky.</li>
<li><strong>After drops:</strong> Inspect for damage, re-lube if needed.</li>
<li><strong>Before competitions:</strong> Fresh lube ensures peak performance.</li>
</ul>
`,
        quiz: [
          { q: "Water-based lube is…", options: ["Easy cleanup, moderate durability", "Very long-lasting", "Dry lubricant", "For silicone only"], answer: 0 },
          { q: "You should apply…", options: ["2–3 drops per contact point", "A lot of lube", "No lube ever", "Only on magnets"], answer: 0 }
        ]
      },
      {
        id: "competition-accessories",
        title: "Timers, mats, and accessories",
        summary: "The equipment beyond the cube: timing devices, mats, stands, and cases.",
        body: `
<p>Beyond the cube itself, several accessories improve your solving experience and competition performance.</p>
<h3>Timing devices</h3>
<ul>
<li><strong>csTimer:</strong> The standard speedcubing timer — web-based, free, feature-rich.</li>
<li><strong>Physical timers:</strong> Dedicated devices like the GAN timer — reliable, no setup needed.</li>
<li><strong>Smartphone apps:</strong> Convenient but less reliable for competitions.</li>
</ul>
<h3>Mats</h3>
<p><strong>Speedcubing mats</strong> provide a consistent surface and protect your cube from drops. Look for:</p>
<ul>
<li><strong>Size:</strong> Large enough for comfortable solving.</li>
<li><strong>Material:</strong> Rubber or foam for grip.</li>
<li><strong>Design:</strong> Some have time displays or measurement guides.</li>
</ul>
<h3>Other accessories</h3>
<ul>
<li><strong>Cube stands:</strong> Hold your cube when not solving — prevents scratches.</li>
<li><strong>Cases:</strong> Protect cubes during transport — hard cases for competitions.</li>
<li><strong>Lubricants:</strong> Essential for maintenance — keep a small bottle handy.</li>
<li><strong>Tools:</strong> Screwdrivers for tension adjustment — keep a small kit.</li>
</ul>
<h3>Competition essentials</h3>
<p>For WCA competitions, bring:</p>
<ul>
<li>Your cube (fully charged if magnetic, well-lubricated)</li>
<li>Timer (physical or csTimer on phone/laptop)</li>
<li>Mat (optional but recommended)</li>
<li>Backup cube (in case of pops or damage)</li>
</ul>
`,
        quiz: [
          { q: "csTimer is…", options: ["The standard speedcubing timer", "A cube brand", "A lubricant", "A competition"], answer: 0 },
          { q: "For competitions you should bring…", options: ["Cube, timer, mat, backup cube", "Only cube", "Only timer", "Nothing"], answer: 0 }
        ]
      }
    ]
  });
})();
