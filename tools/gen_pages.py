#!/usr/bin/env python3
"""Generate EasySolves static HTML pages from a shared template.
Run: python3 tools/gen_pages.py  (regenerates pages/*.html and index.html)
"""
import os, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_SCRIPTS = """  <script src="assets/js/data/courses-a.js" defer></script>
  <script src="assets/js/data/courses-b.js" defer></script>
  <script src="assets/js/data/courses-c.js" defer></script>
  <script src="assets/js/data/courses-d.js" defer></script>
  <script src="assets/js/data/courses-e.js" defer></script>
  <script src="assets/js/data/courses-f.js" defer></script>
  <script src="assets/js/data/courses-g.js" defer></script>
  <script src="assets/js/data/courses-h.js" defer></script>
  <script src="assets/js/data/courses-i.js" defer></script>
  <script src="assets/js/data/courses-j.js" defer></script>
  <script src="assets/js/data/terminology.js" defer></script>
  <script src="assets/js/data/algorithms.js" defer></script>
  <script src="assets/js/data/algs-f2l.js" defer></script>
  <script src="assets/js/data/algs-oll.js" defer></script>
  <script src="assets/js/data/algs-pll.js" defer></script>
  <script src="assets/js/data/puzzles.js" defer></script>
  <script src="assets/js/data/guides.js" defer></script>
  <script src="assets/js/data/paths.js" defer></script>"""

CORE_SCRIPTS = """  <script src="assets/js/util.js" defer></script>
  <script src="assets/js/store.js" defer></script>
  <script src="assets/js/app.js" defer></script>"""

NAV = [
    ("index.html", "Home"),
    ("pages/learning-paths.html", "Learning Paths"),
    ("pages/courses.html", "Courses"),
    ("pages/terminology.html", "Terminology"),
    ("pages/notation.html", "Notation"),
    ("pages/algorithms.html", "Algorithms"),
    ("pages/timer.html", "Timer"),
    ("pages/practice.html", "Practice"),
    ("pages/puzzles.html", "Puzzles"),
    ("pages/hardware.html", "Hardware"),
    ("pages/competitions.html", "Competitions"),
    ("pages/guides.html", "Guides"),
    ("pages/progress.html", "Progress"),
]

def nav_html(current_file):
    links = []
    for href, label in NAV:
        cls = ' class="active" aria-current="page"' if href.split("/")[-1] == current_file else ""
        links.append(f'<a href="{href}"{cls}>{label}</a>')
    mobile = "".join(f'<a href="{href}">{label}</a>' for href, label in NAV)
    return f"""    <nav class="main-nav" aria-label="Primary">{''.join(links)}</nav>
    <div class="header-actions">
      <button class="icon-btn search-btn" id="search-open" aria-label="Search (Ctrl+K)">🔍 <span>Search</span></button>
      <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme">◐</button>
      <button class="icon-btn nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false">☰</button>
    </div>""", mobile

def header(current_file):
    nav, mobile = nav_html(current_file)
    return f"""<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="index.html"><span class="cube-mark" aria-hidden="true"></span>EasySolves</a>
{nav}
  </div>
  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">{mobile}</nav>
</header>"""

FOOTER = """<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html" style="margin-bottom:0.6rem;display:inline-flex"><span class="cube-mark" aria-hidden="true"></span>EasySolves</a>
        <p class="text-dim" style="font-size:0.88rem;margin-top:0.5rem">A comprehensive, free speedcubing education platform — from your first solve to competitive-level technique.</p>
      </div>
      <div>
        <h4>Learn</h4>
        <ul>
          <li><a href="pages/learning-paths.html">Learning Paths</a></li>
          <li><a href="pages/courses.html">Courses</a></li>
          <li><a href="pages/terminology.html">Terminology</a></li>
          <li><a href="pages/guides.html">Guides</a></li>
        </ul>
      </div>
      <div>
        <h4>Tools</h4>
        <ul>
          <li><a href="pages/algorithms.html">Algorithm Library</a></li>
          <li><a href="pages/notation.html">Notation Trainer</a></li>
          <li><a href="pages/timer.html">Timer</a></li>
          <li><a href="pages/practice.html">Practice Center</a></li>
        </ul>
      </div>
      <div>
        <h4>Reference</h4>
        <ul>
          <li><a href="pages/puzzles.html">Other Puzzles</a></li>
          <li><a href="pages/hardware.html">Hardware &amp; Equipment</a></li>
          <li><a href="pages/competitions.html">Competitions &amp; WCA</a></li>
          <li><a href="pages/progress.html">My Progress</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>EasySolves — code <a href="https://github.com/live-by-unix/easysolves">BSD 3-Clause</a>, content <a href="CONTENT-LICENSE">CC BY 4.0</a></span>
      <span>Algorithm data via <a href="https://cubology.app" rel="noopener">Cubology</a> · Timer by <a href="https://cstimer.net" rel="noopener">csTimer</a> (GPL-3.0)</span>
      <span>© <span data-year>2026</span> live-by-unix</span>
    </div>
  </div>
</footer>"""

SEARCH_OVERLAY = """<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
  <div class="search-panel">
    <input type="search" id="search-input" placeholder="Search lessons, terms, algorithms, guides…" aria-label="Search" autocomplete="off">
    <div class="search-results" id="search-results"></div>
    <div class="search-hint">↑↓ navigate · Enter open · Esc close · Ctrl/⌘+K to open</div>
  </div>
</div>
<div class="toast" role="status" aria-live="polite"></div>"""

def prefixed(text, prefix):
    # prefix internal asset/link paths
    text = text.replace('href="index.html"', f'href="{prefix}index.html"')
    text = text.replace('href="pages/', f'href="{prefix}pages/')
    text = text.replace('href="course.html', f'href="{prefix}pages/course.html')
    text = text.replace('href="404.html"', f'href="{prefix}404.html"')
    text = text.replace('href="CONTENT-LICENSE"', f'href="{prefix}CONTENT-LICENSE"')
    text = text.replace('src="assets/', f'src="{prefix}assets/')
    text = text.replace('href="assets/', f'href="{prefix}assets/')
    return text

def page(rel_path, title, desc, body, extra_scripts="", extra_head="", current=None):
    current = current or os.path.basename(rel_path)
    prefix = "../" if rel_path.startswith("pages/") else ""
    scripts = prefixed(CORE_SCRIPTS + "\n" + DATA_SCRIPTS + ("\n" + extra_scripts if extra_scripts else ""), prefix)
    body = prefixed(body, prefix)
    extra_head = prefixed(extra_head, prefix)
    html_doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:type" content="website">
<link rel="canonical" href="https://easysolves.example.com/{rel_path}">
<link rel="stylesheet" href="{prefix}assets/css/style.css">
<link rel="icon" type="image/svg+xml" href="{prefix}favicon.svg">
{extra_head}
</head>
<body>
{prefixed(header(current), prefix)}
{SEARCH_OVERLAY}
<main class="page">
<div class="wrap">
{body}
</div>
</main>
{prefixed(FOOTER, prefix)}
{scripts}
</body>
</html>
"""
    out = os.path.join(ROOT, rel_path)
    os.makedirs(os.path.dirname(out) or ROOT, exist_ok=True)
    with open(out, "w") as f:
        f.write(html_doc)
    print("wrote", rel_path)

def wrap_page(kicker, h1, lede, inner):
    return f"""<div class="page-head">
  <span class="kicker">{kicker}</span>
  <h1>{h1}</h1>
  <p class="lede">{lede}</p>
</div>
{inner}"""

# ---------------- index.html ----------------
index_body = """
<section class="hero">
  <div>
    <span class="badge">Free · No account needed · CC BY 4.0 content</span>
    <h1>Learn speedcubing from your first solve to competition level.</h1>
    <p class="lede">EasySolves is a complete speedcubing academy: structured courses, an interactive 3D cube, a full algorithm library, terminology encyclopedia, practice drills, and progress tracking — all in vanilla HTML, CSS &amp; JavaScript.</p>
    <div class="hero-cta">
      <a class="btn primary" href="pages/learning-paths.html">Start Learning</a>
      <a class="btn" href="pages/courses.html">Browse Courses</a>
      <a class="btn" href="pages/timer.html">Open Timer</a>
    </div>
    <div class="tag-list" style="margin-top:1.4rem">
      <span class="badge">10 courses</span><span class="badge">100+ lessons</span>
      <span class="badge">150+ terms</span><span class="badge">200+ algorithms</span>
      <span class="badge">Interactive 3D cube</span><span class="badge">Local progress</span>
    </div>
  </div>
  <div class="hero-cube">
    <div class="cube-widget" style="max-width:460px;width:100%">
      <div data-cube data-scramble="20" style="max-width:440px;margin:0 auto"></div>
      <div class="cube-controls">
        <button class="btn small" id="home-scramble">Scramble</button>
        <button class="btn small" id="home-reset">Reset</button>
      </div>
      <div class="cube-moves-display" id="home-cube-msg">Drag to rotate · tap a face to turn it</div>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>Learning paths</h2><a class="more" href="pages/learning-paths.html">View all paths →</a></div>
    <div id="paths-preview"></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Featured lessons</h2><a class="more" href="pages/courses.html">All courses →</a></div>
    <div id="featured-lessons"></div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>Popular algorithms</h2><a class="more" href="pages/algorithms.html">Algorithm library →</a></div>
    <div id="popular-algs"></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Terminology preview</h2><a class="more" href="pages/terminology.html">Full encyclopedia →</a></div>
    <div id="terms-preview"></div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>Practice center</h2><a class="more" href="pages/practice.html">All exercises →</a></div>
    <div id="practice-preview"></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Your progress</h2><a class="more" href="pages/progress.html">Dashboard →</a></div>
    <div class="card" id="home-progress"></div>
    <div class="callout" style="margin-top:1.4rem"><div class="callout-title">Quick access</div>
      Need a timer? <a href="pages/timer.html">Open the integrated csTimer</a>. Want to drill notation? <a href="pages/notation.html">Try the notation trainer</a>. Looking for a term? <a href="pages/terminology.html">Search the encyclopedia</a> or press <kbd>Ctrl/⌘ K</kbd> anywhere.</div>
  </div>
</section>
"""
page("index.html",
     "EasySolves — Learn Speedcubing from Beginner to Advanced",
     "Free speedcubing education platform: courses, interactive 3D cube, algorithm library, terminology encyclopedia, practice center, and progress tracking.",
     index_body,
     extra_scripts='<script src="assets/js/cube3d.js" defer></script>\n<script src="assets/js/home.js" defer></script>\n<script>\n// hero cube controls\ndocument.addEventListener("DOMContentLoaded",function(){var el=document.querySelector("[data-cube]");if(!el)return;var iv=setInterval(function(){var c=el._cube;if(c&&c.THREE){clearInterval(iv);document.getElementById("home-scramble").addEventListener("click",function(){c.scramble(20)});document.getElementById("home-reset").addEventListener("click",function(){c.reset()});}},120);setTimeout(function(){clearInterval(iv)},8000);});\n</script>',
     current="index.html")

# ---------------- courses ----------------
page("pages/courses.html", "Courses — EasySolves",
     "Browse all EasySolves courses: Introduction to Cubing, Cube Notation, Beginner Method, CFOP, other methods, mastery, puzzles, hardware, and competitions.",
     wrap_page("Curriculum", "Courses", "Ten structured courses covering everything from your first cube to competitive speedcubing.",
               '<div id="courses-app"></div>'),
     '<script src="assets/js/render-courses.js" defer></script>')

# ---------------- course viewer ----------------
page("pages/course.html", "Course — EasySolves",
     "Interactive course lesson viewer with navigation, quizzes, and progress tracking.",
     wrap_page("Learn", "Course", "Select a lesson from the navigation.",
               '<div id="course-app"><div class="empty-state">Loading course…</div></div>'),
     '<script src="assets/js/render-course.js" defer></script>')

# ---------------- learning paths ----------------
page("pages/learning-paths.html", "Learning Paths — EasySolves",
     "Structured learning paths for beginner, intermediate, and advanced cubers with progress tracking.",
     wrap_page("Curriculum", "Learning Paths", "Follow a guided sequence from your first solve to advanced speedcubing.",
               '<div id="paths-app"></div>'),
     '<script src="assets/js/render-misc.js" defer></script>')

# ---------------- terminology ----------------
page("pages/terminology.html", "Terminology Encyclopedia — EasySolves",
     "Searchable speedcubing dictionary: 150+ terms covering timing, solving, performance, competition, and hardware.",
     wrap_page("Reference", "Terminology Encyclopedia", "Every term you need — searchable, categorized, with examples and related terms.",
               '<div id="terms-app"></div>'),
     '<script src="assets/js/render-terminology.js" defer></script>')

# ---------------- notation ----------------
page("pages/notation.html", "Cube Notation Trainer — EasySolves",
     "Interactive notation trainer: execute any move sequence on a real 3D cube and learn R U F B L D, primes, slices, rotations, and wide moves.",
     wrap_page("Tools", "Notation Trainer", "Learn cube notation by doing — execute moves on an interactive 3D cube.",
               '<div id="notation-app"></div>'),
     '<script src="assets/js/cube3d.js" defer></script>\n<script src="assets/js/notation.js" defer></script>')

# ---------------- algorithms ----------------
page("pages/algorithms.html", "Algorithm Library — EasySolves",
     "Searchable algorithm database: beginner methods, F2L (41 cases), full OLL (57), full PLL (21), 2-look variants, triggers, and more.",
     wrap_page("Reference", "Algorithm Library", "Every algorithm you need — searchable, filterable, copyable, with recognition notes.",
               '<div id="algs-app"></div>'),
     '<script src="assets/js/render-algorithms.js" defer></script>')

# ---------------- timer ----------------
page("pages/timer.html", "Timer — EasySolves",
     "Integrated csTimer for WCA-style timing: Ao5, Ao12, singles, PBs, and session statistics.",
     wrap_page("Tools", "Timer", "csTimer integration for serious practice — Ao5/Ao12 averages, PB tracking, session stats.",
               '''<div class="card" style="margin-bottom:1.4rem">
  <h3>About this timer</h3>
  <p>The timer on this page is <strong>csTimer</strong> (cstimer.net), the de facto standard speedcubing timer, embedded via iframe. csTimer owns its own timing engine, session history, scrambles, and configuration — EasySolves does not control or store its internal data.</p>
  <p><strong>Controls:</strong> Spacebar or tap to start/stop · Esc to reset · holds for +2/DNF in competition mode. On mobile, tap the timer surface.</p>
  <p><a class="btn" href="https://cstimer.net/" target="_blank" rel="noopener">Open csTimer directly ↗</a> <span class="alg-note">(use this if the embed doesn't load — some browsers block iframes)</span></p>
  <p class="alg-note">csTimer is GPL-3.0 licensed software by Christophe Vallon. EasySolves embeds it unmodified.</p>
</div>
<div class="card" id="timer-frame-wrap" style="padding:0;overflow:hidden">
  <iframe src="https://cstimer.net/" title="csTimer — speedcubing timer" style="width:100%;height:78vh;min-height:560px;border:0;display:block" loading="lazy"></iframe>
</div>
<noscript><p class="callout warn">JavaScript is required for the embedded timer. <a href="https://cstimer.net/" target="_blank" rel="noopener">Open csTimer directly</a>.</p></noscript>'''))

# ---------------- practice ----------------
page("pages/practice.html", "Practice Center — EasySolves",
     "Interactive practice: notation quizzes, algorithm flashcards, OLL/PLL/F2L recognition drills, cross planning, daily challenges, and streaks.",
     wrap_page("Practice", "Practice Center", "Real exercises with feedback — quizzes, flashcards, recognition drills, and daily challenges.",
               '<div id="practice-app"></div>'),
     '<script src="assets/js/practice.js" defer></script>')

# ---------------- puzzles ----------------
page("pages/puzzles.html", "Other Puzzles — EasySolves",
     "Beyond the 3×3: 2×2, 4×4–7×7, Pyraminx, Megaminx, Skewb, Square-1, and Clock — methods and strategies.",
     wrap_page("Reference", "Other Puzzles", "Dedicated sections for every major twisty puzzle with solving approaches.",
               '<div id="puzzles-app"></div>'),
     '<script src="assets/js/render-misc.js" defer></script>')

# ---------------- hardware ----------------
hardware_body = wrap_page("Reference", "Hardware & Equipment",
    "Choosing, tuning, and maintaining speedcubes — magnets, tension, lubrication, and competition accessories.",
    '''<div class="grid grid-2">
<div class="card"><h3>Choosing a speedcube</h3><p>Modern speedcubes ($15–35) offer corner cutting, magnetism, and adjustable tension. Technique matters more than hardware until sub-20.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=0">Read lesson →</a></p></div>
<div class="card"><h3>Magnetic vs nonmagnetic</h3><p>Magnets add snap and feedback — not required for learning, but standard for competition.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=1">Read lesson →</a></p></div>
<div class="card"><h3>Tension & compression</h3><p>Loose = fast but poppy; tight = stable but slow. Find your sweet spot experimentally.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=3">Read lesson →</a></p></div>
<div class="card"><h3>Lubrication & maintenance</h3><p>Water-based or silicone lube every few weeks keeps turns smooth. Clean before re-lubing.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=4">Read lesson →</a></p></div>
<div class="card"><h3>MagLev & ball-core</h3><p>Advanced magnetic systems offer adjustable snap and improved corner cutting.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=2">Read lesson →</a></p></div>
<div class="card"><h3>Accessories</h3><p>Timers (csTimer), mats, stands, cases, and tools — what you actually need.</p><p><a class="btn small" href="course.html?id=hardware-equipment&l=5">Read lesson →</a></p></div>
</div>
<div class="callout" style="margin-top:1.6rem"><div class="callout-title">Full course</div>The complete <a href="course.html?id=hardware-equipment">Hardware &amp; Equipment course</a> covers all of this in depth — plus how hardware affects performance without turning into advertising.</div>''')
page("pages/hardware.html", "Hardware & Equipment — EasySolves",
     "Guide to speedcube hardware: magnets, tension, lubrication, maintenance, timers, mats, and accessories.",
     hardware_body)

# ---------------- competitions ----------------
comp_body = wrap_page("Reference", "Competitions & WCA",
    "The World Cube Association, competition formats, rules, etiquette, and how to prepare for your first event.",
    '''<div class="grid grid-2">
<div class="card"><h3>What is the WCA?</h3><p>The World Cube Association governs competitive speedcubing — sanctions events, maintains records, ranks cubers.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=0">Read lesson →</a></p></div>
<div class="card"><h3>Official events</h3><p>3×3, 2×2, 4×4, 5×5, Pyraminx, Megaminx, Skewb, Square-1, Clock — in Ao5, Ao12, FMC, BLD, OH, and FT formats.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=1">Read lesson →</a></p></div>
<div class="card"><h3>Formats & procedures</h3><p>Scrambles, 15-second inspection, timing, +2 penalties, DNF — how competition solves work.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=2">Read lesson →</a></p></div>
<div class="card"><h3>Penalties & DNF</h3><p>+2 seconds for inspection violations; DNF for time limits or unsolvable states.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=3">Read lesson →</a></p></div>
<div class="card"><h3>Etiquette & finding events</h3><p>Competition culture, local meetups, and where to find your first event.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=4">Read lesson →</a></p></div>
<div class="card"><h3>Rankings & regulations</h3><p>WCA rankings, records, and the official rulebook — with links to official resources.</p><p><a class="btn small" href="course.html?id=wca-competitions&l=5">Read lesson →</a></p></div>
</div>
<div class="callout" style="margin-top:1.6rem"><div class="callout-title">Official resources</div>For authoritative rules and results, always refer to <a href="https://www.worldcubeassociation.org" target="_blank" rel="noopener">worldcubeassociation.org</a>. EasySolves content is educational guidance, not official WCA regulation.</div>''')
page("pages/competitions.html", "Competitions & WCA — EasySolves",
     "Learn about the World Cube Association, competition formats, rules, etiquette, and preparing for your first event.",
     comp_body)

# ---------------- guides ----------------
page("pages/guides.html", "Guides — EasySolves",
     "Practical speedcubing guides: first solve walkthrough, practice plans, notation cheatsheet, algorithm learning, maintenance, and competition prep.",
     wrap_page("Learn", "Guides", "Practical, actionable guides for every stage of your cubing journey.",
               '<div id="guides-app"></div>'),
     '<script src="assets/js/render-misc.js" defer></script>')

# ---------------- progress ----------------
page("pages/progress.html", "My Progress — EasySolves",
     "Progress dashboard: completed lessons, quiz scores, practice stats, streaks, goals, and import/export.",
     wrap_page("You", "My Progress", "Your learning dashboard — stored locally in your browser, no account needed.",
               '<div id="progress-app"></div>'),
     '<script src="assets/js/render-progress.js" defer></script>')

# ---------------- 404 ----------------
page("404.html", "Page Not Found — EasySolves",
     "The page you requested doesn't exist.",
     '''<div class="empty-state" style="padding:5rem 1rem">
  <div class="big">🧩</div>
  <h1>Page not found</h1>
  <p class="text-dim">The page you're looking for doesn't exist or has moved.</p>
  <p><a class="btn primary" href="index.html">Back to EasySolves</a> <a class="btn" href="pages/courses.html">Browse courses</a></p>
</div>''',
     current="404.html")

print("\nDone. Generated", 14, "pages.")
