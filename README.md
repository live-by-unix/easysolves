# EasySolves

**Learn speedcubing from your first solve to competition level.**

EasySolves is a comprehensive, free speedcubing education platform built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, no accounts. It functions as both a structured learning academy and a speedcubing reference encyclopedia.

## Features

- **10 structured courses** (~55 lessons) covering Introduction to Cubing, Cube Notation, Beginner Layer-by-Layer, Intermediate & Advanced CFOP, Other Methods, Speedcubing Mastery, Other Puzzles, Hardware, and WCA Competitions.
- **Interactive 3D cube** (Three.js) — rotate, tap faces to turn, scramble, execute algorithms, used on the home page and notation trainer.
- **Terminology encyclopedia** — 150+ searchable, categorized entries with examples and related terms.
- **Algorithm library** — beginner algorithms, all 41 F2L cases, all 57 OLL cases, all 21 PLL cases, 2-look variants, and triggers — with recognition notes, alternatives, difficulty ratings, and copy buttons.
- **Notation trainer** — type or tap any move sequence and watch it execute on the 3D cube.
- **Practice center** — notation quizzes, algorithm flashcards, OLL/PLL/F2L recognition drills, cross-planning exercises, daily challenges, and streaks.
- **csTimer integration** — embedded WCA-style timer (Ao5/Ao12, PBs) with direct-link fallback.
- **Learning paths** — beginner, intermediate, and advanced paths with per-step progress.
- **Local-first progress** — LocalStorage tracking of lessons, quizzes, practice, streaks, and goals; JSON export/import; versioned storage format.
- **Global search** — `Ctrl/⌘+K` searches lessons, terms, algorithms, guides, and puzzles.
- **Dark/light themes**, fully responsive, accessible navigation.

## Screenshots

*(Add screenshots of the home page, course viewer, 3D cube, algorithm library, and practice center to `docs/screenshots/`.)*

## Project structure

```
easysolves/
├── index.html                  # Home page
├── 404.html                    # Not-found page
├── pages/                      # All site pages (static HTML shells)
│   ├── courses.html            # Course catalog
│   ├── course.html             # Lesson viewer (?id=&l=)
│   ├── learning-paths.html     # Guided paths
│   ├── terminology.html        # Encyclopedia (?t=term-id)
│   ├── notation.html           # Interactive notation trainer
│   ├── algorithms.html         # Algorithm library (?a=alg-id)
│   ├── timer.html              # csTimer embed
│   ├── practice.html           # Practice center
│   ├── puzzles.html            # Other puzzles (?p=id)
│   ├── hardware.html           # Hardware & equipment
│   ├── competitions.html       # WCA & competitions
│   ├── guides.html             # Practical guides (?g=id)
│   └── progress.html           # Progress dashboard
├── assets/
│   ├── css/style.css           # Design system (light/dark themes)
│   └── js/
│       ├── util.js             # DOM helpers, alg parser, clipboard
│       ├── store.js            # LocalStorage progress store (versioned)
│       ├── app.js              # Theme, nav, global search, footer
│       ├── cube3d.js           # Three.js interactive cube
│       ├── home.js             # Home page dynamic sections
│       ├── notation.js         # Notation trainer UI
│       ├── practice.js         # Practice center exercises
│       ├── render-*.js         # Page renderers (course, terms, algs, misc, progress, courses)
│       └── data/               # All educational content as JS data
│           ├── courses-*.js    # Courses A–J lesson content
│           ├── terminology.js  # 150+ term entries
│           ├── algorithms.js   # Curated beginner/2-look/misc algs
│           ├── algs-f2l.js     # 41 F2L cases (Cubology data)
│           ├── algs-oll.js     # 57 OLL cases (Cubology data)
│           ├── algs-pll.js     # 21 PLL cases (Cubology data)
│           ├── puzzles.js      # Puzzle catalog
│           ├── guides.js       # Practical guides
│           └── paths.js        # Learning paths
├── tools/gen_pages.py          # Regenerates HTML page shells
├── docs/                       # Documentation
├── tests/                      # Test scripts
├── LICENSE                     # BSD 3-Clause (source code)
├── CONTENT-LICENSE             # CC BY 4.0 (educational content)
├── robots.txt / sitemap.xml / _headers / _redirects
└── README.md
```

## Technology stack

- **Vanilla HTML/CSS/JavaScript** — no frameworks, no build system.
- **Three.js** (pinned CDN, `three@0.160.0`) for the interactive cube — loaded only where needed.
- **csTimer** embedded via iframe for timing.
- **LocalStorage** for progress (versioned JSON, import/export).

## Running locally

Any static file server works:

```bash
# Option 1: Python
python3 -m http.server 8000

# Option 2: Node (if installed)
npx serve .

# Option 3: Just open index.html in a browser (file:// works; the 3D cube needs internet for the Three.js CDN)
```

Then visit `http://localhost:8000`.

## Deployment

The site is fully static — deploy the repository root to any static host.

### Cloudflare Pages

1. Push this repo to GitHub (already configured as `live-by-unix/easysolves`, private).
2. In Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo, framework preset: **None**, build command: *(empty)*, output directory: `/` (root).
4. Deploy. `_headers` and `_redirects` are already included for Cloudflare Pages.
5. Add a custom domain in Pages settings when ready, then update `robots.txt` and `sitemap.xml` URLs (currently `easysolves.example.com` placeholders) and canonical links in `tools/gen_pages.py`.

### Other hosts

Netlify, GitHub Pages, Vercel, S3+CDN, or any static host — upload the repo root as-is.

## Content contribution

See [docs/content-guide.md](docs/content-guide.md) for how the curriculum is structured and how to add courses, terminology, and algorithms.

Quick summary:

- **Courses/lessons:** edit `assets/js/data/courses-*.js` — each lesson has `title`, `summary`, `body` (HTML), and optional `quiz`.
- **Terminology:** edit `assets/js/data/terminology.js` — entries are `t(id, term, category, short, body, keywords)`.
- **Algorithms:** curated entries in `assets/js/data/algorithms.js`; bulk OLL/PLL/F2L data is generated from Cubology (`algs-*.js`).
- **Regenerate pages:** `python3 tools/gen_pages.py` after changing page structure.

## Testing

```bash
# Syntax-check all JS
for f in assets/js/*.js assets/js/data/*.js; do node --check "$f"; done

# Link check (serve first)
python3 -m http.server 8000 &
python3 tests/check_links.py http://localhost:8000
```

Manual checks: navigation, search (`Ctrl+K`), theme toggle, lesson completion, quiz feedback, algorithm copy, 3D cube interactions, notation execution, timer embed/fallback, mobile layout, and LocalStorage persistence (reload the page).

## License

This project has **two licenses**:

- **Source code** (HTML, CSS, JavaScript): [BSD 3-Clause](LICENSE) — © live-by-unix.
- **Educational content** (lesson text, terminology, guides): [CC BY 4.0](CONTENT-LICENSE) — attribution required for reuse.

## Third-party attribution

- **Algorithm data** (F2L/OLL/PLL case lists): sourced from [Cubology](https://cubology.app) (logic-checked algorithms aggregating SpeedCubeDB, CubeSkills, and others). See `CONTENT-LICENSE` and Cubology's [attribution terms](https://cubology.app/attribution.md).
- **csTimer**: GPL-3.0, © Christophe Vallon — embedded unmodified via iframe. Not affiliated with or endorsed by EasySolves.
- **Three.js**: MIT License, © three.js authors.
- Speedcubing algorithms are community conventions; EasySolves does not claim ownership of standard algorithm notation.
- WCA name, regulations, and logos are trademarks of the World Cube Association — referenced for educational purposes only.
