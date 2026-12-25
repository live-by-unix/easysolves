# Content Guide — How EasySolves Educational Content Is Structured

EasySolves content lives in `assets/js/data/*.js` as plain JavaScript data files. Pages are static HTML shells that render this data client-side. This keeps content editable without any build step.

## Courses (`courses-*.js`)

Each file pushes course objects onto `window.EASY_COURSES`:

```js
window.EASY_COURSES.push({
  id: "course-id",            // used in URLs: course.html?id=course-id
  title: "Course Title",
  level: "beginner",          // beginner | intermediate | advanced
  summary: "One-line description",
  lessons: [
    {
      id: "lesson-id",
      title: "Lesson title",
      summary: "Short description",
      body: `...HTML content...`,   // may contain <a href="pages/x.html"> links
      quiz: [                        // optional, 2+ questions recommended
        { q: "Question?", options: ["A","B","C","D"], answer: 0 }
      ]
    }
  ]
});
```

Guidelines:

- Write **real, substantive lessons** — explanations, examples, tables, callouts (`<div class="callout tip|warn|danger">`), and practical exercises. No placeholders.
- Algorithms use standard notation in `<span class="alg">...</span>`.
- Lesson bodies may embed `<div data-alg-table="oll|pll|f2l"></div>` to render a full algorithm table from the library.
- Verify every algorithm against a reliable source before publishing. Never invent algorithms.
- Internal links use `href="pages/page.html"` — the renderer rewrites them correctly per page.

## Terminology (`terminology.js`)

```js
t("term-id", "Term Name", "Category",
  "One-line summary",
  "<p>Full explanation with <strong>examples</strong>.</p>",
  "search keywords");
```

Entries are auto-sorted alphabetically and grouped by category. Include: full explanation, practical example, related terms, and keywords for search.

## Algorithms

- `algorithms.js` — hand-curated entries (beginner, 2-look, triggers, misc).
- `algs-f2l.js`, `algs-oll.js`, `algs-pll.js` — generated from [Cubology](https://cubology.app) JSON (logic-checked). Regenerate with the fetch script pattern if updating; preserve Cubology attribution.

Entry shape:

```js
{ id, name, notation, category, group, difficulty, recognition, alternatives, tags, source }
```

Categories: `Beginner`, `F2L`, `2-look OLL`, `OLL`, `2-look PLL`, `PLL`, `COLL`, `Triggers`, `Misc`.

## Guides (`guides.js`)

```js
{ id, title, summary, tags, body: `...HTML...` }
```

## Puzzles (`puzzles.js`)

```js
{ id, name, tags, summary }
```

Cards link to the matching lesson in the `other-puzzles` course — keep `id` aligned with lesson ids (`puzzle-<id>`).

## Learning paths (`paths.js`)

```js
{ id, title, level, summary, steps: [{ course: "course-id", lesson: <index>, title: "..." }] }
```

Step `lesson` is the **index** into the course's `lessons` array.

## After editing content

1. Syntax-check: `for f in assets/js/data/*.js; do node --check "$f"; done`
2. If you changed page structure, regenerate shells: `python3 tools/gen_pages.py`
3. Serve and spot-check: `python3 -m http.server 8000`
